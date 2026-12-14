const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');
const axe = require('axe-core');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'test-results');
const results = [];
fs.mkdirSync(output, { recursive: true });
const contentTypes = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg' };

// Test both a domain root and the GitHub Pages project path.
const server = http.createServer((req, res) => {
  let url = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  url = url.replace(/^\/Sopeutumisen-ty-kalut\//, '/');
  let file = path.resolve(root, '.' + url);
  if (!file.startsWith(root + path.sep) && file !== root) { res.writeHead(403).end(); return; }
  if (url.endsWith('/')) file = path.join(file, 'index.html');
  try {
    res.setHeader('Content-Type', contentTypes[path.extname(file)] || 'application/octet-stream');
    res.end(fs.readFileSync(file));
  } catch { res.writeHead(404).end(); }
});

async function main() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_EXECUTABLE || undefined,
    args: ['--no-sandbox'],
  });
  console.log(`Chromium ${browser.version()}, axe-core ${axe.version}`);
  try {
    for (const width of [1440, 320]) {
      const base = origin + (width === 320 ? '/Sopeutumisen-ty-kalut/' : '/');
      const page = await browser.newPage({ viewport: { width, height: 1000 } });
      const requests = new Set(), errors = [], failed = [];
      const matomoHost = 'https://analytics.meitadev.fi/';
      let trackerLoads = 0, blockTracker = false;
      await page.context().route(matomoHost + '**', async route => {
        if (route.request().url() === matomoHost + 'matomo.js') {
          trackerLoads++;
          if (blockTracker) return route.abort('blockedbyclient');
          return route.fulfill({ contentType: 'application/javascript', body: 'window.__matomoStub = true;' });
        }
        return route.abort();
      });
      page.on('request', r => requests.add(r.url()));
      page.on('pageerror', e => errors.push(e.message));
      page.on('response', r => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
      page.on('dialog', d => d.accept());

      async function checkTracker() {
        await page.waitForFunction(() => window.__matomoStub === true);
        assert.deepEqual(await page.evaluate(() => window._paq), [
          ['trackPageView'], ['enableLinkTracking'],
          ['setTrackerUrl', 'https://analytics.meitadev.fi/matomo.php'], ['setSiteId', '172']
        ]);
        assert.equal(await page.locator('script[src="' + matomoHost + 'matomo.js"]').count(), 1);
      }
      async function checkNotice(field) {
        const before = await field.inputValue();
        const link = page.locator('.feedback-links a[href="../tietosuoja.html"]');
        assert.equal(await link.getAttribute('target'), '_blank');
        assert.equal(await link.getAttribute('rel'), 'noopener noreferrer');
        const count = trackerLoads;
        const [notice] = await Promise.all([page.waitForEvent('popup'), link.click()]);
        await notice.waitForLoadState('load');
        assert.equal(notice.url(), base + 'tietosuoja.html');
        assert.equal(await notice.evaluate(() => window.opener === null && !window._paq), true);
        assert.equal(trackerLoads, count);
        await notice.close();
        assert.equal(await field.inputValue(), before);
      }
      async function scan(label) {
        // CDP evaluation does not change or disable the page's CSP.
        await page.evaluate(axe.source);
        const result = await page.evaluate(async () => {
          const a = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] } });
          return {
            violations: a.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) })),
            overflow: document.documentElement.scrollWidth > innerWidth,
          };
        });
        const textSpacing = await page.addStyleTag({ content: '* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-bottom: 2em !important; }' });
        const spacingOverflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
        await textSpacing.evaluate(e => e.remove());
        const textSize = await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
        const textSizeOverflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
        await textSize.evaluate(e => e.remove());
        results.push({ width, label, ...result, spacingOverflow, textSizeOverflow });
        assert.equal(spacingOverflow, false, `${width} ${label}: text spacing overflow`);
        assert.equal(textSizeOverflow, false, `${width} ${label}: increased base text size overflow`);
        assert.deepEqual(result.violations, [], `${width} ${label}: axe violations`);
        assert.equal(result.overflow, false, `${width} ${label}: horizontal page overflow`);
        console.log(`PASS ${width} ${label}`);
      }
      async function focusIs(id) {
        assert.equal(await page.evaluate(() => document.activeElement.id), id);
      }
      async function checkFeedback(selector) {
        const area = page.locator(selector);
        const link = area.getByRole('link', { name: /Anna palautetta.*Webropol.*uusi välilehti/ });
        assert(await link.isVisible());
        assert.equal(await link.getAttribute('href'), 'https://link.webropolsurveys.com/S/7FD1600D7C5E4A76');
        assert.equal(await link.getAttribute('target'), '_blank');
        assert.equal(await link.getAttribute('rel'), 'noopener noreferrer');
        if (selector !== '.feedback-links') {
          assert(await area.locator('a[href="mailto:eetu.ahlberg@pohjois-karjala.fi"]').isVisible());
        }
      }
      async function keyboardClick(selector, target) {
        await page.locator(selector).focus();
        await page.keyboard.press('Enter');
        if (target) await focusIs(target);
      }
      async function download(selector, filename) {
        const event = page.waitForEvent('download');
        await page.locator(selector).click();
        const file = await event;
        const target = path.join(output, `${width}-${filename}`);
        await file.saveAs(target);
        assert(fs.statSync(target).size > 100, 'nonempty download');
        return fs.readFileSync(target, 'utf8');
      }

      await page.goto(base);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('.skip-link').evaluate(e => e === document.activeElement), true);
      await page.keyboard.press('Enter');
      await focusIs('sisalto');
      await scan('home');
      await checkTracker();
      assert.equal(await page.locator('.feedback-links a[href="./tietosuoja.html"]').count(), 1);
      await page.screenshot({ path: path.join(output, `${width}-home.png`), fullPage: true });
      await checkFeedback('.feedback-links');
      await page.locator('a[href="./kunta/"]').click();
      await scan('kunta-profile');
      await checkTracker();
      await checkFeedback('.feedback-links');
      await page.locator('#municipality').selectOption({ label: 'Kontiolahti' });
      await page.locator('input[name="water"][value="yes"]').focus();
      await page.keyboard.press('Space');
      await focusIs('answer-water-yes');
      await page.keyboard.press('ArrowRight');
      await focusIs('answer-water-unknown');
      await keyboardClick('#example', 'view-heading');
      await scan('kunta-actions');
      await page.locator('[data-add]').first().focus();
      const addId = await page.locator('[data-add]').first().getAttribute('id');
      await page.keyboard.press('Enter');
      await focusIs(addId);
      await keyboardClick('[data-tab="plan"]', 'view-heading');
      const owner = page.locator('[data-key="owner"]').first();
      await owner.fill('=1+1');
      await page.locator('[data-key="text"]').first().fill('Testi <b>kirjaus</b> & ääkköset');
      await scan('kunta-plan');
      await checkNotice(owner);
      await checkTracker();
      const csv = await download('#csv', 'kunta.csv');
      assert(csv.includes("'=1+1"), 'CSV formulas must be neutralised');
      assert(csv.includes('Testi <b>kirjaus</b> & ääkköset'));
      const txt = await download('#download', 'kunta.txt');
      assert(txt.includes('Testi <b>kirjaus</b> & ääkköset'));
      await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
      assert.equal(await page.locator('#printout b').filter({ hasText: 'kirjaus' }).count(), 0, 'user text is not HTML');
      assert((await page.locator('#printout').textContent()).includes('Testi <b>kirjaus</b> & ääkköset'));
      await page.pdf({ path: path.join(output, `${width}-kunta.pdf`), format: 'A4', printBackground: true });
      await keyboardClick('[data-tab="profile"]', 'view-heading');
      await scan('kunta-example-profile');
      await keyboardClick('[data-tab="sources"]', 'view-heading');
      await page.locator('.source-group summary').first().click();
      await scan('kunta-sources');
      await keyboardClick('#accessibility-link', 'view-heading');
      await scan('kunta-accessibility');
      await checkFeedback('section.panel');

      await page.goto(base + 'yritys/');
      await scan('yritys-profile');
      await checkTracker();
      await checkFeedback('.feedback-links');
      await page.locator('#industry').selectOption('tourism');
      const feature = page.locator('[data-feature]').first();
      await feature.focus();
      const featureId = await feature.getAttribute('id');
      await page.keyboard.press('Space');
      await focusIs(featureId);
      await keyboardClick('#restore-industry-features', 'industry');
      await keyboardClick('[data-example="tourism"]', 'view-title');
      for (const n of [0, 1, 2, 3, 4]) {
        await keyboardClick('#step-' + n, 'view-title');
        await scan('yritys-' + n);
      }
      await page.locator('[data-key="owner"]').first().fill('=1+1');
      await page.locator('[data-key="task"]').first().fill('Testi <b>kirjaus</b> & ääkköset');
      await page.locator('#note').fill('Muista tarkistaa vastuut.');
      await checkNotice(page.locator('#note'));
      await checkTracker();
      assert((await page.locator('#report-preview').textContent()).includes('Testi <b>kirjaus</b> & ääkköset'));
      assert.equal(await page.locator('#report-preview b').filter({ hasText: 'kirjaus' }).count(), 0);
      await download('[data-excel]', 'yritys.xlsx');
      const plan = await download('[data-plan-text]', 'yritys.txt');
      assert(plan.includes('Testi <b>kirjaus</b> & ääkköset'));
      const full = await download('[data-text]', 'yritys-koko-arvio.txt');
      assert(full.includes('Muista tarkistaa vastuut.'));
      await page.pdf({ path: path.join(output, `${width}-yritys.pdf`), format: 'A4', printBackground: true });
      await page.screenshot({ path: path.join(output, `${width}-yritys.png`), fullPage: true });
      for (const name of ['sources', 'accessibility']) {
        await keyboardClick(`[data-page="${name}"]`, 'view-title');
        await scan('yritys-' + name);
        if (name === 'sources') assert((await page.locator('#workspace').innerText()).includes('versio 1.2.3'));
      }
      assert(page.url().endsWith('#saavutettavuus'));
      await checkFeedback('section.panel');
      await keyboardClick('#step-0', 'view-title');
      assert.equal(new URL(page.url()).hash, '', 'stage navigation clears informational hash');
      await keyboardClick('[data-example="industry"]', 'view-title');
      await keyboardClick('#reset', 'view-title');
      assert.equal(await page.locator('#company').inputValue(), '');
      assert.equal(await page.locator('#industry').inputValue(), '');

      assert.equal(trackerLoads, 3, 'one Matomo script request per main page');
      await page.goto(base + 'saavutettavuus.html');
      await scan('accessibility-statement');
      await checkFeedback('main');
      await page.screenshot({ path: path.join(output, `${width}-saavutettavuus.png`), fullPage: true });
      await page.goto(base + 'tietosuoja.html');
      await scan('privacy');
      assert(await page.getByRole('heading', { name: 'Tietosuojaseloste', exact: true }).isVisible());
      assert.equal(trackerLoads, 3, 'no tracking on either statement page');
      await page.screenshot({path: path.join(output, width + '-tietosuoja.png'), fullPage:true});
      assert(await page.locator('a[href="https://www.pohjois-karjala.fi/tietosuoja/"]').isVisible());
      const external = [...requests].filter(u => !u.startsWith(origin + '/'));
      assert(external.includes(matomoHost + 'matomo.js'), 'Matomo script requested');
      assert.deepEqual(external.filter(u => u !== matomoHost + 'matomo.js'), [], 'no unexpected external resource requests');
      assert.deepEqual(errors, [], 'no uncaught application errors');
      assert.deepEqual(failed, [], 'all site resources load');
      assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);

      // Check the production entry page's CSP (not the stricter privacy page).
      await page.goto(base);
      await checkTracker();
      // Controlled no-network check: abort any request if the policy regresses.
      let networkAttempts = 0;
      await page.route('https://example.invalid/**', route => { networkAttempts++; return route.abort(); });
      const blocked = await page.evaluate(async () => {
        try { await fetch('https://example.invalid/privacy-check'); return false; } catch { return true; }
      });
      assert(blocked);
      assert.equal(networkAttempts, 0, 'CSP blocks the connection before networking');
      // A tracking blocker must not break navigation, example inputs or downloads.
      blockTracker = true;
      const beforeBlock = trackerLoads;
      await page.goto(base);
      await page.locator('a[href="./kunta/"]').click();
      await page.locator('#example').click();
      await page.locator('[data-add]').first().click();
      await page.locator('[data-tab="plan"]').click();
      assert((await download('#download', 'kunta-blocked.txt')).includes('2.1.3'));
      await page.goto(base + 'yritys/');
      await page.locator('[data-example="tourism"]').click();
      await page.locator('#step-4').click();
      await download('[data-excel]', 'yritys-blocked.xlsx');
      assert.equal(trackerLoads, beforeBlock + 3);
      assert.equal(await page.evaluate(() => !!window.__matomoStub), false);
      assert.deepEqual(errors, [], 'no app errors when the tracker is blocked');
      await page.close();
    }
    console.log(`PASS: ${results.length} view checks; keyboard, CSV/TXT/XLSX/PDF exports, escaping, only mocked Matomo external script, CSP.`);
  } finally {
    fs.writeFileSync(path.join(output, 'checks.json'), JSON.stringify(results, null, 2));
    await browser.close();
    server.close();
  }
}
main().catch(error => { console.error(error); server.close(); process.exitCode = 1; });

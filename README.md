# Sopeutumisen työkalut

Pohjois-Karjalan maakuntaliiton Ilmastovisio-hankkeen verkkotyökalut kuntien ja yritysten ilmastonmuutokseen sopeutumisen tueksi.

**[Avaa työkalut](https://eetuahlberg-prog.github.io/Sopeutumisen-ty-kalut/)**

| Työkalu | Käyttö | Viennit |
| --- | --- | --- |
| [Kuntien sopeutuminen (2.1.1)](kunta/) | Kunnan tilanteen kartoitus, 65 toimenpiteen pankki ja oman suunnitelman kokoaminen. Pohjana maakunnan sopeutumisen tiekartta ja seutukuntaliite (2025). | TXT, CSV ja selaimen tulostus / PDF |
| [Yrityksen ilmastoriskit (1.2.1)](yritys/) | Toiminnan riippuvuudet, 18 arviointikysymystä ja enintään kolmen ensitoimen lista. | XLSX, TXT ja selaimen tulostus / PDF |

Kummassakin työkalussa on kuvitteellinen esimerkki. Ehdotukset tukevat valmistelua eivätkä korvaa kohdekohtaista riskien arviointia. Yritystyökalu ei laske riskien todennäköisyyksiä tai päästöjä.

## Vastaukset ja tietosuoja

- Vastaukset käsitellään vain avoimen sivun muistissa. Ne eivät siirry palvelimelle.
- Sivun päivittäminen, sulkeminen tai poistuminen työkalusta voi hävittää vastaukset. Tallenna tulos tiedostoksi ennen poistumista. Vientitiedostoa ei voi tuoda takaisin jatkomuokkausta varten.
- Sovellus ei käytä evästeitä, analytiikkaa, käyttäjätilejä tai pysyvää selaintallennusta.
- Fontit ovat laitteen omia fontteja (Corbel, Segoe UI, Arial). Google Fontsia tai muita ulkoisia fonttipalveluja ei käytetä.
- HTML-sivujen Content Security Policy rajaa resurssilataukset omaan alkuperään ja estää sovelluksen verkkoyhteydet (`connect-src 'none'`). Ulkoiset lähdelinkit avautuvat käyttäjän valitessa ne.
- Julkaisupalvelu käsittelee sivulatausten teknisiä tietoja omien käytäntöjensä mukaisesti. Sovelluksen tiedonkäsittelyä koskevat kuvaukset eivät tarkoita, ettei palvelin pitäisi lokeja.

## Paikallinen käyttö

Sivusto on tavallista HTML:ää, CSS:ää ja JavaScriptiä. Käännösvaihetta, sovelluspalvelinta tai tuotannon JavaScript-riippuvuuksia ei ole.

```sh
python3 -m http.server 8000
```

Avaa `http://localhost:8000/`. Suhteelliset polut tukevat sekä GitHub Pagesin projektipolkua että oman verkkotunnuksen juurta.

## Testit

Aineiston, arviointilogiikan ja vientien perustarkistukset toimivat Node.js:llä ilman pakettien asennusta:

```sh
node yritys/research/check.mjs
node yritys/research/check-industry.mjs
node yritys/research/check-exports.mjs
```

Selaintestit tarkistavat näppäimistökohdistuksen, näkymät, viennit, ulkoiset resurssipyynnöt ja automaattisesti havaittavat saavutettavuusvirheet. Kehitysriippuvuuksia ei ladata verkkosivuston käyttäjälle.

```sh
npm ci
npx playwright install chromium
npm test
npm run test:browser
```

Valmiiksi asennetun Chromiumin voi määrittää muuttujalla `CHROMIUM_EXECUTABLE`. Julkaisun manuaaliset tarkistukset ovat tiedostossa [TESTAUS.txt](TESTAUS.txt). Automaattitesti ei korvaa ruudunlukija- tai PDF-rakennetarkistusta. Vientien rajoitukset kuvataan [saavutettavuusselosteessa](saavutettavuus.html). Yritystyökalun XLSX-vienti sisältää nimetyt taulukot ilman yhdistettyjä soluja.

## Rakenne ja ylläpito

| Tiedostot | Sisältö |
| --- | --- |
| `index.html`, `style.css`, `assets/` | Yhteinen aloitussivu |
| `kunta/` | Kuntien näkymät, sovelluslogiikka ja toimenpideaineisto |
| `yritys/` | Yritysten näkymät, arviointimalli ja Excel-vienti |
| `shared/` | Yhteinen typografia, ylätunniste ja paluunavigointi |
| `saavutettavuus.html` | Yhteinen saavutettavuusseloste ja palautekanavat |
| `tests/` | Sivuston selaintestit ja testitulokset |
| `SAAVUTETTAVUUSARVIOINTI.md`, `TESTAUS.txt` | Tekninen itsearviointi ja testausohjeet |
| `CHANGELOG.md` | Muutoshistoria |
| `yritys/research/` | Yritystyökalun menetelmäkuvaus ja mallin testit |

[Saavutettavuusarviointi](SAAVUTETTAVUUSARVIOINTI.md) · [Testausohjeet](TESTAUS.txt) · [Julkaisuohje](GITHUB-JULKAISUOHJE.md) · [Ulkoasun ylläpito](docs/ULKOASU.md) · [Yritystyökalun menetelmä ja lähteet](yritys/research/LAHTEET-JA-RAKENNE.md)

## Palaute

[Anna palautetta työkalujen käytöstä Webropol-kyselyssä](https://link.webropolsurveys.com/S/7FD1600D7C5E4A76). Työkalujen vastaukset eivät siirry kyselyyn.

Ylläpidosta ja saavutettavuuspalautteesta vastaa Eetu Ahlberg, [eetu.ahlberg@pohjois-karjala.fi](mailto:eetu.ahlberg@pohjois-karjala.fi).

Toteutettu Pohjois-Karjalan maakuntaliiton **Ilmastovisio – Uutta kasvua ilmastotyöllä Pohjois-Karjalaan** -hankkeessa. Hanketta rahoitetaan Euroopan unionin oikeudenmukaisen siirtymän rahastosta (JTF).

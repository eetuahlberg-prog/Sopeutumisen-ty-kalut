# Yritysten sopeutumistyökalu

Yritysten työkalu on osa [Sopeutumisen työkalut](../README.md) -sivustoa. Sen avulla yritys voi arvioida toimintaansa vaikuttavia sää- ja ilmastoriippuvuuksia, fyysisiä ilmastoriskejä ja varautumisen nykytilaa sekä koota itselleen ensimmäiset varautumistoimet.

Työkalussa on toimialaan ja valittuihin riippuvuuksiin mukautuva arviointi. Se toimii alustavan riskienhallinnan ja keskustelun tukena, eikä korvaa yksityiskohtaista riskianalyysiä. Menetelmän lähdeperusta ja rajaukset kuvataan tiedostossa [LAHTEET-JA-RAKENNE.md](research/LAHTEET-JA-RAKENNE.md).

**Versio 1.2.3** · 14.12.2026 · [Muutosloki](../CHANGELOG.md)

Tutkimushakemiston `rakenne.json` on 11.9.2026 päivätty historiallinen aineistokuvaus, ei sovelluksen nykyinen tietolähde. Käytössä oleva aineisto on `data.js`.

## Toiminnot

- Yrityksen riippuvuuksien ja ilmastoon liittyvien häiriöiden arviointi.
- Nykyisten varautumistoimien ja kehittämistarpeiden tarkastelu.
- Ensitoimien, vastuiden ja aikataulujen kokoaminen toimintalistaksi.
- Toimintalistan vienti Excel- tai tekstitiedostoksi sekä tulostaminen PDF-muotoon selaimessa.
- Koko arvion tallentaminen tekstitiedostoksi ja esimerkkitilanteen kokeilu.

## Toteutus

- `index.html`: sovelluksen käyttöliittymän perusrakenne.
- `style.css`: ulkoasu sekä navigointi takaisin yhteiselle aloitussivulle.
- `app.js`: arvioinnin käyttöliittymä ja toimintalogiikka.
- `data.js`: kysymys- ja toimenpideaineisto.
- `export-xlsx.js`: Excel-tiedoston muodostaminen selaimessa.
- `assets/`: sovelluksessa käytettävät tunnukset ja kuvat.
- `research/`: lähdeperusta, aineistorakenne ja kehittäjän automaattiset tarkistukset.

Vastaukset säilyvät vain avoimen sivun muistissa. Tallenna toimintalista tai arvio ennen sivulta poistumista. Työkalu ei lähetä vastauksia palvelimelle.

## Kävijäseuranta ja tietosuoja

Työkalu käyttää aloitussivun ja toisen työkalun kanssa yhteistä Matomo-tunnusta **172**. Kävijäseuranta käynnistyy tiedostosta `../matomo.js`. Työkalu ei liitä arvioinnin vastauksia seurantakutsuihin. [Tietosuojaseloste](../tietosuoja.html) avautuu työkalusta uuteen välilehteen. [Matomon asetukset ja seurannan tarkistaminen](../README.md#matomo).

Yritysten työkalu julkaistaan yhteisen sivuston `yritys/`-hakemistossa. Katso [yhteinen ylläpito-ohje](../README.md#ylläpito).

## Yhteinen ylätunniste ja vastuuhuomautus

Työkalu kuuluu yhteiseen Sopeutumisen työkalut -sivustoon. Ylätunnisteen mitoitus ja vastuuhuomautuksen ulkoasu on määritelty tiedostossa `../shared/tool-header.css`. Verkkosivun alatunniste sisältää hankkeen rahoituslausekkeen ja vastuuhuomautuksen.

## Ulkoasu

Fonttiperhe on **Corbel** (varafontit Segoe UI ja Arial). Fonttikoot
tulevat yhteisestä `../shared/typography.css`-tiedostosta. Yritysten pääväri on sininen `#75C9DA` (RGB 117, 201, 218).
Erillinen `theme.css` sisältää sinisen käyttöliittymäteeman. Yläreunassa käytetään alkuperäisiä mustia Pohjois-Karjalan ja EU:n tunnuksia ilman erillisiä taustalaattoja.

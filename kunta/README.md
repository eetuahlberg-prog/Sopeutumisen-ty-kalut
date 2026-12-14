# Kuntien sopeutumistyökalu

Kuntien työkalu on osa [Sopeutumisen työkalut](../README.md) -sivustoa. Se auttaa tunnistamaan kunnan toimintaympäristöön liittyviä sopeutumistarpeita, tarkastelemaan toimenpide-ehdotuksia ja kokoamaan oman toimenpidesuunnitelman.

Työkalun sisältöpohjana ovat Pohjois-Karjalan ilmastonmuutokseen sopeutumisen tiekartta ja sen seutukuntaliite (2025). Kunnan tilanteen perusteella muodostuvat ehdotukset ovat valmistelun apuvälineitä: toteutuksen tarkoituksenmukaisuus arvioidaan kunnassa erikseen.

**Versio 2.1.3** · 14.12.2026 · [Muutosloki](../CHANGELOG.md)

## Toiminnot

- Kunnan tilanteen arviointi ja esimerkkikunnan kokeilu.
- Soveltuvien sopeutumistoimien tarkastelu perusteluineen ja lähteineen.
- Oman toimenpidesuunnitelman kokoaminen ja muokkaaminen.
- Suunnitelman vienti TXT- ja CSV-tiedostoksi sekä tulostaminen PDF-muotoon selaimessa.

## Toteutus

- `index.html`: sovelluksen käyttöliittymän perusrakenne.
- `style.css`: ulkoasu sekä navigointi takaisin yhteiselle aloitussivulle.
- `app.js`: käyttöliittymän toiminta ja toimenpiteiden kohdentaminen.
- `data.js`: kysymys- ja toimenpideaineisto.
- `assets/`: sovelluksessa käytettävät tunnukset ja kuvat.

Vastaukset säilyvät vain avoimen sivun muistissa. Tallenna suunnitelma ennen sivulta poistumista. Työkalu ei lähetä vastauksia palvelimelle.

## Kävijäseuranta ja tietosuoja

Työkalu käyttää aloitussivun ja toisen työkalun kanssa yhteistä Matomo-tunnusta **172**. Kävijäseuranta käynnistyy tiedostosta `../matomo.js`. Työkalu ei liitä arvioinnin vastauksia seurantakutsuihin. [Tietosuojaseloste](../tietosuoja.html) avautuu työkalusta uuteen välilehteen. [Matomon asetukset ja seurannan tarkistaminen](../README.md#matomo).

Kuntien työkalu julkaistaan yhteisen sivuston `kunta/`-hakemistossa. Katso [yhteinen ylläpito-ohje](../README.md#ylläpito).

## Yhteinen ylätunniste ja vastuuhuomautus

Työkalu kuuluu yhteiseen Sopeutumisen työkalut -sivustoon. Ylätunnisteen mitoitus ja vastuuhuomautuksen ulkoasu on määritelty tiedostossa `../shared/tool-header.css`. Verkkosivun alatunniste sisältää hankkeen rahoituslausekkeen ja vastuuhuomautuksen.

## Ulkoasu

Fonttiperhe on **Corbel** (varafontit Segoe UI ja Arial). Fonttikoot
tulevat yhteisestä `../shared/typography.css`-tiedostosta. Kuntien pääväri on punainen `#E4003A`.

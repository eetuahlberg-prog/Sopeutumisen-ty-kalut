# Sopeutumisen työkalut

Pohjois-Karjalan maakuntaliiton Ilmastovisio-hankkeen verkkotyökalut kuntien ja yritysten ilmastonmuutokseen sopeutumisen tueksi.

**[Avaa työkalut](https://sopeutuminen.pohjois-karjala.fi/)**

[Kuntien työkalu](https://sopeutuminen.pohjois-karjala.fi/kunta/) · [Yritysten työkalu](https://sopeutuminen.pohjois-karjala.fi/yritys/) · [Tietosuojaseloste](https://sopeutuminen.pohjois-karjala.fi/tietosuoja.html)

| Työkalu | Käyttö | Viennit |
| --- | --- | --- |
| [Kuntien sopeutuminen (2.1.3)](kunta/) | Kunnan tilanteen kartoitus, 65 toimenpiteen pankki ja oman suunnitelman kokoaminen. Pohjana maakunnan sopeutumisen tiekartta ja seutukuntaliite (2025). | TXT, CSV ja selaimen tulostus / PDF |
| [Yrityksen ilmastoriskit (1.2.3)](yritys/) | Toiminnan riippuvuudet, 18 arviointikysymystä ja enintään kolmen ensitoimen lista. | XLSX, TXT ja selaimen tulostus / PDF |

Kummassakin työkalussa on kuvitteellinen esimerkki. Ehdotukset tukevat valmistelua eivätkä korvaa kohdekohtaista riskien arviointia. Yritystyökalu ei laske riskien todennäköisyyksiä tai päästöjä.

## Vastaukset ja tietosuoja

Vastaukset säilyvät vain avoimella sivulla. Palvelu ei vaadi kirjautumista eikä tallenna arviota palvelimelle tai selaimen pysyvään muistiin. Tallenna tulos ennen sivun päivittämistä tai sulkemista. Vientitiedostoa ei voi tuoda takaisin jatkomuokkausta varten.

[Tietosuojaseloste](tietosuoja.html) kertoo työkalujen vastauksista, kävijäseurannasta, GitHub Pagesista ja Webropol-kyselystä. Se täydentää [maakuntaliiton tietosuojatietoja](https://www.pohjois-karjala.fi/tietosuoja/). Molemmissa työkaluissa selosteet avautuvat uuteen välilehteen, jotta työ pysyy auki.

## Matomo

Aloitussivu, kuntien työkalu ja yritysten työkalu käyttävät yhteistä Matomo-tunnusta **172**. Sivut erottuvat tilastoissa osoitteidensa perusteella. Työkalun sisäisen vaiheen vaihto ei lähetä uutta sivukatselua.

| Asetus | Arvo |
| --- | --- |
| Yhteinen käynnistystiedosto | [matomo.js](matomo.js) |
| Meitan seurantakirjasto | `https://analytics.meitadev.fi/matomo.js` |
| Seurantapyyntöjen osoite | `https://analytics.meitadev.fi/matomo.php` |
| Seuranta | Sivukatselu sekä Matomon tunnistamat ulkoiset linkit ja tiedostolataukset |
| Seurannan ulkopuolella | Tietosuoja- ja saavutettavuusselosteet |

Työkalut eivät liitä vastauksia, vapaita kirjauksia tai raporttien sisältöä seurantakutsuihin. Kävijätilastoista ei voi päätellä tehtyjen arviointien määrää. Työkalut toimivat myös silloin, kun selain estää analytiikan.

Pääsivujen sisältöturvakäytäntö (CSP) sallii ulkoiset komentosarjat, kuvat ja seurantayhteydet vain Meitan analytiikkapalvelimelle. Fontit tulevat käyttäjän laitteelta.

**Ennen julkaisua** varmista Meitan ja maakuntaliiton kanssa evästeasetukset, IP-osoitteiden käsittely, käsittelyperusteet ja säilytysajat. Tarkista, että selosteet kattavat käytössä olevat asetukset. Seurantakoodi käynnistyy sivun latautuessa. Jos suostumus tarvitaan, kytke lataus suostumuksenhallintaan ennen käyttöönottoa.

**Julkaisun jälkeen** tarkista, että sivuston juuresta löytyvät `index.html`, `matomo.js` ja `tietosuoja.html`. Tarkista, että linkki selosteeseen näkyy kaikilla kolmella sivulla. Sallitun seurannan aikana selaimen verkkonäkymässä Matomon `matomo.php`-pyynnön sivustotunnuksen tulee olla `idsite=172`. Vahvista käynti myös Matomon raporteista.

## Paikallinen käyttö

Sivusto toimii staattisena ilman käännösvaihetta. Käynnistä paikallinen esikatselu projektin juuressa. Estä esikatselussa pyynnöt osoitteeseen `analytics.meitadev.fi`, jotta omat kokeilusi eivät kerrytä kävijätilastoa. Automaattinen selaintesti tekee tämän itse.

```sh
python3 -m http.server 8000
```

Avaa `http://localhost:8000/`. Suhteelliset polut tukevat sekä GitHub Pagesin projektipolkua että oman verkkotunnuksen juurta.

## Ylläpito

Säilytä nykyinen `CNAME` ja hakemistorakenne. Yhteiset tiedostot `matomo.js` ja `tietosuoja.html` sijaitsevat aloitussivun `index.html`-tiedoston vieressä. Molemmilla työkaluilla on lisäksi oma `index.html`, `app.js` ja `data.js` omassa kansiossaan.

[Muutosloki](CHANGELOG.md) · [Saavutettavuusseloste](saavutettavuus.html) · [Tietosuojaseloste](tietosuoja.html)

## Palaute

[Anna palautetta työkalujen käytöstä Webropol-kyselyssä](https://link.webropolsurveys.com/S/7FD1600D7C5E4A76). Työkalujen vastaukset eivät siirry kyselyyn.

Ylläpidosta ja saavutettavuuspalautteesta vastaa Eetu Ahlberg, [eetu.ahlberg@pohjois-karjala.fi](mailto:eetu.ahlberg@pohjois-karjala.fi).

Toteutettu Pohjois-Karjalan maakuntaliiton **Ilmastovisio – Uutta kasvua ilmastotyöllä Pohjois-Karjalaan** -hankkeessa. Hanketta rahoitetaan Euroopan unionin oikeudenmukaisen siirtymän rahastosta (JTF).

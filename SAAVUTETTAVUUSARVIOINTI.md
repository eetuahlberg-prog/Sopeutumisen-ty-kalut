# Sopeutumisen työkalut – tekninen saavutettavuuden itsearviointi

**Päivä:** 11.12.2026  
**Palveluntarjoaja:** Pohjois-Karjalan maakuntaliitto, Ilmastovisio-hanke.  
**Arviointikohde:** yhteinen aloitussivu, kuntien sopeutuminen 2.1.1, yrityksen ilmastoriskit 1.2.1 ja saavutettavuusseloste.  
**Tila:** tekninen itsearviointi ja korjausten uusintatestaus; ei ulkopuolinen auditointi tai täydellinen WCAG-/EN 301 549 -todistus.

## 1. Menetelmä ja rajaus

Aineisto koottiin käyttäjän toimittamista tiedostoista oikeisiin hakemistoihin. Aiemman korjausversion raportti ja 32 axe-core-tarkistuksen tulokset säilytetään erillisenä historiallisena näyttönä. Testejä ei lueta uuden version uusintatesteiksi.

- Aiempi korjauscommit a1a2f0aaf8420c2b5ae689cda9393d91a769cf6d: Chromium 158 / axe-core 4.14.1; 16 näkymää × 2 leveyttä (1440 ja 320 px), 32/32 ilman havaittuja axe-virheitä tai sivun vaakavieritystä. Mukana avattu kunnan lähdetaulukko. Raportti: JULKAISUTARKISTUS.md.
- Tässä työssä Node.js 22.16.0: kaikki kolme olemassa olevaa testiskriptiä läpäisty korjausten jälkeen. 18 kysymystä, 26 yritystoimea, toimialavaihto, omien valintojen säilytys, vientien tekstisyötteet. Kunnan 65 toimenpidettä ja arviointilogiikka säilytetty.
- Chromium 144.0.7559.96 / Python Playwright: 32 näkymä- ja leveyspistettä, lisäksi samat näkymät WCAG-tekstiväleillä ja 200 % CSS-perustekstikoolla. Tarkistettiin koko sivun leveys, näkyvät kuvat ja päällekkäiset ID:t. Näppäimistön ydintoiminnot testattu. Näkymätiedot tallennettu JSON-muodossa.
- Todellisen HTTP- ja tiedosto-osoitteen avaaminen estyi (ERR_BLOCKED_BY_ADMINISTRATOR). Testaus tehtiin selaimen dokumenttiin ladatulla HTML-versiolla, jossa paikalliset tyylit, skriptit ja kuvat sisällytettiin suoraan. Testisovituksessa CSP poistettiin ja history.replaceState korvattiin tyhjällä funktiolla; tuotantokoodin CSP ja osoitelogiikka säilyivät. Linkkien reititystä, HTTP-latausta, CSP:tä, todellista selainzoomia tai GitHub Pages -julkaisua ei siis testattu uudelleen. Axe-core ei ollut saatavilla, ja npm-rekisterin DNS-yhteys epäonnistui.
- Chromiumin saavutettavuuspuu kuudesta näkymästä: kentät, painikkeet, otsikot, taulukon otsikot ja statusalueiden ominaisuudet. Puun tarkistus ei korvaa ruudunlukijaa.
- PDF ja XLSX muodostettiin synteettisistä esimerkeistä. PDF:t olivat tagitettuja, kunta 4 sivua, yritys 1 sivu; omat kirjaukset ja vastuuhuomautus olivat mukana, ensimmäiset sivut tarkastettiin kuvina. Popplerin rakennetarkastus ilmoitti Strong-elementtejä koskevia virheitä. Ei PDF/UA-tarkastusta. Excel-testissä yksi nimetty välilehti, 19 yhdistettyä aluetta, ei varsinaisia ohjelmallisia taulukoita, ei kaavasoluja, EU-kuvalla tekstivastine. Excelin ja PDF:n käyttökokemus apuvälineillä edelleen avoin.

## 2. Korjaukset ja uusintatestit

| Kohde | Havainto | Korjaus ja tulos |
|---|---|---|
| 1.4.12 Aloitussivun tekstivälit | 320 px näkymä levisi 338 px:iin. | Tekstin rivitys, joustavat kortit ja logojen asettelu; 320 px uusintatestissä. |
| 1.4.4 Tekstin suurentaminen | 320 px + 200 % perustekstikoko: aloitussivu 533 px, kuntien lähteet 365 px ja käyttöohje 386 px, yrityksen esimerkkivaiheet 329 px. | Joustavat ruudukot ja tekstit, lähdetekstien ja raportin rivitys. Kaikki 32 näkymää uusintatestissä näyttöleveyden sisällä. |
| 1.4.3 Taustakuvan teksti | Taustakuva voi vaalentua gradientin oikealla reunalla; kontrastin turvamarginaali pieni. | Oikean reunan tumma kerros 54 % → 70 %. Konservatiivinen vaalein sekoitus valkoisen kuvan kanssa noin #535C58, tekstin #F6F7F4 kontrasti 6,42:1. |
| 1.4.11 Yrityksen aktiivinen vaihe ja pääpainike | Sininen #75C9DA vaalealla #F5F5F5-taustalla 1,73:1. | Tumma sininen #12556B vaiheviivaan ja painikkeen reunaan; kontrasti vaaleaan taustaan 7,59:1. Brändin sininen täyttö säilyy. |
| 1.3.1 Excel-vienti | Visuaaliset sarakeotsikot, mutta ei varsinaista Excel-taulukkomäärittelyä. Yhdistetyt solut. | Vientikoodi säilytettiin ennallaan. Tunnettu rakennerajoitus selosteeseen; HTML- ja TXT-vaihtoehdot. Tämä havainto korjattu myöhemmässä vientipäivityksessä, ks. täydennys. |
| 1.3.1–1.3.2 PDF-vienti | Selaimen tagitetuissa testitulosteissa rakennevaroituksia; todellinen lukujärjestys avoin. | Ensimmäisen testikierroksen tulos; tulostuslogiikkaa korjattu täydennyksessä. Vaihtoehto HTML/TXT. |
| Dokumentaatio | Selosteluonnos ja vanha demoterminologia. | Seloste päivitettiin itsearvioinnin mukaiseksi, Traficomin yhteystiedot ja palautekanava; README ja testiraportti päivitetty. Kuntien versionumero 2.1.1 ja yritysten 1.2.1. |

## 3. WCAG 2.1 A/AA – kriteerikohtainen matriisi

Matriisissa on 50 A/AA-kriteeriä, joista Suomen digipalvelulain velvoittamia on Traficomin mukaan 49 (suorien lähetysten tekstitys 1.2.4 ei kuulu velvoitteeseen). **OK otannassa** ei tarkoita koko palvelun vaatimustenmukaisuutta. **Avoin** tarkoittaa, ettei riittävää näyttöä ole. **Ei sovellu otannassa** tarkoittaa, ettei kyseistä sisältöä/toimintoa havaittu. PDF- ja Excel-asiakirjojen arviointi on erillinen ja osittainen.

| Kriteeri | Taso | Tila | Perustelu / jatkotarkistus |
|---|---|---|---|
| 1.1.1 Ei-tekstuaalinen sisältö | A | OK otannassa | Logojen tekstivastineet, koristeelliset SVG-kuvakkeet piilotettu apuvälineiltä; metsäkuva on taustakoriste. PDF ja XLSX erikseen. |
| 1.2.1 Pelkkä audio tai video | A | Ei sovellu otannassa | Ei ääni- tai videosisältöä. |
| 1.2.2 Tekstitys (tallennettu) | A | Ei sovellu otannassa | Ei tallennettuja videoita. |
| 1.2.3 Kuvailutulkkaus tai mediavastine | A | Ei sovellu otannassa | Ei tallennettua audiovisuaalista sisältöä. |
| 1.2.4 Tekstitys (suora lähetys) | AA | Ei sovellu otannassa | Ei suoria lähetyksiä; kriteeri ei ole digipalvelulain velvoittama. |
| 1.2.5 Kuvailutulkkaus (tallennettu) | AA | Ei sovellu otannassa | Ei tallennettuja videoita. |
| 1.3.1 Informaatio ja suhteet | A | Puute / avoin | HTML: fieldset/legend, nimetyt kentät ja lähdetaulukon th-otsikot; AX-otannassa nimitiedot ja taulukko-otsikot. Excel-viennin taulukkorakenne korjattu (ks. täydennys). PDF:ssä havaittiin edelleen selaimen rakennetunnisteiden rajoituksia. |
| 1.3.2 Merkitykseen vaikuttava järjestys | A | Avoin | DOM-järjestys otannassa; ruudunlukijan todellinen lukujärjestys, PDF ja Excel varmistamatta. |
| 1.3.3 Aistinvaraiset ominaispiirteet | A | OK otannassa | Vastaukset ja työvaiheet nimetty tekstinä. |
| 1.3.4 Näytön suunta | AA | OK otannassa | Ei suuntalukitusta; 320 ja 1440 px testattu. Todellinen laite avoin. |
| 1.3.5 Syötteen tarkoitus | AA | Ei sovellu otannassa | Yrityksen nimi ja suunnitelman vastuut eivät ole käyttäjän henkilökohtaisia yhteystietokenttiä. |
| 1.4.1 Värien käyttö | A | OK otannassa | Valinnoissa natiivi tila tai näkyvä valintamerkki sekä tilaa kuvaavat tekstit. Aktiivisella vaiheella myös alleviivaus. |
| 1.4.2 Audion kontrollointi | A | Ei sovellu otannassa | Ei automaattista ääntä. |
| 1.4.3 Kontrasti (minimi) | AA | Korjattu, otanta | Aiempi axe ei löytänyt tekstikontrastivirheitä. Aloitussivun taustakuvan tummennusta vahvistettiin; kunnan valkoinen/punainen 4,82:1. Kaikkia tiloja ei mitattu uudelleen. |
| 1.4.4 Tekstin koon muuttaminen | AA | Korjattu, otanta | 200 % perustekstikoko CSS:llä, 32/32 ilman vaakavieritystä; oikea selainzoom sekä sisältöjen leikkautumisen manuaalitarkistus avoinna. |
| 1.4.5 Tekstiä esittävät kuvat | AA | OK otannassa | Logot ovat tunnuksia; muu käyttöliittymä HTML-tekstiä. |
| 1.4.10 Responsiivisuus | AA | Korjattu, otanta | 32/32 näkymää 320/1440 px ilman koko sivun vaakavieritystä. Lähdetaulukolla oma vieritysalue. Aito 400 % zoom ja laitetesti avoin. |
| 1.4.11 Ei-tekstimuotoisen sisällön kontrasti | AA | Korjattu, otanta | Yrityksen pääpainikkeelle ja aktiiviselle vaiheelle tumma #12556B-reunus; kontrasti vaaleaan #F5F5F5-taustaan 7,59:1. Muut tilat ja pakotetut värit tarkistettava. |
| 1.4.12 Tekstin muotoilun muutokset | AA | Korjattu, otanta | Riviväli 1,5, kirjainväli 0,12 em, sanaväli 0,16 em, kappaleväli 2 em; 32/32 otannassa ei vaakavieritystä. Aloitussivun aiempi 338 px ylivuoto 320 px:ssä korjattu. Sisällön mahdollinen muu leikkautuminen tarkistettava. |
| 1.4.13 Sisältö osoitettaessa tai kohdistettaessa | AA | Avoin | Ei havaittu erillisiä hover-ponnahdusikkunoita. Kaikkia hover/focus-tiloja ei testattu. |
| 2.1.1 Näppäimistö | A | OK otannassa | Keskeisiä näppäimistöpolkuja testattu: ohituslinkki, radio, nuolinäppäimet, valinta, vaiheet, oletusriippuvuuksien palautus. Kaikki toiminnot ja tiedostovienti ruudunlukijalla avoimia. |
| 2.1.2 Ei näppäimistöansaa | A | Avoin | Testatuissa poluissa ei ansaa; vahvistusdialogien peruutus ja lähdetaulukosta poistuminen tarkistettava. |
| 2.1.4 Yhden merkin pikanäppäimet | A | Ei sovellu otannassa | Ei yhden merkin pikanäppäimiä. |
| 2.2.1 Säädettävä ajoitus | A | Avoin | Ei ajastettua arviointitehtävää; toast-viesti katoaa 6 s jälkeen, live-alueen teksti säilyy seuraavaan ilmoitukseen. Tarkista tiedon havaittavuus. |
| 2.2.2 Keskeytä, pysäytä, piilota | A | Ei sovellu otannassa | Ei pitkäkestoista automaattisesti liikkuvaa sisältöä. |
| 2.3.1 Kolme välähdystä tai alle | A | OK otannassa | Ei havaittu vilkkuvaa sisältöä. |
| 2.4.1 Ohita lohkot | A | OK otannassa | Aloitussivun ohituslinkki toimii; molempien työkalujen ohituslinkit lähdekoodissa. |
| 2.4.2 Sivuotsikot | A | OK otannassa | Sivuotsikot ja dynaamiset näkymäotsikot ovat kuvaavia. |
| 2.4.3 Kohdistusjärjestys | A | OK otannassa | Työvaiheen vaihto kohdistaa otsikkoon; radio- ja riippuvuusvalinta säilyttää kohdistuksen. Oletusten palautus kohdistaa toimialaan. Muut poisto- ja peruutustilat avoinna. |
| 2.4.4 Linkin tarkoitus (kontekstissa) | A | OK otannassa | Päälinkit, lähdeviitteet ja palautelinkit ovat kontekstissaan nimettyjä; PDF-linkeissä ilmoitetaan uusi välilehti. |
| 2.4.5 Useita tapoja | AA | Avoin | Yhteinen aloitussivu, työvaihenavigointi ja paluulinkit; muiden kuin prosessin vaiheiden useat löytämistavat arvioitava. |
| 2.4.6 Otsikot ja nimilaput | AA | OK otannassa | AX-otannassa nimettyjä kenttiä, ryhmiä, otsikoita ja painikkeita. Samannimisten kenttien asiayhteys tarkistettava ruudunlukijalla. |
| 2.4.7 Näkyvä kohdistus | AA | OK otannassa | Kohdistus CSS:ssä; kohdistussiirrot testattu. Kaikkien tilojen näkyvyys ja pakotetut värit avoin. |
| 2.5.1 Osoitineleet | A | OK otannassa | Natiivit kentät ja painikkeet; ei vaadittuja monipiste-eleitä. |
| 2.5.2 Osoittimen peruutus | A | Avoin | Natiivit click-toiminnot; kosketuksen peruutusta ei kokeiltu. |
| 2.5.3 Nimilappu nimessä | A | OK otannassa | Näkyvät nimet sisältyvät AX-otannan ohjainten nimiin. |
| 2.5.4 Liikkeen aktivointi | A | Ei sovellu otannassa | Ei laitteen liiketunnistimella käytettäviä toimintoja. |
| 3.1.1 Sivun kieli | A | OK otannassa | Kaikkien neljän HTML-sivun lang=fi. |
| 3.1.2 Osien kieli | AA | OK otannassa | Pääsisältö suomeksi; ei havaittu pitkiä vieraskielisiä katkelmia. |
| 3.2.1 Kohdistettaessa | A | OK otannassa | Pelkkä kohdistaminen ei vaihtanut työvaihetta testatuissa poluissa. |
| 3.2.2 Syöte | A | Avoin | Toimiala muuttaa riippuvuuksia, rajaus ja vastaukset sisältöä; ohje kertoo muutoksista. Kaikkien dynaamisten muutosten ennakoitavuus tarkistettava. |
| 3.2.3 Johdonmukainen navigointi | AA | OK otannassa | Yhteinen paluunavigointi, samat työvaihepainikkeet näkymästä toiseen. |
| 3.2.4 Johdonmukainen merkitseminen | AA | OK otannassa | Ohjainten ja vientien nimitykset johdonmukaisia otannassa. |
| 3.3.1 Virheen tunnistaminen | A | Avoin | Arvioinnissa avoimet vastaukset sallitaan; mahdolliset vienti- ja kopiointivirheet sekä vahvistusten tilanteet tarkistettava. |
| 3.3.2 Nimilaput tai ohjeet | A | OK otannassa | Kenttien nimilaput, valintaryhmien legendat ja ohjeet. |
| 3.3.3 Virheen korjausehdotus | AA | Avoin | Ohjeet kertovat vaihtoehdoista ja täydennettävistä kentistä; varsinaisten virhetilanteiden testaus rajallinen. |
| 3.3.4 Virheiden ennaltaehkäisy | AA | OK otannassa | Esimerkin vaihtoon, poistoon ja yritysarvion tyhjennykseen käytetään vahvistusta; käyttäjä voi muokata arvioita ennen vientiä. Ei oikeus- tai taloustransaktiota. |
| 4.1.1 Jäsentäminen | A | OK otannassa | 32/32 selaintarkistuksessa ei havaittu päällekkäisiä ID-tunnisteita. Kriteerin nykyinen huomautus: vanhentunut HTML/XML-sisällöissä. |
| 4.1.2 Nimi, rooli, arvo | A | OK otannassa | Kuuden näkymän AX-otannassa painikkeet, tekstikentät, radiot, valintaruudut ja valikot nimettyjä. Valintojen tilat ja taulukko-otsikot välittyvät selaimen puuhun. |
| 4.1.3 Tilasta kertovat viestit | AA | OK otannassa | Molemmilla työkaluilla statusalue, live=polite ja atomic=true vahvistettu AX-puusta; ruudunlukijan ääneen ilmoittaminen avoin. |

## 4. Avoimet tarkistukset ja saavutettavuusseloste

- Varmista julkaisuympäristössä Edge/NVDA tai Windowsin Lukija sekä mahdollisuuksien mukaan VoiceOver/Safari, Firefox, puhelin, 200 %/400 % selainzoom, pakotetut värit ja koko työnkulku näppäimistöllä. Testaa erikseen kenttien nimet, tilaviestit, muuttuvat kysymykset ja fokus. Tarkista myös lähdetaulukon vieritys ja vahvistusdialogien peruutus.
- Aja päivitetty npm run test:browser omassa ympäristössä ja täydennä automaattitesti manuaalisesti. Aiempi axe-raportti ei osoita viimeisimmän version axe-tulosta.
- Tarkista tiedostovientien saavutettavuus (EN 301 549, luku 10), mahdollinen sisällöntuotantotyökalun arviointi (11.8) sekä tuki ja dokumentaatio (luku 12). Uuden Excel-tiedoston helppokäyttöisyystarkistus Office-ohjelmassa ja eri selaimilla tuotettujen PDF-tiedostojen lukujärjestys ovat avoimia. Ulkoisia lähde-PDF:iä ei arvioitu.
- Julkiseen HTML-selosteeseen merkitään osittainen vaatimustenmukaisuus, koska PDF-tulosteen rakenteessa on edelleen rajoituksia. Muut epävarmat kohdat merkitään arvioinnin rajauksiksi eikä keksityiksi rikkomuksiksi. Palveluntarjoajan tulee vahvistaa arvio ja päivittää seloste, kun uutta näyttöä saadaan. Palautekanava on Eetu Ahlberg, eetu.ahlberg@pohjois-karjala.fi.

## 5. Säilytetty toiminnallisuus

Ensimmäisessä korjauskierroksessa kuntien ja yritysten app.js, yritysten Excel-kirjoitin, kysymykset, toimenpiteet, lähdekytkennät ja menetelmälogiikka säilyivät toimitetun korjausversion mukaisina. Vientien jatkokorjaukset kuvataan alla. data.js-tiedostoissa muuttui vain versiotunnus. Tutkimushakemiston rakenne.json on historiallinen snapshot, jota sovellus ei lataa. Toimitetut WebP-kuvat muunnettiin lähdekoodin edellyttämiin PNG- ja JPG-nimiin paikallista koostamista varten; alkuperäisten GitHub-kuvien tavutason identtisyyttä ei voida osoittaa. Logojen sommittelua tai värejä ei tarkoituksella muutettu. Päivityspaketissa ei ole korvaavia kuvatiedostoja, jotta repositorion alkuperäiset tunnukset voidaan säilyttää.

## Lähteet

- [Traficom: WCAG 2.1 – lain vaatimukset](https://www.saavutettavuusvaatimukset.fi/fi/wcag-21-lain-vaatimukset).
- [Traficom: Saavutettavuusselosteen laatiminen](https://www.saavutettavuusvaatimukset.fi/fi/saavutettavuus-selosteen-laatiminen) ja [valvontaviranomaisen yhteystiedot](https://www.saavutettavuusvaatimukset.fi/fi/tayta-saavutettavuusseloste).
- [W3C: WCAG 2.1](https://www.w3.org/TR/WCAG21/).
- Toimitettu aiempi JULKAISUTARKISTUS.md, testitulokset.json, lähdekoodit sekä tässä työssä tuotettu Chromium- ja AX-otanta.

## Täydennys 11.12.2026 – vientien korjaus ja käyttäjän manuaalitestit

Palvelun ylläpitäjä ilmoitti 11.12.2026 tehneensä hänelle annetut manuaaliset tarkistukset hyväksytysti. Käytettyjen laitteiden, selainversioiden ja apuvälineiden tarkkoja tietoja ei toimitettu. Ilmoitus koskee ennen tätä vientikorjausta testattua versiota; sitä ei tulkita uuden vientikoodin apuvälinetestiksi.

- Excel: poistettu kaikki soluyhdistelmät; vaikutukset ja ensitoimet muodostavat nimetyt OOXML-taulukot sarakeotsikoineen ja suodattimineen. Testivientiin muodostui kaksi taulukkoa ja nolla yhdistettyä solua. Paketti avautui openpyxl:llä; kaavamainen käyttäjäsyöte säilyi tekstinä, ei kaavasoluja, EU-kuvan tekstivastine säilyi. Regressiotestit kattavat myös tyhjän ja yhden taulukon tilanteen. Office-ohjelman ruudunlukijatestausta ei tehty uudelle tiedostolle.
- PDF: yritystulosteen otsikkotasot korjattu H1/H2-tasoiksi, visuaaliset lihavoinnit toteutettu vain tulosteessa ilman aiempia Strong-rakennevaroituksia ja yrityksen avoimien kohtien lista tulostuu yhdessä palstassa. Chromium 144:n kahdessa testitulosteessa (4 ja 1 sivua) oli rakennetunnisteet, suomen kieli ja H1-otsikko. Popplerin `pdfinfo -struct` ei antanut varoituksia. Kaikki viisi sivua tarkastettiin kuvina; oma kirjaus ja vastuuhuomautus olivat mukana.
- Jäljelle jäävä PDF-rajaus: kuntatulosteen termi–selite-rakenne ei välity erillisinä rakennetunnisteina, ja yritystulosteen luettelokohtien sisältö on merkitty yleisillä NonStruct-tunnisteilla. HTML-lähde sisältää semanttiset elementit. Selaimen PDF-muunnoksen lopputulosta, todellista lukujärjestystä ja PDF/UA-vaatimustenmukaisuutta ei ole kattavasti vahvistettu. HTML ja TXT ovat vaihtoehtoiset käyttötavat. Kriteeri 1.3.1 jää tältä osin osittain avoimeksi / puutteelliseksi.
- Kaikki kolme Node.js-testiskriptiä läpäistiin vientikorjausten jälkeen. Varsinaisen käyttöliittymän arviointilogiikkaa ei muutettu. Uutta axe-core-testiä ei ollut mahdollista ajaa aiemmin dokumentoidun ympäristörajoituksen vuoksi.

Versiotunnukset säilytetään (kunta 2.1.1, yritys 1.2.1), koska kyse on ennen julkaisua tehdystä viimeistelystä. Julkaisua ei ole tässä työssä tehty.

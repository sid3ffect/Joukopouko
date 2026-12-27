# Repa – Reaaliaikainen joukkoliikenne (10 kaupunkia + VR-junat)

Kevyt, 100 % staattinen PWA-verkkosovellus **10 suomalaisen kaupungin** joukkoliikenteen (**Lappeenranta, Lahti, Jyväskylä, Tampere, Oulu, Kuopio, Joensuu, Kouvola, Kotka, Mikkeli**) sekä **VR-junien** reaaliaikaiseen seurantaan ja ovelta ovelle -reittihakuun.

Toimii suoraan **GitHub Pagesissa** osoitteessa **https://sid3ffect.github.io/repa/** ilman omaa taustapalvelinta.

## Keskeiset ominaisuudet

- **10 kaupunkia + VR-junat:** Kaupungin vaihto suoraan yläpalkista tai valikosta (tallentuu laitteelle) sekä **VR-junat kartalla** -valinta.
- **Reaaliaikainen kartta & 3D-seuranta:** Selain yhdistää suoraan Digitransitin avoimeen MQTT-palvelimeen (`wss://mqtt.digitransit.fi`) ja purkaa GTFS-RT Protobuf -sijaintiviestit selaimessa. **`3D-seuranta`** näyttää ajossa olevan bussin, ratikan tai VR-junan 3D-vokselimallina oikealla reittiviivalla 3D-rakennusten keskellä (mukana suora **Street View** -linkki).
- **Ovelta ovelle -reittihaku & live-vaihdot:** Hakee kävely- ja vaihtoyhteydet osoitteiden, kohteiden ja pysäkkien välillä valitulle päivälle ja kellonajalle (Digitransit Geocoding + `planConnection`), piirtää reitin kartalle ja tarkistaa reaaliaikaiset vaihtomarginaalit.
- **Suosikkilinjat & omat osoitteet:** **`Omat suosikkilinjat`** näyttää kartalla kerralla vain omat tähditetyt arkilinjat, ja jokaiselle linjalle voi tallentaa pikakohteita (esim. Koti, Työ, Koulu) lähimmän pysäkin saapumisajalla.
- **"Ehditkö pysäkille?" -kävelyarvio:** Paikannus päällä pysäkkikortti laskee kävelyajan pysäkille, piirtää katkoviivan kartalle ja kertoo suoraan ehditkö seuraavaan vuoroon.
- **Lähtö- ja jäämismuistutukset + Matkatila:** Pysäkkikortista voi asettaa lähtömuistutuksen ja bussikortin pysäkkiaikajanasta pysäkkikohtaisen jäämismuistutuksen (ääni + tärinä + *Screen Wake Lock*). **`Aloita matka`** avaa häiriöttömän **Matkatilan** ja **`Jaa`** jakaa vuoron live-linkin.
- **Liikennetiedotteet:** Hakee reaaliaikaiset Digitransit v2 -häiriö- ja poikkeustiedotteet valitulle kaupungille (ja VR-junille) linja- ja pysäkkikohtaisesti.
- **Pysäkkinäyttö-tila:** Pysäkkikortista (tai osoitteella `#<kaupunki>/taulu/<stopId>`) avautuu tumma, suuritekstinen ja automaattisesti päivittyvä pysäkkiaikataulunäyttö.
- **Esteettömyys, polkupyörät & täyttöaste:** GTFS-datan esteettömyys- ja pyörätiedot sekä GTFS-RT `occupancy_status` näytetään linjalistassa ja ajoneuvokorteissa.
- **Vaalea & tumma teema:** Pohjoismainen Saaristo-ulkoasu (vaalea, tumma ja järjestelmäteema), tummassa tilassa korostetut katunimet.

## Paikallinen käyttö

```bash
npm install
npm run build
npm start
```

Avaa selaimessa `http://localhost:3000`.

## Julkaisu GitHub Pagesiin

GitHub Actions (`.github/workflows/deploy.yml`) rakentaa ja julkaisee sovelluksen automaattisesti GitHub Pagesiin jokaisella pushilla ja päivittää aikataulupaketit kerran viikossa.

1. Avaa GitHub-repossa **Settings → Pages → Build and deployment → Source** ja valitse **GitHub Actions**.
2. Sivusto julkaistaan osoitteeseen **https://sid3ffect.github.io/repa/** — puhelimella voit lisätä sen kotinäytölle (*Lisää Koti-valikkoon* / *Asenna sovellus*) PWA-sovellukseksi.

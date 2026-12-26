# Jouko – Reaaliaikainen joukkoliikenneseuranta (10 kaupunkia + VR-junat)

Kevyt, 100 % staattinen PWA-verkkosovellus **10 suomalaisen kaupungin** joukkoliikenteen (**Lappeenranta, Lahti, Jyväskylä, Tampere, Oulu, Kuopio, Joensuu, Kouvola, Kotka, Mikkeli**) sekä **VR-junien** reaaliaikaiseen GPS-seurantaan. Toimii suoraan **GitHub Pagesissa** (ja Cloudflare Pagesissa) ilman omaa taustapalvelinta tai API-avaimia.

## Keskeiset ominaisuudet

- **10 kaupunkia + VR-junat:** Vasemman yläkulman `☰`-valikosta voi vaihtaa kaupunkia (tallentuu laitteen `localStorage`-muistiin) ja kytkeä päälle **🚆 Näytä VR-junat kartalla** -kerroksen.
- **Live-GPS & suosikkilinjat:** Selain yhdistää suoraan Digitransitin avoimeen MQTT-palvelimeen (`wss://mqtt.digitransit.fi`) ja purkaa GTFS-RT Protobuf -sijaintiviestit selaimessa. **`★ Omat suosikkilinjat`** näyttää kartalla kerralla vain omat tähditetyt arkilinjat.
- **"Ehditkö pysäkille?" -kävelyarvio:** GPS päällä pysäkkikortti laskee kävelyajan pysäkille, piirtää katkoviivan kartalle ja kertoo suoraan ehditkö seuraavaan vuoroon.
- **Lähtö- ja jää pois -hälytykset + GO-tila:** Pysäkkikortin `🔔`-napista voi asettaa lähtöhälytyksen, ja bussikortin pysäkkiaikajanasta voi asettaa jää pois -hälytyksen (ääni + tärinä + *Screen Wake Lock*). **`▶ GO`** avaa häiriöttömän matkanäkymän ja **`Jaa`** jakaa bussin live-linkin ja ETA:n.
- **Pysäkkinäyttö-tila (Wallboard):** Pysäkkikortin `🖥`-nappi (tai `#taulu=<stopId>`) avaa tumman, suuritekstisen ja automaattisesti päivittyvän pysäkkiaikataulunäytön.
- **Häiriö- ja poikkeustiedotteet (`⚠`):** Hakee reaaliaikaiset Digitransit v2 -liikennetiedotteet valitulle kaupungille (ja VR-junille) sekä näyttää varoitukset linjalistassa, linjapalkissa, pysäkki- ja bussikorteissa.
- **Ovelta ovelle -reittihaku & live-vaihdot (`🧭 Reittihaku`):** Hakee kävely- ja vaihtoyhteydet osoitteiden, kohteiden ja pysäkkien välillä (Digitransit Geocoding + `planConnection`), piirtää reitin kartalle ja tarkistaa live-vaihtomarginaalit (`🟢` / `🟡` / `🔴`).
- **Esteettömyys, polkupyörät & täyttöaste:** GTFS-datan `♿`- ja `🚲`-tiedot sekä GTFS-RT `occupancy_status` näytetään linjalistassa ja bussikorteissa.
- **Linjat, pysäkit ja aikataulut:** Build-vaihe (`npm run build`) lataa kaupunkien avoimet GTFS-paketit ja generoi nopeat staattiset JSON-tiedostot `dist/data/`-kansioon.

## Paikallinen käyttö

```bash
npm install
npm run build
npm start
```

Avaa selaimessa `http://localhost:3000`.

## Julkaisu GitHub Pagesiin (ilmainen)

GitHub Actions (`.github/workflows/deploy.yml`) rakentaa ja julkaisee sovelluksen automaattisesti GitHub Pagesiin jokaisella pushilla ja päivittää aikataulut automaattisesti kerran viikossa.

1. Avaa GitHub-repossa **Settings → Pages → Build and deployment → Source** ja valitse **GitHub Actions**.
2. Sivusto julkaistaan osoitteeseen **https://sid3ffect.github.io/Joukopouko/** — puhelimella voit lisätä sen kotinäytölle ("Lisää kotivalikkoon" / "Add to Home Screen") PWA-sovellukseksi!

# Jouko – Reaaliaikainen bussiseuranta (Lappeenranta, Lahti, Jyväskylä & Tampere)

Kevyt, 100 % staattinen PWA-verkkosovellus **Lappeenrannan (Jouko)**, **Lahden (LSL)**, **Jyväskylän (Linkki)** ja **Tampereen (Nysse)** joukkoliikenteen reaaliaikaiseen GPS-seurantaan. Toimii suoraan **GitHub Pagesissa** (ja Cloudflare Pagesissa) ilman omaa taustapalvelinta tai API-avaimia.

## Miten se toimii?

- **Kaupungin valinta:** Vasemman yläkulman `☰`-valikosta voi vaihtaa Lappeenrannan, Lahden, Jyväskylän ja Tampereen välillä. Valinta tallentuu automaattisesti laitteen `localStorage`-muistiin.
- **Live-GPS:** Selain yhdistää suoraan Digitransitin avoimeen MQTT-palvelimeen (`wss://mqtt.digitransit.fi`) ja purkaa GTFS-RT Protobuf -sijaintiviestit suoraan selaimessa.
- **Linjat, pysäkit ja aikataulut:** Build-vaihe (`npm run build`) lataa kaupunkien avoimet GTFS-paketit (`225.zip`, `223.zip`, `209.zip`, `gtfs_tampere.zip`) ja generoi nopeat staattiset JSON-tiedostot `dist/data/`-kansioon.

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

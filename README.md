# Jouko – Lappeenrannan reaaliaikainen bussiseuranta (PWA)

Kevyt, 100 % staattinen PWA-verkkosovellus Lappeenrannan seudun bussien reaaliaikaiseen GPS-seurantaan. Toimii suoraan **GitHub Pagesissa** (ja Cloudflare Pagesissa) ilman omaa taustapalvelinta tai API-avaimia.

## Miten se toimii?

- **Live-GPS:** Selain yhdistää suoraan Digitransitin avoimeen MQTT-palvelimeen (`wss://mqtt.digitransit.fi`, topic `/gtfsrt/vp/Lappeenranta/#`) ja purkaa GTFS-RT Protobuf -sijaintiviestit suoraan selaimessa.
- **Linjat, pysäkit ja aikataulut:** Build-vaihe (`npm run build`) lataa Lappeenrannan avoimen GTFS-paketin (`https://tvv.fra1.digitaloceanspaces.com/225.zip`) ja generoi staattiset JSON-tiedostot `dist/data/`-kansioon.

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

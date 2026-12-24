# Jouko – Reaaliaikainen bussiseuranta (Lappeenranta & Lahti PWA)

Kevyt, 100 % staattinen PWA-verkkosovellus **Lappeenrannan (Jouko)** ja **Lahden (LSL)** bussien reaaliaikaiseen GPS-seurantaan. Toimii suoraan **GitHub Pagesissa** (ja Cloudflare Pagesissa) ilman omaa taustapalvelinta tai API-avaimia.

## Miten se toimii?

- **Kaupungin valinta:** Vasemman yläkulman `☰`-valikosta voi vaihtaa Lappeenrannan ja Lahden välillä. Valinta tallentuu automaattisesti laitteen `localStorage`-muistiin.
- **Live-GPS:** Selain yhdistää suoraan Digitransitin avoimeen MQTT-palvelimeen (`wss://mqtt.digitransit.fi`, `/gtfsrt/vp/Lappeenranta/#` ja `/gtfsrt/vp/Lahti/#`) ja purkaa GTFS-RT Protobuf -sijaintiviestit suoraan selaimessa.
- **Linjat, pysäkit ja aikataulut:** Build-vaihe (`npm run build`) lataa Lappeenrannan (`225.zip`) ja Lahden (`223.zip`) avoimet GTFS-paketit ja generoi nopeat staattiset JSON-tiedostot `dist/data/`-kansioon.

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

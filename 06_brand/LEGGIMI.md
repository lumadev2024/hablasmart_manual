# Brand Habla Smart

Cartella `HABLASMART_Executive_Assets/`: pacchetto grafico completo (biglietti, carta intestata, preventivi, firme email, social, monogrammi, icone, favicon, sfondi, pattern). Dettagli d'uso nel suo `LEGGIMI.txt`.

## Palette (verificata sui file e sul sito il 29/11/2026)

| Nome | Hex |
|---|---|
| Midnight Blue (fondo) | `#0d1f3b` |
| Ciano | `#4cc9e8` |
| Teal (su sfondi chiari) | `#0a6f8a` |
| Bianco simbolo | `#fdfdfd` |
| Grigio freddo (testi secondari, solo sito) | `#a9b8ce` |

## Regole

- "White" = fondo chiaro, simbolo scuro. "Dark" = fondo Midnight Blue, simbolo chiaro.
- Carattere del sito e della scritta: Sora (nei file la scritta è una ricostruzione in Lato perché Sora non era disponibile).
- Slogan: "Ti facciamo trovare. Ti facciamo scrivere."
- Nei materiali non citare nomi di aziende di precedenti esperienze.

## Sul sito

Copie usate dal sito in `hablasmart/public/`: `brand/monogramma-chiaro.svg` (testata e footer, su fondo scuro), `brand/monogramma-scuro.svg` (per fondi chiari), `icona-*.png` e `favicon.ico`, `og-image.jpg` (immagine di condivisione 1200x630).

## Animazione del logo

`HABLASMART_Executive_Assets/animazione_logo/`: sigla animata del monogramma (5 secondi, 30 fps) in versione verticale 1080x1920 (reel, storie) e orizzontale 1920x1080. I montanti della H compaiono, la sfumatura ciano attraversa lo schermo e si posiziona al centro. Sorgenti inclusi (`sigla.html`, `render.mjs`) per cambiare tempi, percorso e colori.

# Registro delle decisioni

| Data | Decisione | Motivo |
|---|---|---|
| 2026-11-28 | Il nome resta **Habla Smart**, dominio `hablasmart.it` | Dominio già posseduto, già collegato a Vercel |
| 2026-11-28 | Il sito resta su **Astro**, con TypeScript | Velocità e SEO; Next.js è eccessivo per un sito vetrina |
| 2026-11-28 | Tono: **diretto e pubblicitario**, poco tecnico | Clienti non tecnici (commercianti locali, e-commerce) |
| 2026-11-28 | Prezzi pubblicati come "da"; **mai sotto 500 €** | Richiesta del titolare; filtra i contatti |
| 2026-11-28 | Il vecchio blog di comunicazione viene **archiviato** in questo repo | Non perdere i contenuti, liberare il sito |
| 2026-11-28 | Sviluppo sul branch `agency-rebrand`, `main` intatto | `hablasmart.it` resta online finché non si approva |
| 2026-11-28 | Rimandi al calcolatore di preventivo in tutta la homepage, voce nel menu e barra mobile | Chi scorre il sito senza voler comprare vede il prezzo e può convertirsi |
| 2026-11-28 | Tolto il pulsante del calcolatore dalla hero | Richiesta del titolare: in apertura restano preventivo e WhatsApp |
| 2026-11-29 | Nuovo logo: tre direzioni (fumetto che scrive, monogramma H, scritta con puntino), stessa palette | Il logo attuale è troppo semplice. Scelta ancora aperta |
| 2026-11-29 | Acquisizione: contatto diretto e passaparola da subito, Google Ads dalla settimana 3 (150 €/mese), Meta come test (50 €/mese), social organici al minimo | Budget 200 €/mese; il contatto diretto porta i primi clienti più in fretta |
| 2026-11-29 | Pagine SEO per categoria (non per città); pagine con città solo per Napoli e Campania | Pagine con città dove non si lavora sembrano fatte per Google e vengono penalizzate |
| 2026-11-29 | Categoria di partenza: studi dentistici e sanitari | Esiste già un caso reale (Studio Giuffrè) |
| 2026-11-29 | Blu di fondo del sito: **#0d1f3b** (prima #0a1424). Ciano #4cc9e8 invariato | Il blu precedente era quasi nero; confronto fatto con #0f2a52 e #12305e, scelta una via di mezzo prudente |
| 2026-11-29 | Prezzi base: **sito vetrina da 800 €**, **e-commerce da 1.900 €** (prima 600 € e 1.800 €). Extra del calcolatore invariati | Decisione del titolare |
| 2026-11-29 | Software su misura: nessun prezzo, pulsanti **WhatsApp** e **modulo di richiesta** in Prezzi, Servizi e calcolatore | Si vende dopo una chiamata di analisi |


## 29/11/2026 - Animazioni

- Aggiunte animazioni sobrie con Motion (`framer-motion/dom`, circa 30 KB compressi): comparsa allo scroll, barra di avanzamento, parallax leggero nell'hero (solo desktop), FAQ con apertura fluida, prezzo animato nel calcolatore, micro-interazioni sui pulsanti.
- Rispettano `prefers-reduced-motion`: chi lo ha attivo non vede animazioni.
- Nessuna libreria 3D o effetto vistoso: il tono deve restare da professionisti.
- Skill installate a livello globale da github.com/freshtechbro/claudedesignskills: `motion-framer`, `modern-web-design` (solo documenti).
- Database: attivata la protezione (RLS) sulla tabella `subscribers`; l'API usa la chiave di servizio, quindi non cambia nulla per il sito. Lead di prova ancora da cancellare.


## 29/11/2026 - Logo e identità

- Logo definitivo: monogramma H a nastro + scritta HABLASMART. Su sito: testata, footer, favicon, icona Apple, immagine di condivisione (`og-image.jpg`).
- Palette del pacchetto grafico controllata: coincide con quella del sito (`#0d1f3b`, `#4cc9e8`, `#0a6f8a`).
- Pacchetto completo salvato in `06_brand/`.
- Tolta dal menu la voce "Calcola il prezzo" (resta nei pulsanti e nella barra fissa su telefono). Nessun nome di azienda nei testi (chi siamo).

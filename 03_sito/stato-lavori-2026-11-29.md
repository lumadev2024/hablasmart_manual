# Stato lavori sito Habla Smart (29/11/2026)

Aggiorna `stato-lavori-2026-11-28.md`. Valgono ancora le regole di quel file (branch `agency-rebrand`, `main` intatto finché non si dice "pubblica").

## Fatto dal 28/11

- **Tabella `public.leads` creata su Supabase** (progetto `gjolukbqsfmaufyvuckf`), con RLS attivo e nessuna policy. L'API del sito scrive con la chiave `service_role`, che salta l'RLS; con la chiave `anon` non si legge né scrive.
- **Variabili su Vercel** (progetto `hablasmart`): `SUPABASE_URL` (tipo config) e `SUPABASE_SERVICE_ROLE_KEY` (tipo secret, incollata dal titolare), entrambe su **Production e Preview**.
- **Redeploy** dell'anteprima e **prova del form**: la richiesta è arrivata in `public.leads` (situazione e messaggio uniti nel campo `message`, come previsto).
- **Homepage con più rimandi al calcolatore** (commit `bfdcc20` e `8ebdd74`): voce "Calcola il prezzo" nel menu, pulsante dopo "Ti riconosci?", fascia "Quanto costerebbe a te?" sotto i servizi, pulsante nella sezione "Un sito fatto bene", fascia dopo i lavori, pulsante dopo "Quattro passi", pulsante dopo le FAQ, barra fissa su mobile con "Calcola il prezzo" come pulsante principale. Fascia con bordo pieno al posto della barra laterale.
- **Hero**: tolto il pulsante "Calcola quanto costa" (commit `17465b8`). Restano "Chiedi un preventivo gratuito" e "Scrivici su WhatsApp".

- **Prezzi**: vetrina da 800 €, e-commerce da 1.900 € su tutto il sito (config, calcolatore, Prezzi, home, pagina dentisti, cinque articoli del blog). Software su misura con pulsanti WhatsApp e modulo in Prezzi, Servizi e calcolatore (commit `fb7aeea`).

## Da fare (in ordine)

1. **Riga di prova in `public.leads`** da cancellare: nome "TEST Prova Claude", email `test@example.com`. La cancellazione via MCP è stata rifiutata, va fatta dal pannello Supabase o approvando la richiesta.
2. **`public.subscribers` ha l'RLS disattivo.** Chiunque abbia la chiave anon può leggerla e modificarla (oggi 0 righe). Fix: `ALTER TABLE "public"."subscribers" ENABLE ROW LEVEL SECURITY;` e, se serve l'accesso con anon, aggiungere policy.
3. **Calcolatore → richiesta**: verificare che dopo il calcolo ci sia un pulsante "Invia questo preventivo" che porta al form con i dati già riempiti. Se manca, aggiungerlo.
4. **Nuovo logo**: scegliere tra le tre direzioni (vedi `05_marketing/sunto-strategia-marketing.md`), poi file definitivi: logo in alto, `favicon`, immagine per le condivisioni.
5. ~~Pagina "Siti web per studi dentistici"~~ **fatta** (commit `ef7648f` del sito): `/siti-web-per-studi-dentistici/`, con dati strutturati FAQ e Service, link da Servizi e dal piè di pagina. Restano da scrivere la frase vera del dott. Giuffrè (quando c'è la recensione) e le pagine per nutrizionisti, fisioterapisti e Napoli.
6. Misurazione: Google Analytics con eventi su invio del form e clic su WhatsApp.
7. Dal file del 28/11 restano: tempi di consegna nella pagina Prezzi; `public/og-image.jpg` mancante; privacy e cookie da far rivedere; grafia "IT Spill"; screenshot L'Ottico quando online; ritratto per Chi siamo; file vecchi in `public/` da rimuovere con l'ok del titolare; disco C quasi pieno.
8. Pubblicazione: merge su `main` solo dopo "pubblica" esplicito.

## Note operative

- Anteprima del branch (protetta dal login Vercel): `https://hablasmart-git-agency-rebrand-lumadev2024s-projects.vercel.app`.
- Ogni risposta di Claude chiude con questo link, su richiesta del titolare.
- Il server MCP di Vercel non era disponibile in sessione: Vercel è stato gestito dal Chrome del PC (login già attivo). La chiave `service_role` va sempre incollata dal titolare, mai da Claude.

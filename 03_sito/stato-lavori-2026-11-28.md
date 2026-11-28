# Stato lavori sito Habla Smart (28/11/2026)

Documento di passaggio: serve a riprendere il lavoro in una sessione nuova senza perdere il contesto.

## Dove si lavora
- Repo `hablasmart`, cartella `C:\Users\lmari\Desktop\Habla Smart\hablasmart`, **branch `agency-rebrand`**. `main` e hablasmart.it non vanno toccati finché l'utente non dice "pubblica".
- Questo repo (`hablasmart_manual`) è documentazione libera: strategia, tono di voce, piano blog.
- Ultimo commit sul branch: `9856e82`. Anteprima Vercel del branch (protetta da login Vercel): `https://hablasmart-git-agency-rebrand-lumadev2024s-projects.vercel.app`.
- Anteprima locale: `npx astro build` poi `npx astro preview` sulla porta 4321.

## Decisioni prese
- Tono: diretto, da pubblicità, non tecnico, dai del "tu". Look: tech-corporate (blu notte, grigi freddi, ciano), sobrio, senza emoji.
- Prezzi pubblicati (sempre "da", mai sotto 500 €): vetrina da 600 €, Shopify da 1.800 €, software su preventivo, assistenza da 29 €/mese.
- Foto stock gratuite da Pexels (nessuna attribuzione richiesta). Foto in `public/foto/` e `public/blog-img/`.
- Blog: 11 articoli in `src/content/blog/`, solo testo e foto. **Niente video** (decisione dell'utente).
- Promesse sul sito: risposta entro un giorno lavorativo; "soddisfatto o rifatto" (se il lavoro non è come concordato, lo correggiamo senza costi in più, nessun rimborso promesso).
- WhatsApp attivo: 348 369 1105, in `src/config.ts` come `393483691105`.

## Cosa è stato fatto per la conversione (da indagine su agenzie italiane)
Ispirazioni: Artwork (prezzi in vista, risposta in 24 ore), Prime Agency (struttura di vendita, FAQ con tempi), Studio Lifestyle (problemi del cliente, form con situazione e budget). Awd Agency e simili sono premiate per il design ma non vendono ai negozi locali.
- Homepage rifatta: garanzie sotto i pulsanti, sezione "Ti riconosci?", FAQ, modulo breve in fondo.
- `src/components/LeadForm.astro`: form (completo o compatto), usato in Contatti e in homepage.
- `api/contatto.ts`: salva in Supabase; situazione e budget finiscono in testa al messaggio (nessuna colonna in più).
- `/preventivo/`: calcolatore con extra confermati dall'utente (vedi sotto). Barra CTA fissa su mobile (`StickyCta.astro`).
- Gli script usano `astro:page-load` perché il sito ha le View Transitions.

## Listino extra del calcolatore (confermato)
Sito vetrina (base 600 €): più di 6 pagine +200; blog +150; sito in 3 lingue in più +200; testi scritti da noi +150; foto professionali e ritocco +150; Google Maps e recensioni +100; logo semplice +150; logo professionale +500 (logo semplice e professionale si escludono).
Negozio Shopify (base 1.800 €): oltre 50 prodotti +300; spedizioni o pagamenti particolari +200; 3 lingue in più +250; testi delle schede prodotto +300; collegamento a gestionale o magazzino su preventivo.
Prenotazione online: NON è un extra (deciso). Assistenza resta 29 €/mese.
Il listino è nella costante `CALC` in `src/pages/preventivo/index.astro`.

## Cosa resta da fare
1. **Tabella `leads` su Supabase** (progetto `gjolukbqsfmaufyvuckf`): non esiste ancora, il form non salva finché manca. SQL in `03_sito/supabase-leads.sql`:
   `create table if not exists public.leads (id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(), name text not null, email text not null, phone text, service text, message text not null, handled boolean not null default false); alter table public.leads enable row level security;`
   Il server MCP supabase è registrato a livello utente (`claude mcp add --scope user --transport http supabase ...`) e risultava Connected; solo una sessione nuova ne carica gli strumenti. La creazione di sessioni da telefono (Remote Control) è rifiutata dall'app.
2. **Variabili su Vercel** (progetto `hablasmart`): `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`, poi nuovo deploy. La chiave `service_role` la incolla l'utente solo su Vercel, mai in chat. Poi prova di invio dal form.
3. Pagina Prezzi: aggiungere i tempi di consegna per servizio.
4. `public/og-image.jpg` mancante; testi privacy e cookie non rivisti da un legale (anche l'articolo sui cookie); grafia "IT Spill" da confermare; screenshot L'Ottico quando il negozio è online; ritratto per Chi siamo (opzionale).
5. File vecchi in `public/` da rimuovere con l'ok dell'utente: `01 — La conversazione nascosta.png` (1,4 MB), `blog/nome-articolo/LEGGI-QUESTA-GUIDA.md`, `HABLA SMART LOGO.png`.
6. Disco C: quasi pieno: il runtime Python di claude-seo non è installato (servono almeno 1,5 GB liberi).
7. Pubblicazione: merge su `main` solo dopo "pubblica" esplicito.

## Regole di lavoro con l'utente
Risposte in italiano, brevi e concrete. L'utente spesso scrive dal telefono (Remote Control): non può vedere il browser interno né approvare avvii di sessione; il Chrome sul PC si può usare ma il login lo fa l'utente. Mai inserire password o chiavi al suo posto.

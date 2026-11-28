# Architettura tecnica — hablasmart.it

## Stack

| Livello | Scelta | Perché |
|---|---|---|
| Framework | **Astro 4** (output statico) + TypeScript | Pagine velocissime, ottime per la SEO. È il nostro biglietto da visita. |
| Interattività | Componenti **React** solo dove serve (es. form) | Il resto del sito resta leggero. |
| Stile | CSS vanilla con variabili (`src/styles/global.css`) | Nessuna dipendenza, controllo totale. |
| Backend | **Funzioni serverless Vercel** (`/api`) + **Supabase** | Salvataggio contatti, email di notifica. Già presenti nel progetto. |
| Hosting | **Vercel**, dominio `hablasmart.it` | Già configurato. Deploy automatico a ogni push. |
| Contenuti blog | Astro Content Collections (`src/content/blog`) | Articoli in Markdown per la SEO. |

## Perché non Next.js

Un sito vetrina non ne ha bisogno: più complessità, più peso, nessun vantaggio. Se in futuro serve un'area clienti o una dashboard, si crea come app separata (es. Next.js su `app.hablasmart.it`).

## Flusso di lavoro

1. Si lavora su un branch (`agency-rebrand`).
2. Ogni push genera un'**anteprima Vercel** con URL proprio.
3. Si approva l'anteprima.
4. Merge su `main` → `hablasmart.it` si aggiorna.

## Variabili d'ambiente (Vercel)

| Nome | Uso |
|---|---|
| `SUPABASE_URL` | Indirizzo del progetto Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Chiave server, mai nel codice o nel browser |

Mai committare file `.env`.

## Struttura prevista

```
src/
  pages/
    index.astro              Home
    servizi/                 Siti vetrina, E-commerce, Software su misura
    lavori/                  Portfolio
    prezzi/                  Listino "da"
    chi-siamo/
    contatti/
    blog/ (da `articoli/`)   Articoli SEO
    privacy/ cookie-policy/
  components/                Header, Footer, sezioni, card
  content/blog/              Articoli Markdown
api/
  contatto.ts                Riceve il form e salva su Supabase
```

## Obiettivi di prestazione

- Lighthouse: 95+ su Performance, SEO, Accessibilità, Best Practices.
- Pagine senza JavaScript superfluo.
- Immagini ottimizzate, font di sistema.

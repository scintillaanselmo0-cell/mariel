# Mariel — Varcaturo · Sito ufficiale

Sito statico (HTML + CSS + JavaScript vanilla). Nessun backend, nessun build step.
Pronto per **GitHub Pages**.

---

## 🗂 Struttura

```
.
├── index.html                 # pagina unica (hero, menu, about, prenota, contatti)
├── assets/
│   ├── css/styles.css         # stile (mobile-first)
│   ├── js/data.js             # ⭐ UNICA FONTE DI VERITÀ — modifica solo questo
│   ├── js/app.js              # logica (rendering, orari, prenotazioni)
│   └── img/                   # logo, cover social, favicon
├── robots.txt
├── sitemap.xml
└── .nojekyll                  # necessario per GitHub Pages
```

## ✏️ Come aggiornare i contenuti

**Tutto si modifica in `assets/js/data.js`.** Non serve toccare HTML o CSS.

| Cosa cambiare | Dove |
|---|---|
| Prezzo di un piatto | voce `price:` dentro la lista giusta |
| Orari di apertura | sezione `hours` (`open` / `close`, formato `"HH:MM"`) |
| Aggiungere/togliere un piatto | aggiungi o cancella una riga `{ name, desc, price, tags }` |
| Nascondere un piatto senza cancellarlo | aggiungi `soldout: true` alla sua riga |
| Telefono, WhatsApp, indirizzo, social | sezione `business` |
| Attivare/disattivare la promo | `promo.active: true/false` |

La chiusura dopo mezzanotte si scrive normalmente (`"00:30"`, `"01:00"`): l'indicatore
**“aperto ora”** la gestisce da solo.

## 🚀 Pubblicare su GitHub Pages

1. Crea un repository (es. `mariel`) e carica **tutti** i file di questa cartella.
2. Repository → **Settings → Pages** → Source: `Deploy from a branch` → Branch: `main` / `/root`.
3. Attendi 1–2 minuti: il sito sarà online su `https://<utente>.github.io/mariel/`.
4. (Facoltativo) Dominio personalizzato: aggiungi un file `CNAME` con il dominio,
   poi aggiorna il dominio in **3 punti**:
   - `assets/js/data.js` → `business.url`
   - `index.html` → `<link rel="canonical">` e i meta `og:*` / `twitter:*`
   - `robots.txt` e `sitemap.xml`

## 📞 Come funzionano le prenotazioni

Non c'è backend. Il modulo “Prenota” valida i campi e compone un messaggio
WhatsApp precompilato, poi apre `wa.me` sul numero del locale. Il cliente preme
**invia**, il locale conferma in chat. L'orario selezionabile è limitato agli
orari di apertura del giorno scelto.

## 🔎 SEO

- `<title>` e `meta description` ottimizzati, un solo `<h1>`, gerarchia corretta.
- Schema **BarOrPub** (JSON-LD) generato da `data.js` → resta sempre allineato ai dati.
- Open Graph + Twitter Card per l'anteprima su WhatsApp/Instagram.
- Immagini WebP con `width`/`height` e `loading="lazy"`.

---
Sito a cura di **SCINTILLA.DIGITAL.WEB**

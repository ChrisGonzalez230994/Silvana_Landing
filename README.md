# Silvana Mascagni · Landing

Landing page statica per Silvana Mascagni, consulente d'immagine & personal shopper.
Direzione visiva "Palette" (bozza B in `bocetos/`).

## Struttura
- `index.html` — la pagina
- `css/styles.css` — stili (palette crema, pesca, salvia, sabbia, prugna)
- `js/main.js` — configurazione, recensioni, menu, galleria automatica e modulo → WhatsApp
- `js/i18n.js` — traduzioni EN / ES (l'italiano è il testo di `index.html`); link diretti con `?lang=it|en|es`
- `css/motion.css`, `js/motion.js` — animazioni: intro, cursore, scroll fluido, parallasse, transizioni
- `js/vendor/lenis.min.js` — scroll fluido (Lenis 1.3.30, licenza MIT)
- `img/` — foto, favicon e immagine di anteprima (`og.jpg`)
- `bocetos/` — le tre bozze iniziali (A Atelier, B Palette, C Prugna)

## Da completare prima della pubblicazione
1. **Numero WhatsApp**: in `js/main.js`, `CONFIG.whatsapp` (es. `393331234567`) e `CONFIG.whatsappLabel`.
2. **Zona**: `CONFIG.zona` in `js/main.js` (una riga per lingua).
3. **Foto in alta qualità**: le attuali sono ritagliate da screenshot. Sostituire i file in `img/` con gli originali (stessi nomi), in particolare `silvana.jpg`.
4. **Servizi**: confermare nomi, descrizioni, durata e modalità con Silvana. Ogni testo modificato in `index.html` va aggiornato anche in `js/i18n.js` (stessa chiave `data-i18n`).
5. **Dominio**: aggiornare `og:image` con l'URL assoluto quando il dominio è attivo.

## Pubblicazione
Sito statico senza build: si pubblica la cartella così com'è (Cloudflare Pages, output directory `/`).

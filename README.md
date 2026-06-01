# স্বামী ঈশাত্মানন্দ — বাংলা বক্তৃতা সংকলন

A searchable, filterable archive of Swami Ishatmananda's Bengali-language Vedanta
lecture series on YouTube — Upanishad, Kathamrita, Bhagavatam, and more. Each
entry links out to its YouTube playlist.

This is a fan-compiled resource — not an official publication of any Vedanta Society.
All lectures are by **Swami Ishatmananda**, Vivekananda Vedanta Society of Chicago.

## Tech

Pure static site — vanilla HTML, CSS, and JavaScript. No build step, no dependencies.

| File | Purpose |
|------|---------|
| `index.html` | Page structure |
| `data.js` | The lecture-series catalog (`SERIES_DATA`) |
| `app.js` | Search, filtering, theme toggle, rendering |
| `style.css` | Styling and light/dark themes |

## Run locally

Open `index.html` directly in a browser, or serve it:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Editing content

Add or update lecture series by editing the `SERIES_DATA` array in `data.js`.

# Cittel Website

Website voor **Cittel - Coppens Computercenter BV**, Maldegem.

## Pagina's

| Pagina | Bestand | Beschrijving |
|---|---|---|
| Home | `index.html` | Landingspagina met hero, diensten overzicht, TeamViewer CTA en partners |
| Diensten | `diensten.html` | Gedetailleerde beschrijving van alle diensten |
| Contact | `contact.html` | Contactgegevens, kaart, openingsuren en contactformulier |
| Remote Support | `teamviewer.html` | TeamViewer download + instructies |

## Technologie

- Vanilla HTML5, CSS3, JavaScript (ES6+)
- Geen build tools of frameworks
- Mobile-first, responsive design
- Toegankelijk (WCAG AA, ARIA labels, skip link)

## Structuur

```
.
├── index.html
├── diensten.html
├── contact.html
├── teamviewer.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── img/                 # Afbeeldingen (toe te voegen)
└── .github/
    └── workflows/
        └── deploy.yml   # GitHub Pages auto-deploy
```

## Deployment

Push naar de `main` branch. GitHub Pages deployt automatisch via de Actions workflow.

**GitHub Pages instellen:**
1. Ga naar Repository → Settings → Pages
2. Source: kies "GitHub Actions"
3. Klaar — de site is live na de volgende push naar `main`

## Contactgegevens (in de code)

- **Adres:** Koning Leopoldlaan 20D, 9990 Maldegem
- **Tel:** 050 71 94 29
- **Email:** info@cittel.be
- **BTW:** BE 0475.096.892
- **Facebook:** facebook.com/cittelmaldegem

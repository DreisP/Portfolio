# Portfolio — Dries Pattyn

React / Vite / Tailwind CSS. Node.js 22 wordt gebruikt voor het bouwen; er is geen Node.js-server nodig voor GitLab Pages.

## Lokaal

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## GitLab Pages

Kopieer de bestanden uit deze map naar de hoofdmap van je GitLab-repository (behoud je bestaande `.git`-map). Commit en push naar de standaardbranch. De pipeline in `.gitlab-ci.yml` bouwt de website en publiceert `dist`. Bekijk de URL in GitLab onder Deploy > Pages. De relatieve Vite-base ondersteunt zowel een projectpad als een eigen domein.

## Projecten aanpassen

De projectkaarten staan in `src/Experience.jsx`. De illustraties zijn schematisch, geen echte screenshots. Het IoT-project is gemarkeerd als in ontwikkeling. Voeg eigen screenshots en bevestigde repositorylinks toe zodra beschikbaar.

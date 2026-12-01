# Kun László Ákos · Academic portfolio

Kétnyelvű, statikusan exportálható Next.js-portfólió. A magyar és angol oldal a `/hu/` és `/en/` útvonalakon érhető el. A tartalmi adatok a `components/records.js` fájlban vannak.

## Helyi futtatás / Local development

Node.js 22 vagy újabb és npm szükséges.

```sh
npm ci
npm run dev
```

Helyi előnézet: [magyar](http://127.0.0.1:3000/hu/) · [English](http://127.0.0.1:3000/en/). A terminál jelzi, ha másik portot használ a szerver.

- `npm run build:local` — statikus, teljes helyi előnézet az `out-local/` mappában, a helyi dokumentumokkal.
- `npm run build` — nyilvános, statikus export az `out/` mappában. Az itt használt PDF-ek a `public/pdf/` alatt vannak.

## Dokumentumok / Documents

A négy SEFI-cikk saját PDF-je helyben érhető el. A konferenciaköteteket az oldalon a kiadói hivatkozás nyitja meg. A G1 és G2 matematika-jegyzet PDF-jei szintén a helyi projektben vannak.

A `private-documents/` a szakdolgozat, a projektlabor-jelentések, a TDK és az EELISA munkafájljait, valamint az ICITG6 szerzői kéziratát tárolja. Ezek a fájlok csak a helyi változat részét képezik és a Git figyelmen kívül hagyja őket. A hiányzó helyi fájlok helyén a futó helyi változat az ismert eredeti forrást mutatja. Az ICITG6 a szerkesztői elfogadás alapján szerepel, a kiadvány végleges rekordja ellenőrzésre vár.

Helyi PDF-ként szerepel a BSc-szakdolgozat és előadása, a Projektlabor I. beszámolója, a bukaresti előadás és EELISA-tanúsítvány, az ICITG6 kézirat, valamint négy TDK-dokumentum. Az Overleaf-forrásra mutat a Projektlabor I. előadása és a Projektlabor II. beszámolója, a 2026-os VIK TDK-előadás, a 2025-ös hajtásszabályozási TDK-dolgozat és előadás, illetve a 2024-es mérési TDK-dolgozat.

## GitHub Pages

A projekt Node.js nélkül is futtatható statikus exportként. Felhasználói oldalhoz (`<felhasználó>.github.io`) futtasd az alapértelmezett buildet. /repo alatti projektoldalhoz használd:

```sh
NEXT_PUBLIC_BASE_PATH=/repo npm run build
```

A Pages-archívum a build során létrejött `out/` tartalma. A projekt `.nojekyll` fájlt is tartalmaz a Next.js statikus fájljaihoz. A helyi, privát export az `out-local/` mappában van.

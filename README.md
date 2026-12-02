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

A négy SEFI-cikk saját PDF-je helyben érhető el. A konferenciaköteteket az oldalon a kiadói hivatkozás nyitja meg. A G1, G2 és G3 bejegyzései a kurzusoldalakra mutatnak. Az OTDK és a 2024-es TTK ugyanazt a dolgozatfájlt használja.

A `private-documents/` tartalma a helyi előnézetben jelenik meg. A publikációk, a mérnöki projektek és az EELISA-események mellett a TDK-dolgozatok és az előadásdiák is a hozzájuk tartozó bejegyzésben jelennek meg. A dokumentumlinkek a projektből kiszolgált PDF-eket külön böngészőlapon nyitják meg. A szakdolgozat, a két önálló laboratórium beszámolója, a TDK és az EELISA fájljai, valamint az ICITG6 szerzői kézirata ebben a mappában található. Az ICITG6 végleges kiadványrekordja ellenőrzésre vár.

A leadott 2024-es és 2026-os TTK-, illetve a 2025-ös GPK-dolgozat PDF-je a BME TDK-portáljáról származik. A helyi VIK-dolgozat jelenleg a TDK-portálon közzétett leadott PDF, mert az Overleaf-projekt friss exportjához nem sikerült hozzáférni. A VIK-előadás és a két önálló laboratórium beszámolója az Overleafből származik. A 2025-ös GPK TDK-előadásból nincs ellenőrzött helyi példány.

## GitHub Pages

A projekt Node.js nélkül is futtatható statikus exportként. Felhasználói oldalhoz (`<felhasználó>.github.io`) futtasd az alapértelmezett buildet. /repo alatti projektoldalhoz használd:

```sh
NEXT_PUBLIC_BASE_PATH=/repo npm run build
```

A Pages-archívum a build során létrejött `out/` tartalma. A projekt `.nojekyll` fájlt is tartalmaz a Next.js statikus fájljaihoz. A helyi, privát export az `out-local/` mappában van.

A kanonikus, hreflang és Open Graph URL-ekhez a `NEXT_PUBLIC_SITE_URL` értéke a webhely eredete legyen (alapérték: `https://laxi03.github.io`). A repó útvonalát külön a `NEXT_PUBLIC_BASE_PATH` adja meg.

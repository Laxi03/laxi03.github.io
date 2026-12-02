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

A mérnöki projektek és a TDK/OTDK-bejegyzések dolgozatai és előadásdiái a `public/pdf/` alatt vannak. Az oldalon minden PDF a hozzá tartozó bejegyzésből, új böngészőlapon nyílik meg. A helyi előnézetben az EELISA-dokumentumok és az ICITG6 szerzői kézirata is elérhető a `private-documents/` mappából. Az ICITG6 végleges kiadványrekordja ellenőrzésre vár.

A leadott VIK-dolgozat jelenlegi példánya a TDK-portálról származik. A 2025-ös GPK TDK-előadásból nincs ellenőrzött példány.

## GitHub Pages

A projekt Node.js nélkül is futtatható statikus exportként. Felhasználói oldalhoz (`<felhasználó>.github.io`) futtasd az alapértelmezett buildet. /repo alatti projektoldalhoz használd:

```sh
NEXT_PUBLIC_BASE_PATH=/repo npm run build
```

A Pages-archívum a build során létrejött `out/` tartalma. A projekt `.nojekyll` fájlt is tartalmaz a Next.js statikus fájljaihoz. A helyi, privát export az `out-local/` mappában van.

A kanonikus, hreflang és Open Graph URL-ekhez a `NEXT_PUBLIC_SITE_URL` értéke a webhely eredete legyen (alapérték: `https://laxi03.github.io`). A repó útvonalát külön a `NEXT_PUBLIC_BASE_PATH` adja meg.

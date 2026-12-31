# Grace Companion

Webapp til sejlbåden Grace – logbog, vejr, planlægning, service og vedligeholdelse. Til iPhone, iPad og PC, også offline efter første indlæsning.

**[Åbn appen](https://frederiksen-b.github.io/grace-logbog/)** · [Udgivelsesversion](release.json) · [Teststatus](https://github.com/frederiksen-b/grace-logbog/actions)

## Brug appen

- **Sejlads og logbog:** afgang, ankomst, undervejsmålinger, rute, besætning, motortimer og diesel.
- **Vejr:** DMI-observationer, vejrudsigter, egne målinger, historik og personlige alarmer.
- **Planlægning:** havne, steder, sejlerkalender, trimguide og ruteskitser.
- **Teknik:** stamkort, service, motortimebaseret vedligeholdelse, sæsonopgaver og reservedele.
- **Nødkommunikation:** nødskabeloner og kontaktmuligheder.

På iPhone og iPad installeres appen via Safari → Del → Føj til hjemmeskærm. Under **Om appen** findes hjælp, indstillinger og opdateringer. Under **Sikkerhedskopiering** findes status for lokal lagring, synkronisering og backup.

[Se brugervejledningen](docs/brugervejledning.md) for offlinebrug, vedligeholdelsesplan, import og sikkerhedskopiering.

Appen er et hjælpemiddel, ikke et navigationssystem eller en vurdering af, om en sejlads er sikker.

## Udvikling

Grace Companion er en statisk webapp (HTML, CSS og JavaScript). GitHub Pages leverer appen direkte; der er ingen produktions-build, tungt framework eller npm-installation i det nuværende projekt.

| Opgave | Kommando |
| --- | --- |
| Start en lokal webserver | `python3 -m http.server 8000` |
| Kør regressionstests lokalt (Node.js 24) | `node grace-regression-tests.cjs` |
| Kør også browsertests (kræver Chromium) | `GRACE_BROWSER_TEST=1 node grace-regression-tests.cjs` |
| Kontrollér versions- og kildekodetal uden ændringer | `node grace-regression-tests.cjs --check-source-counts` |
| Hurtig syntaks- og ændringskontrol | `node tools/check-code.cjs` |
| Forbered udviklingsstatistik ved ny version (fuld Git-klon) | `node tools/development-count.cjs --prepare origin/main` |
| Kontrollér statistik mod Git-historik efter merge | `node tools/development-count.cjs --check` |

Åbn den lokale testapp på `http://localhost:8000`. Brug en separat browserprofil og fiktive testdata; log ikke ind på den rigtige synkroniseringskonto under udvikling.

Regressionstesten i rodmappen er fortsat det fælles startpunkt. De specialiserede tests ligger i `tests/`, og lokale udviklingsværktøjer ligger i `tools/`. Appens publicerede filer er fortsat i rodmappen. Kildeopgørelsen adskiller appkode og tests og omfatter ikke værktøjerne under `tools/`.

Læs [arkitektur og filoversigt](docs/arkitektur.md) for at finde den relevante kode uden at gennemgå hele appen. Se [AGENTS.md](AGENTS.md) for de aftalte krav til test, udgivelse og gendannelse.

## Data og sikkerhed

GitHub-repositoryet indeholder den offentlige appkode, ikke private sejladser, bådregistre eller vedligeholdelsesimporter. Sikkerhedskopiér brugerdata særskilt via appen. Upload aldrig private JSON-, ZIP- eller Excel-filer, billeder, nøgler eller adgangsoplysninger til repositoryet.

Lokal lagring og offlinefunktioner er centrale. Firebase-synkronisering kræver internet og ejerens godkendte konto. Projektets arkitektur skal fortsat fungere uden betalte tjenester og unødvendige opslag eller testkørsler.

## Udgivelse

Ændringer samles på en arbejdsgren. Den komplette testpakke skal bestå, før appen udgives fra `main`. Ved funktionelle udgivelser kontrolleres appversion, cache, ZIP-eksport og den publicerede version. Tidligere [gendannelsesgrene](https://github.com/frederiksen-b/grace-logbog/branches) bevares.

Ved en funktionel version opdateres først `release.json` og appens versions- og cacheangivelser. Generér derefter udviklingsstatistikken fra den offentliggjorte hovedgrens fulde historik med kommandoen ovenfor; den forudsætter én merge til main samme dato (dansk tid). Kør den samlede lokale regressionstest. CI kontrollerer den gemte statistik på den faktiske første-forælder-historik uden ekstra job eller klientkald. En dokumentationsændring uden versionsskift beholder statistikken for seneste appudgivelse.

En appopdatering må ikke overskrive private logbogsdata. Gendannelse af appens kode og gendannelse af brugerdata er to forskellige handlinger.

Etape 5: Den samlede test omfatter også offline-genindlæsning ved 16 enhedsstørrelser og 192 offline-sidevisninger i tre visningsmåder. Projektets eget offline-budget er 20 MiB, kontrolleret i samme testjob; der er ikke tilføjet nye betalte tjenester. Se [ressourcebudget og kvoter](docs/arkitektur.md#etape-5--afsluttende-kontrol-og-ressourcebudget).

Fra 3.9.77 ligger visningslogik for årsoversigt, havne/kort og vindgrafer i tre særskilte JavaScript-moduler med eksplicitte afhængigheder; den private koordinator, eksisterende lagring og offline-/ZIP-kontrakter er bevaret. Se filoversigten i [arkitekturbeskrivelsen](docs/arkitektur.md).

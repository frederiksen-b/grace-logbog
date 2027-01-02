# Arkitektur og filoversigt

[Projektoversigt](../README.md) · [Brugervejledning](brugervejledning.md) · [Kvalitetskrav](../AGENTS.md)

## Retning

- Bevar en lille, statisk PWA med almindelig HTML, CSS og JavaScript.
- Hold brugerdata adskilt fra offentlig appkode. Bevar offlinefunktioner, synkronisering og den eksisterende JSON- og ZIP-struktur.
- Undgå en server, runtime-afhængigheder og produktions-build, som er unødvendige for appen.
- Find først det berørte område med filnavne og en målrettet søgning. Læs derefter kun relevante funktioner og tests. Store filer og genererede kortdata gennemgås ikke i fuld længde ved almindelige ændringer.

## Find vej i repositoryet

Udviklingsfiler er samlet i `tests/` og `tools/`. Appens publicerede filstier er bevaret. Tabellen er en startvejledning til målrettet kodesøgning.

| Område | Start her |
| --- | --- |
| Sider, dialoger og navigation | `index.html`, `grace-app.js`, `grace-ux.js` |
| Design, mobilvisning og temaer | `grace.css`, `grace-preferences.js` |
| Logbog og fælles beregninger | `grace-core.js`, `grace-insights.js`, `grace-app.js` |
| Årsoversigt, månedsdiagrammer, rækkevidde og årsstatistik | `grace-annual-view.js` |
| Havneregister, koordinater, kort, målestationer og GPS-visning | `grace-port-view.js`, `grace-ports.js`, `grace-map-data.js` |
| Vindgrafens formkurver, målepunkter og visningsdetaljer | `grace-wind-charts.js`, `grace-dmi.js` |
| DMI, vejr og analyse | `grace-dmi.js`, `grace-insights.js`, `grace-app.js` |
| Service og vedligeholdelse | `grace-maintenance.js`, `grace-app.js` |
| Sejlerkalender, ruter og havne | `grace-calendar.js`, `grace-ports.js`, `grace-map-data.js`, `grace-gpx.js` |
| Trim og bådidentitet | `grace-trim.js`, `vessel-identity.js` |
| Lokalt lager, backup og kladder | `grace-primary.js`, `grace-storage.js`, `grace-local-work.js`, `grace-app.js` |
| Synkronisering | `trip-sync.mjs`, `grace-register-sync.mjs` |
| PWA, opdatering og offline | `app.webmanifest`, `sw.js`, `webapp.js`, `release.json` |
| Billeder og ikoner | `grace-photo-*.webp`, `ikon-*.png` |
| Test | `grace-regression-tests.cjs` (fælles indgang), `tests/grace-browser-tests.cjs`, `tests/grace-layout-tests.cjs`, `tests/grace-sync-storage-tests.cjs` |
| Lokalt udviklingsværktøj | `tools/update-code-count.py`, `tools/check-code.cjs`, `tools/development-count.cjs` |
| Automatiske kontroller | `.github/workflows/grace-quality.yml` |
| Versions- og kildekodetal | `release.json`, `index.html`, `grace-regression-tests.cjs` (kontrol), `sw.js` (cache) |

Fra etape 3 er syv rene beregninger for fart, diesel, årsstatistik og skalering samlet i det eksisterende `GraceInsights`-modul. Visningskoden i `grace-app.js` kalder dem gennem uændrede lokale funktionsnavne. Beregninger af fart og DMI-maksima bruger de eksisterende funktioner i `GraceLog` som eksplicitte afhængigheder; ingen ny global tilstand, nettrafik eller filopslag. Regressionstesten dækker bl.a. manglende fart og vind, nulværdier, sortering, årsskifte, tankkapacitet og uændrede input.

Når et område ændres, find også dets nærmeste kald, datagrænser og eksisterende tests. Tabellen beskriver indgangspunkter, ikke en udtømmende afhængighedsgraf.

Den responsive kontrol dækker 16 skærmstørrelser, herunder stående og liggende iPhone/iPad samt PC, i normal-, kontrast- og natvisning. Vindgrafens valg af alarmforslag kontrolleres også særskilt på dansk og engelsk: flueben på PC, native valgfelter på touchskærme, fremhævelse af den valgte søjle og uændret automatisk valg af maksimum.

Etape 4 indfører en målrettet `.editorconfig`, Node-syntakskontrol af alle versionsstyrede JavaScript-filer og Git-kontrol af whitespace i de ændrede linjer. Ingen automatisk masseformatering, dependencies eller build. GitHub henter den fulde commitgraf med blobfilter til den eksisterende testkørsel, så versionsstatistikken kan kontrolleres mod den faktiske første-forælder-historik; den statiske statistik hentes ikke fra GitHub i browseren.

## Beskyttede grænser

Følgende skal kontrolleres inden senere filflytning eller modulopdeling:

1. Alle referencer fra HTML, manifest, JavaScript og Service Worker skal fortsat pege på de rigtige filer – også ved publicering under GitHub Pages-repositoryets undermappe.
2. Appens cache- og versionsangivelse skal følge hinanden. Afprøv en faktisk offline-genindlæsning efter opdatering.
3. ZIP-backuppens appfiler, eksisterende `publicer/`-struktur og gendannelsesvej skal bevares. JSON- og registerformater må ikke ændres uden udtrykkelig migration og roundtrip-test.
4. Ændringer af synkronisering må ikke medføre ekstra opslag, skrivninger eller større trafik uden begrundelse. Brug ejerbegrænset adgang og fiktive testdata.
5. Ingen private eksportfiler, vedligeholdelsesark, billeder fra brugerdata, adgangsnøgler eller hemmeligheder i det offentlige repository. `.gitignore` hjælper mod fejl, men er ikke adgangskontrol og beskytter ikke allerede sporede filer.

## Testkø og ressourcer

Saml en hel etape lokalt før én overførsel og ét ændringsforslag. En nyere test af samme ændringsforslag erstatter en ældre test; tests af `main`, andre ændringsforslag og manuelle kontroller er uafhængige. En kladde udløser også GitHub-kontrollen, så vent med at åbne ændringsforslaget, indtil kandidaten er klar. Start ikke næste etape, før den foregående er kvalitetssikret.

## Etaper

| Etape | Beslutning |
| --- | --- |
| 1 | Dokumentation, filoversigt og ignorering af almindelige lokale artefakter – ingen ændring af appfiler eller udgivelsesversion. |
| 2 | Gennemgå filafhængigheder og de beskyttede grænser; gruppér kun filtyper, når cache, ZIP og testforløb er sikret. |
| 3 | Opdel de største filer gradvist efter ansvarsområde. Brug browserens egne ES-moduler, hvor det ikke bryder eksisterende kontrakter. |
| 4 | Indfør lette, lokale udviklingsstandarder og målrettet lint/formatering. Undgå massemæssig omskrivning og formatteringsstøj. |
| 5 | Kontrollér effektiv test- og udgivelsesproces, sikkerhed og gratis kvoter. Undgå ekstra CI-kørsler, databasekald og nye produktionsafhængigheder. |

Hver senere etape skal godkendes særskilt og følge kravene i AGENTS.md. Opret ikke nye betalingskrævende ressourcer eller ændr Firebase-adgangsregler som led i almindelig kodeoprydning.

### Etape 5 – afsluttende kontrol og ressourcebudget

Den eksisterende testkørsel har nu også 16 faktiske offline-genindlæsninger med Chromium. Logbog, årsoversigt, havne og båd/vedligeholdelse åbnes i tre visningstilstande pr. skærmstørrelse (192 tilstande). Ingen private data anvendes; de tre oprindelige fiktive sejladser skal forblive uændrede efter hver genindlæsning. Browsermotoren er Chromium, ikke fysisk iPhone/iPad eller Safari.

Appens 46 offline-ressourcer fylder ved etape 5 samlet ca. 5,6 MiB (ukomprimeret summering af filstørrelser). Et lokalt projektbudget på 20 MiB kontrolleres automatisk sammen med offline-/ZIP-manifestet og almindelige forbudte eksport- og nøglefilnavne. Filnavnekontrollen er ikke en erstatning for manuel kontrol af indhold eller adgangskontrol.

* Offentlig kode: GitHub Pages og standard GitHub-hostede Actions-runners for offentlige repositories. [GitHub Pages-grænser](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) og [Actions-afregning](https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions). Fortsat ét samlet testjob pr. ændringsforslag, merge og manuel kontrol, ingen ekstra jobs eller produktionsafhængigheder.
* Firebase: [Cloud Firestore-kvoter](https://firebase.google.com/docs/firestore/quotas) angiver 1 GiB lagring, 50.000 læsninger, 20.000 skrivninger og 20.000 sletninger pr. dag samt 10 GiB udgående trafik pr. måned på den gratis kvote. Kvoterne er ikke en garanti for faktisk forbrug. Backup/PITR i Firestore har særskilte betalingskrav; Grace bruger fortsat egne lokale kopier/eksport. Ingen ændring af eksisterende synkronisering, adgangsregler, betalingsplan eller netkald.
* Brug en separat testprofil og syntetiske data. Ved ændringer af lager eller synkronisering, kontrollér beregninger, offline- og gendannelsestests, samt at antallet af læsninger/skrivninger ikke øges unødigt. Hvis fremtidigt faktisk forbrug nærmer sig en kvote, vurder det særskilt inden ændringer.

### Videre modulopdeling – fra 3.9.77

Den private appkoordinator i `grace-app.js` beholder den eksisterende fælles tilstand, eventregistrering, lagring og indlæsningsrækkefølge. De tre nye visningsmoduler indeholder 113 flyttede funktioner, fordelt på årsoversigt (31), havne/kort (42) og vindgrafer (40). De initialiseres via `create(deps)` med eksplicitte levende accessorer fra koordinatoren; de læser ingen tilstand ved oprettelse og opretter ikke egne globale datakopier. Kun de funktioner, som andre dele faktisk bruger, eksporteres. HTML, Service Worker og ZIP-manifestet indlæser de tre filer i samme version før koordinatoren.

For fremtidige ændringer: start direkte i det pågældende visningsmodul; brug koordinatoren kun ved ændring af fælles tilstand, eventbindings eller domænegrænser. Ændr ikke semantik, tilstand eller dataformat alene for at flytte kode. Nye udskrivninger/afhængigheder skal være eksplicitte. De tre factory-tests kontrollerer bl.a. ingen ivrig læsning af tilstand, levende tilstand, kumulativ kortprojektion, zoom og selection i grafen; den fulde browserpakke dækker de virkelige arbejdsgange.

Hovedfilens linjer er reduceret fra 9.426 til 7.842 (16,8 %); den omfatter stadig bl.a. logbogsformular, sync- og historiekoordinering, eventbinding, backup, alarmer og tilstand. Det er en vedligeholdelsesoptimering, ikke en dokumenteret hastighedsforbedring i brugerens browser eller en garanti for lavere udviklingsomkostning. Ingen nye produktionsafhængigheder eller byggeproces.

### Historisk rettelsesafstemning og GitHub-statistik (#145)

Om appen adskiller udviklingsaktivitet (Git-hovedhistorik) fra historiske GitHub-tal i det offentlige koderepository. Den aktuelle opgaveliste føres særskilt og vises ikke i de offentlige tal. Filen `docs/issue-audit-snapshot.json` er et dateret, statisk øjebliksbillede af GitHub-poster til og med det anførte nummer, kontrolleret mod issue- og pull-request-listerne. Skema 2 angiver det offentlige koderepository eksplicit. Afstem alle poster inden for grænsen og afklar eventuelle huller før opdatering. Hver post har et unikt nummer og en eksplicit type og tilstand. Pull requests, også dem der aldrig blev sammenflettet, må ikke tælles som issues. Lukkede issues omfatter alle lukkeårsager, ikke nødvendigvis udførte krav. Ved historisk registrering samles beslægtede rettelser i afgrænsede issues, så antallet af issues ikke er et antal individuelle brugerbeskeder. Den separate Git-optælling følger fortsat hovedhistorikken (første forælder).

Ved en ny verificeret optælling opdateres snapshotfilen fra fuldt paginerede GitHub-lister. Kontroller sammenflettede pull requests mod hovedhistorikken. Kør `node tools/issue-audit-count.cjs --prepare` for at generere den synlige sektion. Den almindelige regressionstest kontrollerer tilstande, unikke numre, summer og uændret visning af det daterede snapshot på både dansk og engelsk. Appen behøver ikke GitHub-adgang og viser aldrig øjebliksbilledet som et live-tal. Historiske, private kildereferencer holdes uden for det offentlige koderepository; der må ikke uploades samtaler, private registreringer, billeder eller legitimationsoplysninger. Et historisk issue lukkes kun for det dokumenterede, afgrænsede omfang, ikke på baggrund af en versionsomtale alene.

### App-principkatalog og releasekontrol (#146)

`docs/principles.json` er den versionsstyrede kilde til stabile princip-ID'er, oprindelse, prioritet, acceptkriterier, kilder, kontrolmetode og produktejerens beslutning. `docs/principkatalog.md` er den genererede læse- og gennemgangsudgave. Katalogets revision 1 er **godkendt** med alle 37 principper og dokumenterede produktejerbeslutninger. Godkendte principper er udviklings- og reviewgrundlag fra 3.9.103. Nye/ændrede principper starter som udkast. AGENTS.md's allerede godkendte projektregler gælder uændret. Forslag, eksterne anbefalinger og produktspecifikke beslutninger skal gennemgås af produktejeren. Ved ændring bevares ID; fjernelse dokumenteres med et udgået ID, så ID'et aldrig genbruges. Kun en dokumenteret udtrykkelig beslutning gør et nyt katalogprincip godkendt. Produktionsgodkendelse eller bestået CI er ikke godkendelse af nye principper.

`docs/release-principle-review.json` beskriver releaseomfang og begrundet relevans for hvert ID. Baseline er et dateret testgrundlag fra en konkret bestået main-test. Verificeret afgrænset, delvist verificeret, ikke testet og afvigelse er selvstændige tilstande. Nyere resultater dokumenteres i den aktuelle PR-/main-test og dens rapport. Bevar eksplicitte begrænsninger, inklusive manuel kontrol, fysisk enhedsafprøvning og privat data, uden at tolke ingen registrerede afvigelser som fuld efterlevelse. Kontroller, der ikke er relevante for den konkrete ændring, er begrundet i releaseafgrænsningen og fritages ikke fra regressionstesten.

Ved ny release opdateres reviewversion, omfang, relevans og eventuelt verificeret baseline. Kontroller baseline-markører mod den afsluttede testlog med `node tools/principle-review.cjs --check-baseline <logfil>`. Generér katalog og den statiske danske/engelske Om appen-visning med `node tools/principle-review.cjs --prepare`. Regressionstesten validerer entydige ID'er, beslutninger, kilder, versioner, status og alle reviewposter. GitHub Actions bevarer hele testpakken og rapporterer matchende PASS-markører fra den aktuelle kørsel samt ikke-testede og manuelle punkter, uden at gøre et udkast bindende. Rapporten må ikke ændre testresultatet fra rød til grøn. Ingen samtaletekster eller private data offentliggøres.

Manuelle kontroller har egen status og dokumenteret evidens ved verificering. Under en godkendt katalogrevision kontrollerer release-rapporten godkendte, relevante principper og afviser uafklarede automatiske eller manuelle kontroller, medmindre der findes en dokumenteret udtrykkelig undtagelse og en afhjælpningsplan. Dette aktiveres ikke for katalogudkastet. En undtagelse kan aldrig tilsidesætte en fejlet regressionstest.

De fire faste livscyklusprincipper REL-001, REL-002, REL-003 og DATA-005 har dokumenteret forberedelseskontrol og obligatorisk efterfølgende kontrol før sammenfletning og efter publicering. Rapporten opregner de senere handlinger som afventende, ikke som beståede. De skal dokumenteres separat i issue/PR, før release kan afsluttes. Kun disse ID’er kan bruge forberedelsesstatus.

### Dataomfang i backupoversigten

Den foldbare sammenligning under Data er en beskrivelse af formaterne, ikke en kvittering for en faktisk backup eller synkronisering. `backupPayload()` bruges til primær lokal lagring, JSON-eksport og ZIP-filens `privat/logbog.json`. ZIP indeholder herudover `privat/indstillinger.json` fra `projectBackupSettings()` samt appfiler.

| Oplysninger | Kodegrundlag |
|---|---|
| Afsluttede og igangværende gemte sejladser | `entries`; sync-snapshot udelader igangværende sejladser |
| Selvstændige optankninger | `refuels` |
| Notater og besætning | `standaloneNotes`, `crewNames` |
| Egne steder og skjulte forslag | `portChanges`, `hiddenRecentDestinations` |
| Teknik og vedligeholdelse | `boatSpecs`, `maintenanceBook`, `maintenancePlan` (inkl. historik og billeder) |
| Bådprofil og logbogs-/serviceindstillinger | `projectBackupSettings()`, `syncSettingsSnapshot()` |
| Sprog, visning, nattilstand og menu | ZIP-indstillinger og lokal lagring, ikke registersync |
| Kladder og lokale revisioner | `grace-local-work.js`, ikke eksporteret |
| Loginsession | Lokal session i `trip-sync.mjs`, ikke en sikkerhedskopi |

`fullSyncSnapshot()` omfatter afsluttede sejladser og relevante registre, men adgang, login og en afsluttet synkronisering er forudsætninger for, at data faktisk findes på en anden enhed. Regressionstesten sammenholder oversigtens celler med de virkelige payload-byggere ved brug af syntetiske data.

### Dynamiske statusbeskeder

`GraceUX.setStatusText` bevarer den logiske besked, så uændret indhold ikke skrives igen ved genrendering. Ved almindelige statusbeskeder bruges persistente, visuelt klippede `role=status`-elementer. Alvorlig lagringsfejl har én dedikeret `role=alert`; den synlige lageradvarsel, cockpitstatus og backupstatus er samme situations forklaringer, ikke ekstra alarmer. Ved modal betjening vælges den aktive dialogs live-region, og lagringsfejl under inert gemning formidles efter transaktionens afslutning. Kortvarige normale baggrundsgemninger giver ikke yderligere fremdriftsoplæsning.

Vedligeholdelsens resultat- og meddelelsesregioner ligger uden for den genopbyggede tjekliste. Tankstatus formidler manglende eller forældet beregning, ikke en ny måling. Formularens eksplicitte afvisning kan fokusere fejlsammendraget, mens dynamisk feltfeedback bruger en særskilt region og knytter meddelelsen til feltet uden fokusskift. Ingen ændring af gemme-, brændstof- eller alarmberegninger. Automatiske DOM-/tilgængelighedstræ- og fokuskontroller er ikke det samme som en fysisk skærmlæserprøve.


### Delte backupkvitteringer (3.9.109)

Kvitteringer er metadata, ikke synkroniserede logbogsregistreringer. Først når brugeren
har bekræftet en konkret, gemt JSON- eller ZIP-fil på den aktuelle konto, registreres en
kvittering med type, versionsnummer, tidspunkt og SHA-256-kontrolsummer. Der sendes
ingen filnavne, stier, enhedsnavne, billeder eller registreringer. ZIP-kvitteringen kan
dække logbogsdelen særskilt fra indstillinger og appversion. Kladder og lokal
revisionshistorik er fortsat uden for disse eksportformater.

Kvitteringer bruger et særskilt ejerbegrænset register under `users/{uid}/registers`.
Der oprettes aldrig et kvitteringsregister automatisk. Først når ejeren har aktiveret
adgangen og oprettet et tomt, checksum-verificeret registerindeks med ét segment,
inkluderes kvitteringer i den eksisterende versionstjekkede synkronisering.
Højst 40 kvitteringer bevares. Ældre klienter kan fortsat ignorere dette register.
Appen sammenligner indholdet på ny efter hver vellykket fuld synkronisering, også hvis kvitteringen er uændret, og de matchende registreringer først er modtaget senere. Dette udløser ikke nye online-skrivninger af uændrede kvitteringer. En indstillingsspecifik påmindelse adskilles fra et behov for logbogskopi.
Den lokale ændringsjournal slettes ikke. Afvigende data eller indstillinger, en
skiftet konto, lagerfejl eller manglende registeraktivering kan ikke nulstille lokale behov.

**Ekstern aktivering:** GitHub Pages kan ikke ændre Firebase-adgangsregler.
Den ejerbegrænsede skabelon i Om appen indeholder en særskilt regel for netop
backupReceipts og backupReceipts--0000. Regler og et tomt register skal aktiveres
i Firebase med relevant adgang, godkendelse og syntetisk test. Indtil da fortsætter
eksisterende synkronisering og lokale kvitteringer uændret, og appen forklarer,
at delte kvitteringer afventer adgang. Ingen videre adgangsregler eller nøgleændringer
er nødvendige.

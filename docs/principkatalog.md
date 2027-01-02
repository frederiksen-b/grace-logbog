# Grace Companion – principkatalog

Revision 2 · 02.01.2027 · **Godkendt katalog**

Kataloget samler 43 afgrænsede principper. Det er ikke en påstand om at appen opfylder WCAG eller alle de anførte kriterier. De eksisterende, allerede godkendte projektregler i AGENTS.md gælder fortsat. Ny eller ændret katalogtekst træder først i kraft efter eksplicit godkendelse fra produktejeren. Oprindelse og godkendelse er adskilt.

## Sådan gennemgår og ændrer du kataloget

Henvis til det stabile ID (fx UX-001). Du kan godkende, ændre, tilføje eller afvise et princip i samtalen eller på GitHub-issue #146. Kataloget opdateres i en særskilt ændring efter din beslutning. Ved ændring bevares ID og historik. Ved fjernelse markeres ID som udgået, så det ikke genbruges. En godkendt release er ikke i sig selv en godkendelse af nye katalogregler.

Oprindelser: Eksisterende godkendt projektregel · Tidligere brugerkrav · Produktspecifik beslutning · Ekstern anbefaling · Nyt forslag. Prioritet **skal** eller **bør** fremgår af hvert princip. Godkendte principper er udviklings- og reviewgrundlag. [Samlet godkendelse 2027-01-02](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618).

## Oversigt

| ID | Princip | Oprindelse | Beslutning |
|---|---|---|---|
| [REL-001](#rel-001) | Registrér og afgræns brugerrettelser | Eksisterende godkendt projektregel | Godkendt |
| [REL-002](#rel-002) | Bevar gendannelsespunkt og releasegodkendelse | Eksisterende godkendt projektregel | Godkendt |
| [REL-003](#rel-003) | Samlet reproducerbar testpakke | Eksisterende godkendt projektregel | Godkendt |
| [REL-004](#rel-004) | Daterede statistikker med tydeligt datagrundlag | Produktspecifik beslutning | Godkendt |
| [REL-005](#rel-005) | Principrevision med eksplicit evidens | Nyt forslag | Godkendt |
| [UX-001](#ux-001) | Vis primære handlinger først | Eksisterende godkendt projektregel | Godkendt |
| [UX-002](#ux-002) | Ens udfoldning, information og navigation | Eksisterende godkendt projektregel | Godkendt |
| [UX-003](#ux-003) | Bevar brugerens position ved lokale ændringer | Eksisterende godkendt projektregel | Godkendt |
| [UX-004](#ux-004) | Land i korrekt kontekst ved genveje | Eksisterende godkendt projektregel | Godkendt |
| [UX-005](#ux-005) | Søgeord uafhængigt af rækkefølge | Eksisterende godkendt projektregel | Godkendt |
| [UX-006](#ux-006) | Skeln mellem ingen data og ingen søgeresultater | Eksisterende godkendt projektregel | Godkendt |
| [UX-007](#ux-007) | Tryg redigering og tydelige gemmehandlinger | Eksisterende godkendt projektregel | Godkendt |
| [UX-008](#ux-008) | GPS- og historikvalg aktiverer ikke kalender | Eksisterende godkendt projektregel | Godkendt |
| [VIS-001](#vis-001) | Kompakt, responsivt layout med fælles afstande | Eksisterende godkendt projektregel | Godkendt |
| [VIS-002](#vis-002) | Store betjeningsmål og synlig tastaturfokus | Eksisterende godkendt projektregel | Godkendt |
| [VIS-003](#vis-003) | Kontrollér information uden kun at bruge farve | Ekstern anbefaling | Godkendt |
| [VIS-004](#vis-004) | Læsevindue åbner med meningsfuldt fokus | Eksisterende godkendt projektregel | Godkendt |
| [VIS-005](#vis-005) | Digitale statusbeskeder uden unødigt fokusskift | Ekstern anbefaling | Godkendt |
| [VIS-006](#vis-006) | Kontrollér tekstforstørrelse på relevante visninger | Nyt forslag | Godkendt |
| [VIS-007](#vis-007) | Originalkilden er styrende | Produktspecifik beslutning | Godkendt |
| [VIS-008](#vis-008) | Visuelle markeringer er konkrete krav | Produktspecifik beslutning | Godkendt |
| [VIS-009](#vis-009) | Ingen ubegrundede afvigelser fra kilden | Produktspecifik beslutning | Godkendt |
| [VIS-010](#vis-010) | Visuel sammenligning af resultatet | Produktspecifik beslutning | Godkendt |
| [VIS-011](#vis-011) | Privat før- og efterdokumentation | Produktspecifik beslutning | Godkendt |
| [VIS-012](#vis-012) | Visuel lukning kræver visuel kontrol | Produktspecifik beslutning | Godkendt |
| [TXT-001](#txt-001) | Kort og operationelt dansk | Eksisterende godkendt projektregel | Godkendt |
| [TXT-002](#txt-002) | Sprog og visning ændrer ikke registreringer | Produktspecifik beslutning | Godkendt |
| [DATA-001](#data-001) | Skeln redigérbare data fra hentede og beregnede data | Eksisterende godkendt projektregel | Godkendt |
| [DATA-002](#data-002) | Bevar private registreringer og brug syntetiske testdata | Eksisterende godkendt projektregel | Godkendt |
| [DATA-003](#data-003) | Sikker lokal lagring og eksplicit gendannelse | Produktspecifik beslutning | Godkendt |
| [DATA-004](#data-004) | Synkroniseringskonflikter kræver sikre valg | Produktspecifik beslutning | Godkendt |
| [DATA-005](#data-005) | Offline og opdatering uden utilsigtet datatab | Produktspecifik beslutning | Godkendt |
| [DATA-006](#data-006) | Nul, manglende og beregnede værdier holdes adskilt | Produktspecifik beslutning | Godkendt |
| [WEA-001](#wea-001) | Alarmer og manglende vejrdata er synlige | Eksisterende godkendt projektregel | Godkendt |
| [WEA-002](#wea-002) | Personlige vindgrænser har ens status | Eksisterende godkendt projektregel | Godkendt |
| [WEA-003](#wea-003) | Kildefortælling og fyld kun manglende vejrdata | Produktspecifik beslutning | Godkendt |
| [WEA-004](#wea-004) | Farvandskontrol må ikke foregive sikkerhed ved manglende data | Tidligere brugerkrav | Godkendt |
| [GRA-001](#gra-001) | Fælles signaturer for dataserier og vejrikoner | Eksisterende godkendt projektregel | Godkendt |
| [GRA-002](#gra-002) | Læselige grafer og skjulte lange forklaringer | Eksisterende godkendt projektregel | Godkendt |
| [GRA-003](#gra-003) | Korrekte afvigelser og fulde timer | Produktspecifik beslutning | Godkendt |
| [LOG-001](#log-001) | Logbogskort viser relevante fakta og sekundære handlinger | Eksisterende godkendt projektregel | Godkendt |
| [LOG-002](#log-002) | Kortgrundlag skelnes fra virkeligt GPS-spor | Eksisterende godkendt projektregel | Godkendt |
| [LOG-003](#log-003) | Vedligeholdelse og servicehistorik bevares | Produktspecifik beslutning | Godkendt |

## Senest dokumenterede testgrundlag

Version 3.9.111 · [02.01.2027 / GitHub-test](https://github.com/frederiksen-b/grace-logbog/actions/runs/53284115784) · commit `2a4088fde944440f69fc91c1d25fe1217b629c8d`.

Verificeret afgrænset: 7 · Delvist verificeret: 26 · Ikke testet: 10 · Afvigelser: 0. Tallene tæller principper, ikke krav eller procentvis efterlevelse. Kun navngivne tests, der er fundet i testloggen, er anvendt som evidens. Fravær af en registreret afvigelse er ikke bevis for fravær af fejl.

Udgivelse 3.9.112: Vejranalysens afvigelser, konteksthjælp og kildeforklaringer, direkte redigering af sejlads, kortfattet motorandel, fastholdelse af scrollposition, ens tilføjelsesknap og sikkerhedskopikvittering mellem enheder.

Relevant: 38 · Ikke direkte relevant: 5. Sidstnævnte er begrundet i releaseafgrænsningen og fritages ikke fra den fulde regressionstest.

## Principper

### REL-001

**Registrér og afgræns brugerrettelser**

Udgivelse og styring · GitHub og releaseplan · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Sporbarhed gør det muligt at følge fejl uden dubletter.

**Acceptkriterier**
- Opret eller opdatér issue før implementering. Bekræft nummer og link.
- Hold godkendt releaseomfang fast. Nye ønsker registreres separat.
- Luk kun implementerede og verificerede krav.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #122](https://github.com/frederiksen-b/grace-logbog/issues/122)
- [GitHub-issue #145](https://github.com/frederiksen-b/grace-logbog/issues/145)

**Kontrolmetode**
- Ingen navngiven automatisk kontrol endnu.
- Manuel: Gennemgå issue, PR, backlog og brugerens godkendelse.

**Baseline: Ikke testet.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Obligatorisk release- og databeskyttelseskontrol.

**Manuel kontrol for 3.9.112:** Forberedelse verificeret – obligatorisk releaseopfølgning afventer. 3.9.111 main-test med 169 PASS, publiceret versionsfil og gendannelsespunkt verificeret. Kandidat, main og Pages kontrolleres særskilt. [Evidens](https://github.com/frederiksen-b/grace-logbog/tree/gendannelse/3.9.111-grafer-og-aar).

**Obligatorisk releaseopfølgning (ikke gennemført i kandidaten):** Før sammenfletning: Kontrollér PR-omfang og backlog mod godkendelsen. Efter sammenfletning: Luk først issue efter verificeret levering.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286408115) Godkendt uden ændring ved områdevis gennemgang.

### REL-002

**Bevar gendannelsespunkt og releasegodkendelse**

Udgivelse og styring · Alle udgivelser · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

En testet produktionsversion skal kunne genfindes.

**Acceptkriterier**
- Verificér navngivet gendannelsespunkt før arbejdet.
- Udfør hele testpakken før sammenfletning. Afvent udtrykkelig produktionsgodkendelse.
- Efter sammenfletning: kontrollér main, publicerede appfiler og nyt gendannelsespunkt.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub Docs, About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) (kontrolleret 01.01.2027)

**Kontrolmetode**
- Ingen navngiven automatisk kontrol endnu.
- Manuel: Kontrollér recovery-SHA, godkendelse, PR-test, main-test og Pages manuelt.

**Baseline: Ikke testet.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Obligatorisk release- og databeskyttelseskontrol.

**Manuel kontrol for 3.9.112:** Forberedelse verificeret – obligatorisk releaseopfølgning afventer. 3.9.111 main-test med 169 PASS, publiceret versionsfil og gendannelsespunkt verificeret. Kandidat, main og Pages kontrolleres særskilt. [Evidens](https://github.com/frederiksen-b/grace-logbog/tree/gendannelse/3.9.111-grafer-og-aar).

**Obligatorisk releaseopfølgning (ikke gennemført i kandidaten):** Før sammenfletning: Verificér aktuelt gendannelsespunkt, bestået PR-test og særskilt produktionsgodkendelse. Efter sammenfletning: Verificér bestået main-test, publicerede appfiler og nyt navngivet gendannelsespunkt.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286408115) Godkendt uden ændring ved områdevis gennemgang.

### REL-003

**Samlet reproducerbar testpakke**

Udgivelse og styring · Kode, CI og version · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Fejl må ikke skjules, og versions- og kildetal skal stemme.

**Acceptkriterier**
- Node/Chromium-regression køres. Hvis lokalt Chromium mangler, dokumenteres dette.
- Ingen CI-skip eller svækkelse af tests. Hele PR- og main-testen forbliver obligatorisk i arbejdsgangen.
- Kontrollér statiske versions- og kodetal uden at CI omskriver dem.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [Projektets arkitektur og datagrundlag (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/docs/arkitektur.md)

**Kontrolmetode**
- Automatisk: source counts for
- Automatisk: verified Git history:
- Automatisk: real Chromium: fresh app, desktop/mobile banner
- Manuel: Bekræft at hele workflowet faktisk er grønt. Fysisk enhedstest dokumenteres særskilt.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Obligatorisk release- og databeskyttelseskontrol.

**Manuel kontrol for 3.9.112:** Forberedelse verificeret – obligatorisk releaseopfølgning afventer. 3.9.111 main-test med 169 PASS, publiceret versionsfil og gendannelsespunkt verificeret. Kandidat, main og Pages kontrolleres særskilt. [Evidens](https://github.com/frederiksen-b/grace-logbog/tree/gendannelse/3.9.111-grafer-og-aar).

**Obligatorisk releaseopfølgning (ikke gennemført i kandidaten):** Før sammenfletning: Kontrollér hele PR-workflowets faktiske resultat. Efter sammenfletning: Kontrollér hele main-workflowets resultat. Dokumentér fysisk enhedsafprøvning særskilt.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286408115) Godkendt uden ændring ved områdevis gennemgang.

### REL-004

**Daterede statistikker med tydeligt datagrundlag**

Udgivelse og styring · Om appen · Prioritet: skal · Produktspecifik beslutning · Godkendt

Issues, PR og commits er ikke det samme.

**Acceptkriterier**
- Vis dateret GitHub-snapshot og skeln mellem issue- og PR-optælling.
- Vis ikke snapshot som live eller antal udførte ønsker.

**Kilder**
- [GitHub-issue #145](https://github.com/frederiksen-b/grace-logbog/issues/145)
- [Projektets arkitektur og datagrundlag (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/docs/arkitektur.md)

**Kontrolmetode**
- Automatisk: distinct GitHub issue and pull request snapshot counts:
- Automatisk: distinct GitHub issue and pull request counts visible in Danish and English

**Baseline: Verificeret afgrænset.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Ikke påkrævet. Ingen særskilt manuel kontrol defineret. Fuld regression kræves.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286408115) Godkendt uden ændring ved områdevis gennemgang.

### REL-005

**Principrevision med eksplicit evidens**

Udgivelse og styring · Fremtidige releasevurderinger · Prioritet: skal · Nyt forslag · Godkendt

Et katalog må ikke foregive at alle brede krav er opfyldt.

**Acceptkriterier**
- Bevar stabile ID’er og skeln mellem oprindelse, godkendelse og testresultat.
- Angiv relevans og begrundelse for hvert princip. Delkontrol og manglende evidens vises særskilt.
- Vis afvigelser med begrundelse og afhjælpning. Ingen forslag gøres bindende før produktejerens accept.

**Kilder**
- [GitHub-issue #146](https://github.com/frederiksen-b/grace-logbog/issues/146)

**Kontrolmetode**
- Automatisk: principle catalogue, owner decisions and release-review validation
- Automatisk: principle snapshot and review status visible in Danish and English
- Manuel: Gennemgå samtlige nye og ændrede principper med produktejeren.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. Katalog revision 2 har 43 godkendte principper. Ingen nye eller ændrede principper i kandidaten; eksisterende ejergodkendelse på PR #182 er bevaret. [Evidens](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286408115) Godkendt uden ændring ved områdevis gennemgang.

### UX-001

**Vis primære handlinger først**

Navigation og betjening · Hele appen · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Vigtige funktioner skal kunne findes hurtigt, også under sejlads.

**Acceptkriterier**
- Prioritér handlinger og vigtige oplysninger, derefter detaljer.
- Brug trepriksmenu til sekundære handlinger. Nødhandlinger og aktive alarmer er tydelige.
- Saml logisk beslægtede afsnit, ikke forskellige opgaver.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #95](https://github.com/frederiksen-b/grace-logbog/issues/95)
- [GitHub-issue #124](https://github.com/frederiksen-b/grace-logbog/issues/124)
- [GitHub-issue #126](https://github.com/frederiksen-b/grace-logbog/issues/126)
- [GitHub-issue #143](https://github.com/frederiksen-b/grace-logbog/issues/143)
- [GitHub-issue #153](https://github.com/frederiksen-b/grace-logbog/issues/153)

**Kontrolmetode**
- Automatisk: main-content activity automatically collapses sidebar
- Automatisk: 48 all-clear weather disclosure layouts
- Manuel: Visuel gennemgang af ændrede skærme og vigtigste handlinger.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. Gennemgået faktiske syntetiske skærmbilleder: P21 motorandel, P24–27 vejrfortolkning, P30 KPI, P37 opdatering, P38 historik, P50 før graf, P53 advarsel og redigering, P54 tilføjelse, P72–74 kildetabel. Primære handlinger og alarmer bevaret. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286431598) Godkendt uden ændring ved områdevis gennemgang.

### UX-002

**Ens udfoldning, information og navigation**

Navigation og betjening · Fælles komponenter · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Ikoner skal beskrive, hvilken type funktion de udfører.

**Acceptkriterier**
- Højrestillet vinkelpil til fold ud/ind med native semantik.
- Informationsikon til kort kontekstforklaring, navngivet knap til handling og link til navigation.
- Adskil kurvevalg og forklaring af datagrundlag.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #107](https://github.com/frederiksen-b/grace-logbog/issues/107)
- [GitHub-issue #118](https://github.com/frederiksen-b/grace-logbog/issues/118)
- [GitHub-issue #123](https://github.com/frederiksen-b/grace-logbog/issues/123)

**Kontrolmetode**
- Automatisk: 30 compact marine-check layouts
- Automatisk: contextual source and alarm dialogs
- Manuel: Kontrollér tastatur, skærmlæser og ens ikonbetydning i ændrede afsnit.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Afvigelse. Fælles vind-/vindstød- og plusikoner afstemt visuelt. Tastatur, returfokus og tilgængelighedstræ samt navngivne dialoger kontrolleret i Chromium. Faktisk skærmlæser er ikke afprøvet. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Afvigelse i denne release:** Faktisk skærmlæser kan ikke udføres i det aktuelle testmiljø. Ejer har godkendt udsættelse, ikke erklæret testen bestået. Afhjælpning: Afprøv faktisk skærmlæser efter udgivelsen, uden at ændre private data; registrér eventuelle afvigelser som åbne issues. [Godkendt undtagelse](https://github.com/frederiksen-b/grace-logbog/pull/183#issuecomment-8306797355).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286431598) Godkendt uden ændring ved områdevis gennemgang.

### UX-003

**Bevar brugerens position ved lokale ændringer**

Navigation og betjening · Foldbare sektioner og dialoger · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Udfoldning må ikke få brugeren til at miste kontekst.

**Acceptkriterier**
- Bevar aktiveret overskrifts placering så langt scrollområdet tillader.
- Afbryd scrollkorrektion ved ny brugerbevægelse. Automatiske fokusskift kun ved nødvendighed.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)

**Kontrolmetode**
- Ingen navngiven automatisk kontrol endnu.
- Manuel: Afprøv gentagne udfoldninger i stående/liggende mobil, dialog og med hurtige brugerbevægelser.

**Baseline: Ikke testet.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. P37 før, under og efter opdatering kontrolleret på 390 og 1440 px; browserregression dækker stående/liggende mobil, dialog, scrollanker og afbrydelse ved ny brugerbevægelse. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286431598) Godkendt uden ændring ved områdevis gennemgang.

### UX-004

**Land i korrekt kontekst ved genveje**

Navigation og betjening · Links til tur, graf, opgave eller sektion · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

En genvej skal føre direkte til brugerens mål.

**Acceptkriterier**
- Vælg korrekt kontekst og åbn nødvendige overordnede afsnit.
- Fokusér relevant overskrift frem for et tilfældigt felt. Tag højde for fast navigation og returvej.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #129](https://github.com/frederiksen-b/grace-logbog/issues/129)
- [WCAG 2.2, 2.4.11 Focus Not Obscured (Minimum), AA](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) (kontrolleret 01.01.2027)

**Kontrolmetode**
- Automatisk: analysis links select voyage year, month and signed mean or signed maximum
- Automatisk: Stage 7: five independently selected sections
- Manuel: Kontrollér nye genveje på tastatur og touch.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Afvigelse. Faktisk P53 genvej i motortællerens advarsel kontrolleret visuelt; browser åbner tidligere sejlads, gemmer/annullerer og bevarer kladden. Tastatur og emuleret touch er kontrolleret. Fysisk touchbetjening er ikke afprøvet. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Afvigelse i denne release:** Fysisk touchbetjening kan ikke udføres i det aktuelle testmiljø. Ejer har godkendt udsættelse, ikke erklæret testen bestået. Afhjælpning: Afprøv fysisk touchbetjening efter udgivelsen, uden at ændre private data; registrér eventuelle afvigelser som åbne issues. [Godkendt undtagelse](https://github.com/frederiksen-b/grace-logbog/pull/183#issuecomment-8306797355).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286431598) Godkendt uden ændring ved områdevis gennemgang.

### UX-005

**Søgeord uafhængigt af rækkefølge**

Navigation og betjening · Fritekstsøgning · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Brugeren skal kunne finde en registrering uden at kende ordstillingen.

**Acceptkriterier**
- Match alle søgeord på tværs af relevante felter.
- Bevar delord, datoformater og separat eksakt identitetsmatch.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #132](https://github.com/frederiksen-b/grace-logbog/issues/132)

**Kontrolmetode**
- Automatisk: order-independent search, Danish characters, date and text, exact registry suggestions

**Baseline: Verificeret afgrænset.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Ikke direkte relevant. Denne funktion ændres ikke direkte i etapen. Fuld regression bevares.

**Manuel kontrol for 3.9.112:** Ikke direkte relevant. Ingen direkte funktionsændring.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286431598) Godkendt uden ændring ved områdevis gennemgang.

### UX-006

**Skeln mellem ingen data og ingen søgeresultater**

Navigation og betjening · Lister og registre · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Feedback skal hjælpe brugeren videre.

**Acceptkriterier**
- Giv kort resultatstatus. Tilbyd ryd søgning/nulstil filtre uden datatab.
- Bevar sortering og fokus. Vis ikke manglende data som godkendte.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #109](https://github.com/frederiksen-b/grace-logbog/issues/109)
- [WCAG 2.2, 4.1.3 Status Messages, AA](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) (kontrolleret 01.01.2027)

**Kontrolmetode**
- Automatisk: 48 shared table/card records, long-place search
- Manuel: Kontrollér tomme og filtrerede endestater, fokus og skærmlæser.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Afvigelse. Tomt målepanel, første måling, sletning/retur til tom tilstand, filter og tom søgning samt tilgængelighedstræ og fokus kontrolleret i Chromium. Faktisk skærmlæser er ikke afprøvet. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Afvigelse i denne release:** Faktisk skærmlæser kan ikke udføres i det aktuelle testmiljø. Ejer har godkendt udsættelse, ikke erklæret testen bestået. Afhjælpning: Afprøv faktisk skærmlæser efter udgivelsen, uden at ændre private data; registrér eventuelle afvigelser som åbne issues. [Godkendt undtagelse](https://github.com/frederiksen-b/grace-logbog/pull/183#issuecomment-8306797355).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286431598) Godkendt uden ændring ved områdevis gennemgang.

### UX-007

**Tryg redigering og tydelige gemmehandlinger**

Navigation og betjening · Formularer og lagring · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Brugeren skal kunne annullere eller gemme bevidst.

**Acceptkriterier**
- Primær Gem efter Annuller. Arkivér/slet/flyt har ikke samme prioritet.
- Vis feltfejl med tekst og konkret mulighed for rettelse. Bevar indtastninger ved fejl.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #118](https://github.com/frederiksen-b/grace-logbog/issues/118)
- [WCAG 2.2, 3.3.1 Error Identification, A](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) (kontrolleret 01.01.2027)

**Kontrolmetode**
- Automatisk: common settings save, pending edit warning
- Automatisk: Stage B: save bar only for drafts
- Manuel: Gennemgå nye formularer med tomme og ugyldige værdier.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. P53 faktisk formular med motortidsvalidering og gem/annullér, manglende værdier og P54 tom/målerække kontrolleret i syntetisk browserregression; ingen private data. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286431598) Godkendt uden ændring ved områdevis gennemgang.

### UX-008

**GPS- og historikvalg aktiverer ikke kalender**

Navigation og betjening · Stedvalg ved sejlads · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Valg af sted er ikke et ønske om tidsredigering.

**Acceptkriterier**
- Gendan fokus på relevant betjening efter stedvalg.
- Dato eller klokkeslæt må ikke automatisk aktiveres eller ændres.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #115](https://github.com/frederiksen-b/grace-logbog/issues/115)

**Kontrolmetode**
- Automatisk: GPS, typed and recent place choices restore focus without focusing date picker or changing departure time

**Baseline: Verificeret afgrænset.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Ikke direkte relevant. Denne funktion ændres ikke direkte i etapen. Fuld regression bevares.

**Manuel kontrol for 3.9.112:** Ikke direkte relevant. Ingen direkte funktionsændring.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286431598) Godkendt uden ændring ved områdevis gennemgang.

### VIS-001

**Kompakt, responsivt layout med fælles afstande**

Layout og tilgængelighed · Hele appen · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Mindre scroll må ikke koste læsbarhed.

**Acceptkriterier**
- Dimensionér felter efter forventet indhold. Ingen faste højder til flerlinjet tekst.
- Tal med enhed og dato med tid hænger sammen. Brede tabeller får eget scrollområde.
- Kontrollér smalle og brede skærme uden utilsigtet vandret sidescroll.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #131](https://github.com/frederiksen-b/grace-logbog/issues/131)
- [WCAG 2.2, 1.4.10 Reflow, AA](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) (kontrolleret 01.01.2027)

**Kontrolmetode**
- Automatisk: shared dialog structure, responsive date/time controls, touch targets
- Automatisk: Stage 7: five independently selected sections
- Manuel: Afprøv nye visninger ved tekstforstørrelse og på fysisk telefon.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Afvigelse. Visuel gennemgang af 390 px og desktop samt særskilt 200 % tekststørrelse og reflow i browser. Fysisk telefon er ikke afprøvet. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Afvigelse i denne release:** Fysisk telefon kan ikke udføres i det aktuelle testmiljø. Ejer har godkendt udsættelse, ikke erklæret testen bestået. Afhjælpning: Afprøv fysisk telefon efter udgivelsen, uden at ændre private data; registrér eventuelle afvigelser som åbne issues. [Godkendt undtagelse](https://github.com/frederiksen-b/grace-logbog/pull/183#issuecomment-8306797355).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286446329) Godkendt uden ændring ved områdevis gennemgang.

### VIS-002

**Store betjeningsmål og synlig tastaturfokus**

Layout og tilgængelighed · Interaktive kontroller · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Betjening ombord skal fungere også på mindre skærme.

**Acceptkriterier**
- Tilstræb mindst 44 × 44 CSS-pixel berøringsmål. Formularbetjening følger projektets minimum.
- Fast navigation må ikke skjule tastaturfokus. Bevar kontrast i tre displaytemaer.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [WCAG 2.2, 2.5.5 Target Size (Enhanced), AAA](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) (kontrolleret 01.01.2027)
- [WCAG 2.2, 2.4.11 Focus Not Obscured (Minimum), AA](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) (kontrolleret 01.01.2027)
- [Apple HIG, Buttons (44 × 44 pt anbefales til iOS, ikke en webstandard)](https://developer.apple.com/design/human-interface-guidelines/buttons?changes=la_11) (kontrolleret 01.01.2027)

**Kontrolmetode**
- Automatisk: shared dialog structure, responsive date/time controls, touch targets
- Automatisk: actual keyboard and touch, modal focus
- Manuel: Gennemgå fysiske touchmål, tastaturrækkefølge og zoom.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Afvigelse. 44 CSS-pixel berøringsmål og fælles plusknapper, tastaturfokus og 200 % reflow kontrolleret i Chromium. Fysisk touchbetjening er ikke afprøvet. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Afvigelse i denne release:** Fysisk touchbetjening kan ikke udføres i det aktuelle testmiljø. Ejer har godkendt udsættelse, ikke erklæret testen bestået. Afhjælpning: Afprøv fysisk touchbetjening efter udgivelsen, uden at ændre private data; registrér eventuelle afvigelser som åbne issues. [Godkendt undtagelse](https://github.com/frederiksen-b/grace-logbog/pull/183#issuecomment-8306797355).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286446329) Godkendt uden ændring ved områdevis gennemgang.

### VIS-003

**Kontrollér information uden kun at bruge farve**

Layout og tilgængelighed · Status, advarsler og grafer · Prioritet: bør · Ekstern anbefaling · Godkendt

Brugere må kunne forstå status uden at se farven.

**Acceptkriterier**
- Status fremgår af tekst eller anden ikke-farvebaseret betydning.
- Vis ukendt og utilgængeligt adskilt fra normal status.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [WCAG 2.2, 1.4.1 Use of Color, A](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) (kontrolleret 01.01.2027)
- [GitHub-issue #144](https://github.com/frederiksen-b/grace-logbog/issues/144)
- [GitHub-issue #155](https://github.com/frederiksen-b/grace-logbog/issues/155)

**Kontrolmetode**
- Automatisk: departure warning distinguishes actual below-limit reading and unavailable mean wind
- Automatisk: shared wind series signatures for DMI, forecast, own and endpoints
- Manuel: Afprøv med farvesynssimulering og skærmlæser.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Afvigelse. Achromatopsi-simulering, symbol-/tekstforskel, tilgængelighedstræ og kontrast i normal-, kontrast- og natvisning bestået. Faktisk skærmlæser er ikke afprøvet. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Afvigelse i denne release:** Faktisk skærmlæser kan ikke udføres i det aktuelle testmiljø. Ejer har godkendt udsættelse, ikke erklæret testen bestået. Afhjælpning: Afprøv faktisk skærmlæser efter udgivelsen, uden at ændre private data; registrér eventuelle afvigelser som åbne issues. [Godkendt undtagelse](https://github.com/frederiksen-b/grace-logbog/pull/183#issuecomment-8306797355).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286446329) Godkendt uden ændring ved områdevis gennemgang.

### VIS-004

**Læsevindue åbner med meningsfuldt fokus**

Layout og tilgængelighed · Lange popups, læse- og datavinduer · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Først indhold, derefter betjeningskontroller.

**Acceptkriterier**
- Åbn læsevinduet fra toppen med fokus på overskriften.
- Bevar naturlig Tab, luk/retur og synligt fokus. Redigering og sikkerhedsalarm bevarer kontekstafhængigt fokus.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #118](https://github.com/frederiksen-b/grace-logbog/issues/118)
- [W3C APG, Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) (kontrolleret 01.01.2027)
- [WCAG 2.2, 2.4.11 Focus Not Obscured (Minimum), AA](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) (kontrolleret 01.01.2027)

**Kontrolmetode**
- Automatisk: contextual source and alarm dialogs
- Automatisk: actual keyboard and touch, modal focus
- Manuel: Afprøv NVDA/VoiceOver og returfokus på fysisk enhed.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Afvigelse. Fokus på overskrift og tilbage til valgt kontrol er kontrolleret i Chromium; tilgængelighedstræ navngiver dialogerne. NVDA/VoiceOver og fysisk returfokus er ikke afprøvet. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Afvigelse i denne release:** NVDA/VoiceOver og fysisk returfokus kan ikke udføres i det aktuelle testmiljø. Ejer har godkendt udsættelse, ikke erklæret testen bestået. Afhjælpning: Afprøv nvda/voiceover og fysisk returfokus efter udgivelsen, uden at ændre private data; registrér eventuelle afvigelser som åbne issues. [Godkendt undtagelse](https://github.com/frederiksen-b/grace-logbog/pull/183#issuecomment-8306797355).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286446329) Godkendt uden ændring ved områdevis gennemgang.

### VIS-005

**Digitale statusbeskeder uden unødigt fokusskift**

Layout og tilgængelighed · Filtre, asynkrone resultater, validering · Prioritet: bør · Ekstern anbefaling · Godkendt

Vigtige statusændringer bør kunne opfattes med hjælpemidler.

**Acceptkriterier**
- Vigtige dynamiske statusbeskeder kan formidles uden at flytte fokus.
- Fejl identificerer felt og årsag i tekst.

**Kilder**
- [WCAG 2.2, 4.1.3 Status Messages, AA](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) (kontrolleret 01.01.2027)
- [WCAG 2.2, 3.3.1 Error Identification, A](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) (kontrolleret 01.01.2027)
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)

**Kontrolmetode**
- Automatisk: status message model: persistent named live regions
- Automatisk: VIS-005 status browser: persistent accessible regions
- Manuel: Manuel audit med skærmlæser og tastatur af kritiske dynamiske statusbeskeder.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Afvigelse. Browserkontrol af vedvarende statusregioner, én akut lageradvarsel, ingen dubletter/fokusskift, dansk/engelsk og fejltilknytning bestået. Faktisk skærmlæser er ikke afprøvet. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Afvigelse i denne release:** Faktisk skærmlæser kan ikke udføres i det aktuelle testmiljø. Ejer har godkendt udsættelse, ikke erklæret testen bestået. Afhjælpning: Afprøv faktisk skærmlæser efter udgivelsen, uden at ændre private data; registrér eventuelle afvigelser som åbne issues. [Godkendt undtagelse](https://github.com/frederiksen-b/grace-logbog/pull/183#issuecomment-8306797355).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286446329) Godkendt uden ændring ved områdevis gennemgang.

### VIS-006

**Kontrollér tekstforstørrelse på relevante visninger**

Layout og tilgængelighed · Nye og ændrede skærme · Prioritet: bør · Nyt forslag · Godkendt

Større tekst og zoom kan afsløre fejl, som viewporttest alene ikke finder.

**Acceptkriterier**
- Kontrollér 200 % tekstforstørrelse og reflow i relevante visninger.
- Tillad meningsfuld selvstændig scroll til brede grafer og tabeller. Dokumentér undtagelser.

**Kilder**
- [WCAG 2.2, 1.4.10 Reflow, AA](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) (kontrolleret 01.01.2027)
- [GitHub-issue #146](https://github.com/frederiksen-b/grace-logbog/issues/146)

**Kontrolmetode**
- Ingen navngiven automatisk kontrol endnu.
- Manuel: Test tekstforstørrelse og browserzoom med relevante hjælpeværktøjer.

**Baseline: Ikke testet.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Afvigelse. Særskilt 200 % tekstforstørrelse og 2x reflow på 640 px CSS-viewport i Chromium; kritiske kontroller og grafvalg bevaret. Fysiske hjælpeværktøjer er ikke afprøvet. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Afvigelse i denne release:** Fysiske hjælpeværktøjer kan ikke udføres i det aktuelle testmiljø. Ejer har godkendt udsættelse, ikke erklæret testen bestået. Afhjælpning: Afprøv fysiske hjælpeværktøjer efter udgivelsen, uden at ændre private data; registrér eventuelle afvigelser som åbne issues. [Godkendt undtagelse](https://github.com/frederiksen-b/grace-logbog/pull/183#issuecomment-8306797355).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286446329) Godkendt uden ændring ved områdevis gennemgang.

### VIS-007

**Originalkilden er styrende**

Layout og tilgængelighed · Visuelle fejlrettelser og nye visninger · Prioritet: skal · Produktspecifik beslutning · Godkendt

Brug original tekst og originalt skærmbillede som primær kilde. En opsummeret issuebeskrivelse kan ikke erstatte dem.

**Acceptkriterier**
- Brug original tekst og originalt skærmbillede som primær kilde. En opsummeret issuebeskrivelse kan ikke erstatte dem.

**Kilder**
- [Godkendelse af kildetro visuel implementering](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618)

**Kontrolmetode**
- Ingen navngiven automatisk kontrol endnu.
- Manuel: Afstem hvert berørt acceptpunkt med originalkilden.

**Baseline: Ikke testet.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. Private originaltekster og skærmbilleder for P21,24–27,30–31,37–38,50,53–54,66,72–74 afstemt mod faktisk kandidat; øvrige punkter forbliver i egne pakker. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-02](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618) Udtrykkeligt godkendt af produktejeren.

### VIS-008

**Visuelle markeringer er konkrete krav**

Layout og tilgængelighed · Visuelle fejlrettelser og nye visninger · Prioritet: skal · Produktspecifik beslutning · Godkendt

Behandl pile, indramninger, markeringer og anviste placeringer som konkrete acceptkrav.

**Acceptkriterier**
- Behandl pile, indramninger, markeringer og anviste placeringer som konkrete acceptkrav.

**Kilder**
- [Godkendelse af kildetro visuel implementering](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618)

**Kontrolmetode**
- Ingen navngiven automatisk kontrol endnu.
- Manuel: Kontrollér markeret element, position og kontekst mod kilden.

**Baseline: Ikke testet.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. Markerede placeringer af P30 KPI-scope, P37 opdateringsknap, P50 hjælp over graf, P53 link i motortælleradvarsel, P54 fælles plus og P72–74 info i måletabel kontrolleret. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-02](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618) Udtrykkeligt godkendt af produktejeren.

### VIS-009

**Ingen ubegrundede afvigelser fra kilden**

Layout og tilgængelighed · Visuelle fejlrettelser og nye visninger · Prioritet: skal · Produktspecifik beslutning · Godkendt

Ændr ikke den angivne placering, funktion eller betydning frit. Dokumentér nødvendige afvigelser, og indhent godkendelse af ændret omfang.

**Acceptkriterier**
- Ændr ikke den angivne placering, funktion eller betydning frit. Dokumentér nødvendige afvigelser, og indhent godkendelse af ændret omfang.

**Kilder**
- [Godkendelse af kildetro visuel implementering](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618)

**Kontrolmetode**
- Ingen navngiven automatisk kontrol endnu.
- Manuel: Sammenlign krav og ændring, og registrér eventuelle godkendte afvigelser.

**Baseline: Ikke testet.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. Originalerne og aktuelle skærme afstemt. Ingen ændring i aftalt funktion eller placering; fysisk testudsættelse dokumenteres særskilt. P74 kortere tryktendens-label er planlagt i 3.9.114. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-02](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618) Udtrykkeligt godkendt af produktejeren.

### VIS-010

**Visuel sammenligning af resultatet**

Layout og tilgængelighed · Visuelle fejlrettelser og nye visninger · Prioritet: skal · Produktspecifik beslutning · Godkendt

Sammenhold den faktisk renderede skærm med originalen på relevant skærmstørrelse og orientering.

**Acceptkriterier**
- Sammenhold den faktisk renderede skærm med originalen på relevant skærmstørrelse og orientering.

**Kilder**
- [Godkendelse af kildetro visuel implementering](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618)

**Kontrolmetode**
- Ingen navngiven automatisk kontrol endnu.
- Manuel: Kontrollér placering, visuel hierarki, form, tekst og berøringsmål.

**Baseline: Ikke testet.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. Visuel efterkontrol af hierarki, form, tekst og placering; 44 CSS-pixel fælles plusmål verificeret; P53 linkkontrast rettet og genafprøvet i natvisning. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-02](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618) Udtrykkeligt godkendt af produktejeren.

### VIS-011

**Privat før- og efterdokumentation**

Layout og tilgængelighed · Visuelle fejlrettelser og nye visninger · Prioritet: skal · Produktspecifik beslutning · Godkendt

Gem før- og efterevidens for visuelle fejl uden at offentliggøre private billeder eller logbogsdata.

**Acceptkriterier**
- Gem før- og efterevidens for visuelle fejl uden at offentliggøre private billeder eller logbogsdata.

**Kilder**
- [Godkendelse af kildetro visuel implementering](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618)

**Kontrolmetode**
- Ingen navngiven automatisk kontrol endnu.
- Manuel: Kontrollér privat evidens og kandidatens version.

**Baseline: Ikke testet.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. 43 filer med CI-artifact inkl. zip og syntetiske skærmbilleder fra version 3.9.112 hentet privat; originalfiler og afstemningsliste holdes uden for offentligt repository. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-02](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618) Udtrykkeligt godkendt af produktejeren.

### VIS-012

**Visuel lukning kræver visuel kontrol**

Layout og tilgængelighed · Visuelle fejlrettelser og nye visninger · Prioritet: skal · Produktspecifik beslutning · Godkendt

Automatiske funktionstests og CSS-kontrol er ikke tilstrækkelig dokumentation for visuelle krav. Hold punktet åbent indtil visuel kontrol er dokumenteret.

**Acceptkriterier**
- Automatiske funktionstests og CSS-kontrol er ikke tilstrækkelig dokumentation for visuelle krav. Hold punktet åbent indtil visuel kontrol er dokumenteret.

**Kilder**
- [Godkendelse af kildetro visuel implementering](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618)

**Kontrolmetode**
- Ingen navngiven automatisk kontrol endnu.
- Manuel: Kontrollér faktisk visuel evidens og sporbarhed før lukning.

**Baseline: Ikke testet.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. Faktiske syntetiske efterbilleder og browserhandlinger dokumenteret i PR #183, CI 53291467113 og privat afstemningsliste. Issues lukkes først efter main/Pages og verificeret gendannelsespunkt. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-02](https://github.com/frederiksen-b/grace-logbog/pull/182#issuecomment-8294614618) Udtrykkeligt godkendt af produktejeren.

### TXT-001

**Kort og operationelt dansk**

Tekst og sprog · Brugerrettede tekster · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Kort tekst gør appen mere anvendelig i stående mobilvisning.

**Acceptkriterier**
- Brug korte naturlige sætninger uden semikolon i nye brugerrettede tekster.
- Bevar nødvendige kilder, sikkerhedsoplysninger og validering. Fold detaljer sammen.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #142](https://github.com/frederiksen-b/grace-logbog/issues/142)
- [GitHub-issue #118](https://github.com/frederiksen-b/grace-logbog/issues/118)

**Kontrolmetode**
- Automatisk: app copy audit:
- Automatisk: Danish and English wind graph copy:
- Automatisk: English route wind help and partial sync status with unchanged data and safety caveats
- Manuel: Læs nye dansk/engelske tekster. #142 er fortsat åben for den eksisterende app.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. Læst og sammenholdt ændrede kort og forklaringer som helhed: motorandel, timeafvigelse, kilder, datagrundlag, historik, tidligere sejlads og måletabel. Danske/engelske tekster gennemgået i ændringsdiff og automatiske renderede tilstande; P21 uden dobbelt antal. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286461010) Godkendt uden ændring ved områdevis gennemgang.

### TXT-002

**Sprog og visning ændrer ikke registreringer**

Tekst og sprog · Dansk/engelsk, normal/kontrast/nat · Prioritet: skal · Produktspecifik beslutning · Godkendt

Visningsvalg må ikke påvirke gemte data.

**Acceptkriterier**
- Sprog og tema kan skiftes uden at ændre sejladser.
- Vis de nye statuslabels på begge sprog.

**Kilder**
- [GitHub-issue #167](https://github.com/frederiksen-b/grace-logbog/issues/167)
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)

**Kontrolmetode**
- Automatisk: language switching, unchanged import mode
- Automatisk: Stage 7: five independently selected sections
- Manuel: Kontrollér nye labels, læsbarhed og oversættelser.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. P24–27, P30, P38, P50, P53–54 og P72–74 labels gennemgået i kilde/efterbilleder; dansk/engelsk test, vindkilder, enheder, plus og informationsikoner. Lang tryktendens-label får yderligere kompaktering i 3.9.114. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286461010) Godkendt uden ændring ved områdevis gennemgang.

### DATA-001

**Skeln redigérbare data fra hentede og beregnede data**

Data og privatliv · Sejladsdetaljer og registrering · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

En bruger skal vide, hvilke oplysninger der kan ændres.

**Acceptkriterier**
- Egne data har egentlige redigeringsfelter. Hentede vejrdata vises særskilt.
- Datasektionens kildevalg/genhent gentager ikke normal redigering.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #113](https://github.com/frederiksen-b/grace-logbog/issues/113)

**Kontrolmetode**
- Automatisk: own observations and sea state separated from view-only retrieved weather and source retrieval controls

**Baseline: Verificeret afgrænset.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Ikke påkrævet. Ingen særskilt manuel kontrol defineret. Fuld regression kræves.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286477989) Godkendt uden ændring ved områdevis gennemgang.

### DATA-002

**Bevar private registreringer og brug syntetiske testdata**

Data og privatliv · Offentlig kode, test og issues · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Privat logbog, billeder og adgangsoplysninger skal ikke offentliggøres.

**Acceptkriterier**
- Ingen private data, billeder eller nøgler i repo/issue.
- Test bruger syntetiske fixtures. Appdeling deler kun den faste offentlige adresse.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #117](https://github.com/frederiksen-b/grace-logbog/issues/117)
- [Projektets arkitektur og datagrundlag (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/docs/arkitektur.md)

**Kontrolmetode**
- Automatisk: offline resource budget:
- Automatisk: app sharing uses only the public link
- Manuel: Kontrollér staged/published diff for private oplysninger. Testfiler og kildehenvisninger må ikke indeholde private samtaler.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. Diff mod 3.9.111 gennemgået: 17 kode-, test-, dokumentations- og metadatafiler, ingen brugerfotos, rå samtaler, private logbogsdata eller nye nøgler. Private originaler og audit ligger uden for repository; tests bruger syntetiske data. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286477989) Godkendt uden ændring ved områdevis gennemgang.

### DATA-003

**Sikker lokal lagring og eksplicit gendannelse**

Data og privatliv · Backup, kladde, lokal database · Prioritet: skal · Produktspecifik beslutning · Godkendt

Brugeren må ikke miste gyldige data ved fejl.

**Acceptkriterier**
- Gem med validering og transaktionskontrol. Beskyt tidligere gyldig kopi ved fejl.
- Gendan kun efter eksplicit bekræftelse. Bevar kladder ved offline-genindlæsning.

**Kilder**
- [GitHub-issue #166](https://github.com/frederiksen-b/grace-logbog/issues/166)
- [Projektets arkitektur og datagrundlag (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/docs/arkitektur.md)

**Kontrolmetode**
- Automatisk: primary migration, compare-and-set, failed transaction
- Automatisk: recovery archive keeps committed, previous and stale-safe snapshots
- Automatisk: local draft recovery across an actual offline reload
- Manuel: Afprøv privat installation kun efter aftale, aldrig med testimport i produktionslogbogen.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Afvigelse. P66 backupkvittering og konflikt-/lagringstest med syntetiske profiler, ingen import i produktionslogbogen. Privat installation og rigtig backup mellem brugerens enheder er ikke afprøvet. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Afvigelse i denne release:** Privat installation og rigtig backup mellem brugerens enheder kan ikke udføres i det aktuelle testmiljø. Ejer har godkendt udsættelse, ikke erklæret testen bestået. Afhjælpning: Afprøv privat installation og rigtig backup mellem brugerens enheder efter udgivelsen, uden at ændre private data; registrér eventuelle afvigelser som åbne issues. [Godkendt undtagelse](https://github.com/frederiksen-b/grace-logbog/pull/183#issuecomment-8306797355).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286477989) Godkendt uden ændring ved områdevis gennemgang.

### DATA-004

**Synkroniseringskonflikter kræver sikre valg**

Data og privatliv · Alle private synkregistreringer · Prioritet: skal · Produktspecifik beslutning · Godkendt

Konflikter må ikke overskrive uafhængige registreringer.

**Acceptkriterier**
- Læsbar konflikt med eksplicit valg. Afvis forældet valg.
- Bevar aliaser, rækkefølge og selvstændige registre. Bekræft destruktive handlinger.

**Kilder**
- [GitHub-issue #168](https://github.com/frederiksen-b/grace-logbog/issues/168)
- [Projektets arkitektur og datagrundlag (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/docs/arkitektur.md)

**Kontrolmetode**
- Automatisk: partial-sync checkpoint
- Automatisk: real Chromium: readable conflicts at 320px
- Automatisk: exact place identity deduplication
- Manuel: Bekræft kun eksterne adgangsindstillinger med særskilt adgang og godkendelse.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. Ingen ændring af eksterne adgangsregler eller Firebase-konfiguration i kandidatens diff. Eksisterende klientkonfiguration bevaret; ingen adgang til privat installation forsøgt. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286477989) Godkendt uden ændring ved områdevis gennemgang.

### DATA-005

**Offline og opdatering uden utilsigtet datatab**

Data og privatliv · PWA, service worker og lagring · Prioritet: skal · Produktspecifik beslutning · Godkendt

Appen bruges også med svag eller manglende forbindelse.

**Acceptkriterier**
- Nødvendige appfiler versionsstyres og caches.
- Opdatering må ikke overskrive sene ændringer eller indstillinger. Offlinelæsning har tydelig status.

**Kilder**
- [GitHub-issue #166](https://github.com/frederiksen-b/grace-logbog/issues/166)
- [GitHub-issue #167](https://github.com/frederiksen-b/grace-logbog/issues/167)
- [Projektets arkitektur og datagrundlag (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/docs/arkitektur.md)

**Kontrolmetode**
- Automatisk: explicit update guard, late edits during worker activation
- Automatisk: real Chromium: fresh app, desktop/mobile banner
- Automatisk: 16 offline reloads, 192 offline page states
- Manuel: Kontrollér udgivet index, service worker og release-manifest. Test eventuelt fysisk iOS PWA.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Obligatorisk release- og databeskyttelseskontrol.

**Manuel kontrol for 3.9.112:** Forberedelse verificeret – obligatorisk releaseopfølgning afventer. 3.9.111 main-test med 169 PASS, publiceret versionsfil og gendannelsespunkt verificeret. Kandidat, main og Pages kontrolleres særskilt. [Evidens](https://github.com/frederiksen-b/grace-logbog/tree/gendannelse/3.9.111-grafer-og-aar).

**Obligatorisk releaseopfølgning (ikke gennemført i kandidaten):** Før sammenfletning: Kontrollér den endelige kandidats versions- og cachekonsistens. Efter sammenfletning: Kontrollér publiceret index, service worker og release-manifest.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286477989) Godkendt uden ændring ved områdevis gennemgang.

### DATA-006

**Nul, manglende og beregnede værdier holdes adskilt**

Data og privatliv · Logbog, årsstatistik og diesel · Prioritet: skal · Produktspecifik beslutning · Godkendt

Nul registrerede liter er ikke en faktisk optankning.

**Acceptkriterier**
- Tæl kun positive optankninger, også selvstændige tankninger.
- Skeln mellem nul, ukendt og manglende. Afledte tal ændrer ikke oprindelige data.

**Kilder**
- [GitHub-issue #152](https://github.com/frederiksen-b/grace-logbog/issues/152)
- [GitHub-issue #157](https://github.com/frederiksen-b/grace-logbog/issues/157)

**Kontrolmetode**
- Automatisk: actual positive refuellings, unknown vs zero, standalone fills
- Automatisk: pure voyage statistics: actual GraceLog observations

**Baseline: Verificeret afgrænset.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Ikke påkrævet. Ingen særskilt manuel kontrol defineret. Fuld regression kræves.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286477989) Godkendt uden ændring ved områdevis gennemgang.

### WEA-001

**Alarmer og manglende vejrdata er synlige**

Vejr, sikkerhed og datagrundlag · Start sejlads og cockpit · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

En manglende måling betyder ikke sikkert vejr.

**Acceptkriterier**
- Saml kun allerede kontrollerede grønne forhold i lukket opsummering.
- Aktive advarsler og ukendte data vises særskilt. Nødhandlinger forbliver synlige.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #95](https://github.com/frederiksen-b/grace-logbog/issues/95)
- [GitHub-issue #99](https://github.com/frederiksen-b/grace-logbog/issues/99)
- [GitHub-issue #101](https://github.com/frederiksen-b/grace-logbog/issues/101)

**Kontrolmetode**
- Automatisk: 48 all-clear weather disclosure layouts
- Automatisk: unified departure/underway alarms
- Automatisk: departure warning distinguishes actual below-limit reading and unavailable mean wind
- Manuel: Kontrollér relevans og fysisk beredskabsbetjening. Ændr aldrig alarmudløsning for at få test til at bestå.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Afvigelse. Alarmudløsning og nødprocedurer er uændrede. P37 opdateringsstatus, P50 grafhjælp og alarmer afprøvet i syntetiske browserflow uden at ændre alarmgrænser. Fysisk beredskabsbetjening er ikke afprøvet. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Afvigelse i denne release:** Fysisk beredskabsbetjening kan ikke udføres i det aktuelle testmiljø. Ejer har godkendt udsættelse, ikke erklæret testen bestået. Afhjælpning: Afprøv fysisk beredskabsbetjening efter udgivelsen, uden at ændre private data; registrér eventuelle afvigelser som åbne issues. [Godkendt undtagelse](https://github.com/frederiksen-b/grace-logbog/pull/183#issuecomment-8306797355).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286492636) Godkendt uden ændring ved områdevis gennemgang.

### WEA-002

**Personlige vindgrænser har ens status**

Vejr, sikkerhed og datagrundlag · Vejrvurdering · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Prognosetal må ikke forveksles med grænseoverskridelser.

**Acceptkriterier**
- Behold selve værdien neutral. Grøn under grænsen, afdæmpet gul/orange lig grænsen, rød over, neutral ved manglende data.
- Farvekodning ændrer ikke alarmens eksisterende regler.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #144](https://github.com/frederiksen-b/grace-logbog/issues/144)

**Kontrolmetode**
- Automatisk: personal wind-limit comparison above, below, equal, limited coverage, missing data
- Automatisk: 48 personal wind-limit layouts

**Baseline: Verificeret afgrænset.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Ikke påkrævet. Ingen særskilt manuel kontrol defineret. Fuld regression kræves.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286492636) Godkendt uden ændring ved områdevis gennemgang.

### WEA-003

**Kildefortælling og fyld kun manglende vejrdata**

Vejr, sikkerhed og datagrundlag · DMI, prognose og historiske observationer · Prioritet: skal · Produktspecifik beslutning · Godkendt

Måling, vejrudsigt og egne observationer er forskellige datakilder.

**Acceptkriterier**
- Kilde, sted, tidspunkt og tilgængelighed knyttes til relevante værdier.
- Efterhent manglende historik uden dubletter og uden at erstatte gemte observationer.

**Kilder**
- [GitHub-issue #134](https://github.com/frederiksen-b/grace-logbog/issues/134)
- [GitHub-issue #147](https://github.com/frederiksen-b/grace-logbog/issues/147)
- [GitHub-issue #162](https://github.com/frederiksen-b/grace-logbog/issues/162)
- [GitHub-issue #164](https://github.com/frederiksen-b/grace-logbog/issues/164)

**Kontrolmetode**
- Automatisk: fill-only historical endpoint and hourly gap requests preserve saved observations
- Automatisk: real active-voyage refresh recovers and stores every missing ten-minute observation
- Automatisk: wind analysis cards and hourly error detail identify measurement source
- Manuel: Kontrollér eksterne tjenesters aktuelle tilgængelighed særskilt, ikke med privat data.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. 02.01.2027: særskilte offentlige kontrolforespørgsler til Open-Meteo forecast (generiske koordinater) og DMI metObs station (limit=1) gav begge HTTP 200. Ingen private data anvendt; dette er tilgængelighed, ikke verifikation af enhver specifik måling. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286492636) Godkendt uden ændring ved områdevis gennemgang.

### WEA-004

**Farvandskontrol må ikke foregive sikkerhed ved manglende data**

Vejr, sikkerhed og datagrundlag · Manuel kontrol og muligt fremtidigt varsel · Prioritet: skal · Tidligere brugerkrav · Godkendt

Manglende datadækning må ikke tolkes som fravær af fare.

**Acceptkriterier**
- Bevar særskilt manuel kontrol. Skeln mellem ingen data og dokumenteret fravær af advarsel.
- Automatisk officiel farvandskilde kræver særskilt verificering og behandling under #171.

**Kilder**
- [GitHub-issue #101](https://github.com/frederiksen-b/grace-logbog/issues/101)
- [GitHub-issue #171](https://github.com/frederiksen-b/grace-logbog/issues/171)

**Kontrolmetode**
- Automatisk: 30 compact marine-check layouts
- Manuel: Verificér officiel driftskilde, status og dækning før eventuel automatisering.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Ikke direkte relevant. Denne funktion ændres ikke direkte i etapen. Fuld regression bevares.

**Manuel kontrol for 3.9.112:** Ikke direkte relevant. Ingen direkte funktionsændring.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286492636) Godkendt uden ændring ved områdevis gennemgang.

### GRA-001

**Fælles signaturer for dataserier og vejrikoner**

Grafer og statistik · Vind, vejr og grafer · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Samme data må ikke have modstridende symboler.

**Acceptkriterier**
- Middelvind og vindstød har hver sit vejrsymbol.
- Plot, kurvevalg og signaturforklaring bruger samme farve, linjetype, retning og markør.
- Forklar åbne/fyldte punkter. Vis kun relevante dataserier i grafnøglen.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #148](https://github.com/frederiksen-b/grace-logbog/issues/148)
- [GitHub-issue #155](https://github.com/frederiksen-b/grace-logbog/issues/155)

**Kontrolmetode**
- Automatisk: shared wind series signatures for DMI, forecast, own and endpoints
- Automatisk: conditional wind-source, own and comparison legends, vertical gust symbols
- Automatisk: 96 wind proposal checks
- Manuel: Kontrollér de ændrede grafer visuelt på mobil og desktop.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. Faktiske mobil- og desktopbilleder af P24–27, P30, P38, P50 og bevarede vind/historikgrafer gennemgået; grafdata er syntetiske. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286507684) Godkendt uden ændring ved områdevis gennemgang.

### GRA-002

**Læselige grafer og skjulte lange forklaringer**

Grafer og statistik · Års- og periodegrafer · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Vigtig grafik skal ses uden unødigt scroll.

**Acceptkriterier**
- Forklaringer og beregningsdetaljer foldes sammen som udgangspunkt.
- Kurver/søjler deler periodeskala og bevarer vandret position ved opdatering.
- Brug vandrette søjler i den stående mobilvisning af tidligere sejladser.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #151](https://github.com/frederiksen-b/grace-logbog/issues/151)
- [GitHub-issue #123](https://github.com/frederiksen-b/grace-logbog/issues/123)

**Kontrolmetode**
- Automatisk: annual monthly chart baselines aligned with unequal text
- Automatisk: Stage C one source bar, equal cards in mean/gust order
- Automatisk: actual keyboard and touch, modal focus
- Manuel: Se ændrede grafer i stående/liggende telefon, iPad og desktop ved et tæt datasæt.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Afvigelse. Grafregression på 16 viewportstørrelser i tre visningstilstande og 96 vindvalgskontroller; mobil stående/liggende reflow og faktiske mobile/desktop efterbilleder. Fysiske enheder er ikke afprøvet. Fysisk iPhone og iPad er ikke afprøvet. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Afvigelse i denne release:** Fysisk iPhone og iPad kan ikke udføres i det aktuelle testmiljø. Ejer har godkendt udsættelse, ikke erklæret testen bestået. Afhjælpning: Afprøv fysisk iphone og ipad efter udgivelsen, uden at ændre private data; registrér eventuelle afvigelser som åbne issues. [Godkendt undtagelse](https://github.com/frederiksen-b/grace-logbog/pull/183#issuecomment-8306797355).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286507684) Godkendt uden ændring ved områdevis gennemgang.

### GRA-003

**Korrekte afvigelser og fulde timer**

Grafer og statistik · Vind- og vejranalyser · Prioritet: skal · Produktspecifik beslutning · Godkendt

Absolut og fortegnet fejl og forskellige middelvindstyper må ikke blandes.

**Acceptkriterier**
- Kun fulde timer i standardprognosestatistik. Delvise timer er synligt særvalg.
- Fortegnet/absolut valg styrer søjler, referencer og ranglister. Maksima knyttes til kilde.

**Kilder**
- [GitHub-issue #161](https://github.com/frederiksen-b/grace-logbog/issues/161)
- [GitHub-issue #162](https://github.com/frederiksen-b/grace-logbog/issues/162)
- [GitHub-issue #163](https://github.com/frederiksen-b/grace-logbog/issues/163)

**Kontrolmetode**
- Automatisk: only complete hours contribute to forecast statistics
- Automatisk: individual voyage error modes use matching signed or absolute bars
- Automatisk: all three annual error modes also update both voyage rankings

**Baseline: Verificeret afgrænset.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Ikke påkrævet. Ingen særskilt manuel kontrol defineret. Fuld regression kræves.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286507684) Godkendt uden ændring ved områdevis gennemgang.

### LOG-001

**Logbogskort viser relevante fakta og sekundære handlinger**

Logbog, sted og vedligeholdelse · Logbog på smalle og brede skærme · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Skimning af kort skal give overblik uden opdigtede forhold.

**Acceptkriterier**
- Vis steder, dato, besætning, distance, tid og målt 10-minutmiddel med datakilde.
- Vis valgt sorteringsværdi. Sekundært i trepriksmenu, tabel ved bred visning.
- Generér titel kun fra registreret dato/steder og gem ikke afledt titel som historisk data.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #126](https://github.com/frederiksen-b/grace-logbog/issues/126)
- [GitHub-issue #128](https://github.com/frederiksen-b/grace-logbog/issues/128)
- [GitHub-issue #149](https://github.com/frederiksen-b/grace-logbog/issues/149)
- [GitHub-issue #153](https://github.com/frederiksen-b/grace-logbog/issues/153)

**Kontrolmetode**
- Automatisk: locally derived voyage card titles:
- Automatisk: 48 shared table/card records
- Manuel: Visuel gennemgang af kort, lange stednavne og menu.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Relevant. Berørt af ændringer i visning, redigering, vejranalyse, synkronisering eller releasekontrol.

**Manuel kontrol for 3.9.112:** Verificeret. Visuel gennemgang af P21 motorandel, P53/P54 formular samt bevaret stedkort og trepriksmenu; responsive kort og lange stednavne i regression. [Evidens](https://github.com/frederiksen-b/grace-logbog/actions/runs/53291467113).

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286532898) Godkendt uden ændring ved områdevis gennemgang.

### LOG-002

**Kortgrundlag skelnes fra virkeligt GPS-spor**

Logbog, sted og vedligeholdelse · Rutekort og stedregister · Prioritet: skal · Eksisterende godkendt projektregel · Godkendt

Vis ikke en opdigtet rute eller en ukendt position.

**Acceptkriterier**
- Brug gemte koordinater/registreret sted og angiv kortgrundlag.
- Uden koordinater ingen opdigtet position. GPX-spor behandles som særskilt brugerdata.

**Kilder**
- [Godkendt projektregel i AGENTS.md (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/AGENTS.md)
- [GitHub-issue #130](https://github.com/frederiksen-b/grace-logbog/issues/130)
- [GitHub-issue #133](https://github.com/frederiksen-b/grace-logbog/issues/133)
- [GitHub-issue #159](https://github.com/frederiksen-b/grace-logbog/issues/159)

**Kontrolmetode**
- Automatisk: registered harbour candidates, radius and GPS accuracy
- Automatisk: GPX segment distance, time coverage and coordinate validation
- Automatisk: default GPS dot, stable map
- Manuel: Gennemgå kortgrundlag. #130 om kystlinje forbliver åben.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Ikke direkte relevant. Denne funktion ændres ikke direkte i etapen. Fuld regression bevares.

**Manuel kontrol for 3.9.112:** Ikke direkte relevant. Ingen direkte funktionsændring.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286532898) Godkendt uden ændring ved områdevis gennemgang.

### LOG-003

**Vedligeholdelse og servicehistorik bevares**

Logbog, sted og vedligeholdelse · Sæsonplan, reservedel, servicerapporter · Prioritet: skal · Produktspecifik beslutning · Godkendt

Forbundne planer bør være sporbare og uden dubletter.

**Acceptkriterier**
- Bevar dato, historik, noter og billeder ved import, sæsonvalg og afkrydsning.
- Sammenknyt relaterede serviceopgaver og undgå opdigtet første service.
- Valider serviceintervaller og private registerdata.

**Kilder**
- [GitHub-issue #170](https://github.com/frederiksen-b/grace-logbog/issues/170)
- [Projektets arkitektur og datagrundlag (3.9.101)](https://github.com/frederiksen-b/grace-logbog/blob/a68e91cc013f7a995ce16042509b5f3de49fa35e/docs/arkitektur.md)

**Kontrolmetode**
- Automatisk: seasonal checklist exact round-trip
- Automatisk: explicit evidence links, same-date and same-meter service reconciliation
- Automatisk: seasonal maintenance import, phase filter
- Manuel: Gennemgå konkrete katalogrelationer i privat installation kun efter aftale.

**Baseline: Delvist verificeret.** 169 PASS-markører i main-test af 3.9.111. Baseline er ikke evidens for de nye rettelser eller test på fysiske enheder.

**Relevans 3.9.112:** Ikke direkte relevant. Denne funktion ændres ikke direkte i etapen. Fuld regression bevares.

**Manuel kontrol for 3.9.112:** Ikke direkte relevant. Ingen direkte funktionsændring.

**Produktejerens beslutning:** [2027-01-01](https://github.com/frederiksen-b/grace-logbog/issues/146#issuecomment-8286532898) Godkendt uden ændring ved områdevis gennemgang.

## Ved fremtidige udgivelser

Opdatér `docs/release-principle-review.json` til den nye releaseversion og relevante afgrænsning for hvert ID. Brug kun en afsluttet, bestået, publiceret main-test som baseline. Verificér navngivne markører i den faktiske log. Angiv manglende evidens og manuelle kontroller uden at estimere en efterlevelsesprocent.

Kør `node tools/principle-review.cjs --prepare` for at generere denne fil og det korte Om appen-afsnit. Den eksisterende regressionstest validerer derefter data, genereret indhold og sidevisningen. GitHub-rapporten viser den aktuelle kørsels egne kontrolmarkører og resterende manuelle punkter, uden at ændre appfiler. Udkast aktiveres ikke automatisk.

Ved godkendelse: dokumentér den offentlige, ikke-følsomme beslutningsreference og dato for hvert godkendt, ændret, afvist eller udgået ID. Eksisterende projektregler ændres ikke automatisk af kataloget. Uafklarede eller afvigende forhold registreres som sådanne. Manuelle kontroller dokumenteres i manualReview med status, begrundelse og evidens ved verificering. En afvigelse skal have forklaring og afhjælpningsplan; den må ikke omskrives til et bestået resultat. Når hele kataloget er godkendt, kontrollerer CI automatisk relevante, godkendte principper mod kørslens markører og dokumenterede manuelle kontroller. En manglende kontrol kræver afklaring eller dokumenteret godkendt undtagelse. En fejlet regressionstest kan aldrig tilsidesættes af en undtagelse.

Kontroller, som først kan gennemføres ved PR-godkendelse eller efter publicering (REL-001, REL-002, REL-003 og DATA-005), har særskilt forberedelsesstatus og dokumenteret evidens. Kun disse faste livscyklus-ID’er kan anvende denne status. Før sammenfletning og efter publicering skal de angivne kontroller gennemføres og dokumenteres i release-issue/PR. En grøn kandidattest er ikke en attest for disse senere handlinger. Udgivelsen må ikke meldes færdig eller issue lukkes før afsluttende kontrol.

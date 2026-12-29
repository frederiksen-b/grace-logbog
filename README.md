# Grace Companion på GitHub Pages

[Åbn Grace Companion](https://frederiksen-b.github.io/grace-logbog/) · [Aktuel udgivelsesversion](release.json) · [Automatiske tests](https://github.com/frederiksen-b/grace-logbog/actions)

Grace Companion er en webapp til sejlbåden Grace. Den bruges på iPhone, iPad og PC: i cockpittet under sejlads og til logbog, planlægning og vedligeholdelse hjemme. Appen er ikke et navigationssystem eller en vurdering af, om en sejlads er sikker.

## Kom godt i gang

1. Åbn appens adresse i Safari, Chrome eller Edge. På iPhone og iPad kan du vælge **Del → Føj til hjemmeskærm** og åbne den som webapp. 
2. Under **Om appen** findes de fælles indstillinger, vinddefinitioner, versionsnummer og hjælp til appen. Under **Sikkerhedskopiering** vises status for lokal lagring, synkronisering og sikkerhedskopier.
3. Åbn appen med internet første gang, og kontrollér, at appfilerne er tilgængelige offline. Nye DMI-opslag, vejrprognoser, detaljerede internetkort og Firebase-synkronisering kræver internet.
4. Appen kan opdateres ved at trykke på versionsnummeret i menuen eller bruge opdateringskontrollen under **Om appen**.

## Indhold

- **Sejlads i gang og Logbog:** afgang, ankomst, undervejsmålinger, rute, besætning, motortimer, diesel, GPS og personlige vejralarmer.
- **Vejranalyse og Årsoversigt:** DMI-observationer, DMI-vejrudsigt, egne observationer, vindgrafer, prognosesammenligning og nøgletal.
- **Notater, Besætning, Havne og steder:** egne registre, som kan bruges offline; kort med DMI-målestationer.
- **Sejlerkalender og Trimguide:** vejledende sæsonplanlægning, ruteskitser og vejledning til sejltrim.
- **Teknik og Nødkommunikation:** bådens stamkort, vedligeholdelse og nødskabeloner.
- **Sikkerhedskopiering og Om appen:** databeskyttelse, indstillinger, vinddefinitioner og hjælp.

## Vedligeholdelsesplan

Under **Teknik → Vedligeholdelsesplan** kan ejeren importere sin private, særskilt leverede JSON-fil. Excel-arket, servicehistorikken og referencebillederne udgives ikke på GitHub. Importér filen én gang på din enhed; senere import af samme fil tilføjer kun manglende poster og historik og bevarer lokale rettelser.

- Vælg fase, afsnit og status, søg efter opgaver, eller vis indkøbslisten og momentopslag.
- Afkryds opgaver med dagens danske dato; tilføj en kommentar, redigér, arkivér eller genåbn punkter. Sæsonstart genåbner relevante opgaver og bevarer historikken.
- Billeder og Excel-kildeoplysninger findes under det relevante punkt og gemmes offline. De importerede links til indkøbslisten kan tilpasses; reservedelsstatus kan ændres uden at bestille noget. Excel-oplysninger er ejerens egne noter, ikke nye producentanvisninger.
- Sæsonplanen ligger adskilt fra Volvo Penta-servicebogen og de eksisterende motortimeintervaller og følger med i JSON og ZIP. Den synkroniseres som et privat register på samme vilkår som de øvrige registre.
- **Firebase:** Hvis projektet bruger den tidligere adgangsregel med en liste over tilladte registernavne, skal den opdateres med `maintenancePlan`. Den opdaterede, ejerbegrænsede skabelon findes under Om appen og i ZIP-sikkerhedskopien. Kontrollér synkroniseringsstatus på begge enheder, når adgangsreglen er opdateret.

## Beskyt og flyt dine oplysninger

- **Lokalt lager:** Under arbejdet gemmes registreringerne på den aktuelle enhed, så appen kan bruges uden internet.
- **JSON:** sikkerhedskopi af logbog og registre.
- **ZIP:** samlet projektbackup med appfiler, logbog og indstillinger; kan også bruges til at overføre indstillinger.
- **Firebase:** når ejeren har aktiveret adgang, og du er logget ind med samme konto på enhederne, synkroniseres afsluttede sejladser, optankninger, notater, besætning, havne, stamdata, vedligeholdelse, bådprofil og logbogsstandarder. Igangværende sejladser, ikke-gemte kladder, lokal revisionshistorik, sprog og visning forbliver lokale. Konflikter kræver et valg frem for automatisk overskrivning.

Gem og bekræft sikkerhedskopier løbende. Ved gendannelse kan data flettes eller erstattes; appen viser ændringerne inden import. CSV er til analyse, ikke til gendannelse. Kontrollér synkroniseringsstatus, før du skifter enhed, og behold egne sikkerhedskopier.

GitHub indeholder den offentlige appkode, ikke dine private logbogsdata. Gem aldrig private JSON- og ZIP-sikkerhedskopier i repositoryet.

## Udgivelse og kvalitetskontrol

Appen er bygget som en statisk webapp (HTML, CSS og JavaScript) og udgives fra den fælles GitHub Pages-version. Versionsoplysningerne fremgår af [release.json](release.json); de skal følge appens cacheversion.

Projektets aftalte fremgangsmåde står i [AGENTS.md](AGENTS.md). Hver godkendt ændringsetape samles, afprøves med automatiske Node.js- og Chromium-tests og udgives først, når GitHubs tests er grønne. Tests omfatter appens sider og pop-up-vinduer på flere skærmstørrelser samt Normal, Høj kontrast og Nattilstand. Der anvendes syntetiske testdata, ikke ejerens private logbog.

Tidligere godkendte udgivelser bevares i tydeligt navngivne [gendannelsesgrene](https://github.com/frederiksen-b/grace-logbog/branches). Ejeren kan bede om at få en tidligere version gendannet. En appopdatering og en gendannelse af private logbogsdata er to forskellige handlinger.

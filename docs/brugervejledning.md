# Brugervejledning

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
- Sæsonplan, Volvo Penta-servicebog og motortimeintervaller har hver deres grunddata. De indgår i det samlede vedligeholdelsesmodul og følger med i JSON og ZIP. Den synkroniseres som et privat register på samme vilkår som de øvrige registre.
- **Firebase:** Hvis projektet bruger den tidligere adgangsregel med en liste over tilladte registernavne, skal den opdateres med `maintenancePlan`. Den opdaterede, ejerbegrænsede skabelon findes under Om appen og i ZIP-sikkerhedskopien. Kontrollér synkroniseringsstatus på begge enheder, når adgangsreglen er opdateret.

- Servicerapporten kan afgrænses efter emne og dato. Aktuelle frister og åbne opgaver vises kun, hvis du vælger dem, i et særskilt afsnit fra udført arbejde.
- Når du åbner en relateret reservedel, et opslag eller en serviceaktivitet, viser appen kontekst og en vej tilbage. Gem eller annullér igangværende redigeringer først.

## Kort, vejr og grafer

På PC kan du holde musen over en søjle i årsoversigten for at se oplysninger uden at vælge en periode; på touchskærme trykker du. Vælg samme måned igen for at nulstille valget. Sejlerkalenderens markerede havområder er vejledende planområder, ikke officielle grænser. Historiske vinddata er modelstatistik, ikke aktuel vejrudsigt. GPS kan kortvarigt være utilgængelig; kontrollér status, positionens alder og enhedens tilladelse.

## Beskyt og flyt dine oplysninger

- **Lokalt lager:** Under arbejdet gemmes registreringerne på den aktuelle enhed, så appen kan bruges uden internet.
- **JSON:** sikkerhedskopi af logbog og registre.
- **ZIP:** samlet projektbackup med appfiler, logbog og indstillinger; kan også bruges til at overføre indstillinger.
- **Firebase:** når ejeren har aktiveret adgang, og du er logget ind med samme konto på enhederne, synkroniseres afsluttede sejladser, optankninger, notater, besætning, havne, stamdata, vedligeholdelse, bådprofil og logbogsstandarder. Igangværende sejladser, ikke-gemte kladder, lokal revisionshistorik, sprog og visning forbliver lokale. Konflikter kræver et valg frem for automatisk overskrivning.

Gem og bekræft sikkerhedskopier løbende. Ved gendannelse kan du bevare din nuværende version af poster, der findes begge steder, eller vælge sikkerhedskopiens version af disse poster. Begge valg tilføjer manglende poster. Fuld gendannelse erstatter logbogen; appen viser ændringerne inden import. CSV er til analyse, ikke til gendannelse. Kontrollér synkroniseringsstatus, før du skifter enhed, og behold egne sikkerhedskopier.

GitHub indeholder den offentlige appkode, ikke dine private logbogsdata. Gem aldrig private JSON- og ZIP-sikkerhedskopier i repositoryet.

[Tilbage til projektoversigten](../README.md)

### Vindgraf på forskellige skærme og uden internet

På PC vælger du en søjle pr. vindkategori med de små afkrydsningsfelter ved grafen. På touchskærme og smalle skærme er der i stedet to almindelige valgfelter under grafen. Den valgte søjle bliver fremhævet; som udgangspunkt vælges den højeste værdi i hver kategori. Valg overføres først som forslag, og du kan gennemgå og gemme grænserne i indstillingerne.

Når appen er hentet og installeret, kan du åbne den lokale logbog og dens øvrige gemte oplysninger uden internet. Friske DMI-data, online kort og Firebase-synkronisering kræver forbindelse. En lokal kopi er ikke en erstatning for en eksport gemt uden for browseren.

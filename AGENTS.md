# Grace Companion – fast arbejdsgang og kvalitetskrav

Dette dokument fastholder den arbejdsgang, Brian har godkendt til den trinvise oprydning. Forklar altid brugerrettede forslag, resultater og begrænsninger på almindeligt dansk. Ingen nye etaper eller ændringer uden godkendelse.

1. Før en godkendt etape: bekræft at den aktuelle velfungerende version findes som et præcist, navngivet gendannelsespunkt i GitHub. Opret et nyt, hvis der ikke allerede findes et. Ændr aldrig et tidligere gendannelsespunkt.
2. Arbejd i en lokal, særskilt kopi. Saml ændringer til hele etapen, inklusive nye og opdaterede tests. Foretag ikke løbende små overførsler til GitHub. Bevar eksisterende funktionalitet, offline-funktioner, data og beregninger. Brug aldrig private logbogsdata til automatiske tests.
3. Kør den fulde eksisterende testpakke lokalt med Node.js 24 og Chromium: `GRACE_BROWSER_TEST=1 node grace-regression-tests.cjs`. Ret fejl inden overførsel, og kør igen. Hvis Chromium faktisk ikke kan køres i arbejdsmiljøet, kør alle lokale tests, der er mulige, oplys begrænsningen og lad den samlede kandidat gennemgå de fulde tests i GitHub før en udgivelse. Påstå aldrig at tests er bestået, hvis de ikke er kørt. Opdater testene for den aktuelle etape – ikke først ved afslutningen af hele oprydningen. Den lokale samlede test opdaterer automatisk kildekodetallene og versionsangivelsen i Om appen før kontrollen. GitHub kontrollerer de gemte tal uden at ændre dem og afviser forældede tal. Brug `node grace-regression-tests.cjs --check-source-counts` til separat, skrivebeskyttet kontrol.
4. Overfør den komplette testede etape i én samlet ændring på en separat arbejdsgren, og opret én pull request til `main`. Brug ikke `skip ci`, udelad ikke sikkerhedstests, og omgå ikke beskyttelsen af `main`. Alle automatiske tests i GitHub skal være fuldført med resultatet bestået, før etapen kan udgives. Hvis en test fejler, ret årsagen og afprøv lokalt, før en ny samlet kandidat sendes. Lad den fungerende version blive på `main` undervejs.
5. Efter godkendt sammenfletning skal den afsluttende test af `main` også være bestået. Gem et nyt særskilt og tydeligt navngivet gendannelsespunkt i GitHub, og kontrollér at det peger på den udgivne version. Bevar også tidligere gendannelsespunkter. Rene ændringer af testopsætning kan få et separat gendannelsespunkt uden at ændre appens versionsnummer.
6. Giv Brian én samlet status på almindeligt dansk: version, hvad der er ændret, resultat af kontroller, hvad der ikke blev testet, eventuelle begrænsninger og gendannelsesmulighed. Angiv særskilt, om den nye version er verificeret på GitHub Pages; lov ikke testresultater på fysiske enheder, hvis kun simulerede skærmstørrelser er afprøvet. Afvent godkendelse til næste etape.

GitHub skal fortsat udføre hele testpakken for ændringsforslag til `main`, for ændringer på `main` og ved en manuel test. Almindelige arbejdsgrene og gendannelsespunkter skal ikke alene udløse en ekstra test. Ægte testfejl skal forblive synlige; opsætningen skal ikke skjule dem. Personlige mailindstillinger styres af brugeren.

## Registrering af alle brugerrettelser
- Registrér enhver fejlmelding, rettelse eller forbedring fra Brian straks som et GitHub-issue, før implementering. Søg efter eksisterende relevante issues og opdatér dem i stedet for at oprette dubletter.
- Bekræft først registreringen efter vellykket GitHub-oprettelse/opdatering, altid med nummer og direkte link. Angiv også kort og sandfærdigt, om implementeringen fortsætter nu eller afventer. Hvis GitHub ikke kan tilgås, gør Brian opmærksom på det; kvittér ikke for en ikke-bekræftet registrering.
- Beskriv screenshot og acceptkrav, men upload ikke private logbogsdata, private billeder, nøgler eller andre følsomme oplysninger til det offentlige repository. Brug syntetiske testdata.
- Hold issuet åbent indtil løsningen er implementeret, testet og udgivelsen verificeret. Når arbejde i etaper er godkendt, fortsæt med de aftalte opgaver uden at vente på særskilt godkendelse af hvert trin.

## Release- og kvitteringsprincip
- Frys omfanget, når Brian godkender en release. Registrér nye issues straks i backloggen uden at ændre det låste releaseomfang.
- Kvittering har højeste prioritet. Kvitter kort med verificeret issue/link, backlogstatus og konkret status på igangværende release. Vis både release- og backlogoversigt ved versionsopstart og ved »status«. Foreslå en afgrænset næste release og tilbyd en godkendelsesknap i chatten, når det er muligt.
- Undgå semikolon i appens brugerrettede tekster. Brug korte, naturlige sætninger, punktummer og tydelige lister. Bevar faglig betydning, kilder, sikkerhedsoplysninger og maskinlæsbare formater.
- Kontrol af det allerede godkendte TXT-001: Læs alle synlige tekster i hvert ændret kort, panel eller dialog som én helhed (dansk og engelsk, især stående mobil). Fjern gentagelser mellem titel, nøgletal, status og forklaring. Angiv samme antal, enhed eller beregningsgrundlag kun én gang, medmindre en reel forskel kræver præcisering. Bevar nødvendige faglige forbehold og sikkerhedsoplysninger. Dokumentér før/efter og test den samlede renderede tekst i relevante datatilstande, ikke blot enkelte strenge eller fravær af semikolon. Dette er et kontroltrin for eksisterende TXT-001, ikke et nyt katalogprincip.

## Fælles UX-standard

- Prioritér handlinger og vigtige oplysninger, derefter detaljer. Grønne, allerede kontrollerede vejrforhold kan samles i en lukket opsummering; aktive alarmer, manglende data og nødprocedurer må ikke skjules bag en valgfri forklaring.
- Brug højrestillet vinkelpil ned/op til sektioner, som foldes ud/ind på samme side. Brug informationsikonet til en kort kontekstforklaring knyttet til én værdi eller kilde; brug en navngivet knap til handlinger og et link til navigation. Bevar tekst, tastaturbetjening og native semantiske details/summary-elementer. Forskellige funktioner (fx valg af kurver og forklaring af datagrundlag) skal ikke slås sammen. Saml derimod nabopaneler om samme emne i ét logisk afsnit med underoverskrifter.
- Skeln mellem redigérbare oplysninger og data, der alene vises, beregnes eller hentes fra en ekstern kilde. Brug »Redigér« til egentlige redigeringsfelter og »Vis« til adskilte, foldbare datasektioner. Kildevalg og genhentning må gerne være tilgængelige i datasektionen, men gentag ikke den almindelige redigering af fx rute eller havn dér.
- Brug fælles spacing-variabler og venstrestil labels. Tal med enhed, dato med klokkeslæt og korte diagramforklaringer skal hænge sammen. Lad længere tekst ombryde uden vandret sidescroll; giv brede datatabeller eget scrollområde.
- Lokale udfoldninger og sammenklapninger skal bevare den aktiverede overskrifts placering i sit eget scrollområde (også i dialoger og på iPhone). Ved fysisk begrænset scrollområde bevares overskriften så tæt på placeringen som muligt. Undgå automatisk scroll/fokusskift; brug kun nødvendig scroll ved eksplicit navigation, valideringsfejl, eller når brugeren selv går til en anden funktion. Afbryd scrollkorrektion straks ved en ny brugerbevægelse.
- Eksplicitte genveje til en bestemt tur, graf, opgave eller sektion skal vælge den korrekte kontekst, åbne nødvendige overordnede sektioner og lande direkte ved det relevante indhold med fokus på en overskrift (ikke et redigeringsfelt). Tag højde for fast navigation og bevar en meningsfuld returvej. Almindelig menunavigation må fortsat lande ved sidens top.
- Fritekstsøgning matcher alle søgeord uafhængigt af rækkefølge og på tværs af en registrerings relevante felter. Bevar eksisterende filtre, delord, datoformater og separat eksakt identitetsmatch.
- Formularfelter dimensioneres efter forventet indhold; enkeltlinjefelter må ikke få unødig højde eller bredde. Bevar mindst 44 × 44 CSS-pixel berøringsmål, læselig typografi, native vælgere og plads til oversættelser; undgå faste højder for flerlinjet indhold. Kontrollér fælles formularer på smalle og brede skærme.
- Tal i vejrudsigten vises neutralt. Kun vurderingen af afstanden til den enkelte personlige vindgrænse farvekodes: grøn ved alle værdier under grænsen, afdæmpet gul/orange præcis på grænsen, rød ved overskridelse, neutral ved manglende eller ufuldstændige data. Farven ændrer ikke den eksisterende alarmudløsning.
- Ved valg fra GPS-, søge- eller historikforslag må appen ikke automatisk flytte fokus til et dato- eller tidsfelt. Før fokus tilbage til den relevante betjeningskontrol, og bevar eksplicit Tab/Enter-navigation.
- Tilstræb mindst 44 × 44 CSS-pixel berøringsmål for betjeningskontroller. Giv tastaturfokus plads ved fast top- og bundnavigation; bevar kontrast i normal-, kontrast- og natvisning. Status skal fremgå af både ord og farve.
- Appdeling er en sekundær menuaktivitet. Del udelukkende den faste offentlige appadresse via systemets delingsmenu; tilbyd manuel kopiering, hvor deling ikke er understøttet. Del aldrig logbogsdata, private oplysninger eller den aktuelle URL.
- Placér formularfejl ved det relevante felt, med tilgængelig beskrivelse og konkret rettelse. Bevar eksisterende valideringsregler, undgå falske fejl og slet ikke oplysninger uden brugerens handling. Brug kun statusbeskeder der hjælper brugeren videre.
- Kontrollér ændringer i de fælles komponenter med eksisterende layout-, mobil-, funktions- og tilgængelighedstests, uden at ændre sikkerhedslogik for at få testene til at bestå.

Kildegrundlag: [Apple HIG – Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [WCAG 2.2 – Focus Not Obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html), [WCAG – Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html), [GOV.UK – Error message](https://design-system.service.gov.uk/components/error-message/), [GOV.UK – Notification banner](https://design-system.service.gov.uk/components/notification-banner/), [Carbon – Spacing](https://carbondesignsystem.com/elements/spacing/overview/).

### Handlinger, tomme resultater og feedback
- Vis en tydeligt navngivet, primær gemmehandling efter Annuller i redigeringsformularer. Arkivering, flytning og sletning må ikke få samme visuelle prioritet som Gem.
- Skeln mellem ingen data og ingen søgeresultater. Tilbyd en kompakt, sekundær handling (Ryd søgning / Nulstil filtre), hvor resultaterne skulle vises; behold sortering og valgte registreringer, og bring fokus tilbage til søgefeltet. Nulstilling må aldrig ændre eller fjerne gemte data.
- Giv resultattal som diskret status uden at flytte fokus ved almindelig filtrering. Vis ukendte eller manglende vejrdata særskilt fra grønne statusser.
- Gruppelignende diagramnøgler skal have ens afstand mellem symbol og tekst samt tydelig afstand mellem forskellige forklaringer. Vindafvigelser samles i deres egen række; ombryd kun mellem hele forklaringer ved smalle visninger.

Kildegrundlag: [Apple HIG – Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [Carbon – Empty states](https://carbondesignsystem.com/patterns/empty-states-pattern/), [WCAG – Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).


### Læsevinduer og formularinstruktioner
- Lange læsevinduer med grafer, tabeller og kildedetaljer åbner fra toppen med programmatisk fokus på overskriften. Bevar naturlig Tab-navigation, synlig fokusmarkering på betjeningskontroller og native luk/retur til udløser. Redigering og sikkerhedsalarmer beholder deres kontekstafhængige fokus.
- Brug korte instruktioner knyttet til opgaven; gentag ikke den tydeligt navngivne primære handling i teksten. Bevar nødvendige feltkrav, validering og betydningsfulde sikkerhedsoplysninger.

Kildegrundlag: [W3C – Modal Dialog Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [WCAG – Consistent Identification](https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html), [WCAG – Labels or Instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions), [Apple HIG – Labels](https://developer.apple.com/design/human-interface-guidelines/labels).

### Logbogens kort og sekundære handlinger
- Brug kortvisning i smalle logbogsvisninger: stedoversigt, rute og dato, besætning og tre centrale nøgletal (distance, tid, højeste målte 10-minutters middelvind). Vis datakilde og manglende eller ufuldstændig måledækning. Vis den valgte sorteringsværdi, hvis den ikke allerede er blandt nøgletallene. Øvrige værdier og Detaljer er tilgængelige i trepriksmenuen ved datoen; behold tabelvisningen ved god plads og til udskrift. Generér en kort kortoverskrift fra det registrerede afgangstidspunkt og steder (fx aftentur via et registreret sted), med den faktiske rute i sekundære oplysninger. Undlad gætværk om vejret, aktivitet og rejsens formål; gem ikke den afledte overskrift som historisk data.
- Brug tre prikker til grupper af sekundære handlinger i gentagne poster; behold primære handlinger, aktive alarmer og nødhandlinger tydelige. Menupunkter skal have hver deres navn og være tastaturbetjenelige.
- Kort over registrerede steder må ikke tegne et opdigtet GPS-spor. Brug gemte koordinater eller havneregisteret, og angiv kortgrundlag. Vis ikke et kort uden kendte koordinater.

### Års- og periodegrafer
- Lange grafforklaringer, beregningsmetoder og detaljeret datagrundlag samles i et som udgangspunkt lukket afsnit under grafen. Bevar relevante nøgletal og betjeningskontroller synlige.
- Vandret scroll i års- og periodegrafer må initialt vise første datapunkt uden at ændre sidens lodrette placering. Ved opdatering af samme data bevares brugerens vandrette position. Kurver og søjler skal dele samme periodeskala.

- Brug det fælles vejrikonsæt på tværs af appen. Middelvind og vindstød har hver sit symbol, og symbolet beskriver vejrtype, ikke status. Placér kilder entydigt ved de værdier, de beskriver.

- Brug én fælles grafisk signaturdefinition til en dataserie i plot, kurvevalg og signaturforklaring. Bevar farve, linjetype, retning og punktmarkør. Forklar åbne og fyldte punkter samt særskilte målinger og delvise timer ved grafen. Skjulte serier vises ikke i grafens signaturforklaring.

## Principkatalog og dokumenteret releasekontrol (#146)

- Kataloget i `docs/principkatalog.md` er genereret fra `docs/principles.json`. Revision 2 med samtlige 43 principper (37 eksisterende og seks nye VIS-007–VIS-012) er udtrykkeligt godkendt af produktejeren. De godkendte principper er fælles udviklings- og reviewgrundlag for alle kommende udgivelser. De eksisterende regler i dette dokument gælder uændret. Nye/ændrede katalogprincipper er forslag, indtil de godkendes særskilt. Produktionstilladelse er ikke i sig selv kataloggodkendelse.
- Før enhver release: gennemgå de relevante principper og begrund hvorfor øvrige principper ikke er direkte berørt i `docs/release-principle-review.json`. Brug de registrerede acceptkriterier som reviewgrundlag for godkendte principper. Opdater version og verificeret baseline, generér katalog/Om appen med `node tools/principle-review.cjs --prepare`, og kør hele testpakken. Bevar syntetiske testdata.
- Registrér konkrete testresultater, manuelle kontroller med evidens og mangler/afvigelser med afhjælpningsplan. Godkendte relevante principper skal have dokumenteret kontrol eller en udtrykkelig, dokumenteret godkendt undtagelse. Den fulde regressionstest skal altid bestå. Den aktuelle GitHub-rapport viser testmarkører og manuelle punkter, ikke en efterlevelsesprocent.
- Nye eller ændrede principper forelægges produktejeren med stabile ID'er. Behold tidligere ID'er ved ændring, og markér afviste eller udgåede principper med beslutningsreference. Ingen personlige samtaledata eller private logbogsregistreringer må indgå i det offentlige katalog.

- Faseopfølgning for REL-001, REL-002, REL-003 og DATA-005: dokumentér kun verificeret forberedelse før kandidaten. De faste kontrolpunkter før sammenfletning og efter publicering fremgår af kvalitetsrapporten. Kontrollér og dokumentér dem i issue/PR inden henholdsvis sammenfletning og afslutning af release. Gør aldrig en kandidattest til bevis for fremtidig produktionsgodkendelse, main-test eller publicering. Ingen afslutning eller lukning før verificeret levering.

- Ved en godkendt flertrinsplan: forbered uafhængige næste ændringer lokalt i separat worktree, mens GitHub-kandidaten afventer CI. Hold kandidatens commit og testgrundlag uændret, og afstem næste etape med den verificerede main før dens kandidat. CI-kø er ikke i sig selv stopgrund for uafhængig udvikling; ingen omgåelse af kontrolpunkter eller rapportering af uverificeret arbejde som leveret.
- Fast fremdriftsprincip (godkendt 2027-01-02): Arbejd videre uden selvvalgte pauser fra opgave til opgave inden for den godkendte plan. Udnyt ventetid på eksterne tests til uafhængig udvikling, kildekontrol og verificering. Ved midlertidigt adgangsstop: afprøv tilgængelige alternativer og genoptag ved første mulige kørsel. Dokumentér reelle blokeringer og lov ikke uafbrudt baggrundsarbejde, som platformen ikke understøtter.

### Kildetro visuel implementering (VIS-007–VIS-012)
- Brug original tekst og originalt skærmbillede som primær kilde. En opsummeret issuebeskrivelse kan ikke erstatte dem.
- Behandl pile, indramninger, markeringer og anviste placeringer som konkrete acceptkrav.
- Ændr ikke den angivne placering, funktion eller betydning frit. Dokumentér nødvendige afvigelser, og indhent godkendelse af ændret omfang.
- Sammenhold den faktisk renderede skærm med originalen på relevant skærmstørrelse og orientering.
- Gem før- og efterevidens for visuelle fejl uden at offentliggøre private billeder eller logbogsdata.
- Automatiske funktionstests og CSS-kontrol er ikke tilstrækkelig dokumentation for visuelle krav. Hold punktet åbent indtil visuel kontrol er dokumenteret.

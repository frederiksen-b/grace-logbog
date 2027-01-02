'use strict';
// Local UI preferences. Translation does not alter stored data, form values,
// identifiers, route/port names, user notes, or the Danish VHF call scripts.
(function(root){
 const prefsKey='Grace.Companion.Display.v1', defaults={language:'da',display:'normal'};
 function valid(v){return v&&['da','en'].includes(v.language)&&['normal','contrast','night'].includes(v.display);}
 function load(){try{const p=JSON.parse(localStorage.getItem(prefsKey));return valid(p)?p:{...defaults};}catch{return {...defaults};}}
 let prefs=load(),observer,autoNight=false;
 const nodes=new WeakMap(),attrs=new WeakMap();
 const dictionary=new Map(`DMI-vejrudsigt|DMI forecast
DMI-måling|DMI observation
DMI-vejrudsigt vs. DMI-måling|DMI forecast vs. DMI observation
Største afvigelse: DMI-vejrudsigt vs. DMI-måling|Largest difference: DMI forecast vs. DMI observation
Aktuel DMI-måling|Current DMI observation
DMI-vejrudsigt · højeste forventede vind|DMI forecast · highest expected wind
Afvigelse · middelvind|Difference · mean wind
Afvigelse · vindstød|Difference · gust
Vindparameter|Wind variable
Afvigelse|Difference
Gns. af sejladsernes højeste registrerede fart|Average of voyages’ highest recorded speed
Sejladser efter højeste registrerede fart|Voyages by highest recorded speed
Højeste registrerede fart pr. år|Highest recorded speed by year
DMI-måling · højeste 10-min. middelvind (højre akse)|DMI observation · highest 10-minute mean wind (right axis)
Alle måneder|All months
Alle ugedage|All weekdays
Hele den valgte periode|Entire selected period
Vælg en periode i grafen.|Select a period in the chart.
Vælg en måned i grafen ovenfor eller en ugedag herunder.|Select a month in the chart above or a weekday below.
Angiv sluttælleren. Indtast samme værdi som ved start, hvis motoren ikke blev brugt.|Enter the final engine meter reading. Enter the same reading as at departure if the engine was not used.
Logbog|Logbook
Vind – højeste først|Wind – highest first
Vejrudsigt – gns. absolut afvigelse|Forecast – mean absolute error
Vejrudsigt – i gns. for høj / lav|Forecast – average high / low
Sejlads – største først|Voyage – highest first
Gennemførelse|Carry out maintenance
Opsætning og stamdata|Setup and vessel data
Gns. absolut afvigelse · DMI-vejrudsigt|Mean absolute error · DMI forecast
Gns. afvigelse med fortegn · DMI-vejrudsigt|Mean signed error · DMI forecast
Vejranalyse|Weather analysis
Årsoversigt|Annual summary
Notater|Notes
Besætning|Crew
Havne og steder|Ports and places
Sejlerkalender|Sailing calendar
Trimguide|Sail trim guide
Grace · teknik|Grace · boat systems
Grace · teknisk stamkort|Grace · technical record
Nødkommunikation|Emergency communications
Sikkerhedskopiering|Backups
Om appen|About the app
Del appen|Share the app
Indstillinger|Settings
Sejlads i gang|Voyage underway
Til logbog|Back to logbook
Flere handlinger|More actions
Fortryd igangværende sejlads|Cancel active voyage
Sejlads|Voyage
Sejladser|Voyages
Tilføj måling|Add observation
+ Tilføj måling|+ Add observation
Vejrudsigt|Forecast
Vejrudsigt under sejlads|Forecast underway
Opdatér vejrudsigt her|Refresh forecast here
Opdatér for seneste sted|Refresh for latest location
Se vejranalysen|View weather analysis
Egne målinger af vind og fart|Own wind and speed observations
Egne målinger af vind, fart og lufttryk|Own wind, speed and pressure observations
Steder undervejs|Waypoints
+ Sted undervejs|+ Waypoint
+ Notater|+ Notes
Redigér tur|Edit voyage
Afslut sejlads|Finish voyage
Udskriv|Print
+ Vind og fart|+ Wind and speed
▶ Start sejlads|▶ Start voyage
Start sejlads|Start voyage
Efterregistrér tur|Log past voyage
Senest beregnede tankbeholdning|Last calculated fuel level
Dieselforbrug pr. motortime|Fuel consumption per engine hour
Beregningsgrundlag|Calculation basis
Tankbeholdning|Fuel in tank
Dieselforbrug · fuld til fuld|Fuel consumption · full to full
Kontrol af sejladser|Voyage checks
Vindpile|Wind arrows
+ Registrér optankning|+ Record refuelling
Søg|Search
År|Year
Alle år|All years
Nyeste først|Newest first
Ældste først|Oldest first
DMI · Højeste vindstød|DMI · Maximum gust
DMI · Højeste 10-min. middelvind|DMI · Maximum 10-min mean wind
Egne vindstød|Own gusts
Egen vindaflæsning|Own wind reading
Vindstød · størst fejl|Gust · largest error
Vindstød · mindst fejl|Gust · smallest error
Middelvind · størst fejl|Mean wind · largest error
Middelvind · mindst fejl|Mean wind · smallest error
Vindstød · for høj → for lav|Gust · too high → too low
Vindstød · for lav → for høj|Gust · too low → too high
Middelvind · for høj → for lav|Mean wind · too high → too low
Middelvind · for lav → for høj|Mean wind · too low → too high
Længste distance|Longest distance
Længste sejltid|Longest voyage
Mest motorsejlads|Most engine use
Højeste gennemsnitsfart|Highest average speed
Bådens fart · højeste registrerede|Boat speed · highest recorded
Største dieselforbrug|Highest fuel use
Afg. / Ank.|Dep. / Arr.
Rute / sted|Route / place
Sømil|Nautical miles
Motortimer|Engine hours
Forbrugt (l)|Used (l)
Tanket (l)|Refuelled (l)
Vind|Wind
Vindstød|Gust
Vindhastighed|Wind speed
Middelvind|Mean wind
Vejrudsigtens afvigelse|Forecast error
Handling|Action
Logbogen er klar|Logbook ready
+ Opret første tur|+ Create first voyage
Redigér vejrdata|Edit weather data
Redigér hele sejladsen|Edit full voyage
Hent manglende vejrdata|Retrieve missing weather data
Ingen sejladser endnu|No voyages yet
Vejrudsigt og vindmålinger|Forecast and wind observations
Vejr og søforhold under sejladsen|Weather and sea conditions during the voyage
Sæsonen sammenlignet med sidste år|Season compared with last year
Sejlede sømil og antal sejladser pr. måned|Distance and voyages per month
Hvilke ugedage sejlede du?|Which days did you sail?
Motor og brændstof|Engine and fuel
Maksimal fart|Maximum speed
Vis hele perioden|Show entire period
Hvor godt ramte vejrudsigten?|How accurate was the forecast?
Tilbage til periodeoversigt|Back to period summary
Fejlens størrelse|Error magnitude
For høj / for lav|Too high / too low
Vindstød: måling og prognose|Gust: observation and forecast
Middelvind: måling og prognose|Mean wind: observation and forecast
Årets distance i fugleflugtslinje|Annual straight-line distance
Besætningsmedlem|Crew member
Alle besætningsmedlemmer|All crew members
Hele rækkevidden|Entire range
Fuld skærm ⛶|Fullscreen ⛶
Luk fuld skærm ×|Exit fullscreen ×
Fuld skærm|Fullscreen
Luk fuld skærm|Exit fullscreen
+ Nyt notat|+ New note
Nyt notat|New note
Dato|Date
Type|Type
Teknisk observation / opgave|Technical observation / task
Logbogsnotat|Logbook note
Notat|Note
Følg op senere|Follow up later
Annuller|Cancel
Gem notat|Save note
Filtrér notattype|Filter note type
Logbogsnotater|Logbook notes
Tekniske observationer / opgaver|Technical observations / tasks
Alle|All
Ingen|None
Vis åbne opgaver|Show open tasks
Nyt besætningsmedlem|New crew member
Navn|Name
+ Tilføj|+ Add
Sortér besætning|Sort crew
Flest afsluttede sejladser|Most completed voyages
Alfabetisk|Alphabetical
Flest sejlede sømil|Most nautical miles
+ Nyt sted|+ New place
Tilbage uden at oprette|Go back without creating
Turbøjer|Mooring buoys
Søg sted eller område|Search place or area
Vis steder|Show places
Alle aktive|All active
Anvendt på registrerede ruter|Used on logged routes
Tilpassede og egne|Customised and personal
Skjulte|Hidden
DMI-målestationer|DMI observing stations
Landsdel / ø|Region / island
Hele Danmark|All of Denmark
Vis skjulte ruteforslag igen|Show hidden route suggestions again
Detaljekort|Detailed map
Vælg position på kort|Select position on map
Vis også historiske stationer|Also show historical stations
Kun vindmålestationer|Wind stations only
Motortimer divideret med registreret tid undervejs for sejladser med begge tider. Tid undervejs kan omfatte ophold.|Engine hours divided by recorded time underway for voyages with both readings. Time underway may include stops.
Hent igen|Retrieve again
Opret sted|Create place
Stedets navn *|Place name *
Område|Area
Alternative navne (adskilt med semikolon)|Alternative names (separated by semicolons)
Skift til decimalgrader|Switch to decimal degrees
Skift til grader og decimalminutter|Switch to degrees and decimal minutes
Breddegrad (N)|Latitude (N)
Længdegrad (Ø)|Longitude (E)
Gem sted|Save place
Brug dette sted på turen|Use this place on the voyage
Skjul sted|Hide place
Slet eget sted|Delete custom place
Gendan original|Restore original
Verdens sejlerkalender|World sailing calendar
Sejladsområder efter sæson|Sailing areas by season
Periode|Period
+ Gunstige|+ Favourable
~ Overgang / krævende|~ Transitional / challenging
− Helst undgå|− Best avoided
Sammenlign jordomsejlinger|Compare circumnavigations
Hvorfor netop disse fire ruter?|Why these four routes?
Rute og varighed|Route and duration
Afgang A – prøv en måned|Departure A – try a month
Afgang B – grønneste forslag|Departure B – best seasonal option
Vis ruten på kortet|Show route on map
Vis sæsonområder på kortet|Show seasonal areas on map
Vis A på kortet|Show A on map
Vis B på kortet|Show B on map
Find grønneste måned til B|Find the best month for B
Etape|Leg
Afgang A|Departure A
Afgang B|Departure B
Sæsoner i sejladskområderne|Seasons in sailing areas
+ Tilføj oplysning|+ Add detail
Tilføj oplysning|Add detail
Kategori|Category
Betegnelse|Description
Oplysning|Details
Kilde / usikkerhed|Source / uncertainty
Gem|Save
Trimguide · Grace|Sail trim guide · Grace
Sejlforhold|Sailing conditions
Sand vindhastighed (TWS)|True wind speed (TWS)
Vindstød (m/s)|Gust (m/s)
Kurs i forhold til sand vind (TWA)|True wind angle (TWA)
Kryds|Close-hauled
Halvvind|Beam reach
Slør|Broad reach
Læns|Running
Søforhold|Sea state
Fladt vand|Flat water
Krap / urolig sø|Choppy / rough sea
Vindrose og flere indstillinger|Wind rose and more settings
Vindrose og sejlvinkler|Wind rose and sailing angles
Bidevind / kryds|Close-hauled
Om vindværdierne|About the wind values
Trimning af Grace|Trimming Grace
Anbefalet grundtrim|Recommended initial trim
Trimliner|Trim controls
Storsejl|Mainsail
Forsejl|Headsail
Hal ind|Tighten
Slæk|Ease
Vejledende rebning af storsejlet|Indicative mainsail reefing
Vejledende rebning af fokken|Indicative jib reefing
Sejlenes feedback|Sail feedback
Fokkens ticklers|Jib telltales
Begge tråde ligger vandret|Both telltales stream aft
Tråden i luv løfter sig|Windward telltale lifts
Tråden i læ løfter sig / falder ned|Leeward telltale lifts / drops
Agterligstråde på storsejlet|Mainsail leech telltales
Tråden strømmer glat bagud (Optimalt trim)|Telltale streams aft (optimal trim)
Tråden krøller ind bag sejlet i læ (For stramt / lukket agterlig)|Telltale curls behind the sail (too tight / closed leech)
Tråden blafrer uroligt eller hænger ned (For meget twist / undertrimmet)|Telltale flutters or hangs down (too much twist / undertrimmed)
Hvis Grace bliver luvgirig eller krænger for meget|If Grace develops weather helm or heels too much
Trimfunktioner ombord på Grace|Trim controls on Grace
Kilder og videre læsning|Sources and further reading
Udskriv vejledningen|Print guide
Om appen → Indstillinger|About the app → Settings
Aktuel GPS-position|Current GPS position
Masterdata for vind|Wind master data
Min position|My position
Blå prik: din aktuelle GPS-position|Blue dot: your current GPS position
Din GPS-position er uden for kortudsnittet.|Your GPS position is outside the visible map.
Henter GPS-position …|Retrieving GPS position …
GPS-position ikke tilgængelig. Tryk Min position for at prøve igen.|GPS position unavailable. Tap My position to try again.
Tillad placering i browseren for at vise din position.|Allow location in your browser to show your position.
Opdatér position|Refresh position
Indtast position manuelt|Enter position manually
Breddegrad|Latitude
Længdegrad|Longitude
Brug position i skabelonerne|Use position in templates
Kort over positionen|Position map
Kilder og afgrænsning|Sources and limitations
Båd og nødkommunikation|Boat and emergency communications
Bådens navn|Boat name
Bådtype og skrogfarve|Boat type and hull colour
Kaldesignal|Call sign
Gem bådens oplysninger|Save boat details
Logbog og diesel|Logbook and fuel
Tankkapacitet (liter)|Tank capacity (litres)
Dieselforbrug (l/t)|Fuel consumption (l/h)
Standard afgangshavn|Default departure port
Opret sted under Havne og steder|Create a place in Ports and places
Standard vindmåleenhed|Default wind speed unit
knob|knots
Foretrukket positionsformat|Preferred position format
Grader og decimalminutter (DMM)|Degrees and decimal minutes (DMM)
Decimalgrader (DD)|Decimal degrees (DD)
Gem logbogsindstillinger|Save logbook settings
Gem indstillinger|Save settings
Annuller ændringer|Discard changes
Gendan standardfarver|Restore default colours
Før eller efter solnedgang|Before or after sunset
Kontrollér tiden for automatisk nattilstand. Ingen ændringer er gemt.|Check the automatic night mode time. No changes were saved.
Indstillingerne for automatisk nattilstand er ugyldige.|Automatic night mode settings are invalid.
Automatisk nattilstand|Automatic night mode
Afslut automatisk nattilstand|Exit automatic night mode
Nattilstand er aktiv automatisk.|Automatic night mode is active.
Indstillingerne er gendannet.|Settings reverted.
Ændringer annulleret.|Changes discarded.
Ingen ikke-gemte ændringer.|No unsaved changes.
Du har ikke-gemte ændringer.|You have unsaved changes.
Gemt. Alle ændringer er gemt.|Saved. All changes have been saved.
Menuvisning|Menu behaviour
Tid menuen står åben (sek.)|Time menu stays open (sec.)
Fold ud efter inaktivitet (sek.)|Expand after inactivity (sec.)
Appopdateringer|App updates
Søg efter opdatering|Check for updates
Opdatér nu|Update now
Gem sikkerhedskopi|Save backup
⇩ Gem sikkerhedskopi|⇩ Save backup
Bekræft gemt JSON-fil|Confirm saved JSON file
⇩ Gem samlet projektbackup (.zip)|⇩ Save complete project backup (.zip)
Bekræft gemt ZIP-fil|Confirm saved ZIP file
Hvordan skal filen indlæses?|How should the file be imported?
Sammenflet – behold eksisterende ved konflikter (JSON / projektbackup .zip)|Merge – keep existing on conflicts (JSON / project backup .zip)
Sammenflet – brug filens version ved konflikter (JSON / projektbackup .zip)|Merge – use file version on conflicts (JSON / project backup .zip)
Fuld gendannelse – erstat hele logbogen (JSON / projektbackup .zip)|Full restore – replace entire logbook (JSON / project backup .zip)
Kun besætningsmedlemmer (JSON / projektbackup .zip)|Crew only (JSON / project backup .zip)
Kun teknisk stamkort (JSON / projektbackup .zip)|Technical record only (JSON / project backup .zip)
Kun indstillinger (projektbackup .zip)|Settings only (project backup .zip)
↑ Vælg sikkerhedskopi|↑ Choose backup file
⇩ Gem sejladser til Excel (.csv)|⇩ Export voyages to Excel (.csv)
⇩ Gem optankninger til Excel (.csv)|⇩ Export refuelling to Excel (.csv)
Privat synkronisering af sejladser|Private voyage synchronisation
Adgangskode|Password
Log ind og synkronisér|Sign in and sync
Synkronisér nu|Sync now
Log ud|Sign out
Beskyt lokal lagring|Protect local storage
Lokal gendannelseskopi|Local recovery copy
Hent lokal kopi (JSON)|Download local copy (JSON)
Hent forrige kopi|Download previous copy
Hent beskadigede originaldata (.txt)|Download damaged original data (.txt)
Gendan beskadiget logbog|Restore damaged logbook
Sammenflet lokal kopi|Merge local copy
Fortsæt uden gendannelse|Continue without restoring
Ny sejlads|New voyage
Redigér sejlads|Edit voyage
Rute, tidspunkt og besætning|Route, times and crew
Afgangshavn *|Departure port *
Afgangshavn|Departure port
Brug min position|Use my location
Senest anvendte afgangshavne|Recent departure ports
Afgangstid *|Departure time *
Ankomsttid|Arrival time
(dansk tid)|(Danish time)
Time|Hour
Minut|Minute
Nu|Now
Planlagt destination|Planned destination
Senest anvendte destinationer|Recent destinations
Sted undervejs (uden tidspunkt)|Waypoint (without time)
Senest anvendte via-steder|Recent waypoints
Ankomsthavn|Arrival port
Samme som afgangshavnen|Same as departure port
Valgt destination|Selected destination
Anden havn|Other port
Senest anvendte ankomsthavne|Recent arrival ports
Ryd|Clear
Samme dato og tid|Same date and time
+ Tilføj og vælg|+ Add and select
+ Tilføj sted|+ Add place
Vejrudsigt · næste 8 timer|Forecast · next 8 hours
Opdatér|Refresh
Varsler og sejladsområde|Warnings and sailing area
Distance og motor|Distance and engine
Distance (sømil)|Distance (nautical miles)
Tid undervejs|Time underway
Beregn fra afgang og hjemme igen|Calculate from departure and arrival
Motortæller ved start (t)|Engine meter at start (h)
Overfør automatisk|Carry forward automatically
Brug foregående turs slutværdi|Use previous voyage's final reading
Brug seneste kendte slutværdi|Use last known reading
Motortæller ved slut (t)|Engine meter at end (h)
Som ved start|Same as at start
Motortid (timer)|Engine time (hours)
Diesel og tankbeholdning|Fuel and tank level
Diesel ved afgang (liter)|Fuel at departure (litres)
Brug beregnet restmængde|Use calculated remaining fuel
Brug seneste kendte restmængde|Use last known remaining fuel
Bekræft fuld tank|Confirm full tank
Bekræft faktisk fuld tank ved afgang|Confirm tank is actually full at departure
Diesel tanket (liter)|Fuel added (litres)
Hvornår er der tanket?|When was fuel added?
Før afgang|Before departure
Efter turen|After the voyage
Tank fyldt helt efter tankning|Tank filled completely after refuelling
Diesel forbrugt (liter)|Fuel used (litres)
Tilbage i tanken|Remaining in tank
Tankfyldning|Tank level
Dieselregnskab|Fuel ledger
Vejr og søforhold|Weather and sea state
Egne målinger og søforhold|Own observations and sea state
Hentede vejrdata|Retrieved weather data
Målinger og vejrdata|Observations and weather data
Egne vindobservationer|Own wind observations
Ikke angivet|Not specified
Skiftende|Variable
Instrumentaflæsning · B&G (TWS)|Instrument reading · B&G (TWS)
Sand vindhastighed|True wind speed
Enhed på instrumentet|Instrument unit
Højeste vindstød (m/s)|Maximum gust (m/s)
Måletidspunkt (valgfrit)|Observation time (optional)
Dato og klokkeslæt (valgfrit)|Date and time (optional)
Ryd måletidspunkt (valgfrit)|Clear observation time
Ryd dato og klokkeslæt (valgfrit)|Clear date and time
+ Tilføj observation|+ Add observation
Eget lufttryk ved afgang (hPa)|Own air pressure at departure (hPa)
Eget lufttryk ved ankomst (hPa)|Own air pressure at arrival (hPa)
Samme som afgang|Same as departure
Havn og DMI-indstillinger|Port and DMI settings
Kilde og opslag|Source and retrieval
Automatisk|Automatic
Hent automatisk|Retrieve automatically
Havn ved afgang|Departure port
DMI-målestation|DMI observing station
Automatisk · nærmeste med vinddata|Automatic · nearest with wind data
Vælg station på kort|Select station on map
Hent DMI-målinger|Retrieve DMI observations
Fjern målinger|Remove observations
Sol / klart|Sunny / clear
Let skyet|Mostly clear
Delvist skyet|Partly cloudy
Overskyet|Overcast
Regn|Rain
Byger|Showers
Tåge|Fog
Sne / slud|Snow / sleet
Torden|Thunder
Vinddata|Wind data
Historisk vindstation|Historical wind station
Automatisk · afgangens vindstation|Automatic · departure wind station
Hent manuelt|Retrieve manually
Vindgraf · hele sejladsen|Wind chart · entire voyage
Kilder til vinddata|Wind data sources
Foreslå automatisk fra bølgedata|Suggest automatically from wave data
Bølgeforhold|Wave conditions
Ingen modeldata|No model data
Forklaring: Bølgeforhold|Explanation: Wave conditions
Roligt|Calm
Let sø|Slight seas
Moderat sø|Moderate seas
Grov sø|Rough seas
Meget grov sø|Very rough seas
Hent/opdater bølgedata manuelt|Retrieve/update wave data manually
Sådan vælges søforhold|How sea state is chosen
Noter og observationer|Notes and observations
Slet tur|Delete voyage
Vis alle felter|Show all fields
Gem sejlads|Save voyage
Gem uden at vente|Save without waiting
Redigér|Edit
Luk|Close
Vælg DMI-vindstation på kortet|Choose DMI wind station on map
Automatisk valg|Automatic selection
Registrér egen måling|Record own observation
Sted (valgfrit)|Place (optional)
Brug aktuel position|Use current location
Fjern GPS-position|Remove GPS position
Senest anvendte steder|Recent places
Kopiér forrige|Copy previous
Vindretning (vind fra)|Wind direction (from)
Lufttryk (hPa)|Air pressure (hPa)
Bådens fart (kn)|Boat speed (kn)
Gem observation|Save observation
Sted (navn og/eller position)|Place (name and/or position)
Senest anvendte steder undervejs|Recent waypoints
Dato og klokkeslæt|Date and time
Registrér optankning|Record refuelling
Tanket diesel (liter)|Fuel added (litres)
Motortæller (timer)|Engine meter (hours)
Tanken er fyldt helt efter optankningen|Tank filled completely after refuelling
Slet optankning|Delete refuelling
Gem optankning|Save refuelling
Appen er opdateret|App updated
Lokal lagring er aktiv på denne enhed.|Local storage is active on this device.
Log ind for at synkronisere.|Sign in to synchronise.
Kontrollerer indstillinger …|Checking settings …
Indstillinger: uændrede siden den bekræftede ZIP.|Settings: unchanged since the confirmed ZIP.
Indstillinger: ændret siden den bekræftede ZIP. Gem en ny projektbackup.|Settings have changed since the confirmed ZIP. Save a new project backup.
Indstillinger: ingen bekræftet ZIP med registreret indstillingsstatus.|Settings: no confirmed ZIP with recorded settings status.
Vælg et sted i registret|Select a registered place
Se gendannelseskopi|View recovery copy
Hent lokal kopi|Download local copy
Vis hele sejladsen|Show entire voyage
DMI · Vindmålinger|DMI · Wind observations
Højeste 3-sek. vindstød i timen|Maximum 3-second gust in the hour
Timemiddel|Hourly mean
DMI-måling · time-middelvind|DMI observation · hourly mean wind
DMI-måling · 10-min middelvind (m/s)|DMI observation · 10-min mean wind (m/s)
Alarmgrænse · DMI-måling · 10-min middelvind|Alert limit · DMI observation · 10-min mean wind
DMI-måling · time-middelvind · højeste|DMI observation · hourly mean wind · highest
DMI-måling · time-middelvind · gennemsnit|DMI observation · hourly mean wind · average
Højeste 10-minutters middelvind i timen|Maximum 10-minute mean wind in the hour
Højeste forventede vind · DMI|Maximum forecast wind · DMI
Aktuel målt vind · DMI|Current observed wind · DMI
Afholdte sejladser|Completed voyages
Vejrudsigten|Forecast
Aktuel DMI-måling|Current DMI observation
Sammenligningsgrundlag|Comparison basis
Afgang|Departure
Ankomst|Arrival
Højeste DMI-vindstød|Maximum DMI gust
Højeste egne vindstød|Maximum own gust
Højeste egen vindhastighed|Maximum own wind speed
Ingen data|No data
Gns. middelvind (DMI)|Mean wind (DMI)
Største absolutte forskel i vindstød|Largest absolute gust error
Største absolutte forskel i vindhastighed|Largest absolute wind speed error
Egne observationer og søforhold|Own observations and sea conditions
Maks. fart|Max speed
Lufttemperatur|Air temperature
Observeret vejr|Observed weather
Havtemperatur|Sea temperature
Lufttryk (havniveau)|Air pressure (sea level)
Tryktendens · 3 timer|Pressure trend · 3 hours
Forklaring: Tryktendens · 3 timer|Explanation: Pressure trend · 3 hours
Vandstand · DVR90|Water level · DVR90
Målesteder, tidspunkter og kilder|Observation locations, times and sources
Lufttryk, vandstand og havtemperatur|Air pressure, water level and sea temperature
Se beregningen|View calculation
Årsag:|Cause:
Handling:|Action:
Betydning:|Meaning:
Brug komma eller punktum som decimaltegn.|Use a comma or a decimal point.
Hent den klargjorte ZIP-fil igen|Download the prepared ZIP file again
Sletter den igangværende tur og dens registreringer efter bekræftelse.|Deletes the active voyage and its records after confirmation.
Tid siden afgang|Time since departure
Personer ombord|People on board
PredictWind · prognoser|PredictWind · forecasts
PredictWind · vejrkort|PredictWind · weather maps
Sejladser og observationer ombord på|Voyages and observations on board
Pilen viser, hvilken vej vinden blæser mod. ○ Vindstille · ↻ Skiftende.|The arrow points in the direction the wind is blowing. ○ Calm · ↻ Variable.
Sortering|Sort order
Registrér din første tur for at opbygge en sejlads- og motorhistorik for|Log your first voyage to build a sailing and engine history for
Tallene øverst følger det valgte år og din søgning. Hvis du fx ikke har indtastet distancen for en tur, bidrager den ikke til det samlede antal sømil.|The totals above reflect the selected year and search. A voyage without a recorded distance does not contribute to total nautical miles.
Vejrudsigt, DMI-målinger og egne observationer fra|Forecasts, DMI observations and onboard readings from
Vælg sejlads|Select voyage
Start en sejlads for at indsamle vejrdata.|Start a voyage to collect weather data.
Se sejlet distance, tid og motorforbrug for|View sailing distance, duration and engine use for
Sejladser grupperes efter afgangsåret.|Voyages are grouped by year of departure.
Tryk på grafen ved den måned, du vil sammenligne til og med.|Select the final month you want to include in the comparison.
Kurverne viser registrerede sømil lagt sammen måned for måned i afgangsåret.|The lines show cumulative recorded nautical miles by month of departure.
Hver sejlads tæller én gang på den ugedag, du sejlede af sted.|Each voyage counts once, on its departure weekday.
Baseret på højeste registrerede fart på hver sejlads, også målinger uden tidspunkt.|Based on maximum recorded speed for each voyage, including untimed readings.
Højeste registrerede fart|Maximum recorded speed
Gns. af sejladsernes maksfart|Average maximum voyage speed
Ingen registrerede fartmålinger i den valgte periode.|No speed readings in the selected period.
Hver hel klokketime under sejladsen med både en DMI-måling og en vejrudsigt tæller lige meget.|Every full clock hour during a voyage with both a DMI observation and a forecast has equal weight.
Notater fra sejladser og selvstændige observationer.|Voyage notes and standalone observations.
Ingen notater eller tekniske observationer matcher.|No matching notes or technical observations.
Gem faste besætningsmedlemmer og gæster til hurtig afkrydsning ved nye sejladser.|Save regular crew and guests for quick selection in new voyages.
Ændring eller fjernelse af et navn ændrer ikke tidligere sejladser.|Editing or removing a name does not change past voyages.
Find, ret eller tilføj havne, turbøjer og andre steder.|Find, edit or add ports, mooring buoys and other places.
Du er ved at registrere en sejlads. Vælg 'Gem sted' for at vende tilbage til din tur.|You are recording a voyage. Select 'Save place' to return to the voyage.
Google My Maps åbner i en ny fane og kræver internet.|Google My Maps opens in a new tab and requires an internet connection.
Åbn turbøjekort ↗|Open mooring buoy map ↗
Danmark|Denmark
Træk med to fingre for at flytte kortet, eller knib for at zoome. Brug søkort til navigation.|Drag with two fingers to move the map, or pinch to zoom. Use nautical charts for navigation.
OpenStreetMap-bidragydere|OpenStreetMap contributors
. Detaljekortet kræver internet.|. The detailed map requires an internet connection.
Grader og decimalminutter|Degrees and decimal minutes
grader|degrees
komma|point
minutter nordlig bredde|minutes north
minutter østlig længde|minutes east
Eksempel: 55 grader 43 komma 492 minutter. Minutter skal være 0–59. Brug 1–3 decimaler efter komma eller lad decimalerne stå tomme for hele minutter.|Example: 55 degrees 43 point 492 minutes. Minutes must be 0–59. Use 1–3 decimal places or leave the decimals empty for whole minutes.
Havneændringer bruges ved nye opslag og gemmes i sikkerhedskopien. Tidligere sejladser og deres gemte koordinater ændres ikke. Skjulte havne kan gendannes.|Port changes are used for new lookups and included in backups. Past voyages and their saved coordinates remain unchanged. Hidden ports can be restored.
Se sæsonerne for sejlads i 21 områder verden over.|Explore sailing seasons in 21 regions worldwide.
Gunstige|Favourable
Overgang / krævende|Transitional / challenging
Helst undgå|Best avoided
De fire planer gør det muligt at sammenligne tempo, afgang fra Nordeuropa, et langt ophold og en alternativ passage fra Atlanterhavet til Stillehavet.|The four plans compare pace, departure from Northern Europe, a longer stopover and an alternative Atlantic-to-Pacific passage.
15 måneder · World ARC via Galápagos.|15 months · World ARC via the Galápagos.
Et eksempel med fast rallytempo fra Saint Lucia via Panamakanalen og Galápagos. Det giver et grundlag for at sammenligne de længere planer.|An example at a fixed rally pace from Saint Lucia through the Panama Canal and the Galápagos, providing a benchmark for longer plans.
24 måneder · Cornell fra Nordeuropa.|24 months · Cornell from Northern Europe.
Et eksempel for en sejler, der vil starte og slutte i Nordeuropa. Appen bruger Skagen og viser Cornells mulighed for at sejle fra Panama direkte til Marquesas.|An example for sailing from and back to Northern Europe. The app uses Skagen and illustrates Cornell’s direct Panama-to-Marquesas option.
27 måneder · World ARC med et år i Australien.|27 months · World ARC with a year in Australia.
Samme rute som 15-månedersplanen, med fortsættelse fra Darwin året efter. Den viser, hvor meget længere den samme jordomsejling tager med et års ophold, og hvornår etaperne falder i kalenderen.|The same route as the 15-month plan, continuing from Darwin the following year. This illustrates the effect of a year-long stopover on the schedule.
36 måneder · World Odyssey via Magellanstrædet.|36 months · World Odyssey via the Strait of Magellan.
En skitse inspireret af World Odysseys treårige rute via det sydlige Sydamerika. Appen tegner passagen gennem Magellanstrædet, så du kan sammenligne de sydlige etaper med turene via Panamakanalen.|A planning example inspired by World Odyssey’s three-year route via southern South America. The Strait of Magellan passage lets you compare the southern legs with routes through Panama.
Til B foreslår appen den måned, der giver flest grønne etaper, blandt A’s måned og de 11 følgende måneder. Du kan også vælge B selv eller bruge knappen til at få et nyt forslag.|For B, the app suggests the month with the most green legs among A’s month and the following 11 months. You can also choose B yourself or request a new suggestion.
Pilene på kortet viser sejlretningen fra startstedet gennem etaperne.|The map arrows show sailing direction from the starting point through the legs.
Hver etape får farven for den mindst gunstige måned, den berører. Farverne er en vejledende klimatologisk vurdering under sejlads. Ophold undervejs indgår ikke i farvevurderingen. Ved lige mange grønne etaper vælger appen færrest røde, derefter den tidligste måned. Ruterne er skitser til planlægning. Brug søkort og aktuelle vejrudsigter til navigation.|Each leg is coloured according to its least favourable month. Colours are indicative based on climatology while sailing. Stopovers are excluded. With equal numbers of green legs, the app chooses the fewest red legs, then the earliest month. Routes are planning sketches. Use nautical charts and current forecasts for navigation.
Sæsoner og cykloner.|Seasons and cyclones.
Australiens Bureau of Meteorology|Australian Bureau of Meteorology
Vejledende sæsonoversigt for langturssejlere – ikke en aktuel vejrudsigt eller et navigationskort. Kontrollér altid aktuelle vejrudsigter og lokale sejladsvilkår før afgang. Punkterne viser repræsentative områder, ikke præcise vejrzoner. Kystlinje: Natural Earth 1:110m.|Indicative seasonal overview for bluewater sailors, not a current forecast or navigation chart. Always check current forecasts and local sailing conditions before departure. Points represent broad regions, not exact weather zones. Coastline: Natural Earth 1:110m.
· teknisk stamkort|· technical record
Brug pilene til at flytte oplysninger og kategorier. Rækkefølgen gemmes automatisk.|Use the arrows to reorder information and categories. The order is saved automatically.
Grundlag: teknisk stamkort og ejerens oplysninger. Referenceværdier:|Based on the technical record and owner’s information. Reference data:
. Referenceværdier er ikke nødvendigvis målt på|. Reference values were not necessarily measured on
Vælg et registreret sted. Mangler stedet, skal det oprettes i Havne og steder først.|Choose a registered place. If it is missing, create it in Ports and places first.
Gælder positionsvisning og standardformat ved oprettelse af steder. Nødkaldets taletekst beholder grader og decimalminutter.|Applies to position display and the default format for new places. Distress call scripts retain degrees and decimal minutes.
Ændringer gælder nye registreringer. Tidligere gemte værdier bevares.|Changes apply to new records. Previously saved values are retained.
Gælder, når du vælger en side via den sammenklappede ikonmenu.|Applies when selecting a page using the collapsed icon menu.
0 slår automatisk udfoldning fra.|0 disables automatic expansion.
Behold dine registreringer, også ved flytning til en anden enhed.|Keep your records, including when moving to another device.
Ingen ZIP-eksport registreret i denne browser.|No ZIP export recorded in this browser.
E-mail|Email
Kontrollerer enhedens lokale lagring …|Checking local storage …
Kontrollerer browserens gendannelseslager …|Checking the browser recovery archive …
Udfyld felter med *. Brug 'Tab' eller 'Enter' til næste felt.|Complete fields marked *. Use Tab or Enter to move to the next field.
Felter med * skal udfyldes.|Fields marked * are required.
Vælg afgangshavn, besætning og tidspunkt. Kontrollér vejrforholdene.|Choose departure port, crew and time. Check the weather conditions.
Registrér ankomst, distance, motortæller og evt. optankning. Vejrdata hentes efter turen.|Record arrival, distance, engine meter and any refuelling. Weather data is retrieved after the voyage.
Det planlagte mål for turen. Ankomsthavnen viser, hvor du faktisk lagde til.|The planned destination. The arrival port records where you actually moored.
Henter vejrudsigt…|Retrieving forecast …
Lokal vejrudsigt ved afgangshavnen – ikke for hele sejlruten. Vindstød og nedbør gælder timen frem til det viste klokkeslæt. Tjek også|Local forecast for the departure port, not the whole route. Gusts and precipitation cover the hour ending at the displayed time. Also check
DMI’s farvandsudsigter|DMI marine forecasts
og varsler.|and warnings.
Åbn PredictWind|Open PredictWind
Afventer søgning efter registrerede lyn.|Awaiting lightning detection lookup.
Søgningen efter registrerede lyn bruger din aktuelle position, hvis den er tilgængelig nær afgangshavnen. Ellers bruges den valgte havns koordinater. Det viser registrerede lyn, ikke tordenvejrets bevægelsesretning.|The lightning lookup uses your current position if available near the departure port. Otherwise it uses the selected port’s coordinates. It shows recorded lightning, not the direction of thunderstorm movement.
Se aktuelle varsler hos DMI|View current DMI warnings
FCOO · Skydeområder og varsler|FCOO · Firing areas and warnings
Nautiske varsler|Navigational warnings
Bredetved · skydeøvelser|Bredetved · firing exercises
Inkl. ophold. Fjern fluebenet for faktisk sejltid eller tidszoneskift.|Includes stops. Uncheck for actual sailing time or time-zone changes.
Foregående turs slutværdi overføres automatisk.|The previous voyage’s closing value is carried forward automatically.
Beregnes automatisk, når begge motortællerværdier er udfyldt.|Calculated automatically when both engine meter readings are entered.
Overføres automatisk fra den foregående turs restmængde.|Carried forward automatically from the previous voyage’s remaining fuel.
Sæt kun flueben, hvis du VED, at tanken er helt fuld ved afgang, og du ikke registrerer en optankning før afgang på denne sejlads. Hvis du indtaster liter tanket før afgang, skal du i stedet bruge 'Tank fyldt helt efter tankning', hvis tanken blev helt fuld. De to flueben må ikke bruges om den samme optankning.|Tick only if you KNOW the tank is full at departure and are not recording a pre-departure refuelling for this voyage. If you enter litres refuelled before departure, use 'Tank filled completely after refuelling' instead if it was filled to capacity. Do not tick both for the same refuelling.
Skriv 0, hvis der ikke er tanket.|Enter 0 if no fuel was added.
Sæt kun flueben, hvis de registrerede liter har fyldt tanken helt. Vælg først, om tankningen skete før afgang eller efter sejladsen.|Tick only if the recorded litres filled the tank completely. First choose whether refuelling took place before departure or after arrival.
Fuld tank ved afgang registreres automatisk via denne optankning.|A full tank at departure is recorded automatically from this refuelling.
Fra Om appen → Indstillinger. Tidligere tures gemte kapacitet bevares.|From About the app → Settings. The saved tank capacity of past voyages is retained.
Beregnes fra fulde optankninger. Ellers bruges den foreløbige standard.|Calculated from full-tank refuelling intervals, otherwise the provisional default is used.
Motortid × liter pr. time.|Engine time × litres per hour.
Startbeholdning + tanket diesel − forbrugt diesel. Resultatet er et skøn – kontrollér tankens faktiske niveau.|Opening fuel + fuel added − fuel used. The result is an estimate. Check the actual tank level.
Manuelt indtastet|Entered manually
Vindretning på turen (vind fra)|Wind direction during the voyage (wind from)
Måletidspunktet gælder både sand vind og vindstød. Indtast TWS (sand vind), ikke AWS (tilsyneladende vind).|The timestamp applies to both true wind and gusts. Enter TWS (true wind speed), not AWS (apparent wind speed).
Flere vindobservationer|Additional wind observations
Kopieret fra afgang – ikke målt ved ankomst.|Copied from departure, not measured at arrival.
DMI · Observationer|DMI · Observations
Kortet viser stationer med vinddata nær havnen på sejladsens tidspunkt.|The map shows stations with wind data near the port at the time of the voyage.
DMI · Observationer: stationsmålinger fra op til 40 km fra havnen. Vinddata vises samlet nedenfor med kilde og måleperioder. Stationsmålinger kan afvige fra forholdene i havnen.|DMI observations: station measurements up to 40 km from the port. Wind data is grouped below with sources and measurement periods. Station readings may differ from conditions at the port.
Angiv afgang og ankomst.|Enter departure and arrival.
DMI · Observationer · afgang/ankomst|DMI · Observations · departure/arrival
DMI · Vindmålinger · historisk vindgraf|DMI · Wind observations · historical wind chart
Indtastet af besætningen. Kan være meget mere lokale eller kortvarige end DMI's stationsmålinger. Højeste egne vindstød registreres i m/s, uanset TWS-enheden.|Entered by the crew. These can be much more local or short-lived than DMI station readings. Maximum onboard gusts are recorded in m/s regardless of the TWS unit.
DMI’s observationer og egne målinger er ikke vejrmodeldata. Når en gemt DMI-vejrudsigt vises, er den tydeligt markeret som prognose. Bølgemodellen anvendes kun til søforhold.|DMI observations and onboard measurements are not model data. Stored DMI forecasts are clearly marked as forecasts. The wave model is used only for sea state.
Bølgedata hentes ved afgang og ankomst, når havn og tidspunkt er kendt.|Wave data is retrieved for departure and arrival when the port and time are known.
Ved automatisk valg hentes data, når havn og tidspunkt er kendt. Brug knappen, hvis data mangler, eller du vil prøve igen.|In automatic mode, data is retrieved once the port and time are known. Use the button if data is missing or to retry.
Kilde: Open-Meteo Marine API|Source: Open-Meteo Marine API
Kan aflæses manuelt i Skippo.|Can be read manually in Skippo.
Indtast én eller flere egne målinger. Sted og tidspunkt gælder alle værdier i registreringen. Uden måletidspunkt registreres fartværdien som sejladsens maksimum.|Enter one or more onboard readings. The location and time apply to all values in the record. An untimed speed reading is recorded as the maximum voyage speed.
Gælder optankning mellem sejladser. Indtast en faktisk aflæsning af motortælleren.|For refuelling between voyages. Enter an actual engine meter reading.
Tidligere version|Previous version
Ny version|New version
Primært lager: IndexedDB. Kompatibilitetskopien bevares.|Primary storage: IndexedDB. The compatibility copy is retained.
Primært lager kan ikke åbnes. Kun læsning.|Primary storage cannot be opened. Read only.
Det primære lager har en ugyldig lagringsrevision. Ingen gemte data overskrives. Gem en sikkerhedskopi, før du fortsætter.|The primary storage record has an invalid revision. No stored data is overwritten. Save a backup before continuing.
Den primære IndexedDB-logbog kunne ikke findes, og den lokale kopi mangler eller kan ikke læses. Gendan fra en sikkerhedskopi.|The primary IndexedDB logbook could not be found, and the local copy is missing or unreadable. Restore from a backup.
Den primære IndexedDB-logbog kunne ikke findes. Den tidligere kompatibilitetskopi er kun til læsning. Gendan fra en sikkerhedskopi.|The primary IndexedDB logbook could not be found. The previous compatibility copy is read-only. Restore from a backup.
IndexedDB kunne ikke åbnes. Den tidligere kompatibilitetskopi er kun til læsning. Ingen gemte data overskrives.|IndexedDB could not be opened. The previous compatibility copy is read-only. No saved data is overwritten.
Primært lager: browserens localStorage (IndexedDB kunne ikke klargøres).|Primary storage: browser localStorage (IndexedDB could not be initialised).
Lokal lagring er aktiv på denne enhed.|Local storage is active on this device.
Browseren oplyser ikke, om lokalt lager er beskyttet mod automatisk rydning.|The browser does not report whether local storage is protected against automatic deletion.
Vedvarende browserlager er aktivt. Det erstatter ikke en sikkerhedskopi.|Persistent browser storage is active. It does not replace a backup.
Browseren kan automatisk rydde lokale data ved pladsmangel. Enheden kan eventuelt beskytte lageret.|The browser may delete local data if storage space runs low. This device may support storage protection.
Browserlagerets beskyttelse kunne ikke kontrolleres.|Browser storage protection could not be verified.
Ingen JSON klargjort.|No JSON prepared.
Ingen JSON bekræftet.|No JSON confirmed.
Ingen ZIP klargjort i denne browser.|No ZIP prepared in this browser.
Ingen ZIP bekræftet.|No ZIP confirmed.
Indstillinger: ingen bekræftet ZIP med registreret indstillingsstatus.|Settings: no confirmed ZIP with a recorded settings status.
Kontrollerer indstillinger …|Checking settings …
Der er endnu ingen gemt lokal gendannelseskopi.|No local recovery copy has been saved yet.
Opdaterer den lokale gendannelseskopi …|Updating the local recovery copy …
Ingen afsluttet synkroniseringskontrol registreret på denne enhed.|No completed synchronisation check recorded on this device.
Ved tankning før afgang overføres beholdningen før tankning. Diesel ved afgang beregnes efter optankning, og en fuld tank er et målepunkt på motortælleren ved start. Ved tankning efter turen bruges motortælleren ved slut. Registreringen har ét tidspunkt for tankning pr. tur. Tankninger både før og efter samme tur kan ikke samles til ét sikkert fuldt målepunkt. Beregningen medtager kun det registrerede forbrug. Dieselfyr og andet forbrug beregnes ikke særskilt. Kontrollér derfor den faktiske tankbeholdning. Ved fuld-til-fuld-kalibrering kan andet dieselforbrug indgå i den målte rate. Ændringer i tidligere sejladser genberegner efterfølgende automatiske overførsler i datoorden. Mangler en startbeholdning på en ældre tur, kan appen regne videre fra en tidligere kendt restmængde, hvis alle mellemliggende forbrug og optankninger er kendte. Manuelt indtastede startværdier (fx efter kontrol eller fuld tank) bevares. Tidligere sejladser med matchende start- og slutværdier genkendes som automatiske.|When fuel is added before departure, the fuel level before refuelling is carried forward. The departure level is calculated after refuelling, and a full tank provides a calibration point at the opening engine meter reading. For refuelling after arrival, the closing meter reading is used. Each voyage has one refuelling time. Fuel added both before and after the same voyage cannot be combined into one reliable full-tank calibration point. Only recorded consumption is included. Diesel heating and other consumption are not calculated separately. Check the actual tank level. Other diesel consumption may contribute to the measured rate during full-to-full calibration. Changes to past voyages recalculate subsequent automatic carry-forwards chronologically. If a past voyage has no opening fuel level, calculations can continue from an earlier known remaining level if all intervening consumption and refuelling are known. Manually entered opening values (e.g. after checking the tank or filling it completely) are retained. Historical voyages whose opening and prior closing values match are recognised as automatic.
DMI-måling · 10-min middelvind: seneste tilgængelige 10-minutters måling. DMI-måling · 10-min middelvind (maks.): appen finder maksimum blandt målinger med sluttid i de sidste 60 minutter før turens afgang eller ankomst. DMI-måling · vindstød (time-maks.): højeste målte 3-sekunders middelvind i den seneste målte time. Under hvert vindtal vises det tilhørende tidsinterval. Vindretningen hører til middelvindens måletid.|Mean wind: latest available 10-minute mean. Highest 10-minute mean: the maximum of readings ending within 60 minutes before departure or arrival. Gust: DMI's maximum for the latest observed hour. Each wind value shows its corresponding time interval. Wind direction relates to the time of the mean wind observation.
DMI's historiske værdier for hele klokketimer. Et punkt ved kl. 21 viser perioden kl. 20–21. DMI-måling · time-middelvind er ikke det samme som DMI-måling · 10-min middelvind. Maksimum for vind og vindstød kan først sammenlignes retvisende, når station, måleperiode og måletype er ens. Historiske værdier kan desuden være kvalitetssikrede eller senere korrigerede.|DMI historical values for complete clock hours. A point at 21:00 represents 20:00–21:00. An hourly mean is not the same as the mean wind over the final ten minutes. Maximum wind and gusts can only be compared accurately when the station, observation period and measurement type match. Historical values may have undergone quality control or later corrections.

Trimguide ·|Sail trim guide ·
Hanse 315 · rullesejl, selvslående fok og Code 0.|Hanse 315 · furling sails, self-tacking jib and Code 0.
Jævn vind · 4 Bft|Moderate breeze · 4 Bft
Set ovenfra · bagbord halse|Top view · port tack
Tryk på en kurs på vindrosen for at ændre sejlføringen.|Select a heading on the wind rose to change sail trim.
Fok|Jib
Sand vind|True wind
Vælg sand vind (TWS/TWA) fra B&G. Den vind sejlet oplever er tilsyneladende vind (AWS/AWA). Skød efter den faktiske luftstrøm.|Select true wind (TWS/TWA) from B&G. The wind felt by the sail is apparent wind (AWS/AWA). Sheet according to the actual airflow.
Trimning af|Trimming
Balance og fremdrift|Balance and drive
Vælg en line på tegningen eller med knapperne for at se trimrådet for dine sejlforhold.|Select a line in the illustration or use the buttons to see trim advice for your conditions.
Anbefaling til de valgte forhold|Recommendation for the selected conditions
Fuldt storsejl|Full mainsail
De angivne cm viser indrulning af storsejlet, målt fra bomnokken. Tallene er fra eksemplets Hanse 315. Brug dine egne rebmærker, og følg bådens og sejlmagerens anvisninger.|Centimetres indicate mainsail furling measured from the boom end. These figures are for the example Hanse 315. Use your own reef marks and follow the boat and sailmaker instructions.
Fuldt|Full
1. reb|1st reef
2. reb|2nd reef
3. reb|3rd reef
47 cm indrulning · ca. 20 %|47 cm furled · approx. 20%
101 cm indrulning · ca. 40 %|101 cm furled · approx. 40%
163 cm indrulning · ca. 60 %|163 cm furled · approx. 60%
Brug grundtrimmet som udgangspunkt, ikke som en sikker grænse for at sejle ud. Reb efter pustene, havets tilstand og besætningens erfaring. Hold øje med ændringer i vejr og sø, og følg Seldéns instruktion om rulning.|Use the base trim as a starting point, not a safe limit for sailing. Reef for gusts, sea state and crew experience. Watch for changes in weather and sea, and follow Seldén's furling instructions.
Brug ticklers (uldtråde) og rortryk til at kontrollere trimmet.|Use telltales and helm pressure to check trim.
De små snit viser den tilsyneladende vind i forhold til fokkens profil. Vinklen ændres både af kursen og af skødningen.|The cross-sections show apparent wind relative to the jib profile. The angle changes with both course and sheeting.
Læ|Leeward
Luv|Windward
Set ovenfra|Top view
Passende|Correct
vinkel|angle
Behold grundtrimmet. Se efter god fremdrift og let rortryk.|Keep the base trim. Look for good drive and light helm pressure.
For lille|Too small
Du piner båden, eller fokken er skødet for løst.|You are pinching or the jib sheet is too loose.
Fald lidt af, eller hal lidt hjem i skødet.|Bear away slightly or trim the sheet in.
For stor|Too large
Du sejler ikke højt nok, eller sejlet er skødet for hårdt hjem.|You are not sailing high enough or the sail is sheeted too tightly.
Skær lidt op mod vinden, eller slæk lidt på skødet.|Head up slightly or ease the sheet.
Agterlig|Leech
Vinden slipper sejlet rent i hele højden. I let til mellemluft må den øverste tråd gerne vippe ind bag sejlet ca. 10–20 % af tiden – det viser, at du udnytter sejlet maksimalt uden at bremse båden.|Air leaves the sail cleanly throughout its height. In light to moderate wind, the top telltale can disappear behind the sail about 10–20% of the time, indicating effective trim without excessive drag.
Bag sejlet (læ)|Behind the sail (leeward)
Storskødet, kickstrap eller hækstag er halet for hårdt hjem i forhold til vinden, så toppen af sejlet "lukker" og skaber turbulens og unødig krængning.|The mainsheet, vang or backstay is too tight for the wind, closing the upper leech and creating turbulence and unnecessary heel.
Slæk en smule på storskødet eller kickstrap, så toppen af sejlet åbner op (|Ease the mainsheet or vang slightly so the top of the sail opens (
twister|twists
), indtil tråden igen strømmer bagud.|), until the telltale streams aft again.
Bommen løfter sig for meget (ofte på halvvind og rum skøder), så toppen af storsejlet mister facon og spilder kraft.|The boom rises too far, often on a beam or broad reach, allowing the top of the mainsail to lose shape and spill power.
Stram kickstrap (eller hal lidt hjem i skødet), så agterliget bliver mere ret og tråden falder til ro.|Tighten the vang (or trim the sheet slightly) so the leech straightens and the telltale settles.
Illustrationerne viser den øverste agterligstråd skematisk. På Grace bruges især storskødet og kickstrap til at styre twist. Hækstagets virkning afhænger af riggen. Justér kun inden for riggens tilladte belastning.|Illustrations show the upper leech telltale schematically. On Grace the mainsheet and vang primarily control twist. Backstay effects depend on the rig. Adjust within permissible rig loads.
Hvis|If
bliver luvgirig eller krænger for meget|develops weather helm or heels too far
Slæk storskødet lidt i pustet.|Ease the mainsheet slightly in gusts.
Lad bommen gå kontrolleret mod læ, så krængningen og rortrykket aftager. Undgå ukontrolleret bomning på rum kurs.|Let the boom move to leeward in a controlled manner to reduce heel and helm pressure. Avoid uncontrolled gybes on broad courses.
Hal bomudhalet hjem.|Tighten the outhaul.
Gør storsejlet fladere, især nederst. På bidevind: slæk om nødvendigt kicking strap lidt, så agterliget kan åbne. På rum kurs: hold bomløftet under kontrol med kicking strap. Lad ikke bommen slå op.|Flatten the mainsail, especially low down. Close-hauled, ease the vang slightly if needed to open the leech. On broad courses, control boom lift with the vang.
Reb, hvis båden fortsat krænger eller er tung på roret.|Reef if the boat still heels excessively or has heavy helm.
Brug det foreslåede reb som udgangspunkt og gå til næste mærke ved behov. Find en sikker kurs, aflast storsejlet, og rul det ind med kontrolleret modhold i udhalet efter Seldéns anvisning. Tving aldrig rullesystemet.|Use the suggested reef as a starting point and move to the next mark if needed. Find a safe course, unload the mainsail and furl with controlled outhaul tension according to Seldén. Never force the furling system.
Afbalancér fokken.|Balance the jib.
Slæk fokkeskødet lidt, så ticklers igen står roligt. Hvis sejlarealet stadig er for stort, reducér fokken efter Furlex-instruktionen og kontrollér balancen igen.|Ease the jib sheet slightly until the telltales settle. If there is still too much sail, reduce the jib according to Furlex instructions and check balance again.
Kontrollér resultatet.|Check the result.
Båden skal kunne holde kursen med let rortryk og håndterbar krængning. Hvis ikke, reducér sejl yderligere eller afbryd sejladsen, når det kan ske sikkert.|The boat should hold course with light helm pressure and manageable heel. Otherwise reduce sail further or discontinue the voyage when safe.
Trimfunktioner ombord på|Trim controls aboard
Rullestorsejl:|Furling mainsail:
Udhalet regulerer især dybden nederst. Skødet styrer sejlets vinkel, og kicking strap (rodvang) styrer bomløft og dermed twist, især når skødet er slækket. Faldet kan kun bruges til fintrim af facon med sejlet helt ude. Følg mastens manual. Ingen løjgang.|The outhaul mainly adjusts lower sail depth. The sheet controls sail angle, and the vang controls boom lift and thus twist, especially with the sheet eased. The halyard can fine-tune shape only with the sail fully deployed. Follow the mast manual. No traveller.
Selvslående fok:|Self-tacking jib:
Brug skødet og moderat faldtrim. Hvis skødebarmen har flere huller, kan et lavere/forreste hul åbne toppen mere og et højere/agterste hul lukke den. Kontrollér det konkrete beslag. Ændr kun placering, når sejlet er aflastet. Ingen justerbar skødevogn. Hækstag justeres kun, hvis det kan reguleres på båden, inden for riggens tilladte belastning.|Use the sheet and moderate halyard trim. If the clew has multiple holes, a lower/forward hole can open the top more and a higher/aft hole close it. Check the fitting. Change only with the sail unloaded. No adjustable sheet car. Adjust the backstay only if the boat has an adjustable one, within rig load limits.
Separat rullesejl til egnede kurser i lettere vind. Følg sejlmagerens vind- og kursgrænser for netop dette sejl og dets rullesystem. Guiden fastsætter ikke en grænse.|Separate furling sail for suitable courses in lighter wind. Follow the sailmaker's wind and course limits for this sail and furling system. This guide does not establish a limit.
Sejlmagernes vejledninger beskriver trim efter vind, kurs og sø. Brug producentens manual til rulning og betjening. Appens rebmærker og vindgrænser er bådens vejledende udgangspunkter.|Sailmaker guides describe trim for wind, course and sea state. Follow manufacturer manuals for furling and operation. Reef marks and wind limits in the app are indicative starting points.
Trim af tursejl efter kurs og tilsyneladende vind. Serien forklarer, hvad de enkelte liner gør.|Cruising sail trim by course and apparent wind. Explains the purpose of each control line.
Illustreret vejledning til sejldybde, twist og sejltrim.|Illustrated guide to sail depth, twist and trim.
Brug ticklers til at vurdere facon og skødevinkel. På en selvslående fok ændres skødevinklen ved skødebarmen.|Use telltales to assess shape and sheeting angle. On a self-tacking jib adjust the angle at the clew.
Rullestorsejl, skøde, fald, bomudhal og rodvang. Dansk.|Furling mainsail, sheet, halyard, outhaul and vang. Danish.
Skødning, ticklers og facon på forskellige kurser. Dansk.|Sheeting, telltales and sail shape on different courses. Danish.
Trim i let og frisk vind, på fladt vand og i krap sø.|Trim in light and fresh wind, flat water and choppy seas.
Hvordan de enkelte liner ændrer storsejlets dybde og twist.|How individual control lines change mainsail depth and twist.
Seldén · Rullemast, betjening og rebning|Seldén · Furling mast, operation and reefing
Manual for type RA. Match manualen med mastens type ombord.|Type RA manual. Match it to the mast type on board.
Seldén · Furlex 204S og 304S|Seldén · Furlex 204S and 304S
Kontrolleret ind- og udrulning samt rebning af forsejlet.|Controlled furling, unfurling and reefing of the headsail.
Bartels · Rullesystemer til Code 0|Bartels · Code 0 furling systems
Producentens beskrivelse af systemet og forskellen på Code 0 og gennaker.|Manufacturer's description of the system and differences between Code 0 and gennaker.
· B&G V50 VHF med DSC|· B&G V50 VHF with DSC
Ved alvorlig og overhængende fare for personer eller fartøj:|In grave and imminent danger to persons or a vessel:
Send DSC-nødkald og MAYDAY på VHF kanal 16. Hvis VHF ikke er tilgængelig, ring 112. Oplys din aktuelle GPS-position. Hold roen.|Send a DSC distress alert and MAYDAY on VHF channel 16. If VHF is unavailable, call 112. Give your current GPS position. Stay calm.
Alvorlig og overhængende fare|Grave and imminent danger
Hastende hjælp|Urgent assistance
Assistance uden akut fare|Assistance without immediate danger
Udfyld de manglende bådoplysninger under|Complete the missing vessel information under
Positionen hentes automatisk, når siden åbnes. Tillad placering i browseren, hvis du bliver spurgt. Kontrollér altid med bådens GPS.|Position is obtained automatically when the page opens. Allow location access if prompted. Always check against the boat's GPS.
Kortet vises, når en aktuel position er tilgængelig.|The map appears when a current position is available.
Kortbredde 64 km|Map width 64 km
Oversigtskort · ikke til navigation · Natural Earth|Overview map · not for navigation · Natural Earth
Åbn detaljeret kort ↗|Open detailed map ↗
Nød|Distress
Alvorlig og overhængende fare – øjeblikkelig hjælp nødvendig.|Grave and imminent danger – immediate assistance required.
Send DSC-nødkald|Send DSC distress alert
Løft dækslet over den røde DISTRESS-knap.|Lift the cover over the red DISTRESS button.
Hvis tiden tillader det: tryk kort, vælg nødart, bekræft med ENT.|If time permits: press briefly, select the nature of distress and confirm with ENT.
Hold DISTRESS inde ca. 3 sekunder, til radioen sender nødkaldet. Hvis tiden er knap, hold direkte inde for uspecificeret nødkald.|Hold DISTRESS for about 3 seconds until the radio sends the distress alert. If time is short, hold directly for an unspecified distress alert.
Send MAYDAY på kanal 16 · HI|Send MAYDAY on channel 16 · HI
Tryk sendeknappen ind|Press the transmit button
· Hold den, mens du taler.|· Hold it while speaking.
Slip sendeknappen|Release the transmit button
Afvent svar|Await a response
Lyt på kanal 16, besvar spørgsmål og følg anvisningerne. Gentag nødkaldet, hvis der ikke kommer svar.|Listen on channel 16, answer questions and follow instructions. Repeat the distress call if no response is received.
Ilmelding|Urgency call
Haster, men der er ikke alvorlig og overhængende fare. Hvis der er alvorlig og overhængende fare og behov for øjeblikkelig hjælp: MAYDAY.|Urgent, but no grave and imminent danger. In grave and imminent danger requiring immediate help: MAYDAY.
DSC-ilkald, hvis muligt|DSC urgency alert if possible
Brug 'CALL/MENU' → 'ALL SHIPS' → 'URGENCY'. Brug ikke 'DISTRESS'-knappen.|Use 'CALL/MENU' → 'ALL SHIPS' → 'URGENCY'. Do not use the 'DISTRESS' button.
Vælg relevant arbejdskanal manuelt, og bekræft med ENT. Følg radioens anvisninger.|Select the relevant working channel manually and confirm with ENT. Follow the radio instructions.
Ilmelding over VHF|VHF urgency call
Efter DSC-ilkald: send talemeldingen på den arbejdskanal, der blev angivet i DSC-kaldet. Uden DSC kan du indlede kontakten til Lyngby Radio eller alle skibe på kanal 16 og følge anvisninger om kanalskift.|After a DSC urgency alert, transmit the voice message on the working channel specified in the alert. Without DSC, initiate contact with Lyngby Radio or all ships on channel 16 and follow channel-change instructions.
Lyt, svar og følg anvisningerne. Hold radioen klar.|Listen, answer and follow instructions. Keep the radio ready.
Assistance til søs|Assistance at sea
Fx motorstop eller grundstødning, hvor der ikke er fare for personer eller fartøj. Kontakt nærmeste station.|For example engine failure or grounding without danger to persons or vessel. Contact the nearest station.
Afventer GPS-position. DSRS Lynæs dækker Isefjord og Roskilde Fjord.|Awaiting GPS position. DSRS Lynæs covers Isefjord and Roskilde Fjord.
Find andre DSRS-stationer|Find other DSRS stations
Oplys position, problem, antal personer, bådtype og kontaktoplysninger. Ved fare: brug nødproceduren ovenfor.|Provide position, problem, number of persons, boat type and contact details. In danger, use the distress procedure above.
Lyngby Radio og redning|Lyngby Radio and rescue
Lyngby Radio · indledende VHF-kontakt|Lyngby Radio · initial VHF contact
Kanal 16|Channel 16
Andre maritime henvendelser: Søværnets Operationscenter|Other maritime enquiries: Navy Operations Centre
Akut livsfare uden VHF|Immediate danger to life without VHF
Hold telefonen og VHF opladet. Oplys altid position og følg anvisninger fra redningstjenesten.|Keep phone and VHF charged. Always give your position and follow rescue service instructions.
Rutinekald til Lyngby Radio · eksempel|Routine call to Lyngby Radio · example
Indled på kanal 16. Dette er et almindeligt opkald, ikke en nød- eller ilmelding. I eksemplet tildeler Lyngby Radio kanal 63 (fx Vejby). Brug altid den arbejdskanal, operatøren anviser.|Begin on channel 16. This is a routine call, not a distress or urgency call. In the example Lyngby Radio assigns channel 63 (e.g. Vejby). Always use the working channel assigned by the operator.
Hvem|Who
Hvad der siges|What is said
Begge skifter til kanal 63.|Both switch to channel 63.
Kanal 63 er kun et eksempel.|Channel 63 is only an example.
Se Lyngby Radios arbejdskanaler hos Forsvaret.|See Lyngby Radio's working channels at the Danish Defence website.
DSRS stationer|DSRS stations
Forsvaret: Lyngby Radio|Danish Defence: Lyngby Radio
Vind (m/s) · markører under aksen|Wind (m/s) · markers below the axis
Sejladsens vejrudsigt (maks.)|Voyage forecast (max.)
Vedligeholdelsesbog|Maintenance book
Kom godt i gang|Getting started
Ikke kontrolleret|Not checked
Søg efter en opdatering|Check for an update
Vil du kontrollere, om der er en ny version, og opdatere appen, hvis der er en?|Would you like to check for a new version and update the app if one is available?
Du har den nyeste version.|You have the latest version.
En ny version er klar. Vælg Opdatér nu.|A new version is ready. Choose Update now.
En ny version er udgivet, men den er endnu ikke klar til installation. Prøv igen om lidt.|A new version has been released but is not yet ready to install. Try again shortly.
Åbn appen på dens webadresse for at søge efter opdateringer.|Open the app at its web address to check for updates.
Opret forbindelse til internettet for at søge efter opdateringer.|Connect to the internet to check for updates.
Søger efter en ny version …|Checking for a new version …
Kunne ikke gennemføre opdateringstjekket. Prøv igen, når du har internet.|Unable to check for updates. Try again when online.
Opdaterer appen …|Updating the app …
Opdateringen blev ikke aktiveret. Luk appen helt og åbn den igen.|The update was not activated. Close the app completely and reopen it.
Gem og luk det åbne vindue, før du opdaterer.|Save and close the open window before updating.
Gem dine ændrede indstillinger, før du opdaterer appen.|Save your changed settings before updating the app.
Ny version klar. Gem dine ændrede indstillinger, og vælg derefter Opdatér nu.|New version ready. Save your changed settings, then choose Update now.
Tryk Søg efter opdatering for at kontrollere versionen igen.|Press Check for updates to check the version again.
Vindstødet må ikke være lavere end den sande vindhastighed. Kontrollér værdierne og enheden.|The gust must not be lower than the true wind speed. Check the values and unit.
Tidligere gemt måling: Vindstødet må ikke være lavere end den sande vindhastighed. Kontrollér værdierne og enheden.|Previously saved reading: the gust must not be lower than true wind speed. Check the values and unit.
Ingen målinger registreret endnu.|No onboard readings recorded yet.
Position ikke registreret|Position not recorded
Vind og fart har forskellige positioner. Afstand beregnes ikke.|Wind and speed have different positions. Distance is not calculated.
Samme minut: rækkefølge og afstand er ikke bestemt.|Same minute: order and distance are undetermined.
Afstand ikke beregnet · position mangler.|Distance not calculated · position missing.
Vind (m/s) · særskilte vindmarkører|Wind (m/s) · separate wind markers
Senest anvendte steder|Recently used places
Senest anvendte steder undervejs|Recently used waypoints
Redigér sejlads|Edit voyage
Der findes en lokal gendannelseskopi. Kontrollér den, før automatisk synkronisering fortsætter.|A local recovery copy exists. Check it before automatic sync resumes.
Dato, havn, besætning eller noter...|Date, port, crew or notes…
Egne lufttryksmålinger|Onboard air pressure readings
Egne observationer og B&G TWS|Onboard observations and B&G TWS
Betjen årskortet|Use the annual map
Bådens fart på sejladsen sammenlignet med logbogen|Boat speed during this voyage compared with the logbook
Danmarkskort med steder og DMI-målestationer. Vælg et resultat på listen for at se positionen.|Map of Denmark with places and DMI stations. Select a result to view its position.
Grafisk sammenligning af vindstyrker|Visual comparison of wind speeds
Hop til afsnit|Jump to section
Kopiér dato og klokkeslæt fra Afgang|Copy date and time from departure
Kopiér dato og tid fra forrige måling|Copy date and time from previous reading
Kort over relevante DMI-vindstationer og havne|Map of relevant DMI wind stations and ports
Kurs i forhold til sand vind|Course relative to true wind
Lokal modelbaseret vejrudsigt time for time|Local hourly model forecast
Månedsoversigt – rul vandret på mindre skærme|Monthly overview – scroll horizontally on smaller screens
Månedsvis sejlerkalender, nummererede områder på kortet|Monthly sailing calendar, numbered areas on the map
Navn på ankomsthavn|Arrival port name
Navn på besætningsmedlem|Crew member name
Nordlig bredde, decimaler af minutter|Latitude north, decimal minutes
Nordøst (NØ)|Northeast (NE)
North Sails · Så nemt trimmes genua og fok|North Sails · Trimming the genoa and jib
North Sails · Så nemt trimmes storsejlet|North Sails · Trimming the mainsail
Næste sejlads|Next voyage
Oplevelser, sejlføring, havnen, særlige hændelser...|Experiences, sail handling, port, special events…
Oversigtskort med den aktuelle position|Overview map with current position
Pilen peger den vej, vinden blæser mod.|The arrow points in the direction the wind is blowing towards.
Påfyldt diesel i liter|Diesel refuelled in litres
Registreret besætning|Recorded crew
Sammenligning af afgangsperioder|Comparison of departure periods
Sejladser og optankninger|Voyages and refuellings
Sejlede sømil og antal sejladser fordelt på måneder|Nautical miles and number of voyages by month
Summer for valgte sejladser|Totals for selected voyages
Sydøst (SØ)|Southeast (SE)
Sæt måletidspunkt til nu|Set measurement time to now
Søg eller indtast sted|Search or enter a place
Søg fx motor, impeller eller havn|Search e.g. engine, impeller or port
Søg sted eller indtast navn|Search places or enter a name
Til og med måned|Up to and including month
Tilføj nyt besætningsnavn|Add new crew name
Vejledende rebning af storsejl og fok|Indicative reefing of mainsail and jib
Vejrudsigt time for time, kan rulles vandret|Hourly forecast, scroll horizontally
Verdenskort med den valgte afgang og valgfrie sæsonområder.|World map with selected departure and optional seasonal areas.
Vis prognosefejl som|Show forecast errors as
Vælg afgang på kortet|Select departure on the map
Vælg afgangshavn|Select departure port
Vælg hjælp til søs|Choose help at sea
Vælg hurtigt kurs|Quickly select point of sail
Vælg hurtigt vindstyrke|Quickly select wind speed
Vælg måned|Select month
Vælg vejrperiode|Select weather period
Vælg, hvad der sker med linen|Select what happens to the line
Zoom på positionskort|Zoom position map
Årssummer|Annual totals
Øst (Ø)|East (E)
Østlig længde, decimaler af minutter|Longitude east, decimal minutes
Østlig længde, grader|Longitude east, degrees
Østlig længde, hele minutter|Longitude east, whole minutes
Fx 31 fods Hanse-sejlbåd med gråt skrog|E.g. 31-foot Hanse sailing boat with grey hull
Fx Holbæk Havn|E.g. Holbæk Havn
Fx Holbæk Lystbådehavn|E.g. Holbæk Lystbådehavn
Fx Holbæk Marina|E.g. Holbæk Marina
Fx Holbæk, Falster, Sjælland|E.g. Holbæk, Falster, Zealand
Fx Rørvig|E.g. Rørvig
Fx en observation på motoren, riggen eller udstyr til næste service.|E.g. an observation about the engine, rig or equipment for the next service.
Fok med begge ticklers strømmende bagud. Grøn på læsiden, rød på luvsiden. Snit set ovenfra viser en passende angrebsvinkel for den tilsyneladende vind.|Jib with both telltales flowing aft. Green on the leeward side and red on the windward side. The top view shows a suitable angle of attack for the apparent wind.
Fok med grøn lætråd, der løfter sig, mens rød luvtråd strømmer bagud. Snit set ovenfra viser en for stor angrebsvinkel: båden sejler for lavt, eller fokken er skødet for hårdt hjem.|Jib with the green leeward telltale lifting and the red windward telltale streaming aft. The top view shows too great an angle of attack: sailing too low or jib sheet too tight.
Fok med rød luvtråd, der løfter sig, mens grøn lætråd strømmer bagud. Snit set ovenfra viser en for lille angrebsvinkel: båden pines, eller fokken er skødet for løst.|Jib with the red windward telltale lifting and the green leeward telltale streaming aft. The top view shows too small an angle of attack: pointing too high or jib sheet too loose.
Agterligstråden blafrer og hænger uroligt nedad fra agterliget.|The leech telltale flutters and hangs down from the leech.
Agterligstråden krøller tilbage og forsvinder ind bag storsejlet på læsiden.|The leech telltale curls behind the mainsail on the leeward side.
Øverste agterligstråd strømmer glat bagud fra storsejlet. Den kan kortvarigt vippe ind bag sejlet.|The upper leech telltale streams smoothly aft. It may briefly curl behind the sail.
AI-illustration baseret på foto: Besætning ved roret på en Hanse 315|AI illustration based on a photo: crew at the helm of a Hanse 315
AI-illustration baseret på foto: Hanse 315 i vind og bølger|AI illustration based on a photo: Hanse 315 in wind and waves
AI-illustration baseret på foto: Hanse 315 set fra siden under sejlads|AI illustration based on a photo: Hanse 315 sailing, side view
AI-illustration baseret på foto: Hanse 315 under sejl i blåligt dagslys|AI illustration based on a photo: Hanse 315 under sail in bluish daylight
AI-udvidet illustration baseret på ejerens foto af en Hanse 315 i havn|AI-extended illustration based on the owner's photo of a Hanse 315 in port
AI-udvidet illustration baseret på foto af Hanse 315 under sejl|AI-extended illustration based on a photo of Hanse 315 under sail
Illustration af en B&G V50 marineradio med håndmikrofon|Illustration of a B&G V50 marine radio with handheld microphone
Teknisk sidetegning af Hanse 315 med køl, ror og sejldrev|Technical side drawing of Hanse 315 with keel, rudder and saildrive
Panorama sammensat af to fotos med udsigt fra dækket til et tomastet træskib|Panorama combining two photos of a two-masted wooden ship seen from the deck
Rød redningskrans på en agterpulpit|Red lifebuoy on the stern rail
Menu|Menu
· teknik|· boat systems
Afgang dato|Departure date
Afgang minut|Departure minute
Afgang time|Departure hour
Afsluttede vejropslag|Completed weather lookups
Anden ankomsthavn|Other arrival port
Ankomst dato|Arrival date
Ankomst minut|Arrival minute
Ankomst time|Arrival hour
Beregnet tankfyldning|Calculated tank level
Forbrugt diesel i liter|Diesel used in litres
Forrige sejlads|Previous voyage
Fx Isefjord|E.g. Isefjord
Fx motorservice|E.g. engine service
Historisk vindgraf|Historical wind chart
Hovedmenu|Main menu
Klap menuen sammen|Collapse menu
Luk sejladsoplysninger|Close voyage details
Manuel vindregistrering|Manual wind observation
Minutter|Minutes
Navne eller antal personer, evt. fri tekst|Names or number of people, optional free text
Nord (N)|North (N)
Nordlig bredde, grader|Latitude north, degrees
Nordlig bredde, hele minutter|Latitude north, whole minutes
Nordvest (NV)|Northwest (NW)
Notattype|Note type
Sand vindhastighed i meter per sekund|True wind speed in metres per second
Sikkerhedskopi anbefales|Backup recommended
Skriv dit notat...|Write your note...
Syd (S)|South (S)
Sydvest (SV)|Southwest (SW)
Timer|Hours
Valgfrit|Optional
Vest (V)|West (W)
Zoom ind|Zoom in
Zoom ud|Zoom out
Privat synkronisering|Private synchronisation
) og lokalt supplerede havneoplysninger.|) and locally added port information.
Havneopslag fungerer offline. Grundregistret indeholder 228 danske havne (ikke alle lystbådehavne). Tilføj også turbøjer, ankerpladser og andre steder, hvis du kender koordinaterne. Søg på Isefjord for at finde havne og steder i fjordområdet. Områdebetegnelsen er til søgning, ikke navigation. Koordinater er omtrentlige og kun beregnet til vejropslag. Søg på en landsdel eller ø. Nærliggende øer kan være grupperet med deres landsdel. Registret er ikke en komplet liste over danske lystbådehavne. Din enheds position bruges kun til at foreslå havne. Den gemmes ikke. Kilde:|Port lookups work offline. The built-in register contains 228 Danish ports (not every marina). Add mooring buoys, anchorages and other places if you know their coordinates. Search for Isefjord to find ports and places in the fjord area. Area names help with searching, not navigation. Coordinates are approximate and for weather lookups only. Search by region or island. Nearby islands may be grouped with their region. The register is not a complete list of Danish marinas. Your device location is used only to suggest ports. It is not saved. Source:
6,5 m/s · Bidevind / kryds · Fladt vand|6.5 m/s · Close-hauled / beating · Flat water
Grundlag: nødvejledningerne og B&G V50/H50-manualen, afsnit 8-7 og 9-1 ·|Based on emergency guidance and the B&G V50/H50 manual, sections 8-7 and 9-1 ·
. Kontrolleret 23.12.2026. Vejledningen er tilgængelig offline, men sender ikke selv nød- eller ilmeldinger og kan kun vise en position, hvis din enhed giver adgang til GPS. Kontrollér altid koordinaterne med bådens navigationsudstyr.|. Checked 23 December 2026. This guide is available offline but does not transmit distress or urgency calls. It can display your position only if your device grants GPS access. Always check coordinates against your boat's navigation instruments.
Indtast koordinater fra bådens GPS i grader og decimalminutter (fx 55° 43,492′ N  11° 45,573′ Ø) eller decimalgrader. Kontrollér at positionen er aktuel.|Enter coordinates from the boat's GPS in degrees and decimal minutes (e.g. 55° 43.492′ N, 11° 45.573′ E) or decimal degrees. Check that the position is current.
Afgang og ankomst – vejrmålinger og modeldata|Departure and arrival – weather observations and model data
Afholdte sejladser sammenlignet med vejrudsigten:|Completed voyages compared with the forecast:
Alle navne fra sikkerhedskopien findes allerede i besætningsregistret.|All names in the backup are already in the crew register.
Angiv sluttælleren, eller vælg 'Som ved start', hvis motoren ikke blev brugt.|Enter the final engine meter reading, or select 'Same as start' if the engine was not used.
Antal sejladser (højre akse)|Number of voyages (right axis)
Antal timer med både en DMI-vindmåling og en tilsvarende værdi fra DMI-vejrudsigten, ud af antallet af hele klokketimer, der ligger inden for afgang og ankomst. Delvise timer udelades, da målingerne ikke kan opdeles præcist.|Number of hours with both a DMI wind observation and a corresponding DMI forecast value, out of the full clock hours between departure and arrival. Partial hours are excluded because measurements cannot be split accurately.
Arkiveret modelkørsel|Archived model run
Bag dieselmåleren|Behind the fuel meter
Begge gennemsnit bruger kun hele klokketimer, der ligger helt inden for sejladsen, med både en måling og en udsigt.|Both averages include only full clock hours within the voyage with both an observation and a forecast.
Bekræftelsen kunne ikke gemmes lokalt. Ændringerne er ikke nulstillet.|The confirmation could not be saved locally. Changes have not been reset.
Bekræftelsen kunne ikke registreres. Behold filen, og prøv igen.|The confirmation could not be recorded. Keep the file and try again.
Beregnet skøn|Calculated estimate
Beregnet skøn, ikke en tankmåling – kontrollér tankniveauet.|Calculated estimate, not a tank measurement – check the fuel level.
Besætningslisten er gemt.|Crew list saved.
Besætningsregistret kunne ikke gemmes i denne browser.|The crew register could not be saved in this browser.
Browseren kan ikke gemme logbogen. Gem en sikkerhedskopi.|The browser cannot save the logbook. Save a backup.
Browserlagring er ikke tilgængelig eller kan ikke overskrives. Gem en sikkerhedskopi, før du lukker appen.|Browser storage is unavailable or cannot be written. Save a backup before closing the app.
Browserlagring er ikke tilgængelig. Gem en sikkerhedskopi.|Browser storage is unavailable. Save a backup.
Bådens fart · sejladsen og logbogen|Boat speed · voyage and logbook
Bådfart (kn)|Boat speed (kn)
DMI · Højeste 10-minutters middelvind (m/s)|DMI · Highest 10-minute mean wind (m/s)
DMI-måling · time-middelvind · højeste (m/s)|DMI · Highest hourly mean (m/s)
DMI-måling · vindstød (time-maks.) · højeste (m/s)|DMI · Highest gust (m/s)
DMI – Klimadata (vindmålinger)|DMI – Climate data (wind observations)
DMI-data klar|DMI data ready
DMI-målingen kunne ikke hentes. Prøv Opdatér.|Could not retrieve the DMI observation. Try Refresh.
DMI’s måling (faktisk)|DMI observation (actual)
DMI’s vindmålinger og DMI-vejrudsigten opgøres på lidt forskellige måder:|DMI wind observations and the DMI forecast are calculated in slightly different ways:
Data er ændret. Genåbn appen.|Data has changed. Reopen the app.
De stiplede vandrette linjer er sejladsens DMI-vejrudsigt. Søjlerne er målinger. Vælg en søjle eller linje for detaljer.|The dashed horizontal lines show the DMI forecast for the voyage. Bars show observations. Select a bar or line for details.
Der er endnu ingen historiske DMI-vindmålinger for sejladsen.|No historical DMI wind observations are available for this voyage yet.
Der er ingen ændringer i oversigten.|There are no changes in the summary.
Der er registreringer i denne session. Gem dem som JSON-sikkerhedskopi, genåbn appen og prøv gendannelse igen.|This session contains records. Save them as a JSON backup, reopen the app and try restoring again.
Der er ændret data efter klargøringen. Gem en ny kopi.|Data changed after the file was prepared. Save a new backup.
Der er ændret data efter klargøringen. Gem en ny kopi. Ændringslisten er ikke nulstillet.|Data changed after the file was prepared. Save a new backup. The change list has not been reset.
Det indbyggede kort kan ikke vises i denne browser.|The built-in map cannot be displayed in this browser.
Det tekniske stamkort kunne ikke gemmes i denne browser.|The technical record could not be saved in this browser.
Detaljer og observationer|Details and observations
Dette bliver første bekræftede fulde målepunkt. Der skal endnu en fuld optankning til for at beregne forbruget.|This will be the first confirmed full-tank reading. Another full refuelling is needed to calculate consumption.
Diesel før tankning (liter)|Diesel before refuelling (litres)
Du har ændringer, der ikke er gemt. Vil du lukke uden at gemme?|You have unsaved changes. Close without saving?
Du kan gemme de fundne data.|You can save the available data.
Dæk og anker|Deck and anchoring
Egen måling|Own observation
Egen vindaflæsning (m/s)|Own wind reading (m/s)
Egne målinger (maks.)|Own observations (maximum)
Egne vindstød (m/s)|Own gusts (m/s)
Enhedens position er ikke tilgængelig. Søg efter havnens navn.|Device location is unavailable. Search for the port name.
Erstat den nuværende sejlads med denne version?|Replace the current voyage with this version?
Fejl = forventet vind minus DMI-måling. Over nul var vejrudsigten for høj. Under nul var den for lav. Afstanden fra nul viser fejlens størrelse.|Error = forecast wind minus DMI observation. Above zero the forecast was too high. Below zero it was too low. Distance from zero shows the size of the error.
Fejlens størrelse (MAE) · Fortegnet gennemsnit (− for lav / + for høj)|Error magnitude (MAE) · Signed mean (− too low / + too high)
Filen er for stor til denne logbog.|The file is too large for this logbook.
Filens version anvendt ved konflikter.|File version used when conflicts occurred.
Finder seneste sted med kendt position…|Finding the latest place with a known position…
Flere målestationer (vist under målingerne)|Multiple stations (listed below observations)
Flere manualer og produktlinks|More manuals and product links
For høje og for lave værdier udligner hinanden i dette tal.|Overestimates and underestimates cancel each other out in this value.
Foreløbig standard indtil der er en gyldig fuld-til-fuld-måling. Feltet kan ikke redigeres.|Provisional default until a valid full-to-full measurement is available. This field cannot be edited.
Fx Holbæk Flyveplads eller 29038|E.g. Holbæk Flyveplads or 29038
Fælles skala · m/s|Shared scale · m/s
GPS-positionen er usikker – kontrollér bådens GPS.|GPS position is uncertain – check the boat's GPS.
GPX importeret: kontrollér dato, rute, distance og øvrige oplysninger. Intet er gemt endnu.|GPX imported: check the date, route, distance and other details. Nothing has been saved yet.
Gem og afslut|Save and finish
Gem og vis sted|Save and show place
Gemt aktuel vejrudsigt|Saved current forecast
Gemt i denne session. Gem en sikkerhedskopi.|Saved in this session only. Save a backup.
Gemt rate for denne sejlads – ændres ikke af senere kalibreringer. Bruges ved beregning af dieselforbruget.|Saved rate for this voyage – unaffected by later calibrations. Used to calculate diesel consumption.
Gemt ved afgang|Saved at departure
Gemt vejrudsigt ved afgang|Forecast saved at departure
Gemt. Nye registreringer anvender indstillingerne. Positionsvisningen er opdateret.|Saved. New records use these settings. The position display has been updated.
Gendan de tilgængelige båd-, logbogs- og menuindstillinger fra projektbackuppen?|Restore the available boat, logbook and menu settings from the project backup?
Gendan den slettede sejlads?|Restore the deleted voyage?
Gendannelse blev ikke gennemført. Se resultatet under Gendan fra sikkerhedskopi.|Restore was not completed. See the result under Restore from backup.
Grå felter viser tiden før afgang og efter ankomst. Tryk på grafen for at se måleperioden.|Grey areas show the time before departure and after arrival. Select the chart to see the observation period.
Grå områder viser tiden før afgang og efter ankomst.|Grey areas show the time before departure and after arrival.
Hele sejladsen · Tryk på grafen for at vælge en time.|Entire voyage · Select the chart to choose an hour.
Hele sejladsen · højeste værdier|Entire voyage · highest values
Hent DMI-målinger ved stederne|Retrieve DMI observations at the places
Hent manglende tryk- og havdata|Retrieve missing pressure and marine data
Henter appfiler og klargør projektbackup …|Retrieving app files and preparing project backup …
Historik · DMI · Vindmålinger|History · DMI · Wind observations
Højeste bådfart (kn)|Highest boat speed (kn)
Højeste forventede vindstød i perioden|Highest forecast gust in the period
Højeste vindstød|Highest gust
Højreklik for at skjule forslaget|Right-click to hide the suggestion
I gns. for høj / lav|Average overestimate / underestimate
I gns. for høj / lav = 0 m/s|Average overestimate / underestimate = 0 m/s
IndexedDB er aktiv. Sammenflet eventuelt den tidligere JSON-kopi.|IndexedDB is active. Merge the previous JSON backup if needed.
Indstillinger: status kan ikke kontrolleres.|Settings: unable to check status.
Indstillingerne kunne ikke gemmes.|Could not save settings.
Indtast begge motortællerværdier.|Enter both engine meter readings.
Indtast eget målt ankomsttryk.|Enter your own arrival pressure reading.
Indtast faktisk tid undervejs i hele timer og minutter, fx hvis ophold skal fratrækkes.|Enter actual time underway in whole hours and minutes, for example to exclude stops.
Indtast hele timer og 0–59 minutter.|Enter whole hours and 0–59 minutes.
Ingen DMI-målestationer matcher søgningen.|No DMI weather stations match the search.
Ingen DMI-måling hentet ved stedet.|No DMI observation was retrieved for this place.
Ingen aktuel position. Se DSRS’ stationsliste.|No current position. See the DSRS station list.
Ingen beregnelig tankbeholdning|No calculable fuel level
Ingen data for de valgte kurver.|No data for the selected curves.
Ingen data for denne valgmulighed|No data for this option
Ingen fartmålinger i perioden.|No speed observations in this period.
Ingen gemt vejrudsigt|No saved forecast
Ingen gemte besætningsnavne på denne enhed. Tilføj et navn ovenfor, eller vælg Kun besætningsmedlemmer under Gendan fra sikkerhedskopi. Navne på tidligere sejladser fremgår stadig af Logbog.|No saved crew names on this device. Add a name above or select Crew members only under Restore from backup. Names on previous voyages remain in the Logbook.
Ingen gemte navne. Nyt besætningsmedlem nedenfor.|No saved names. Add a crew member below.
Ingen gemte steder med koordinater inden for 10 km.|No saved places with coordinates within 10 km.
Ingen gyldig GPS-position modtaget.|No valid GPS position received.
Ingen hele klokketimer med både måling og vejrudsigt.|No full clock hours with both observation and forecast.
Ingen kendte koordinater.|No known coordinates.
Ingen kildeoplysninger tilgængelige.|No source information available.
Ingen måling|No observation
Ingen målinger|No observations
Ingen notater til opfølgning matcher filtrene.|No follow-up notes match the filters.
Ingen nye oplysninger til det tekniske stamkort.|No new technical record information.
Ingen oplysninger. Tilføj en oplysning.|No information. Add an item.
Ingen påfyldninger registreret i perioden.|No refuellings recorded in the period.
Ingen registrerede fartmålinger.|No recorded speed observations.
Ingen registreret distance|No recorded distance
Ingen registreret distance i det valgte tidsrum.|No recorded distance in the selected period.
Ingen registreret distance i perioden|No recorded distance in the period
Ingen registreret motortæller endnu.|No engine meter reading yet.
Ingen registreringer matcher|No matching records
Ingen registreringer til dette tal.|No records for this figure.
Ingen sammenlignelige data for dette valg.|No comparable data for this selection.
Ingen sammenlignelige timer|No comparable hours
Ingen sammenlignelige timer.|No comparable hours.
Ingen samtidige målinger med både vind, fart og tidspunkt i perioden.|No simultaneous observations with wind, speed and time in this period.
Ingen sejladser i det valgte tidsrum.|No voyages in the selected period.
Ingen sejladser med både registreret dieselforbrug og positiv motortid.|No voyages with both recorded fuel consumption and positive engine time.
Ingen stationer med bekræftede vinddata fundet. Kontrollér havn og tidspunkt, eller prøv igen med internetforbindelse.|No stations with confirmed wind data found. Check the port and time, or try again with an internet connection.
Ingen steder matcher søgningen.|No places match the search.
Ingen tidligere gemt rate. Feltet viser standarden beregnet for afgangstidspunktet.|No previously saved rate. The field shows the default calculated for the departure time.
Ingen tidligere sejladser med dækkende DMI-vindmålinger eller vejrudsigter.|No previous voyages with sufficient DMI wind observations or forecasts.
Ingen tidligere versioner på denne enhed.|No previous versions on this device.
Ingen tids- eller motortællerkonflikter.|No time or engine meter conflicts.
Ingen timer med både måling og vejrudsigt.|No hours with both observation and forecast.
Ingen vejr- eller sødata registreret.|No weather or sea data recorded.
Ingen vejrudsigt|No forecast
Ingen vindmåling|No wind observation
Ingen vindværdi|No wind value
Interval gemt.|Interval saved.
Intervallet kunne ikke gemmes.|Could not save the interval.
JSON klargjort. Kontrollér filen i Overførsler, og bekræft den under Sikkerhedskopi.|JSON prepared. Check the file in Downloads and confirm it in Backups.
Kan ikke sammenlignes|Cannot be compared
Kassér den lokale kladde?|Discard the local draft?
Kladde gemt på denne enhed.|Draft saved on this device.
Kladden er indlæst. Kontrollér alle oplysninger før gemning.|Draft loaded. Check all details before saving.
Kladden kunne ikke fjernes.|Could not remove the draft.
Kladden kunne ikke gemmes lokalt.|Could not save the draft locally.
Kladden kunne ikke indlæses. Åbn sejladsen igen.|Could not load the draft. Reopen the voyage.
Kladden tilhører en tidligere version af sejladsen. Den kan ikke automatisk overskrive nyere data.|This draft belongs to an earlier voyage version. It cannot automatically overwrite newer data.
Kontrollér den faktiske motortæller ved service, og gem intervallet.|Check the actual engine meter reading at service and save the interval.
Kontrollér første fulde tank|Check first full tank
Kontrollér navn, motortæller og interval.|Check the name, engine meter reading and interval.
Kontrollér oplysningerne for optankningen.|Check the refuelling details.
Kontrollér tæller / sidste service|Check meter / last service
Kopien kunne ikke opdateres.|Could not update the backup.
Kunne ikke gemme turen.|Could not save the voyage.
Listen følger datoen for optankning.|The list follows refuelling dates.
Logbogen er gendannet fra lokal kopi.|Logbook restored from local backup.
Logbogen er gendannet. Den beskadigede original kan hentes separat.|Logbook restored. The damaged original can be downloaded separately.
Læser GPX-fil …|Reading GPX file …
Maksimal fart pr. år|Maximum speed by year
Manuelt angivet startbeholdning – ændres ikke af tidligere sejladser.|Manually entered starting fuel level – unaffected by earlier voyages.
Manuelt angivet startværdi – ændres ikke af tidligere sejladser.|Manually entered starting value – unaffected by earlier voyages.
Modelpunkt og bølgehøjde|Model point and wave height
Motor og drivlinje|Engine and drivetrain
Motortælleren ved slut må ikke være mindre end ved start.|The final engine meter reading must not be lower than the starting reading.
Motortæller mangler ved målepunktet.|Engine meter reading missing at this measurement point.
Målinger fra vejrstationer nær stederne, ikke målinger langs hele sejlruten.|Observations from weather stations near the places, not along the entire sailing route.
Målinger, tidspunkter og kilder|Observations, times and sources
Målinger, tidspunkter og kilder – tabel|Observations, times and sources – table
Målingerne følger sejladsen.|The observations belong to the voyage.
Målingerne gemmes sammen med turen.|Observations are saved with the voyage.
Målt ombord|Measured on board
Navigation og styring|Navigation and steering
Navnet er gemt på besætningslisten.|Name saved to the crew list.
Notatet er gemt.|Note saved.
Notatet er gemt i denne session. Gem en sikkerhedskopi.|Note saved in this session only. Save a backup.
Notatet er markeret til opfølgning.|Note marked for follow-up.
Observation gemt. Sejladsen fortsætter.|Observation saved. The voyage continues.
Observationen er kun gemt i denne session. Gem en sikkerhedskopi.|Observation saved in this session only. Save a backup.
Om målingerne|About the observations
Datagrundlag og målinger|Data and observations
Opfølgning afsluttet. Notatet er bevaret.|Follow-up completed. The note has been retained.
Optankningen er gemt. Dieselregnskabet er opdateret.|Refuelling saved. The fuel ledger has been updated.
Optankninger bag dieselmåleren|Refuellings behind the fuel meter
Originaldata er klargjort til download. Filen er ikke en almindelig JSON-sikkerhedskopi.|Original data prepared for download. This file is not a standard JSON backup.
Positionen er for upræcis til at foreslå en havn. Søg efter navn.|The position is too imprecise to suggest a port. Search by name.
Positionen er ikke tilgængelig i denne browser. Søg efter havnens navn.|Location is unavailable in this browser. Search for the port name.
Positionen er uden for det indbyggede Danmarkskort. Åbn det detaljerede kort, hvis der er internet.|The position is outside the built-in Denmark map. Open the detailed map if you have internet.
Positionen kunne ikke bestemmes. Søg efter havnens navn.|Could not determine the position. Search for the port name.
Prognosefejl pr. år|Forecast error by year
Projektbackup klargjort. Kontrollér ZIP-filen i Overførsler, gem den privat, og bekræft den her. Tryk Gem samlet projektbackup igen, hvis du vil hente en ny kopi.|Project backup prepared. Check the ZIP file in Downloads, keep it private and confirm it here. Select Save complete project backup again to download a new copy.
Prøv at ændre søgningen eller årstallet.|Try changing the search or year.
Prøv igen med internetforbindelse.|Try again with an internet connection.
Redigér notat|Edit note
Registrering gemt.|Record saved.
Rig og sejl|Rig and sails
Sammenligning af vindmålinger og vejrudsigt|Comparison of wind observations and forecast
Sand vind (m/s)|True wind (m/s)
Se aktuel bemanding og dækningsområde på DSRS’ stationsliste. Ved sejlads i Isefjord/Roskilde Fjord dækker DSRS Lynæs området.|See the DSRS station list for current staffing and coverage. DSRS Lynæs covers Isefjord and Roskilde Fjord.
Sejladsen er gemt.|Voyage saved.
Sejladsen er slettet her og synkroniseres automatisk.|Voyage deleted here and will synchronise automatically.
Sejladsen er startet og gemt.|Voyage started and saved.
Sejladser i nøgletallet|Voyages included in this metric
Sejlede sømil og antal sejladser pr. kalendermåned på tværs af årene|Nautical miles sailed and number of voyages by calendar month across years
Selvstændigt notat|Standalone note
Sikkerhedskopien indeholder ingen gemte besætningsnavne.|The backup contains no saved crew names.
Sikkerhedskopien indeholder ingen oplysninger til det tekniske stamkort.|The backup contains no technical record information.
Sikkerhedskopien kunne ikke indlæses. Kontrollér oplysningerne.|Could not read the backup. Check the information.
Skrog og vedligehold|Hull and maintenance
Sletningen kunne ikke gemmes. Posten er bevaret.|Could not save the deletion. The record has been retained.
Stamkort gemt.|Technical record saved.
Sted ikke angivet|Place not specified
Stedregistret er gemt.|Place register saved.
Stop efter denne tur|Stop after this voyage
Søg målestation|Search weather station
Søjlerne viser målinger – ingen vejrudsigt i den valgte periode. Vælg en søjle for detaljer.|Bars show observations – no forecast in the selected period. Select a bar for details.
Søjlesammenligning med fælles y-akse i meter pr. sekund|Bar comparison with shared y-axis in metres per second
Sømil (venstre akse)|Nautical miles (left axis)
Tallene bygger kun på hele klokketimer, der ligger inden for afgang og ankomst, og hvor der findes både en DMI-måling og en tilsvarende værdi fra DMI-vejrudsigten. Delvise timer kan ikke opdeles præcist og indgår ikke.|Figures use only full clock hours between departure and arrival with both a DMI observation and corresponding DMI forecast value. Partial hours cannot be split accurately and are excluded.
Tankkapacitet mangler til beregning af procent.|Tank capacity is needed to calculate the percentage.
Tankkapacitet mangler til beregningen.|Tank capacity is needed for the calculation.
Tidligere ankomsttryk var kopieret fra afgang og er ikke en selvstændig måling.|Previous arrival pressure was copied from departure and is not an independent observation.
Tidligere lager kan ikke læses som JSON. Originaldata er klargjort som tekst.|Previous storage cannot be read as JSON. Original data was prepared as text.
Tidligere lager klargjort. Kontrollér filen før du fortsætter.|Previous storage prepared. Check the file before continuing.
Tidligere lufttryk ved afgang|Previous departure air pressure
Tidligere lufttryk ved ankomst|Previous arrival air pressure
Tidligere typisk vind (arkiv)|Previous typical wind (archive)
Tidligere vindretning for turen · uden måletidspunkt|Previous voyage wind direction · no observation time
Tidspunkt ikke registreret|Time not recorded
Til opfølgning|For follow-up
Tryk på grafen for at se værdierne for den valgte time (eller brug piletasterne).|Select the chart to see values for the selected hour (or use arrow keys).
Udfyld Ankomst for automatisk beregning. Samme tidszone.|Enter arrival for automatic calculation. Same time zone.
Udfyld diesel ved afgang og forbrugt diesel for at beregne restmængden.|Enter departure fuel and diesel used to calculate the remaining amount.
Udfyld motortid og liter pr. time.|Enter engine time and litres per hour.
Vand og varme|Water and heating
Ved afgangshavnen · næste 8 timer|At the departure port · next 8 hours
Vejr og søforhold ved afgang og ankomst|Weather and sea conditions at departure and arrival
Vejr- og søforhold fra datakilder|Weather and sea conditions from data sources
Vejrdata er gemt.|Weather data saved.
Vejrdata er hentet og gemt.|Weather data retrieved and saved.
Vejrdata er klar til at blive gemt ✓|Weather data ready to save ✓
Vejrdata er kun gemt i denne session. Gem en sikkerhedskopi.|Weather data saved in this session only. Save a backup.
Vejropslag afsluttet – nogle data mangler|Weather lookup completed – some data missing
Vejropslag afsluttet, men data kunne ikke gemmes lokalt. Gem en sikkerhedskopi.|Weather lookup completed, but data could not be saved locally. Save a backup.
Vejropslag afsluttet. Fundne data er gemt. Nogle data mangler.|Weather lookup completed. Available data saved. Some data is missing.
Vejrudsigten kunne ikke opdateres. Du kan stadig se en eventuelt gemt vejrudsigt.|Could not refresh the forecast. Any previously saved forecast is still available.
Vejrudsigten · vindstød|Forecast · gusts
Vindmålinger og vejrudsigt · samlet sammenligning|Wind observations and forecast · combined comparison
Vindmålinger og vejrudsigt · søjlesammenligning|Wind observations and forecast · bar comparison
Vindmålinger · samlet sammenligning|Wind observations · combined comparison
Vis alle måneder|Show all months
Vis detaljeret kort ↗|Show detailed map ↗
Vis flere målestationer|Show more weather stations
Vis forklaring|Show explanation
Vis færre felter|Show fewer fields
Vis offlinekort|Show offline map
Vis sted igen|Show place again
Vis time for time|Show hour by hour
Vis tur|Show voyage
Viser den aktuelle GPS-position.|Shows the current GPS position.
Vælg afsnit|Select section
Vælg arkiveret modelkørsel eller gemt aktuel vejrudsigt for at sammenligne samme type prognosehorisont.|Select an archived model run or saved current forecast to compare the same type of forecast lead time.
Vælg en registreret afgangshavn, eller opret den under Havne og steder.|Select a registered departure port or create one under Ports and places.
Vælg et sted på listen eller klik på dens position. Oversigtskort – ikke til navigation.|Select a place in the list or select its position. Overview map – not for navigation.
Vælg først en afgangsdato.|Select a departure date first.
Vælg vindkurver efter kilde og type|Select wind curves by source and type
for høj → for lav|too high → too low
ingen sammenligning|no comparison
mindst fejl først|smallest error first
størst fejl først|largest error first
vejrudsigt minus måling|forecast minus observation
■ Afslut sejlads|■ Finish voyage
+ Ny sejlads|+ New voyage
De gemte bådoplysninger kunne ikke læses.|Could not read the saved boat details.
Kontrollér bådens navn, kaldesignalet og de ni cifre i MMSI.|Check the boat name, call sign and nine-digit MMSI.
Oplysningerne er gemt på denne enhed.|Details saved on this device.
Oplysningerne kunne ikke gemmes på denne enhed.|Could not save the details on this device.
Kontrollér synkronisering for at se, om alle private registre er tilgængelige. Aktive sejladser og visningsvalg forbliver lokale.|Check synchronisation to see whether all private registers are available. Active voyages and display preferences remain local.
Kun afsluttede sejladser kan synkroniseres endnu. Firebase-adgang til de øvrige registre afventer aktivering.|Only completed voyages can be synchronised so far. Firebase access to the other registers is awaiting activation.
Hele året|All year
Vælg en afgangsmåned for både A og B.|Select a departure month for both A and B.
Fuld fok, hvis båden er i balance|Full jib if the boat is balanced
Ingen standardsejlføring for fokken|No default sail setting for the jib
Rortryk og krængning|Helm pressure and heel
Sejlføring og balance|Sail setting and balance
Selvslående fok|Self-tacking jib
Vindstødet er lavere end middelvinden. Beregningen bruger middelvinden.|The gust is lower than the mean wind. The calculation uses mean wind.
Vælg Hal ind eller Slæk for at se virkningen.|Select Sheet in or Ease to see the effect.
Vælg kurs efter sikker manøvrering, farvand og sø. Undgå utilsigtet bomning.|Choose your course for safe manoeuvring, the waters and sea state. Avoid accidental gybes.
[Billede vedhæftet]|[Image attached]
Dansk tid|Danish time
Vejr|Weather
Vind fra|Wind from
Middelvind (m/s)|Mean wind (m/s)
Nedbør (mm)|Precipitation (mm)
Sigtbarhed ikke tilgængelig i denne vejrudsigt|Visibility not available in this forecast
Under din personlige sigtbarhedsgrænse|Below your personal visibility limit
Der mangler koordinater for de registrerede steder.|Coordinates are missing for the recorded places.
Vind og sigtbarhed under sejladsen|Wind and visibility underway
Vis timer frem|Forecast horizon
8 timer frem|8 hours ahead
12 timer frem|12 hours ahead
24 timer frem|24 hours ahead
Sigtbarhed|Visibility
Vis vejrudsigt|Show forecast
Skjul vejrudsigt|Hide forecast
Automatisk GPS og vejrdata|Automatic GPS and weather data
Senest opdateret: –|Last updated: –
Tjek alarmer nu|Check alerts now
Vejrstatus ændret · manglende data|Weather status changed · missing data
Vejrstatus ændret · fortsat overskridelse|Weather status changed · limit still exceeded
Vejrstatus forbedret · inden for grænserne|Weather status improved · within limits
Afgangsprognosen er udløbet|Departure forecast has expired
Vejrdata hentes stadig. Vil du starte sejladsen, før kontrollen er færdig?|Weather data is still loading. Do you want to start the voyage before the checks are complete?
Afventer kontrol af vejrgrænser.|Awaiting weather limit checks.
Manglende stationsmålinger forsøges efterhentet igen.|Missing station readings will be requested again.
Vis inden for grænserne|Show within limits
Aktivér telefonnotifikationer|Enable phone notifications
Kilder og alarmgrænser|Sources and alert limits
Om grafen og alarmopdateringerne|About the chart and alert updates
Opdatér for aktuel position|Refresh for current position
Vindgrænse overskredet|Wind limit exceeded
Vindgrænse overskredet i vejrudsigten|Forecast wind limit exceeded
Vindgrænse overskredet i DMI-målingen|Observed DMI wind limit exceeded
Vindgrænser overskredet i måling og vejrudsigt|Observed and forecast wind limits exceeded
Dine personlige vejrgrænser · ikke en vurdering af, om sejladsen er sikker.|Your personal weather limits · not an assessment of whether sailing is safe.
Kvittér alarm|Acknowledge alert
Kilde|Source
Seneste værdi|Latest value
Sted|Location
Målt|Measured
Hentet|Retrieved
Nye data|New data
DMI-vejrudsigt ved afgang|DMI forecast at departure
DMI-vejrudsigt opdateret|DMI forecast updated
DMI-måling · 10-min middelvind|DMI observation · 10-min mean wind
· middelvind|· mean wind
DMI-måling · 10-min middelvind (maks.)|DMI observation · 10-min mean wind (max.)
DMI-vejrudsigt · middelvind|DMI forecast · mean wind
Grace · sand vindhastighed|Grace · true wind speed
Grace · højeste egne vindstød|Grace · highest onboard gusts
DMI-måling · 10-min middelvind (maks.) · højeste (højre akse)|DMI observation · 10-min mean wind (max.) · highest (right axis)
DMI-måling · 10-min middelvind (maks.) · højeste i perioden|DMI observation · 10-min mean wind (max.) · highest in period
DMI-vejrudsigt · middelvind · maks. næste 8 timer|DMI forecast · mean wind · max. next 8 hours
DMI-vejrudsigt · middelvind · maks. næste 8 timer (m/s)|DMI forecast · mean wind · max. next 8 hours (m/s)
DMI-vejrudsigt · middelvind · maks.|DMI forecast · mean wind · max.
DMI-vejrudsigt · middelvind (m/s)|DMI forecast · mean wind (m/s)
Grace · højeste egne vindstød (m/s)|Grace · highest onboard gusts (m/s)
Grace · sand vindhastighed (m/s)|Grace · true wind speed (m/s)
Grace · sand vindhastighed · højeste i perioden|Grace · true wind speed · highest in period
Grace · højeste egne vindstød · højeste i perioden|Grace · highest onboard gusts · highest in period
Maks. næste 8 timer|Max. next 8 hours
Typisk vind (arkiv)|Typical wind (archive)
Hele klokketimer|Complete clock hours
DMI-måling · vindstød (time-maks.)|DMI observation · gust (hourly max.)
DMI-vejrudsigt · vindstød (time-maks.)|DMI forecast · gust (hourly max.)
DMI-måling · vindstød (time-maks.) · højeste|DMI observation · gust (hourly max.) · highest
Egen måling · sand vind|Own observation · true wind
Egen måling · vindstød|Own observation · gust
Egne målinger · sand vind|Own observations · true wind
Egne målinger · vindstød|Own observations · gust
Alarmgrænse · DMI-vejrudsigt|Alert limit · DMI forecast
Alarmgrænse · DMI-måling|Alert limit · DMI observation
(middelvind)|(mean wind)
10-min middelvind|10-min mean wind
· 10-min middelvind|· 10-min mean wind
Sigtbarhedsgrænse · DMI-vejrudsigt|Visibility limit · DMI forecast
Gemt ved afgang|Saved at departure
Model hver 3. time|Model every 3 hours
Hvert 10. minut|Every 10 minutes
Hver time|Every hour
Ved egen måling|When observed
Ved ændring i Indstillinger|When changed in Settings
Ikke registreret|Not recorded
Stille|Calm
Næsten stille|Light air
Svag vind|Light breeze
Let vind|Gentle breeze
Jævn vind|Moderate breeze
Frisk vind|Fresh breeze
Hård vind|Strong breeze
Stiv kuling|Near gale
Hård kuling|Gale
Stormende kuling|Strong gale
Storm|Storm
Stærk storm|Violent storm
Orkan|Hurricane
Ingen alarmgrænse for vindstød.|No gust alert limit set.
Ingen sigtbarhedsprognose tilgængelig. Opdatér vejrdata.|No visibility forecast available. Refresh weather data.
Ingen gemte vinddata endnu. Opdatér vejrdata eller tilføj en egen måling.|No saved wind data yet. Refresh weather data or add an observation.
Sigtbarhed er en prognose, ikke en faktisk måling. Advarsel ved sigt under din grænse eller varslet tåge.|Visibility is forecast, not observed. An alert is issued for visibility below your limit or forecast fog.
Ingen faktiske DMI-middelvindsmålinger gemt endnu.|No DMI mean wind observations saved yet.
Ingen faktiske DMI-vindstødsmålinger gemt endnu. De åbne symboler er forventede vindstød fra vejrudsigten.|No DMI gust observations saved yet. Open symbols represent forecast gusts.
Ingen gemt vejrudsigt. Vælg et opslag for aktuel position eller for seneste registrerede sted.|No saved forecast. Refresh for the current position or last recorded location.
Telefonnotifikationer er aktiveret.|Phone notifications are enabled.
Telefonnotifikationer er blokeret. Tillad dem i telefonens indstillinger.|Phone notifications are blocked. Allow them in your phone settings.
Telefonnotifikationer er ikke tilgængelige her. På iPhone: føj appen til hjemmeskærmen og åbn den derfra.|Phone notifications are not available here. On iPhone, add the app to the Home Screen and open it from there.
Telefonnotifikationer kunne ikke aktiveres.|Could not enable phone notifications.
Telefonnotifikationen kunne ikke leveres. Alarmen vises i appen.|The phone notification could not be delivered. The alert is shown in the app.
Vejrtype og værdi|Weather variable and value
Vindtype og værdi|Wind variable and value
Kontrol af vejrgrænser|Weather limit check
Kontrol af vindgrænser|Wind limit check
Grænse|Limit
DMI-vejrudsigt · sigtbarhed|DMI forecast · visibility
DMI-vejrudsigt · torden|DMI forecast · thunderstorm
Start sejlads kvitterer for de viste overskridelser.|Start voyage acknowledges the displayed alerts.
DMI-vejrudsigt · lufttryk|DMI forecast · air pressure
DMI-måling · lufttryk|DMI observation · air pressure
Ingen sammenlignelige lufttryksdata|No comparable air pressure data
Ufuldstændige eller manglende lufttryksdata|Incomplete or missing air pressure data
Advarsel: hurtigt faldende lufttryk|Warning: rapidly falling air pressure
≥ 3,6 hPa / 3 t|≥ 3.6 hPa / 3 h
Ingen torden varslet de næste 8 timer|No thunderstorms forecast for the next 8 hours
Tordenprognose mangler helt eller delvist|Thunderstorm forecast is missing or incomplete
Enhver varslet torden|Any forecast thunderstorm
Ingen brugbar måling|No usable observation
DMI-måling · 10-min middelvind er endnu ikke hentet.|DMI observation · 10-min mean wind has not yet been retrieved.
Ingen gyldig DMI-måling · 10-min middelvind inden for 40 km i de seneste 60 minutter.|No valid DMI observation · 10-min mean wind within 40 km in the last 60 minutes.
Opslaget efter DMI-måling · 10-min middelvind mislykkedes. Prøv Opdatér.|The DMI 10-min mean wind request failed. Try refreshing.
Middelvind: ufuldstændig prognose|Mean wind: incomplete forecast
Middelvind: ingen brugbar prognose|Mean wind: no usable forecast
Sigtbarhed/tåge: ufuldstændig eller manglende prognose|Visibility/fog: incomplete or missing forecast
Sigtbarhed i meter ikke oplyst|Visibility in metres not available
Vejrdata inden for dine grænser|Weather data within your limits
Manglende vejrdata|Missing weather data
Ingen værdier inden for grænserne|No readings within limits
Alarmtest: vejrgrænse overskredet|Alert test: weather limit exceeded
Alarmtest: manglende vejrdata|Alert test: missing weather data
Alarmtest: ingen aktive alarmer|Alert test: no active alerts
Vejralarm: vejrgrænse overskredet|Weather alert: weather limit exceeded
Advarsel: torden på vej|Warning: thunderstorms forecast
Advarsel: tåge på vej|Warning: fog forecast
Advarsel: lav sigtbarhed på vej|Warning: low visibility forecast
⚠ Torden i vejrudsigten|⚠ Thunderstorms in the forecast
Se DMI’s varsler|View DMI warnings
Ingen værdier at vise.|No readings to show.
Manglende data er ikke en godkendelse.|Missing data does not indicate safe conditions.
Alarmtest|Alert test
I gang · registrering gemt lokalt|Underway · record saved locally
I gang · registrering gemt i denne session|Underway · record saved for this session
Ingen målinger registreret endnu.|No observations recorded yet.
Tidspunkt ikke registreret|Time not recorded
Vind og fart har forskellige positioner. Afstand beregnes ikke.|Wind and speed have different positions. Distance is not calculated.
Samme minut: rækkefølge og afstand er ikke bestemt.|Same minute: order and distance cannot be determined.
Afstand ikke beregnet · position mangler.|Distance not calculated · position missing.
Om positionsusikkerhed|About position uncertainty
Usikkerheden er den radius omkring de viste koordinater, hvor enheden vurderer, at den faktiske position befinder sig. Fx betyder 198 m, at den gemte position kan afvige omkring 198 m. Tallet er et skøn, ikke en garanti og ikke en sejlet afstand. Jo mindre tal, desto mere præcis position.|Uncertainty is the radius around the coordinates within which the device estimates the actual position lies. For example, 198 m means the saved position may be about 198 m off. This is an estimate, not a guarantee or distance sailed. A smaller value indicates greater precision.
Ingen gyldig GPS-position modtaget.|No valid GPS position received.
Henter aktuel GPS-position…|Retrieving current GPS position…
Ingen gemte steder med koordinater inden for 10 km.|No saved places with coordinates within 10 km.
Brug GPS-position uden stedsnavn|Use GPS position without a place name
Registrér sted undervejs|Record waypoint
Redigér notater|Edit notes
Sejladsen er ikke længere i gang.|The voyage is no longer underway.
Tidspunktet skal ligge mellem afgang og nu.|The time must be between departure and now.
Indtast et sted, eller hent din aktuelle GPS-position.|Enter a place or retrieve your current GPS position.
Registrering gemt.|Record saved.
Gemt i denne session. Gem en sikkerhedskopi.|Saved for this session. Create a backup.
Registreringen er slettet.|The record has been deleted.
Sletningen kunne ikke gemmes. Posten er bevaret.|The deletion could not be saved. The record has been preserved.
Ingen egen vindstyrke eller aktuel timeprognose. Vælg vindhastighed i Trimguide.|No own wind observation or current hourly forecast. Select the wind speed in the sail trim guide.
Måletidspunktet skal ligge mellem afgang og nu, eller være helt tomt.|The observation time must be between departure and now, or left blank.
Vindstødet må ikke være lavere end den sande vindhastighed. Kontrollér værdierne og enheden.|The gust cannot be lower than the true wind speed. Check the readings and unit.
Observation gemt. Sejladsen fortsætter.|Observation saved. The voyage continues.
Observationen er kun gemt i denne session. Gem en sikkerhedskopi.|The observation is saved only for this session. Create a backup.
NØ|NE
Ø|E
SØ|SE
SV|SW
V|W
NV|NW
Sigtbarhed (m)|Visibility (m)
Tåge|Fog
Sne / slud|Snow / sleet
Ingen vejrkode|No weather code
Let skyet|Mostly clear
Delvist skyet|Partly cloudy
Åbne firkanter viser prognosen ved afgang, åbne ruder den opdaterede prognose. Fyldte cirkler viser stationsmålinger, ikke vinden ombord. DMI-modellen via Open-Meteo opdateres hver 3. time med timeværdier. DMI-måling · 10-min middelvind og DMI-måling · vindstød (time-maks.) frigives normalt henholdsvis hvert 10. minut og hver time. Forsinkelse kan forekomme. Nye GPS-positioner kan ændre prognoseværdier mellem modelopdateringer. Afgangsprognosen overskrives ikke. Ved automatisk opdatering hentes GPS, DMI-målinger og lokal vejrudsigt hvert 10. minut, mens sejladsen er aktiv og appen synlig, samt når du vender tilbage til Sejlads i gang eller appen igen bliver synlig. Prognosealarmer gælder de næste 8 timer, uanset grafens tidsinterval. Telefonalarmer kan ikke garanteres, når telefonen er låst eller appen er i baggrunden.|Open squares show the departure forecast. Open diamonds show the updated forecast. Filled circles show station observations, not the wind on board. The DMI model via Open-Meteo is updated every 3 hours and provides hourly values. DMI stations normally release 10-minute mean wind and the highest gust of the hour every 10 minutes and every hour respectively. Delays may occur. New GPS positions may change forecast values between model updates. The departure forecast is not overwritten. If automatic updates are enabled, GPS, DMI observations and the local forecast are retrieved every 10 minutes while the voyage is active and the app is visible, and when you return to Voyage underway or the app becomes visible again. Forecast alerts cover the next 8 hours regardless of the chart range. Phone alerts cannot be guaranteed when the phone is locked or the app is in the background.
`.trim().split('\n').map(s=>s.split('|')));
 const statusFields=new Set(['cockpit-alarm-change','cockpit-alarm-missing','port-stations-status','cockpit-weather-auto-status','cockpit-forecast-status','cockpit-weather-last-update','cockpit-forecast-last-update','cockpit-phone-alarm-status','cockpit-wind-alarm-summary','cockpit-position-status','quick-wind-position-status','cockpit-entry-error','data-status','storage-mode-status','local-storage-size','persistent-storage-status','recovery-status','backup-count','backup-last','project-backup-last','settings-backup-status','backup-reminder-text','trip-sync-status','trip-sync-summary','trip-sync-scope','app-update-status','update-latest','quick-wind-error','form-error','project-backup-status','forecast-status','cockpit-forecast-status','toast']);
 const cockpitStatusPhrases=[["Manglende stationsmålinger forsøges efterhentet igen.", "Missing station readings will be requested again."], ["Ændring kl. ", "Change at "], [" ny overskridelse"," new exceeded limit"], [" nye overskridelser"," new exceeded limits"], [" nu inden for grænserne"," now within limits"], [" med manglende data"," with missing data"], [" fortsat overskredet"," still exceeded"], ["Senest overskredet · ikke afkræftet. ","Previously exceeded · not cleared. "], ["Inden for grænsen: ","Within limit: "], ["Fortsat overskredet: ","Still exceeded: "], ["Automatisk opdatering sat på pause.", "Automatic updates paused."], ["Automatisk GPS-opslag afventer placeringstilladelse.", "Automatic GPS lookup is waiting for location permission."], ["Automatisk opdatering hvert 10. minut og ved tilbagevenden.", "Automatic updates every 10 minutes and on return."], ["Senest opdateret:", "Last updated:"], ["Seneste GPS-opslag", "Last GPS lookup"], ["Vejrudsigt opdateret.", "Forecast updated."], ["Vejrudsigt kunne ikke opdateres.", "Could not update the forecast."], ["Middelvind hentet.", "Mean wind retrieved."], ["Ingen ny DMI-middelvind.", "No new DMI mean wind observation."], ["Vindstød hentet.", "Gusts retrieved."], ["Ingen nye DMI-vindstød.", "No new DMI gust observations."], ["Sigtbarhed hentet.", "Visibility retrieved."], ["Kun gemt i denne session.", "Saved for this session only."], ["Ingen internetforbindelse. Gemte vejrdata vises stadig.", "No internet connection. Saved weather data is still displayed."], ["Henter enhedens GPS-position…", "Retrieving device GPS position…"], ["Finder seneste registrerede sted…", "Finding the last recorded location…"], ["Henter lokal vejrudsigt og DMI-målinger…", "Retrieving local forecast and DMI observations…"], ["Enhedens GPS er ikke tilgængelig.", "The device GPS is unavailable."], ["GPS svarede ikke i tide.", "GPS request timed out."], ["GPS-positionen er ugyldig eller for gammel.", "GPS fix is invalid or too old."], ["GPS kunne ikke hentes.", "Could not retrieve GPS."], ["Gemte vejrdata bevares.", "Saved weather data is retained."], ["Vejrdata kunne ikke hentes.", "Could not retrieve weather data."], ["Adgang til position er ikke givet. Tillad placering i browseren.", "Location access was not granted. Allow location access in the browser."], ["Der kom ikke en position i tide.", "No position was received in time."], ["Aktuel GPS-position kunne ikke hentes. Kontrollér enhedens placeringstjenester.", "Could not retrieve current GPS position. Check the device's location services."], ["Tryk »", "Tap “"], ["« for at prøve igen.", "” to try again."], ["Ingen gyldig DMI-måling · 10-min middelvind inden for 40 km i de seneste 60 minutter.", "DMI returned no valid 10-minute mean wind observation within 40 km in the last 60 minutes."], ["DMI har begrænset antallet af opslag (HTTP 429). Prøv Opdatér igen senere.", "DMI has limited requests (HTTP 429). Try refreshing again later."], ["Opslaget efter DMI-måling · 10-min middelvind mislykkedes. Kontrollér forbindelsen, og prøv Opdatér.", "The DMI 10-minute mean wind request failed. Check your connection and try Refresh."], ["Nøjagtighed ca.", "Estimated accuracy approx."], ["Nærmeste gemte sted er foreslået i feltet.", "The nearest saved place is suggested in the field."], ["Ingen overskridelse fundet i de tilgængelige data.", "No limit exceeded in the available data."], ["Se den grønne knap for værdierne inden for grænserne.", "Use the green button for readings within limits."], ["Manglende data er ikke en godkendelse.", "Missing data does not indicate safe conditions."], ["Se den gule knap for overskridelser.", "Use the yellow button for exceeded limits."], ["Utilstrækkelige data:", "Insufficient data:"], ["DMI-vejrudsigt ved afgang", "DMI forecast at departure"], ["DMI-vejrudsigt opdateret", "DMI forecast updated"], ["DMI-vejrudsigt · sigtbarhed", "DMI forecast · visibility"], ["DMI-vejrudsigt · torden", "DMI forecast · thunderstorm"], ["DMI-måling", "DMI observation"], [" aktiv alarm.", " active alert."], [" aktive alarmer.", " active alerts."], ["Ingen værdier at vise.", "No readings to show."]];
 const statusPhrases=[
 ['Sejladser er synkroniseret. Øvrige registre afventer Firebase-adgang','Voyages are synchronised. Other registers are awaiting Firebase access'],
 ['Sejladser er synkroniseret','Voyages are synchronised'],
 [' stationspositioner',' station positions'],[' · ◆ Aktiv · ◇ Historisk',' · ◆ Active · ◇ Historical'],
 ['Vinddata dokumenteret af DMI pr. 29.12.2026. Data kan mangle for bestemte tidspunkter og tidligere placeringer.','Wind data documented by DMI as of 29 Dec 2026. Data may be missing for specific times and former locations.'],
 ['Opdaterer fra DMI …','Updating from DMI …'],

["Vejrudsigten er hentet, men sammenligningsgrafen kunne ikke vises.", "The forecast was retrieved, but the comparison chart could not be displayed."],
["Vejrudsigten er hentet, men kunne ikke vises korrekt. Tryk Opdatér for at prøve igen.", "The forecast was retrieved, but could not be displayed correctly. Tap Refresh to try again."],
["Ingen internetforbindelse. Vejrudsigten kan ikke hentes.", "No internet connection. The forecast cannot be retrieved."],
["Vejrudsigten svarede ikke inden for tidsfristen.", "The forecast request timed out."],
["Open-Meteo har modtaget for mange forespørgsler (HTTP 429). Vent lidt, og prøv igen.", "Open-Meteo has received too many requests (HTTP 429). Wait a little and try again."],
["Open-Meteo melder midlertidig serverfejl", "Open-Meteo reports a temporary server error"],
["Open-Meteo afviste forespørgslen", "Open-Meteo rejected the request"],
["Appen kunne ikke oprette forbindelse til Open-Meteo.", "The app could not connect to Open-Meteo."],
["Open-Meteo svarede, men leverede ikke brugbare vinddata for perioden.", "Open-Meteo responded but returned no usable wind readings for the period."],
["Der opstod en fejl ved behandling af vejrudsigten i appen.", "An error occurred while the app processed the forecast."],
["Tryk Opdatér, eller fortsæt uden vejrudsigt.", "Tap Refresh or continue without a forecast."],
["Du kan stadig se en eventuelt gemt vejrudsigt.", "You can still see any previously saved forecast."],
 ['registrerede sejladser','recorded voyages'],['registreret sejlads','recorded voyage'],['selvstændige notater','standalone notes'],['gemte navne','saved names'],['tilpassede havne','customised ports'],['selvstændige optankninger','standalone refuellings'],
 ['Logbogens gemte data:','Stored logbook data:'],['(uden appfiler)','(excluding app files)'],['Seneste lokale kopi:','Latest local copy:'],['Forrige kopi:','Previous copy:'],[' sejladser',' voyages'],['Seneste JSON klargjort:','Latest JSON prepared:'],['Seneste bekræftede JSON:','Latest confirmed JSON:'],['Ingen JSON klargjort.','No JSON prepared.'],['Ingen JSON bekræftet.','No JSON confirmed.'],['Seneste ZIP klargjort:','Latest ZIP prepared:'],['Seneste bekræftede ZIP:','Latest confirmed ZIP:'],['Ingen ZIP klargjort i denne browser.','No ZIP prepared in this browser.'],['Ingen ZIP bekræftet.','No ZIP confirmed.'],['Seneste kontrol:','Last check:'],[' sendt',' uploaded'],[' hentet',' retrieved'],[' konflikter',' conflicts'],[' ændringer',' changes'],[' ændring',' change'],[' siden sidste bekræftede JSON-kopi',' since the last confirmed JSON backup'],[' uden bekræftet JSON-kopi',' without a confirmed JSON backup'],['Ingen bekræftet JSON-kopi','No confirmed JSON backup'],['Gem en kopi uden for browseren.','Save a copy outside the browser.'],['Omfattet:','Included:'],['Kun lokalt:','Local only:'],['aktive cockpitsejladser','active cockpit voyages'],['samt indstillinger og registre.','plus settings and registers.'],['Selvstændige optankninger på andre enheder hentes ikke automatisk. Overfør dem med JSON eller ZIP, ellers kan det beregnede dieselregnskab afvige.','Standalone refuellings on other devices are not retrieved automatically. Transfer them using JSON or ZIP, otherwise fuel calculations may differ.']
 ];
 // The dictionary is exact; only a small allow-list of generated UI phrases
 // uses interpolation. Never run phrase replacement on arbitrary user content.

 const cockpitDirection=dir=>({NØ:'NE',Ø:'E',SØ:'SE',SV:'SW',V:'W',NV:'NW'}[dir]||dir);
 const cockpitWeekday=day=>({Mandag:'Monday',Tirsdag:'Tuesday',Onsdag:'Wednesday',Torsdag:'Thursday',Fredag:'Friday',Lørdag:'Saturday',Søndag:'Sunday'}[day]||day);
 const cockpitPatterns=[
  [/^Højeste 3-sekunders værdi i timen · (.*)$/,(m)=>m.replace('Højeste 3-sekunders værdi i timen','Highest 3-second value in the hour').replace('km fra afgangshavnen','km from departure port')],

  [/^(Meget hurtigt trykfald|Hurtigt trykfald|Største trykfald): (.*)$/,(m)=>m.replace('Meget hurtigt trykfald','Very rapid pressure drop').replace('Hurtigt trykfald','Rapid pressure drop').replace('Største trykfald','Largest pressure drop').replace(' / 3 t',' / 3 h')],

  [/^Sejlads i gang · (.+)$/,(m,v)=>'Voyage underway · '+v],
  [/^(Mandag|Tirsdag|Onsdag|Torsdag|Fredag|Lørdag|Søndag) (.+)$/,(m,d,v)=>cockpitWeekday(d)+' '+v],
  [/^(\d+) t (\d+) min$/,(m,h,n)=>h+' h '+n+' min'],
  [/^(\d+) (person|personer)$/,(m,n)=>n+(n==='1'?' person':' people')],
  [/^(?:Senest opdateret: )(.+)$/,(m,v)=>'Last updated: '+v],
  [/^(\d+) timer frem$/,(m,n)=>n+' hours ahead'],
  [/^Opdatér for (.+)$/,(m,v)=>'Refresh for '+(v==='Aktuel GPS-position'?'current GPS position':v)],
  [/^(Opdateret undervejs|Arkiveret vejrudsigt|Gemt ved afgang): (.+)$/,(m,k,rest)=>({ 'Opdateret undervejs':'Updated underway','Arkiveret vejrudsigt':'Archived forecast','Gemt ved afgang':'Saved at departure'}[k])+': '+rest.replace(/^Aktuel GPS-position(?= \()/,'Current GPS position').replace(/ Prognoseperioden er udløbet\.$/,' The forecast period has expired.')],
  [/^(DMI-vejrudsigt ved afgang|DMI-vejrudsigt opdateret) · prognoseperioden udløbet$/,(m,v)=>dictionary.get(v)+' · forecast period expired'],
  [/^((?:Alarmgrænse|Sigtbarhedsgrænse) · DMI-(?:vejrudsigt|måling))(?: (\([^()]+\)))?: (.+)$/,(m,n,q,v)=>(dictionary.get(n)||n)+(q?' '+(dictionary.get(q)||q):'')+': '+v.replace(/^under /,'below ')],
  [/^under ([\d.,]+ m)$/,(m,v)=>'below '+v],
  [/^(Forventet|Målt): (.+)$/,(m,k,v)=>(k==='Forventet'?'Forecast':'Observed')+': '+v.replace(/ km fra opslagspunkt(?= · |$)/,' km from lookup position')],
  [/^(.+ · [\d,.]+) km fra opslagspunkt(.*)$/,(m,v,rest)=>v+' km from lookup position'+rest],
  [/^(Middelvind|Vindstød|Sigtbarhed) i (m\/s|m), gemte vejrudsigter( og faktiske målinger)?\. Se kilder og alarmgrænser under grafen\.$/,(m,k,u,v)=>(dictionary.get(k)||k)+' in '+u+', saved forecasts'+(v?' and observations':'')+'. See sources and alert limits below the chart.'],
  [/^Vejrudsigten rækker endnu ikke (\d+) timer frem( \(seneste prognose kl\. (.+)\))?\. Opdatér vejrdata for at hente flere timer\.$/,(m,n,_,t)=>'The forecast does not yet extend '+n+' hours ahead'+(t?' (latest forecast at '+t+')':'')+'. Refresh weather data to retrieve more hours.'],
  [/^(Maks\. næste 8 timer|Højeste forventede middelvind|DMI-måling · 10-min middelvind): (.+)$/,(m,k,v)=>(k==='Maks. næste 8 timer'?'Max. next 8 hours':k==='Højeste forventede middelvind'?'Highest forecast mean wind':'DMI observation · 10-min mean wind')+': '+v.replace(/^ingen brugbar måling$/,'no usable observation').replace(/ · Aktuel GPS-position$/,' · Current GPS position')],
  [/^Torden varslet (.+)$/,(m,v)=>'Thunderstorms forecast '+v.replace(/ kl\. (?=\d)/g,' at ').replace(/ · Aktuel GPS-position$/,' · Current GPS position')],
  [/^(Lav sigtbarhed fra|Tåge varslet|Laveste forventede sigtbarhed:|Sigtbarhed i meter ikke oplyst)(.*)$/,(m,k,v)=>{const whole=k+v;return whole.split(' · ').map(part=>part.replace(/^Lav sigtbarhed fra /,'Low visibility from ').replace(/^Tåge varslet /,'Fog forecast ').replace(/^Laveste forventede sigtbarhed: /,'Lowest forecast visibility: ').replace(/^Sigtbarhed i meter ikke oplyst$/,'Visibility in metres not available').replace(/ kl\. (?=\d)/g,' at ').replace(/^Aktuel GPS-position$/,'Current GPS position')).join(' · ');}],
  [/^Personlig grænse: under (.+) m\. DMI-vejrudsigt, ikke en måling ombord\.$/,(m,v)=>'Personal limit: below '+v+' m. DMI forecast, not an observation on board.'],
  [/^Risiko for lyn\. Prognosen viser torden (.+)\.$/,(m,v)=>'Lightning risk. Thunderstorms forecast '+v.replace(/ kl\. (?=\d)/g,' at ')+'.'],
  [/^Vejralarm: (vind|sigtbarhed|torden|lufttryk)(, (?:vind|sigtbarhed|torden|lufttryk))*$/,(m)=>'Weather alert: '+m.slice('Vejralarm: '.length).split(', ').map(v=>({vind:'wind',sigtbarhed:'visibility',torden:'thunderstorm',lufttryk:'air pressure'}[v])).join(', ')],
  [/^(Afgang|Ankomst) (\d\d[:.]\d\d)$/,(m,k,v)=>(k==='Afgang'?'Departure':'Arrival')+' '+v],
  [/^Vind fra (NØ|Ø|SØ|SV|V|NV|N|S)( \([\d.,]+°\))?$/,(m,d,v)=>'Wind from '+cockpitDirection(d)+(v||'')],
  [/^(?:Sand vind|Vindstød|Vind fra|Lufttryk|Bådens fart|Maks\. fart) .+$/,(m)=>m.split(' · ').map(v=>v.replace(/^Sand vind /,'True wind ').replace(/^Vindstød /,'Gust ').replace(/^Vind fra (NØ|Ø|SØ|SV|V|NV|N|S)$/,(_,d)=>'Wind from '+cockpitDirection(d)).replace(/^Lufttryk /,'Air pressure ').replace(/^Bådens fart /,'Boat speed ').replace(/^Maks\. fart /,'Max. speed ')).join(' · ')],
  [/^(.+) · Anslået positionsusikkerhed: ca\. ([\d,.]+ m)( · Havneregister)?$/,(m,v,d,r)=>v+' · Estimated position uncertainty: approx. '+d+(r?' · Port register':'')],
  [/^(.+) · Havneregister$/,(m,v)=>v+' · Port register'],
  [/^Bekræft foreslået sted · (.+) km væk$/,(m,v)=>'Confirm suggested place · '+v+' km away'],
  [/^Slet sted: (.+)$/,(m,v)=>'Delete waypoint: '+v],
  [/^Slet registreringen for (.+)\?$/,(m,v)=>'Delete the record for '+v+'?'],
  [/^Slet målingen (.+)\?\n(.+)$/,(m,v,n)=>'Delete the observation '+v+'?\n'+translate(n,null,'',true)],
  [/^Slet måling: (.+)$/,(m,v)=>'Delete observation: '+v],
  [/^Fortryd den igangværende sejlads (.+)\? Notater, målinger og steder på turen fjernes fra logbogen\.$/,(m,v)=>'Cancel the active voyage '+v+'? Notes, observations and waypoints from this voyage will be removed from the logbook.'],
  [/^(.+ · GPS )(.+?)( · ca\. [\d,.]+ m)?$/,(m,v,t,tail)=>v+t+(tail?tail.replace('ca. ','approx. '):'')],
  [/^Afgang: (.+)$/,(m,v)=>'Departure: '+v],
 ];
 const dynamicPatterns=[
  [/^([\d,.]+) m · (Roligt|Let sø|Moderat sø|Grov sø)$/,(m,v,k)=>v+' m · '+dictionary.get(k)],
  [/^((?:DMI WAM · danske farvande|Open-Meteo Marine · DWD EWAM) · .+?) · Modelpunkt ([\d,.]+) km fra havnen$/,(m,source,distance)=>source.replace('danske farvande','Danish waters')+' · Model point '+distance+' km from harbour'],
  [/^([\d,.]+) % af samlet sejltid$/,(m,v)=>v+'% of total time underway'],
  [/^([\d,.]+) % af sammenlignelig sejltid \((\d+)\/(\d+) sejladser\)$/,(m,v,n,t)=>v+'% of comparable time underway ('+n+'/'+t+' voyages)'],

  [/^Henter vejrudsigt for (.+)…$/,(m,name)=>'Retrieving forecast for '+name+'…'],
  [/^(\d+) af 8 timer med både vind og vindstød\. Manglende værdier vises med –\.$/,(m,n)=>n+' of 8 hours have both wind and gust data. Missing values are shown as –.'],
  [/^(\d+) (sejlads|sejladser) i logbogen$/,(m,n,k)=>n+' '+(k==='sejlads'?'voyage':'voyages')+' in the logbook'],
  [/^(\d+) af (\d+) (?:sejlads|sejladser)$/,(m,a,b)=>a+' of '+b+' voyages'],
  [/^(\d+) (?:registrering|registreringer)$/,(m,n)=>n+' '+(n==='1'?'record':'records')],
  [/^(\d+) (?:sted|steder)$/,(m,n)=>n+' '+(n==='1'?'place':'places')],
  [/^(\d+) (?:egen måling|egne målinger)$/,(m,n)=>n+' own '+(n==='1'?'observation':'observations')],
  [/^(\d+) (?:sejlads|sejladser) · ([\d,.]+) sømil(?: \((\d+) med distance\))?$/,(m,n,d,c)=>n+' '+(n==='1'?'voyage':'voyages')+' · '+d+' nautical miles'+(c?' ('+c+' with distance)':'')],
  [/^Registrér din første tur for at opbygge en sejlads- og motorhistorik for (.+)\.$/,(m,name)=>'Record your first voyage to build a voyage and engine history for '+name+'.'],
  [/^Prognosefejl pr\. måned i (\d{4})(.*)$/,(m,y,suffix)=>'Forecast error by month in '+y+(suffix?' '+suffix.trim():'')],
  [/^Højeste registrerede fart pr\. måned i (\d{4})$/,(m,y)=>'Maximum speed by month in '+y],
  [/^([\d,.]+) sm i fugleflugt fra forrige registrering$/,(m,n)=>n+' nm straight-line distance from previous record'],
  [/^Vind fra (.+)$/,(m,d)=>'Wind from '+d],
  [/^Søg efter en opdatering$/,'Check for an update'],
  [/^GPX-filen kunne ikke læses: (.+)$/,(m,e)=>'Could not read the GPX file: '+(dictionary.get(e)||e)],
  [/^Sikkerhedskopien kunne ikke indlæses: (.+)$/,(m,e)=>'Could not read the backup: '+(dictionary.get(e)||e)],
  [/^Projektbackup kunne ikke klargøres\. (.+)$/,(m,e)=>'Could not prepare the project backup. '+(dictionary.get(e)||e)],
  [/^(\d+) sammenlignede timer af (\d+)$/,(m,a,b)=>a+' comparable hours out of '+b],
  [/^([\d,.]+) timer$/,(m,n)=>n+' hours'],
  [/^([\d,.]+) sømil$/,(m,n)=>n+' nautical miles'],
  [/^([\d,.]+) timer(?:s)? motorsejlads tilbage$/,(m,n)=>n+' engine hours remaining'],
  [/^Næste ved (.+)$/,(m,r)=>'Next at '+r.replace('t tilbage','h remaining').replace('t overskredet','h overdue')],
  [/^Seneste registrerede motortæller: (.+)$/,(m,r)=>'Latest recorded engine meter: '+r],
  [/^Fjern (.+) fra besætningslisten\? Tidligere sejladser ændres ikke\.$/,(m,n)=>'Remove '+n+' from the crew list? Earlier voyages will not change.'],
  [/^Slet det selvstændige notat fra (.+)\?$/,(m,n)=>'Delete the standalone note from '+n+'?'],
  [/^Slet optankningen (.+)\? Dieselregnskabet genberegnes\.$/,(m,n)=>'Delete refuelling on '+n+'? The fuel ledger will be recalculated.'],
 ];
 const protectedText='#cockpit-route-title,#quick-wind-subtitle,script,style,pre,code,textarea,input,[contenteditable],[data-user-text],[data-app-name],#view-safety .radio-script,#view-safety .safety-script,#firebase-rule-example,.note-body,.trip-crew,.trip-route-line,.crew-check span,.crew-row strong,.recent-list button,.port-record strong,#port-map-selected,.spec-table td:nth-child(2),.spec-table td:first-child,.detail-notes p,.profile-vessel-repeat,.profile-vessel-description';
 const generatedUI='[data-ui-text],.stat .label,.stat .description,.stat .value,.small:where(:not(.trip-crew)),.weather-summary-card,.weather-kpi,.wind-unified,.start-wind-overview,.gust-validation,.timeline-distance,.timeline-empty,.cockpit-timeline .small,.month-legend,.month-axis-title,.month-label,.annual-forecast-legend,.analysis-endpoint-table th,.wind-summary-chart,.form-error,.error,.help,.notice,.note-kind,.note-followup-status,.empty,.result-count';
 const statusIds=new Set([...statusFields,'result-count','empty-title','empty-text','notes-count','notes-empty','port-list-count','port-editor-title','port-search-label','port-map-status','latest-fuel','latest-fuel-kind','latest-fuel-context','vessel-profile-status','log-settings-status','maintenance-status','save-status','recovery-result','standalone-note-error','standalone-note-heading','trip-revision-status','port-error','trip-draft-status']);
 // Normalize only the fixed sync status emitted by the existing sync module.
 function syncStatusCopy(value){return value.replace(/^Sejladser er synkroniseret; øvrige registre afventer Firebase-adgang(?= · )/,'Sejladser er synkroniseret. Øvrige registre afventer Firebase-adgang').replace(/^(Sejladser og private registre er synkroniseret|Sejladser er synkroniseret(?:\. Øvrige registre afventer Firebase-adgang)?)( · \d{2})\.(\d{2})(\.)$/,'$1$2:$3$4');}
 function translate(value,explicit,field='',dynamic=false){
  if(field==='trip-sync-status')value=syncStatusCopy(value);
  const key=value.trim();
  if(!key)return value;
  const target=explicit||dictionary.get(key);
  if(target)return value.replace(key,target);
  const bft=key.match(/^(.+) · (\d+) Bft$/);if(bft&&dictionary.has(bft[1]))return value.replace(key,dictionary.get(bft[1])+' · '+bft[2]+' Bft');
  if(dynamic||statusIds.has(field)){
   const windNames=key.split('DMI-måling · 10-min middelvind (maks.)').join('DMI observation · 10-min mean wind (max.)').split('DMI-vejrudsigt · middelvind').join('DMI forecast · mean wind').split('Grace · sand vindhastighed').join('Grace · true wind speed').split('Grace · højeste egne vindstød').join('Grace · highest onboard gusts').replace(/DMI-måling · 10-min middelvind/g,'DMI observation · 10-min mean wind').replace(/DMI-måling · time-middelvind/g,'DMI observation · hourly mean wind').split('DMI-måling · vindstød (time-maks.)').join('DMI observation · gust (hourly max.)').split('DMI-vejrudsigt · vindstød (time-maks.)').join('DMI forecast · gust (hourly max.)');
   if(windNames!==key&&/^(?:DMI-måling|DMI-vejrudsigt · (?:vindstød|middelvind)|Grace · (?:sand vindhastighed|højeste egne vindstød)|Alarmgrænse · DMI-(?:måling|vejrudsigt))/.test(key))return value.replace(key,windNames.replace(/^Alarmgrænse/,'Alert limit').replace(/ · maks\. næste 8 timer/g,' · max. next 8 hours').replace(/ · maks\./g,' · max.').replace(/ · højeste i sejladsen/g,' · highest during voyage').replace(/ · højeste i perioden/g,' · highest in period').replace(/ · foregående 60 min\./g,' · preceding 60 min.').replace(/ · højeste/g,' · highest').replace(/ ved afgang/g,' at departure').replace(/ · afgang/g,' · departure').replace(/ · ankomst/g,' · arrival').replace(/ opdateret/g,' updated').replace(/ · Aktuel GPS-position/g,' · Current GPS position').replace(/ · lokalt opslag/g,' · local forecast lookup').replace(/ · gennemsnit/g,' · average').replace(/\(gns\.\)/g,'(avg.)').replace(/ · Målt /g,' · Measured ').replace(/ · (\d+) tidligere sejladser/g,' · $1 previous voyages'));
   for(const [pattern,replacement] of [...cockpitPatterns,...dynamicPatterns])if(pattern.test(key))return value.replace(key,key.replace(pattern,replacement));
  }
  if(field.startsWith('cockpit-')||field==='quick-wind-position-status'){
   const translated=cockpitStatusPhrases.reduce((out,[from,to])=>out.split(from).join(to),value)
    .replace(/Opdateret: (.+?)\.(?=\s|$)/g,(_,list)=>'Updated: '+list.split(', ').map(v=>({vejrudsigt:'forecast',middelvind:'mean wind','DMI-måling · 10-min middelvind':'DMI observation · 10-min mean wind','DMI-måling · vindstød (time-maks.)':'DMI observation · gust (hourly max.)',vindstød:'gusts',sigtbarhed:'visibility',lufttryk:'air pressure'}[v]??v)).join(', ')+'.')
    .replace(/Efterhentet: (\d+) middelvindsmålinger, (\d+) vindstødsmålinger\./g,(_,m,g)=>'Recovered: '+m+' mean wind readings, '+g+' gust readings.')
    .replace(/Lufttryksprognose mangler helt eller delvist\./g,'Air pressure forecast is incomplete or missing.')
    .replace(/Ingen målt 3-timers tryktendens\./g,'No measured three-hour pressure trend.')
    .replace(/Last GPS lookup kl\./g,'Last GPS lookup at')
    .replace(/Sigtbarhed tilgængelig i (\d+) af 8 prognosetimer\./g,(_,n)=>'Visibility available for '+n+' of 8 forecast hours.')
    .replace(/Opslaget efter DMI-måling · 10-min middelvind mislykkedes \(HTTP (\d+)\)\. Prøv Opdatér igen senere\./g,(_,n)=>'The DMI 10-minute mean wind request failed (HTTP '+n+'). Try refreshing later.')
    .replace(/Tap “Opdatér nu”/g,'Tap “Refresh now”');
   if(translated!==value)return statusFields.has(field)?statusPhrases.reduce((out,[from,to])=>out.split(from).join(to),translated):translated;
  }
  return statusFields.has(field)?statusPhrases.reduce((out,[from,to])=>out.split(from).join(to),value):value;
 }
 function safe(node){
  const e=node.parentElement;
  return !!e&&!e.closest(protectedText);
 }
 function textNode(node,initial=false){
  if(!safe(node))return;
  const p=node.parentElement,old=nodes.get(node);let da=node.nodeValue;
  if(old&&da===old.last)da=old.da;
  const ui=p.matches('button,label,h1,h2,h3,h4,h5,summary,legend,th,option,[data-en],[data-ui-text],svg text')||p.closest('button,label,summary,legend,th')||statusIds.has(p.id)||p.matches(generatedUI)||p.closest('#view-trim,#view-calendar,#view-safety,.wind-unified,.start-wind-overview,#cockpit-wind-chart-sources,#cockpit-wind-chart-svg,.cockpit-chart-explanation,#cockpit-forecast-table,#cockpit-storm-alert,#cockpit-visibility-alert,#cockpit-wind-alarm-dialog,.cockpit-observation-values,.forecast-dir,.gps-place-prompt')||p.matches('#cockpit-subtitle,#cockpit-status,#cockpit-depart,#cockpit-duration,#cockpit-crew,#cockpit-forecast-source,#quick-wind-subtitle,#quick-trip-summary');
  if(!initial&&!old&&!ui)return;
  const explicit=p.childNodes.length===1?p.dataset.en:null;
  const next=prefs.language==='en'?translate(da,explicit,p.id,!!ui):da;
  // Only remember actual translations (and restore the originals on switch).
  if(next===da&&!old)return;
  const option=p.closest('option');
  if(option&&!option.hasAttribute('value'))option.setAttribute('value',da.trim());
  if(prefs.language==='da')nodes.delete(node);else nodes.set(node,{da,last:next});
  if(node.nodeValue!==next)node.nodeValue=next;
 }
 function attribute(e,key,initial=false){
  if(e.closest(protectedText)||key==='label'&&!e.matches('optgroup'))return;
  let value=e.getAttribute(key);if(!value)return;
  let m=attrs.get(e);const old=m?.[key];let da=value;
  if(old&&old.last===value)da=old.da;
  const next=prefs.language==='en'?translate(da,null,e.id,true):da;
  if(next===da&&!old)return;
  if(!m){m={};attrs.set(e,m);}
  if(prefs.language==='da')delete m[key];else m[key]={da,last:next};
  if(next!==value)e.setAttribute(key,next);
 }
 const attrNames=['title','aria-label','placeholder','alt','label'];
 function walk(e,initial=false){
  if(e.nodeType===3){textNode(e,initial);return;}
  if(e.nodeType!==1&&e.nodeType!==9)return;
  if(e.nodeType===1){
   if(e.closest(protectedText))return;
   for(const a of attrNames)if(e.hasAttribute(a))attribute(e,a,initial);
  }
  const w=document.createTreeWalker(e,4);let node;
  while(node=w.nextNode())textNode(node,initial);
  for(const el of e.querySelectorAll('[title],[aria-label],[placeholder],[alt],optgroup[label]'))for(const a of attrNames)if(el.hasAttribute(a))attribute(el,a,initial);
 }
 function observe(){
  if(prefs.language==='en')observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrNames});
 }
 function render(previousLanguage){
  document.documentElement.lang=prefs.language;
  document.documentElement.dataset.display=autoNight?"night":prefs.display;
  for(const [id,value] of [['app-language',prefs.language],['app-display',prefs.display]]){const el=document.getElementById(id);if(el)el.value=value;}
  // Danish is the source language. No full DOM pass or observer is needed
  // for ordinary Danish renders, nor for a display-only change.
  if(previousLanguage===prefs.language)return;
  observer?.disconnect();
  if(prefs.language==='en'||previousLanguage==='en')walk(document,true);
  observe();
  root.GraceUX?.refreshStatusLanguage();
 }
 function apply(v,{save=true}={}){
  if(!valid(v))throw Error('Ugyldige visningsindstillinger.');
  if(save)localStorage.setItem(prefsKey,JSON.stringify(v));
  const previous=prefs.language;if(prefs.display!==v.display)autoNight=false;prefs={...v};render(previous);
 }
 root.GracePreferences={get:()=>({...prefs}),valid,apply,syncStatusCopy,autoNight:()=>autoNight,setAutoNight:active=>{const next=!!active;if(next===autoNight)return;autoNight=next;if(typeof document!=='undefined')document.documentElement.dataset.display=next?'night':prefs.display;},t:(da,field='')=>prefs.language==='en'?translate(da,null,field,true):da};
 if(typeof document==='undefined')return;
 observer=new MutationObserver(records=>{
  // A translation must not cause another round of translation callbacks.
  observer.disconnect();
  try{
   const added=new Set();
   for(const record of records){
    if(record.type==='characterData'){if(record.target.isConnected)textNode(record.target);}
    else if(record.type==='attributes'){if(record.target.isConnected)attribute(record.target,record.attributeName);}
    else for(const n of record.addedNodes)if(n.isConnected)added.add(n);
   }
   for(const n of added){let covered=false;for(let p=n.parentNode;p;p=p.parentNode)if(added.has(p)){covered=true;break;}if(!covered)walk(n);}
  }finally{observe();}
 });
 root.GraceUX?.prepareHelp((da,en)=>translate(da,en,'',true));
 render(null);
 // The common Settings save action validates and persists these controls.
})(globalThis);

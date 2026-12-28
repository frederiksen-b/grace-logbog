'use strict';
// Local UI preferences. Translation does not alter stored data, form values,
// identifiers, route/port names, user notes, or the Danish VHF call scripts.
(function(root){
 const prefsKey='Grace.Companion.Display.v1', defaults={language:'da',display:'normal'};
 function valid(v){return v&&['da','en'].includes(v.language)&&['normal','contrast','night'].includes(v.display);}
 function load(){try{const p=JSON.parse(localStorage.getItem(prefsKey));return valid(p)?p:{...defaults};}catch{return {...defaults};}}
 let prefs=load(),observer;
 const nodes=new WeakMap(),attrs=new WeakMap();
 const dictionary=new Map(`Logbog|Logbook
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
Indstillinger|Settings
Sejlads i gang|Voyage underway
Til logbog|Back to logbook
Flere handlinger|More actions
Fortryd igangværende sejlads|Cancel active voyage
Sejlads|Voyage
Sejladser|Voyages
Tilføj måling|Add observation
＋ Tilføj måling|＋ Add observation
Vejrudsigt|Forecast
Vejrudsigt under sejlads|Forecast underway
Opdatér vejrudsigt her|Refresh forecast here
Opdatér for seneste sted|Refresh for latest location
Se vejranalysen|View weather analysis
Egne målinger af vind og fart|Own wind and speed observations
Egne målinger af vind, fart og lufttryk|Own wind, speed and pressure observations
Steder undervejs|Waypoints
＋ Sted undervejs|＋ Waypoint
＋ Notater|＋ Notes
Redigér tur|Edit voyage
Afslut sejlads|Finish voyage
Udskriv|Print
＋ Vind og fart|＋ Wind and speed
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
＋ Registrér optankning|＋ Record refuelling
Søg|Search
År|Year
Alle år|All years
Nyeste først|Newest first
Ældste først|Oldest first
DMI · Højeste vindstød|DMI · Maximum gust
DMI · Højeste 10-min. middelvind|DMI · Maximum 10-min mean wind
DMI · Højeste timemiddel|DMI · Maximum hourly mean
DMI · Gns. middelvind|DMI · Average mean wind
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
＋ Opret første tur|＋ Create first voyage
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
＋ Nyt notat|＋ New note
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
＋ Tilføj|＋ Add
Sortér besætning|Sort crew
Flest afsluttede sejladser|Most completed voyages
Alfabetisk|Alphabetical
Flest sejlede sømil|Most nautical miles
＋ Nyt sted|＋ New place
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
＋ Tilføj oplysning|＋ Add detail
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
＋ Tilføj og vælg|＋ Add and select
＋ Tilføj sted|＋ Add place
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
Egne vindobservationer|Own wind observations
Ikke angivet|Not specified
Skiftende|Variable
Instrumentaflæsning · B&G (TWS)|Instrument reading · B&G (TWS)
Sand vindhastighed|True wind speed
Enhed på instrumentet|Instrument unit
Højeste vindstød (m/s)|Maximum gust (m/s)
Måletidspunkt (valgfrit)|Observation time (optional)
＋ Tilføj observation|＋ Add observation
Eget lufttryk ved afgang (hPa)|Own air pressure at departure (hPa)
Eget lufttryk ved ankomst (hPa)|Own air pressure at arrival (hPa)
Samme som afgang|Same as departure
Havn og DMI-indstillinger|Port and DMI settings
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
Målesteder, tidspunkter og kilder|Observation locations, times and sources
Lufttryk, vandstand og havtemperatur|Air pressure, water level and sea temperature
Se beregningen|View calculation
Årsag:|Cause:
Handling:|Action:
Betydning:|Meaning:
Brug komma eller punktum som decimaltegn.|Use a comma or a decimal point.
Hent den klargjorte ZIP-fil igen|Download the prepared ZIP file again
`.trim().split('\n').map(s=>s.split('|')));
 function translate(value,explicit){
  const key=value.trim();
  if(!key)return value;
  const target=explicit||dictionary.get(key);
  return target?value.replace(key,target):value;
 }
 function safe(node){
  const e=node.parentElement;
  return !!e&&!e.closest('script,style,pre,code,textarea,input,[contenteditable],[data-user-text],[data-app-name],#view-safety .radio-script,#firebase-rule-example');
 }
 function textNode(node,initial=false){
  if(!safe(node))return;
  const p=node.parentElement,old=nodes.get(node);let da=node.nodeValue;
  if(old&&da===old.last)da=old.da;
  else if(!initial&&!old&&!p.matches('button,label,h1,h2,h3,h4,summary,legend,th,option,[data-en]')&&!p.closest('button,label,summary,legend,th'))return;
  const option=p.closest('option');
  if(option&&!option.hasAttribute('value'))option.setAttribute('value',da.trim());
  const explicit=p.childNodes.length===1?p.dataset.en:null;
  const next=prefs.language==='en'?translate(da,explicit):da;
  nodes.set(node,{da,last:next});
  if(node.nodeValue!==next)node.nodeValue=next;
 }
 function attribute(e,key,initial=false){
  if(e.closest('script,style,pre,code,[data-user-text],#firebase-rule-example'))return;
  let value=e.getAttribute(key);if(!value)return;
  let m=attrs.get(e);if(!m){m={};attrs.set(e,m);}
  const old=m[key];let da=value;
  if(old&&old.last===value)da=old.da;
  else if(!initial&&!old)return;
  const next=prefs.language==='en'?translate(da):da;
  m[key]={da,last:next};if(next!==value)e.setAttribute(key,next);
 }
 function walk(e,initial=false){
  if(e.nodeType===3){textNode(e,initial);return;}
  if(e.nodeType!==1&&e.nodeType!==9)return;
  if(e.nodeType===1)for(const a of ['title','aria-label','placeholder','alt'])attribute(e,a,initial);
  const w=document.createTreeWalker(e,4);let node;
  while(node=w.nextNode())textNode(node,initial);
  if(initial)for(const el of e.querySelectorAll('[title],[aria-label],[placeholder],[alt]'))for(const a of ['title','aria-label','placeholder','alt'])attribute(el,a,true);
 }
 function render(){
  document.documentElement.lang=prefs.language;
  document.documentElement.dataset.display=prefs.display;
  for(const [id,value] of [['app-language',prefs.language],['app-display',prefs.display]]){const el=document.getElementById(id);if(el)el.value=value;}
  walk(document);
 }
 function apply(v,{save=true}={}){
  if(!valid(v))throw Error('Ugyldige visningsindstillinger.');
  if(save)localStorage.setItem(prefsKey,JSON.stringify(v));
  prefs={...v};render();
 }
 root.GracePreferences={get:()=>({...prefs}),valid,apply,t:da=>prefs.language==='en'?translate(da):da};
 if(typeof document==='undefined')return;
 // Capture all original static UI text before app rendering begins.
 walk(document,true);render();
 observer=new MutationObserver(records=>{
  for(const record of records){
   if(record.type==='characterData')textNode(record.target);
   else if(record.type==='attributes')attribute(record.target,record.attributeName);
   else for(const n of record.addedNodes)walk(n);
  }
 });
 observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','placeholder','alt']});
 for(const [id,key] of [['app-language','language'],['app-display','display']]){
  const el=document.getElementById(id);el?.addEventListener('change',()=>{
   try{apply({...prefs,[key]:el.value});window.dispatchEvent(new Event('grace:preferences-changed'));}
   catch{el.value=prefs[key];alert('Indstillingen kunne ikke gemmes / Preference could not be saved.');}
  });
 }
})(globalThis);

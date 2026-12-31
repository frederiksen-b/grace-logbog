
"use strict";
(()=>{
const KEY='Grace.Companion.Logbog.v1', $=id=>document.getElementById(id);
// Independent view modules share the existing private coordinator through explicit live accessors.
const {annualSummarySideBySide,queueAnnualRange,renderAnnualRange,renderStats,selectAnnualRangeTrip,showAnnualForecastForAnalysis,stepAnnualRangeTrip}=GraceAnnualView.create({
 get $(){return $;},
 get annualActivityDay(){return annualActivityDay;},set annualActivityDay(value){annualActivityDay=value;},
 get annualActivityMonth(){return annualActivityMonth;},set annualActivityMonth(value){annualActivityMonth=value;},
 get annualActivityYear(){return annualActivityYear;},set annualActivityYear(value){annualActivityYear=value;},
 get annualChartPreview(){return annualChartPreview;},
 get annualRangeColors(){return annualRangeColors;},
 get annualRangeCrew(){return annualRangeCrew;},set annualRangeCrew(value){annualRangeCrew=value;},
 get annualRangeDialog(){return annualRangeDialog;},
 get annualRangeHit(){return annualRangeHit;},set annualRangeHit(value){annualRangeHit=value;},
 get annualRangeInput(){return annualRangeInput;},set annualRangeInput(value){annualRangeInput=value;},
 get annualRangeMaxZoom(){return annualRangeMaxZoom;},set annualRangeMaxZoom(value){annualRangeMaxZoom=value;},
 get annualRangeMinZoom(){return annualRangeMinZoom;},
 get annualRangeSelected(){return annualRangeSelected;},set annualRangeSelected(value){annualRangeSelected=value;},
 get annualRangeYear(){return annualRangeYear;},set annualRangeYear(value){annualRangeYear=value;},
 get annualRangeZoom(){return annualRangeZoom;},set annualRangeZoom(value){annualRangeZoom=value;},
 get annualResizeFrame(){return annualResizeFrame;},set annualResizeFrame(value){annualResizeFrame=value;},
 get annualSummaryPanels(){return annualSummaryPanels;},
 get annualTripLink(){return annualTripLink;},
 get boatHullSpeed(){return boatHullSpeed;},
 get crewTokens(){return crewTokens;},
 get dtformat(){return dtformat;},
 get el(){return el;},
 get entries(){return entries;},
 get fastestLoggedSpeed(){return fastestLoggedSpeed;},
 get fmt(){return fmt;},
 get forecastAccuracy(){return forecastAccuracy;},
 get formatHours(){return formatHours;},
 get knownPosition(){return knownPosition;},
 get nauticalEarthRadius(){return nauticalEarthRadius;},
 get navigate(){return navigate;},
 get nowLocal(){return nowLocal;},
 get refreshYears(){return refreshYears;},
 get refuels(){return refuels;},
 get renderAnalysisWindMetrics(){return renderAnalysisWindMetrics;},
 get renderHistoricWindComparison(){return renderHistoricWindComparison;},
 get renderHourlyErrorDetail(){return renderHourlyErrorDetail;},
 get renderPeriodWindMetrics(){return renderPeriodWindMetrics;},
 get renderSailingWeekdays(){return renderSailingWeekdays;},
 get routeDisplayName(){return routeDisplayName;},
 get routeText(){return routeText;},
 get seasonMonths(){return seasonMonths;},
 get sejladsCount(){return sejladsCount;},
 get selectAnnualActivityMonth(){return selectAnnualActivityMonth;},
 get showAnalysis(){return showAnalysis;},
 get showStats(){return showStats;},
 get showTrip(){return showTrip;},
 get stage3MonthOptions(){return stage3MonthOptions;},
 get stage3PeriodPicker(){return stage3PeriodPicker;},
 get stat(){return stat;},
 get tableItems(){return tableItems;},
 get term(){return term;},
 get termColor(){return termColor;},
 get toRadians(){return toRadians;},
 get tripDateWithCrew(){return tripDateWithCrew;},
 get unit(){return unit;},
 get unit1(){return unit1;},
 get view(){return view;},
 get windBarClock(){return windBarClock;},
 get windTimeRange(){return windTimeRange;}
});
const {canDeletePort,commitPortChanges,drawPortMap,fitPortMap,fitStationMap,loadPortStations,markPortEdited,movePortView,openRegistryFromTrip,portCanvasPoint,portError,portFiltered,portGpsFresh,portProjection,portTouchPair,queuePortMap,refreshPortGps,registryOption,releasePortTouch,renderPortStationControls,renderPorts,returnFromRegistry,selectRegistryPort,setRegistryCoordinateFormat,setRegistryCoordinates,showPortStation,stage4PortPane,stage4ShowPortEditor,stopPortGps,updateRegistryDmm}=GracePortView.create({
 get $(){return $;},
 get applyPort(){return applyPort;},
 get bilingualElement(){return bilingualElement;},
 get detailedPortMap(){return detailedPortMap;},
 get dmiPosition(){return dmiPosition;},
 get dmiStates(){return dmiStates;},
 get el(){return el;},
 get entries(){return entries;},
 get fmt(){return fmt;},
 get hiddenRecentDestinations(){return hiddenRecentDestinations;},
 get knownPosition(){return knownPosition;},
 get mercatorY(){return mercatorY;},
 get navigate(){return navigate;},
 get pendingPortField(){return pendingPortField;},set pendingPortField(value){pendingPortField=value;},
 get persist(){return persist;},
 get placeTypeLabels(){return placeTypeLabels;},
 get portCanvas(){return portCanvas;},
 get portGesture(){return portGesture;},set portGesture(value){portGesture=value;},
 get portGpsActive(){return portGpsActive;},set portGpsActive(value){portGpsActive=value;},
 get portGpsCenter(){return portGpsCenter;},set portGpsCenter(value){portGpsCenter=value;},
 get portGpsError(){return portGpsError;},set portGpsError(value){portGpsError=value;},
 get portGpsExpiry(){return portGpsExpiry;},set portGpsExpiry(value){portGpsExpiry=value;},
 get portGpsFix(){return portGpsFix;},set portGpsFix(value){portGpsFix=value;},
 get portGpsOfferCreate(){return portGpsOfferCreate;},set portGpsOfferCreate(value){portGpsOfferCreate=value;},
 get portGpsPending(){return portGpsPending;},set portGpsPending(value){portGpsPending=value;},
 get portGpsRequest(){return portGpsRequest;},set portGpsRequest(value){portGpsRequest=value;},
 get portGpsTimer(){return portGpsTimer;},set portGpsTimer(value){portGpsTimer=value;},
 get portInput(){return portInput;},
 get portMapFrame(){return portMapFrame;},set portMapFrame(value){portMapFrame=value;},
 get portPicking(){return portPicking;},set portPicking(value){portPicking=value;},
 get portPins(){return portPins;},set portPins(value){portPins=value;},
 get portRecordsLimit(){return portRecordsLimit;},set portRecordsLimit(value){portRecordsLimit=value;},
 get portSelected(){return portSelected;},set portSelected(value){portSelected=value;},
 get portStationCatalog(){return portStationCatalog;},
 get portStationGroups(){return portStationGroups;},set portStationGroups(value){portStationGroups=value;},
 get portStationListLimit(){return portStationListLimit;},set portStationListLimit(value){portStationListLimit=value;},
 get portStationPins(){return portStationPins;},set portStationPins(value){portStationPins=value;},
 get portStationSelected(){return portStationSelected;},set portStationSelected(value){portStationSelected=value;},
 get portStationsFailed(){return portStationsFailed;},set portStationsFailed(value){portStationsFailed=value;},
 get portStationSnapshot(){return portStationSnapshot;},
 get portStationSources(){return portStationSources;},
 get portStationsPending(){return portStationsPending;},set portStationsPending(value){portStationsPending=value;},
 get portStationsVisible(){return portStationsVisible;},
 get portTileFrame(){return portTileFrame;},set portTileFrame(value){portTileFrame=value;},
 get portTiles(){return portTiles;},
 get portTouches(){return portTouches;},
 get portView(){return portView;},set portView(value){portView=value;},
 get portWindStationIds(){return portWindStationIds;},
 get refuels(){return refuels;},
 get regionAreas(){return regionAreas;},
 get regionNames(){return regionNames;},
 get registryCoordinateFields(){return registryCoordinateFields;},
 get registryDecimalFields(){return registryDecimalFields;},
 get renderData(){return renderData;},
 get renderRecents(){return renderRecents;},
 get requestGeneralGps(){return requestGeneralGps;},
 get scheduleDmi(){return scheduleDmi;},
 get shownPorts(){return shownPorts;},set shownPorts(value){shownPorts=value;},
 get toast(){return toast;},
 get updatePortHints(){return updatePortHints;},
 get view(){return view;},
 get weatherOnly(){return weatherOnly;}
});
const {appendWindHistory,attachWindGraphNotes,disconnectWindCurve,drawWindHistory,graphBounds,graphEndpointReadings,historyAutoStation,historySourceText,historyStation,historyStatus,mountWindCurve,populateHistoryComparisons,refreshWindHistoryComparison,renderFormWindComparison,selectedGustComparison,stopWindHistory,windBarClock,windBarShortPeriod,windGraphContextText,windGraphPointAt,windHistoryKey,windHistoryRouteKey,windHistoryStations}=GraceWindCharts.create({
 get $(){return $;},
 get appendOwnWindLegend(){return appendOwnWindLegend;},
 get appendWindHistoryInfo(){return appendWindHistoryInfo;},
 get attachOwnWindPointReadout(){return attachOwnWindPointReadout;},
 get dmiDirectionText(){return dmiDirectionText;},
 get dmiPort(){return dmiPort;},
 get dmiPosition(){return dmiPosition;},
 get dmiProvenance(){return dmiProvenance;},
 get dmiStates(){return dmiStates;},
 get dmiWindPeriod(){return dmiWindPeriod;},
 get dtformat(){return dtformat;},
 get editing(){return editing;},
 get el(){return el;},
 get entries(){return entries;},
 get fixed1(){return fixed1;},
 get fmt(){return fmt;},
 get formOwnWindEntry(){return formOwnWindEntry;},
 get historySeries(){return historySeries;},
 get historyState(){return historyState;},
 get mapStationCoordinate(){return mapStationCoordinate;},
 get meaningfulStationName(){return meaningfulStationName;},
 get renderTripWeatherProgress(){return renderTripWeatherProgress;},
 get stage3PeriodPicker(){return stage3PeriodPicker;},
 get stationLabel(){return stationLabel;},
 get term(){return term;},
 get termColor(){return termColor;},
 get unit(){return unit;},
 get unit1(){return unit1;},
 get windBarClockFormat(){return windBarClockFormat;},
 get windBarDayFormat(){return windBarDayFormat;},
 get windGraphTimingText(){return windGraphTimingText;},
 get windTimeRange(){return windTimeRange;}
});

// A text field lets iPadOS select the keyboard requested by inputmode.
const numberValidator=document.createElement('input');
numberValidator.type='number';
function numericFieldError(field){
 const text=field.value.trim();
 if(!text)return field.required?'Udfyld talfeltet.':'';
 for(const attr of ['min','max','step'])numberValidator.setAttribute(attr,field.getAttribute(attr)??'');
 numberValidator.value=text.replace(',','.');
 if(!numberValidator.value)return 'Indtast et tal.';
 if(numberValidator.validity.rangeUnderflow)return 'Indtast mindst '+field.getAttribute('min').replace('.',',')+'.';
 if(numberValidator.validity.rangeOverflow)return 'Indtast højst '+field.getAttribute('max').replace('.',',')+'.';
 if(numberValidator.validity.stepMismatch)return 'Kontrollér antallet af decimaler i tallet.';
 return '';
}
document.addEventListener('submit',event=>{
 for(const field of event.target.querySelectorAll('input[data-number-field]')){
  const foldedEditField=event.target.id==='trip-form'&&event.target.dataset.foldSections==='true'&&field.closest('[data-trip-folded]')&&!field.closest('[hidden],.legacy-wind-measurements');
  const ownMeasurementField=event.target.id==='trip-form'&&field.closest('#edit-trip-measurements')&&!field.closest('[hidden],.legacy-wind-measurements');
  if(!field.willValidate||(!field.getClientRects().length&&!foldedEditField&&!ownMeasurementField))continue;
  const message=numericFieldError(field);
  if(!message)continue;
  event.preventDefault();event.stopImmediatePropagation();
  if(foldedEditField||ownMeasurementField)revealFoldedTripSection(field);
  field.setCustomValidity(message);field.reportValidity();field.setCustomValidity('');
  break;
 }
},true);
let quickPhase='',quickExpanded=false,weatherOnly=false,analysisId=null;const quickWeatherJobs=new Set(),quickWeatherProgress=new Map();
const bulkDmiState={running:false,stop:false,total:0,processed:0,current:'',result:''};
const archiveState={running:false,timer:null,attempts:new Map(),current:null,paused:false};
const weatherUpdateState={running:false};
const forecastState={generation:0,key:'',timer:null,controller:null,loadedAt:0,snapshot:null,currentWind:null,currentWindReason:'',pressure:null,loading:false};
let entries=[],crewNames=[],storageOk=true,lastStored=null,editing=null,detailId=null,view='log',initialForm='',initialWeatherKeys=null,toastTimer,crewEditing=null,fuelStartCarried=false,meterStartCarried=false,fuelStartExact=null,fuelUsedExact=null,fuelRateDefault=false,fuelStartBeforeCheckpoint=null;
let destinationFollowsDeparture=false,standaloneNotes=[],standaloneEditing=null;
let pendingTripDeletions=new Map();
let hiddenRecentDestinations=[],boatSpecs=null,refuels=[],maintenanceBook=GraceMaintenance.empty(),maintenancePlan=GraceChecklist.empty();
const backupChangeAreas={
 crewNames:'Besætning',standaloneNotes:'Selvstændige notater og tekniknotater',refuels:'Selvstændige optankninger',
 hiddenRecentDestinations:'Skjulte ruteforslag',boatSpecs:'Teknisk stamkort',maintenanceBook:'Vedligeholdelsesbog',maintenancePlan:'Vedligeholdelsesplan',portChanges:'Havne og steder'
};
const emptyBackupMeta=(lastExportAt=null,lastConfirmedAt=null)=>({lastExportAt,lastConfirmedAt,tripChanges:[],tripFieldChanges:[],deletedTripLabels:[],otherGroups:[],otherChanges:0,changes:0});
let backupMeta=emptyBackupMeta(),lastBackupData=null,settingsBackupDirty=false,settingsBackupChanges=[];
const fmt=(n,max=1)=>n===null||n===undefined||!Number.isFinite(n)?'–':n.toLocaleString('da-DK',{maximumFractionDigits:max});
const dformat=s=>s?s.slice(8,10)+'.'+s.slice(5,7)+'.'+s.slice(0,4):'–';
const dtformat=s=>s?dformat(s)+' '+s.slice(11,16):'–';
const fixed1=v=>Number.isFinite(v)?v.toLocaleString('da-DK',{minimumFractionDigits:1,maximumFractionDigits:1}):'–';
const unit1=(v,u)=>Number.isFinite(v)?fixed1(v)+' '+u:'–';
const unit=(v,u,max=1)=>v===null||v===undefined?'–':fmt(v,max)+' '+u;
const nowLocal=()=>GraceLog.danishLocalTime();
const id=()=>globalThis.crypto?.randomUUID?.()??('trip-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
function warning(text){
  storageOk=false;$('storage-warning').textContent=text;$('storage-warning').hidden=false;
  $('save-status').hidden=false;$('save-status').className='status warn';$('save-status').textContent='Kun i denne session';
  $('data-status').textContent='Browserlagring er ikke tilgængelig eller kan ikke overskrives. Gem en sikkerhedskopi, før du lukker appen.';
}
const backupFieldLabels={
 from:['Afgangshavn','Departure port'],to:['Destination','Destination'],via:['Sted undervejs','Waypoint'],depart:['Afgangstid','Departure time'],arrive:['Ankomsttid','Arrival time'],crew:['Besætning','Crew'],distance:['Distance','Distance'],underway:['Tid undervejs','Time underway'],underwayMode:['Beregning af sejltid','Voyage time calculation'],engineHours:['Motortid','Engine hours'],meterStart:['Motortæller ved afgang','Engine meter at departure'],meterEnd:['Motortæller ved ankomst','Engine meter at arrival'],meterStartMode:['Automatisk motortæller','Automatic engine meter'],fuelUsed:['Diesel forbrugt','Fuel used'],fuelRate:['Dieselforbrug pr. time','Fuel consumption per hour'],fuelMode:['Beregning af dieselforbrug','Fuel calculation'],fuelAdded:['Tanket diesel','Fuel added'],fuelCapacity:['Tankkapacitet','Tank capacity'],fuelStart:['Diesel ved afgang','Fuel at departure'],fuelStartMode:['Beregning af diesel ved afgang','Departure fuel calculation'],fuelStartFull:['Fuld tank ved afgang','Full tank at departure'],fuelEndFull:['Fuld tank ved ankomst','Full tank at arrival'],fuelFillTiming:['Tidspunkt for optankning','Refuelling timing'],
 routePoints:['Steder undervejs','Waypoints'],departureChecks:['Kontrol ved afgang','Departure checks'],harbourPosition:['Afgangshavnens position','Departure position'],destinationPosition:['Destinationens position','Destination position'],viaPosition:['Stedets position','Waypoint position'],arrivalHarbour:['Ankomsthavn','Arrival port'],arrivalHarbourMode:['Valg af ankomsthavn','Arrival port selection'],arrivalHarbourPosition:['Ankomsthavnens position','Arrival position'],
 departureWeather:['DMI-måling ved afgang','DMI observation at departure'],arrivalWeather:['DMI-måling ved ankomst','DMI observation at arrival'],windHistory:['DMI-målinger · historik','DMI observations · history'],underwayDmiWind:['DMI-målinger · 10-min middelvind undervejs','DMI observations · 10-min mean wind underway'],underwayDmiGust:['DMI-målinger · vindstød undervejs','DMI observations · gusts underway'],departureForecast:['DMI-vejrudsigt ved afgang','DMI departure forecast'],originalDepartureForecast:['Oprindelig DMI-vejrudsigt','Original departure forecast'],underwayForecast:['Opdateret DMI-vejrudsigt','Updated forecast'],departureWindStation:['Målestation ved afgang','Departure station'],arrivalWindStation:['Målestation ved ankomst','Arrival station'],windHistoryStation:['Målestation for historik','Historical station'],windHistoryAuto:['Automatisk valg af målestation','Automatic station selection'],extraWeather:['Supplerende vejrdata','Supplementary weather data'],quickWeatherState:['Status for vejrdata','Weather data status'],quickActive:['Sejladsstatus','Voyage status'],
 manualMeasurements:['Egne målinger','Own measurements'],speedObservations:['Fartmålinger','Speed measurements'],additionalWindObservations:['Egne vindmålinger undervejs','Own wind measurements underway'],wind:['Egen vindmåling','Own wind reading'],gust:['Egne vindstød','Own gusts'],ownWindSample:['Egen vindhastighed','Own wind speed'],ownWindUnit:['Enhed for egen vindmåling','Own wind unit'],ownWindAt:['Tidspunkt for egen vindmåling','Own wind time'],ownWindOrigin:['Kilde til egen vindmåling','Own wind source'],ownWindId:['Registrering af egen vindmåling','Own wind record'],ownWindLocation:['Position for egen vindmåling','Own wind position'],windDirection:['Vindretning','Wind direction'],windForce:['Beregnet vindstyrke','Calculated wind force'],windLabel:['Beregnet vindbetegnelse','Calculated wind class'],pressure:['Lufttryk ved afgang','Departure pressure'],pressureArrival:['Lufttryk ved ankomst','Arrival pressure'],pressureArrivalMode:['Valg af lufttryk ved ankomst','Arrival pressure selection'],weather:['Vejrforhold','Weather conditions'],weatherMode:['Valg af vejrforhold','Weather selection'],sea:['Søforhold','Sea state'],seaMode:['Valg af søforhold','Sea state selection'],notes:['Notater','Notes'],maintenance:['Tekniknotater','Technical notes'],notesFollowUp:['Opfølgning på notater','Notes follow-up'],maintenanceFollowUp:['Opfølgning på tekniknotater','Technical follow-up'],createdAt:['Oprettelsestidspunkt','Creation time'],
};
function cleanBackupFieldJournal(value,changes){
 const out=new Map();
 for(const entry of Array.isArray(value)?value:[]){
  if(!Array.isArray(entry)||changes.get(entry[0])!=='saved'||!entry[1]||!Array.isArray(entry[1].fields))continue;
  const fields=new Map();
  for(const item of entry[1].fields.slice(0,200))if(Array.isArray(item)&&typeof item[0]==='string'&&/^[a-zA-Z][a-zA-Z0-9_]{0,80}$/.test(item[0])&&(item[1]===null||typeof item[1]==='string'&&/^[a-f0-9]{64}$/.test(item[1])))fields.set(item[0],item[1]);
  out.set(entry[0],{complete:entry[1].complete===true&&![...fields.values()].includes(null),fields:[...fields]});
 }
 return out;
}
function cleanBackupMeta(value){
 const lastExportAt=typeof value?.lastExportAt==='string'&&Number.isFinite(Date.parse(value.lastExportAt))?value.lastExportAt:null;
 const lastConfirmedAt=typeof value?.lastConfirmedAt==='string'&&Number.isFinite(Date.parse(value.lastConfirmedAt))?value.lastConfirmedAt:null;
 const lastExport=lastExportAt?Date.parse(lastExportAt):-Infinity;
 const tripChanges=new Map(),hasJournal=Array.isArray(value?.tripChanges);
 if(hasJournal){
  for(const entry of value.tripChanges){
   if(Array.isArray(entry)&&typeof entry[0]==='string'&&/^[-a-zA-Z0-9_]{1,100}$/.test(entry[0])&&['new','saved'].includes(entry[1]))tripChanges.set(entry[0],entry[1]);
  }
 }else if(!lastExportAt||value?.changes>0){
  // Older copies only recorded a count. Recover the changes visible in surviving records.
  for(const trip of entries){
   if(Date.parse(trip.createdAt)>lastExport)tripChanges.set(trip.id,'new');
   else if(Date.parse(trip.updatedAt)>lastExport)tripChanges.set(trip.id,'saved');
  }
  for(const {trip} of pendingTripDeletions.values()){
   if(Date.parse(trip.createdAt)<=lastExport)tripChanges.set(trip.id,'saved');
  }
 }
 const otherChanges=hasJournal?Math.min(1000000,Math.max(0,Number.isSafeInteger(value.otherChanges)?value.otherChanges:0)):Number(!lastExportAt&&!!(standaloneNotes.length||refuels.length||boatSpecs?.length||crewNames.length));
 const deletedTripLabels=new Map(),otherGroups=new Map();
 for(const entry of Array.isArray(value?.deletedTripLabels)?value.deletedTripLabels:[]){
  if(Array.isArray(entry)&&tripChanges.has(entry[0])&&typeof entry[1]==='string'&&entry[1].length<=500)deletedTripLabels.set(entry[0],entry[1]);
 }
 let remaining=otherChanges;
 for(const entry of Array.isArray(value?.otherGroups)?value.otherGroups:[]){
  if(!Array.isArray(entry)||typeof entry[0]!=='string'||!Number.isSafeInteger(entry[1])||entry[1]<1)continue;
  const keys=entry[0].split('|');
  if(!keys.every(key=>Object.hasOwn(backupChangeAreas,key)))continue;
  const key=Object.keys(backupChangeAreas).filter(area=>keys.includes(area)).join('|');
  const count=Math.min(remaining,entry[1]);
  if(count){otherGroups.set(key,(otherGroups.get(key)??0)+count);remaining-=count;}
 }
 return {lastExportAt,lastConfirmedAt,tripChanges:[...tripChanges],tripFieldChanges:[...cleanBackupFieldJournal(value?.tripFieldChanges,tripChanges)],deletedTripLabels:[...deletedTripLabels],otherGroups:[...otherGroups],otherChanges,changes:tripChanges.size+otherChanges};
}
function backupTripFields(trip){
 const {updatedAt,quickWeatherAttemptAt,fuelDeparture,fuelRemaining,fuelPercent,...content}=trip;
 // These amounts are derived again if a temporary trip changes the fuel ledger.
 if(trip.meterStartMode==='auto'){
  delete content.meterStart;
  if(Number.isFinite(trip.meterEnd))delete content.engineHours;
 }
 if(trip.fuelStartMode==='auto')delete content.fuelStart;
 if(trip.fuelMode==='auto')delete content.fuelUsed;
 return content;
}
async function trackBackupChanges(before,after,meta,includePorts){
 const previous=new Map(before.entries.map(trip=>[trip.id,trip]));
 const changes=new Map(meta.tripChanges),deletedTripLabels=new Map(meta.deletedTripLabels),journal=cleanBackupFieldJournal(meta.tripFieldChanges,changes);
 const fieldValue=(obj,key)=>JSON.stringify([Object.hasOwn(obj,key),obj[key]]);
 for(const trip of after.entries){
  const old=previous.get(trip.id),status=changes.get(trip.id);
  if(!old&&!status)changes.set(trip.id,'new');
  else if(old&&status!=='new'){
   const prev=backupTripFields(old),next=backupTripFields(trip),keys=[...new Set([...Object.keys(prev),...Object.keys(next)])],changed=keys.filter(k=>fieldValue(prev,k)!==fieldValue(next,k));
   if(changed.length){
    const row=journal.get(trip.id)??{complete:status!=='saved',fields:[]},fields=new Map(row.fields);
    for(const key of changed){
     if(!fields.has(key))fields.set(key,await backupDigest(fieldValue(prev,key)));
     else if(fields.get(key)&&await backupDigest(fieldValue(next,key))===fields.get(key))fields.delete(key);
    }
    const complete=row.complete&&![...fields.values()].includes(null);
    if(complete&&!fields.size){changes.delete(trip.id);journal.delete(trip.id);}
    else{changes.set(trip.id,'saved');journal.set(trip.id,{complete,fields:[...fields]});}
   }
  }
  previous.delete(trip.id);deletedTripLabels.delete(trip.id);
 }
 for(const [id,trip] of previous){
  journal.delete(id);
  if(changes.get(id)==='new'){changes.delete(id);deletedTripLabels.delete(id);}
  else{changes.set(id,'saved');deletedTripLabels.set(id,backupTripLabel(trip).slice(0,500));}
 }
 const changedAreas=Object.keys(backupChangeAreas).filter(key=>(key!=='portChanges'||includePorts)&&JSON.stringify(before[key])!==JSON.stringify(after[key]));
 const otherGroups=new Map(meta.otherGroups);
 let otherChanges=meta.otherChanges;
 if(changedAreas.length&&otherChanges<1000000){
  const key=changedAreas.join('|');
  otherGroups.set(key,(otherGroups.get(key)??0)+1);otherChanges++;
 }
 return {...meta,tripChanges:[...changes],tripFieldChanges:[...journal],deletedTripLabels:[...deletedTripLabels],otherGroups:[...otherGroups],otherChanges,changes:changes.size+otherChanges};
}
function backupPayload(){return GraceLog.backup(entries,crewNames,GracePorts.getChanges(),standaloneNotes,{hiddenRecentDestinations,boatSpecs,boatSpecsRevision:BOAT_SPECS_REVISION,refuels,maintenanceBook,maintenancePlan,backupMeta});}
function ledgerResult(list=entries,events=refuels){return events.length?GraceLog.refuelLedger(list,events):{entries:list,ledger:list,changed:[]};}
function fuelLedger(list=entries){return ledgerResult(list).ledger;}
const logSettingsKey='Grace.Companion.LogSettings.v1';
function validLogSettings(v){return v&&(v.showWindHistoryVerdict===undefined||typeof v.showWindHistoryVerdict==='boolean')&&Number.isFinite(v.capacity)&&v.capacity>=1&&v.capacity<=10000&&Number.isFinite(v.rate)&&v.rate>=0&&v.rate<=100&&typeof v.home==='string'&&v.home.trim()&&v.home.length<=160&&['ms','kn'].includes(v.windUnit)&&(v.positionFormat===undefined||['dmm','dd'].includes(v.positionFormat))&&GraceLog.validKpiPreferences(v.kpiTerms)&&GraceLog.validKpiPreferences(v.kpiColors,true)&&['windAlertMeasured','windAlertForecast'].every(k=>v[k]===undefined||GraceLog.validWindAlertLimit(v[k]))&&(v.visibilityAlertMeters===undefined||GraceLog.validVisibilityAlertLimit(v.visibilityAlertMeters))&&(v.homeId===undefined||typeof v.homeId==='string'&&/^(?:\d+|custom-[a-zA-Z0-9-]{1,80})$/.test(v.homeId));}
function getLogSettings(){
 try{const parsed=JSON.parse(localStorage.getItem(logSettingsKey)||'null');if(validLogSettings(parsed))return {...parsed,positionFormat:parsed.positionFormat??'dmm'};}catch{}
 const latest=GraceLog.chronological([...entries.filter(e=>e.fuelCapacity>0).map(e=>({depart:e.depart,fuelCapacity:e.fuelCapacity})),...refuels.map(r=>({depart:r.at,fuelCapacity:r.capacity}))]).at(-1);
 return {capacity:latest?.fuelCapacity??100,rate:1.44,home:'Holbæk Marina',windUnit:'ms',positionFormat:'dmm'};
}
let kpiSettingsRaw,kpiSettingsCache=null;
function term(key){try{const raw=localStorage.getItem(logSettingsKey);if(raw!==kpiSettingsRaw){kpiSettingsRaw=raw;const v=JSON.parse(raw||'null');kpiSettingsCache=validLogSettings(v)?v:null;}}catch{kpiSettingsCache=null;}return GraceLog.kpiLabel(key,kpiSettingsCache);}
function termColor(key){return getComputedStyle(document.documentElement).getPropertyValue('--kpi-'+key).trim()||GraceLog.kpiCatalog[key]?.color||'#526e75';}
// Wind terminology is a reference, not a user-editable setting. Only colour
// preferences and unrelated KPI names are editable here.
function bilingualElement(tag,cls,da,en){const n=el(tag,cls,da);if(en)n.dataset.en=en;return n;}
function fillKpiSettings(v){
 const colors=$('kpi-source-rows'),general=$('kpi-general-settings');colors.replaceChildren();general.replaceChildren();
 const bi=bilingualElement;
 const colorPicker=(key,label)=>{
  const item=GraceLog.kpiCatalog[key],picker=document.createElement('input');
  picker.type='color';picker.id='kpi-color-'+key;picker.value=v.kpiColors?.[key]??item.color;picker.dataset.kpiColorKey=key;label.htmlFor=picker.id;
  return picker;
 };
 const group=(title,en,items)=>{
  const section=el('section','wind-color-group');section.append(bi('h4','',title,en));
  for(const [key,name,nameEn] of items){
   const row=el('div','wind-color-row'),label=bi('label','',name,nameEn);
   row.append(label,colorPicker(key,label));section.append(row);
  }
  colors.append(section);
 };
 group('Datakilder','Data sources',[
  ['measured',GraceLog.kpiCatalog.measured.label,'DMI observation'],
  ['forecast',GraceLog.kpiCatalog.forecast.label,'DMI forecast'],
  ['own',GraceLog.kpiCatalog.own.label,'Own observations']
 ]);
 group('Vindtyper','Wind metrics',[
  ['mean',GraceLog.kpiCatalog.mean.label,'Mean wind'],
  ['gust',GraceLog.kpiCatalog.gust.label,'Gusts'],
  ['dmiPeak','10-min middelvind (maks.)','10-min mean wind (max.)']
 ]);
 group('Vejrudsigtens afvigelser','Forecast errors',[
  ['mae',GraceLog.kpiCatalog.mae.label,'Mean absolute error'],
  ['over',GraceLog.kpiCatalog.over.label,'Overestimated'],
  ['under',GraceLog.kpiCatalog.under.label,'Underestimated']
 ]);
 const panel=el('section','kpi-general-section');panel.append(bi('h4','','Sejlads, fart, motor og brændstof','Voyages, speed, engine and fuel'));
 for(const [key,item] of Object.entries(GraceLog.kpiCatalog)){
  if(GraceLog.fixedWindKpiKeys.includes(key))continue;
  const r=el('div','kpi-general-row'),definition=el('div','kpi-general-definition'),label=el('label','kpi-matrix-label',item.label),input=document.createElement('input'),controls=el('div','kpi-matrix-controls');
  input.id='kpi-term-'+key;input.type='text';input.maxLength=80;input.minLength=2;input.required=true;input.value=GraceLog.kpiLabel(key,v);input.dataset.kpiKey=key;label.htmlFor=input.id;
  controls.append(input);if(item.color){const picker=colorPicker(key,document.createElement('label'));picker.setAttribute('aria-label','Farve: '+item.label);controls.append(picker);}
  definition.append(label,el('div','small',item.definition));r.append(definition,controls);panel.append(r);
 }
 general.append(panel);
}
function readKpiSettings(){
 const terms={},colors={};
 for(const input of $('kpi-settings-rows').querySelectorAll('[data-kpi-key]')){const key=input.dataset.kpiKey,v=input.value.trim();if(v!==GraceLog.kpiCatalog[key].label)terms[key]=v;}
 for(const input of $('kpi-settings-rows').querySelectorAll('[data-kpi-color-key]')){const key=input.dataset.kpiColorKey;if(input.value!==GraceLog.kpiCatalog[key].color)colors[key]=input.value;}
 return {kpiTerms:terms,kpiColors:colors};
}
function applyKpiSettings(){
 const settings=getLogSettings();
 for(const [key,item] of Object.entries(GraceLog.kpiCatalog))if(item.color){const color=settings.kpiColors?.[key];if(color)document.documentElement.style.setProperty('--kpi-'+key,color);else document.documentElement.style.removeProperty('--kpi-'+key);}
 for(const node of document.querySelectorAll('[data-kpi-term]'))node.textContent=term(node.dataset.kpiTerm)+(node.dataset.kpiSuffix??'');
 for(const [value,key] of Object.entries({'dmi-gust':'dmiGust','dmi-peak':'dmiPeak','dmi-mean':'dmiHourMax','dmi-mean-average':'dmiMean','own-gust':'ownGust','own-wind':'ownWind','average-speed':'boatAverage','top-speed':'boatMax','underway':'underway','distance':'distance','engineHours':'engine','fuelUsed':'fuelUsed'})){
  const option=$('sort-filter').querySelector('option[value="'+value+'"]');if(option)option.textContent=term(key)+(value==='average-speed'?' · højeste først':'');
 }
 const groups=$('sort-filter').querySelectorAll('optgroup');
 if(groups[1])groups[1].label=term('mae')+' · '+term('forecast');
 if(groups[2])groups[2].label=term('bias')+' · '+term('forecast');
 for(const option of $('sort-filter').querySelectorAll('option[value^="forecast-"]')){
  const kind=option.value.includes('gust')?'gust':'mean';
  option.textContent=term(kind)+' · '+(option.value.includes('bias')?(option.value.endsWith('-max')?term('over')+' → '+term('under'):term('under')+' → '+term('over')):(option.value.endsWith('-max')?'størst':'mindst'));
 }
}
$('kpi-settings-reset').addEventListener('click',()=>{fillKpiSettings({});updateSettingsDraftStatus();});
$('kpi-colors-reset').addEventListener('click',()=>{for(const picker of $('kpi-settings-rows').querySelectorAll('[data-kpi-color-key]'))picker.value=GraceLog.kpiCatalog[picker.dataset.kpiColorKey].color;updateSettingsDraftStatus();});
function configuredFuelCalibration(list,cutoff=null){const cal=GraceLog.fuelCalibration(list,cutoff);return cal.periods?cal:{...cal,rate:getLogSettings().rate};}
function configuredHomePort(v=getLogSettings()){
 return (v.homeId&&GracePorts.records.find(p=>String(p.id)===v.homeId))||GracePorts.resolve(v.home)||null;
}
function selectedPositionFormat(){return document.querySelector('input[name="settings-position-format"]:checked')?.value??'dmm';}
function updatePositionExample(){
 const pos={lat:55.7248666667,lon:11.75955};
 $('settings-position-example').textContent='Eksempel: '+portCoordinatesText(pos,false,selectedPositionFormat());
}
function fillLogSettings(){
 const v=getLogSettings(),cal=configuredFuelCalibration(fuelLedger()),select=$('settings-home-port'),port=configuredHomePort(v);
 fillKpiSettings(v);
 $('settings-wind-alert-measured').value=v.windAlertMeasured??GraceLog.windAlertDefaults.measured;
 $('settings-wind-alert-forecast').value=v.windAlertForecast??GraceLog.windAlertDefaults.forecast;
 $('settings-visibility-alert').value=v.visibilityAlertMeters??GraceLog.visibilityAlertDefault;
 $('settings-fuel-capacity').value=v.capacity;
 $('settings-fuel-rate').value=fmt(cal.rate,2);
 $('settings-fuel-rate-help').textContent=cal.periods?'Gyldige fuld-til-fuld-intervaller: '+cal.periods+'. Opdateres automatisk.':'Foreløbig standard indtil der er en gyldig fuld-til-fuld-måling. Feltet kan ikke redigeres.';
 select.replaceChildren(new Option('Vælg et sted i registret',''));
 for(const p of [...GracePorts.records].sort((a,b)=>a.label.localeCompare(b.label,'da-DK')))select.append(new Option(displayPlaceCoordinates(p.label,p),String(p.id)));
 select.value=port?String(port.id):'';
 $('settings-home-port-help').textContent=port?'Vælg et registreret sted. Mangler stedet, skal det oprettes i Havne og steder først.':'Den gemte standardafgangshavn ('+v.home+') findes ikke i registret. Opret/importér stedet eller vælg et eksisterende sted.';
 $('settings-wind-history-verdict').checked=v.showWindHistoryVerdict!==false;$('settings-wind-unit').value=v.windUnit;$('settings-position-format').querySelector('input[value="'+v.positionFormat+'"]').checked=true;updatePositionExample();
}
$('settings-position-format').addEventListener('change',updatePositionExample);
// All editable controls on the Settings page share one explicit save action.
let settingsBaseline=null,settingsBaselineRaw=null,pendingSettingsNavigation=null,settingsUnloadAttached=false;
// The five About areas share a single settings draft and one save action.
let activeAboutSection='about-menu-settings';
function stage7SaveVisibility(){
 const bar=$('settings-save-bar');
 bar.hidden=!bar.hasAttribute('data-dirty')&&!bar.hasAttribute('data-error');
}
function selectAboutSection(id,{focus=false,scroll=false}={}){
 const target=$(id);if(!target||target.dataset.aboutSection!==id)return;
 activeAboutSection=id;
 for(const panel of document.querySelectorAll('#view-help [data-about-section]'))panel.hidden=panel.dataset.aboutSection!==id;
 for(const button of document.querySelectorAll('#stage7-about-nav [data-about-jump]')){
  if(button.dataset.aboutJump===id)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current');
 }
 stage7SaveVisibility();
 if(focus){const heading=target.querySelector('h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}}
 if(scroll)$('stage7-about-nav').scrollIntoView({block:'start',behavior:'instant'});
}
function revealSettingsField(field){
 selectAboutSection('about-menu-settings');
 for(let node=field?.parentElement;node&&node!==$('about-menu-settings');node=node.parentElement)if(node.tagName==='DETAILS')node.open=true;
}
const settingsProfileFields=['vessel','type','call','mmsi'];
const autoNightKey='Grace.Companion.AutoNight.v1';
function readAutoNight(){try{const v=JSON.parse(localStorage.getItem(autoNightKey));if(GraceLog.validAutoNight(v))return {enabled:v.enabled,offset:v.offset};}catch{}return {...GraceLog.autoNightDefault};}
function draftAutoNight(){return {enabled:$('auto-night-enabled').checked,offset:$('auto-night-offset').valueAsNumber*($('auto-night-relative').value==='before'?-1:1)};}

function settingsDraftFields(){
 const fields=form=>[...$(form).querySelectorAll('input,select,textarea')].filter(e=>!e.readOnly&&!e.disabled).map(e=>[e.id||e.name+':'+e.value,e.type==='radio'||e.type==='checkbox'?e.checked:e.value]);
 return {log:fields('log-settings-form'),profile:fields('vessel-profile-form'),display:[['language',$('app-language').value],['display',$('app-display').value]],night:[['enabled',$('auto-night-enabled').checked],['offset',$('auto-night-offset').value],['relative',$('auto-night-relative').value]],menu:[['preview',$('sidebar-preview-seconds').value],['idle',$('sidebar-idle-seconds').value]]};
}
function settingsChangedGroups(){
 if(!settingsBaseline||view!=='help')return [];
 const current=settingsDraftFields(),prefs=GracePreferences.get();
 // The display API is also used by restore/import and accessibility audits.
 // A control matching an already-applied preference is not an unsaved edit.
 return Object.keys(current).filter(key=>key==='display'?$('app-language').value!==prefs.language||$('app-display').value!==prefs.display:JSON.stringify(current[key])!==JSON.stringify(settingsBaseline[key]));
}
function settingsDraftDirty(){return settingsChangedGroups().length>0;}
window.GraceSettingsDraft={dirty:settingsDraftDirty};
function settingsBeforeUnload(event){if(settingsDraftDirty()){event.preventDefault();event.returnValue='';}}
function updateSettingsDraftStatus(message='',error=false){
 const dirty=settingsDraftDirty(),bar=$('settings-save-bar');
 bar.toggleAttribute('data-dirty',dirty);bar.toggleAttribute('data-error',error);stage7SaveVisibility();
 $('settings-save-all').disabled=!dirty;$('settings-discard-all').disabled=!dirty&&!error;
 $('settings-save-status').textContent=message||(dirty?'Du har ikke-gemte ændringer.':'Ingen ikke-gemte ændringer.');
 if(dirty!==settingsUnloadAttached){settingsUnloadAttached=dirty;if(dirty)window.addEventListener('beforeunload',settingsBeforeUnload);else window.removeEventListener('beforeunload',settingsBeforeUnload);}
}
function settingsStorageKeys(){return [logSettingsKey,GraceVessel.profileKey,'Grace.Companion.Display.v1',sidebarPreviewKey,sidebarIdleKey,autoNightKey];}
function resetSettingsDraft(message=''){
 settingsBaseline=null;settingsBaselineRaw=null;
 fillLogSettings();window.dispatchEvent(new Event('grace-vessel-profile-restored'));
 const prefs=GracePreferences.get();$('app-language').value=prefs.language;$('app-display').value=prefs.display;
 $('sidebar-preview-seconds').value=String(sidebarPreviewSeconds);$('sidebar-idle-seconds').value=String(sidebarIdleSeconds);const night=readAutoNight();$('auto-night-enabled').checked=night.enabled;$('auto-night-offset').value=String(Math.abs(night.offset));$('auto-night-relative').value=night.offset<=0?'before':'after';renderAutoNightStatus();
 settingsBaseline=settingsDraftFields();
 try{settingsBaselineRaw=new Map(settingsStorageKeys().map(key=>[key,localStorage.getItem(key)]));}catch{}
 updateSettingsDraftStatus(message);
}
function reportSettingsInvalid(field,message){
 if(field){revealSettingsField(field);field.focus();field.scrollIntoView({block:'center'});field.reportValidity();}
 updateSettingsDraftStatus(message,true);return false;
}
function saveAllSettings(){
 const changed=settingsChangedGroups();if(!changed.length)return true;
 if(storageWrites)return reportSettingsInvalid(null,'Logbogen gemmes netop nu. Vent et øjeblik, og prøv igen.');
 const includes=group=>changed.includes(group),updates=new Map();
 let profile=null,prefs=null,seconds=null,idle=null,night=null;
 // Validate all changed sections before writing any setting. An untouched,
 // incomplete vessel profile must not prevent saving unrelated log settings.
 for(const group of ['log','profile'])if(includes(group)){
  const invalid=[...$(group==='log'?'log-settings-form':'vessel-profile-form').querySelectorAll('input,select,textarea')].find(field=>field.willValidate&&!field.checkValidity());
  if(invalid)return reportSettingsInvalid(invalid,'Kontrollér det markerede felt. Ingen ændringer er gemt.');
 }
 if(includes('log')){
  const port=GracePorts.records.find(r=>String(r.id)===$('settings-home-port').value);
  if(!port)return reportSettingsInvalid($('settings-home-port'),'Vælg en registreret afgangshavn. Ingen ændringer er gemt.');
  const old=getLogSettings(),v={capacity:Number($('settings-fuel-capacity').value),rate:old.rate,home:port.label,homeId:String(port.id),windUnit:$('settings-wind-unit').value,showWindHistoryVerdict:$('settings-wind-history-verdict').checked,positionFormat:selectedPositionFormat(),windAlertMeasured:$('settings-wind-alert-measured').valueAsNumber,windAlertForecast:$('settings-wind-alert-forecast').valueAsNumber,visibilityAlertMeters:$('settings-visibility-alert').valueAsNumber,...readKpiSettings()};
  if(!validLogSettings(v))return reportSettingsInvalid(null,'Kontrollér logbogsindstillingerne. Ingen ændringer er gemt.');
  updates.set(logSettingsKey,JSON.stringify(v));
 }
 if(includes('profile')){
  profile=Object.fromEntries(settingsProfileFields.map(key=>[key,$('profile-'+key).value.trim()]));
  profile.call=profile.call.toUpperCase();profile.mmsi=profile.mmsi.replace(/\s/g,'');
  if(!profile.vessel||profile.call&&!/^[A-Z0-9]{3,12}$/.test(profile.call)||profile.mmsi&&!/^\d{9}$/.test(profile.mmsi)||!settingsProfileFields.every(key=>profile[key].length<=$('profile-'+key).maxLength))return reportSettingsInvalid($('profile-vessel'),'Kontrollér bådens navn, kaldesignal og MMSI. Ingen ændringer er gemt.');
  updates.set(GraceVessel.profileKey,JSON.stringify(profile));
 }
 if(includes('display')){
  prefs={language:$('app-language').value,display:$('app-display').value};
  if(!GracePreferences.valid(prefs))return reportSettingsInvalid(null,'Kontrollér sprog og visning. Ingen ændringer er gemt.');
  updates.set('Grace.Companion.Display.v1',JSON.stringify(prefs));
 }
 if(includes('night')){
  night=draftAutoNight();if(!GraceLog.validAutoNight(night))return reportSettingsInvalid($('auto-night-offset'),'Kontrollér tiden for automatisk nattilstand. Ingen ændringer er gemt.');
  updates.set(autoNightKey,JSON.stringify(night));
 }
 if(includes('menu')){
  const preview=$('sidebar-preview-seconds'),idleField=$('sidebar-idle-seconds');
  seconds=preview.valueAsNumber;idle=idleField.valueAsNumber;
  if(!Number.isFinite(seconds)||seconds<.5||seconds>15||!Number.isInteger(seconds*2))return reportSettingsInvalid(preview,'Kontrollér menuens visningstid. Ingen ændringer er gemt.');
  if(!validSidebarIdleSeconds(idle))return reportSettingsInvalid(idleField,'Kontrollér menuens inaktivitetstid. Ingen ændringer er gemt.');
  updates.set(sidebarPreviewKey,String(seconds));updates.set(sidebarIdleKey,String(idle));
 }
 const previous=new Map(),written=[];
 try{
  for(const key of updates.keys()){
   const raw=localStorage.getItem(key);
   if(!settingsBaselineRaw||raw!==settingsBaselineRaw.get(key))throw Error('Indstillingerne er ændret i en anden fane eller ved synkronisering. Kontrollér de gemte indstillinger, inden du redigerer igen.');
   previous.set(key,raw);
  }
  for(const [key,value] of updates){localStorage.setItem(key,value);written.push(key);}
 }catch(error){
  let restored=true;for(const key of written.reverse())try{const raw=previous.get(key);if(raw===null)localStorage.removeItem(key);else localStorage.setItem(key,raw);}catch{restored=false;}
  return reportSettingsInvalid(null,restored?(error.message?.startsWith('Indstillingerne er ændret')?error.message:'Indstillingerne kunne ikke gemmes. Dine ændringer står stadig i felterne.'):'Nogle indstillinger kunne ikke gendannes efter en lagerfejl. Kontrollér indstillingerne.');
 }
 settingsBaseline=null;
 if(prefs){if(prefs.display!==GracePreferences.get().display)endAutoNight(true);GracePreferences.apply(prefs,{save:false});}
 if(night&&!night.enabled)endAutoNight(true);
 if(seconds!==null){sidebarPreviewSeconds=seconds;sidebarIdleSeconds=idle;clearSidebarIdle();markSidebarActivity();}
 resetSettingsDraft('Gemt. Alle ændringer er gemt.');
 toast('Gemt. Alle ændringer er gemt.');
 renderAll();
 if(prefs||night)window.dispatchEvent(new Event('grace:preferences-changed'));
 if(night||prefs)void autoNightTick();
 if(includes('log')||includes('profile'))window.dispatchEvent(new Event('grace:trip-storage-changed'));
 return true;
}
$('about-menu-settings').addEventListener('input',()=>updateSettingsDraftStatus());
$('about-menu-settings').addEventListener('change',()=>updateSettingsDraftStatus());
$('settings-save-all').addEventListener('click',saveAllSettings);
$('settings-discard-all').addEventListener('click',()=>{resetSettingsDraft();toast('Ændringer annulleret.');});
for(const id of ['log-settings-form','vessel-profile-form']){
 $(id).addEventListener('submit',event=>{event.preventDefault();saveAllSettings();});
 $(id).addEventListener('invalid',event=>revealSettingsField(event.target),true);
}
function promptSettingsNavigation(next,options){
 pendingSettingsNavigation={next,options};
 const dialog=$('settings-unsaved-dialog');if(!dialog.open)dialog.showModal();
 $('settings-save-leave').focus();
}
function resolveSettingsNavigation(action){
 const pending=pendingSettingsNavigation;pendingSettingsNavigation=null;
 $('settings-unsaved-dialog').close();
 if(!pending||action==='stay')return;
 if(action==='save'&&!saveAllSettings())return;
 if(action==='discard')resetSettingsDraft();
 navigate(pending.next,pending.options);
}
$('settings-save-leave').addEventListener('click',()=>resolveSettingsNavigation('save'));
$('settings-discard-leave').addEventListener('click',()=>resolveSettingsNavigation('discard'));
$('settings-stay').addEventListener('click',()=>resolveSettingsNavigation('stay'));
$('settings-unsaved-dialog').addEventListener('cancel',()=>{pendingSettingsNavigation=null;});
$('settings-create-home').addEventListener('click',()=>navigate('ports',{after:()=>{$('port-new').click();$('port-editor-title').scrollIntoView({block:'center'});}}));
$('safety-settings-link').addEventListener('click',()=>{$('app-navigation').querySelector('[data-view="help"]').click();selectAboutSection('about-menu-settings');$('vessel-profile').open=true;$('vessel-profile').scrollIntoView({block:'center'});});
function recalculateWithRefuels(list,events=refuels){return events.length?GraceLog.refuelLedger(list,events):GraceLog.recalculate(list);}
function readPendingTripDeletions(value){
  const valid=new Map();
  if(!Array.isArray(value))return valid;
  for(const record of value){
    if(!record||typeof record.uid!=='string'||!/^[-a-zA-Z0-9_]{1,128}$/.test(record.uid))continue;
    try{
      const trip=GraceLog.clean(record.trip,{imported:true});
      if(!trip.quickActive)valid.set(trip.id,{uid:record.uid,trip});
    }catch{}
  }
  return valid;
}
let localReadVerified=false,primaryFailure='',primaryStore=null,primaryRecord=null,storageMode='legacy',legacyExpected=null,markerExpected=null,storageWrites=0,writeQueue=Promise.resolve(),startupComplete=false;
const migrationMarker=KEY+'.indexeddb-revision';
let primaryChannel=null;
try{primaryChannel=new BroadcastChannel('Grace.Companion.Primary.v1');primaryChannel.onmessage=event=>{if(primaryRecord&&event.data!==primaryRecord.revision&&!storageWrites&&storageOk)warning('Logbogen er ændret i en anden fane. Genåbn appen.');};}catch{}
function readMarker(){try{return localStorage.getItem(migrationMarker);}catch{return null;}}
function sameStorageRevision(){
 try{return localStorage.getItem(KEY)===(storageMode==='indexeddb'?legacyExpected:lastStored)&&(storageMode!=='indexeddb'||localStorage.getItem(migrationMarker)===markerExpected);}catch{return false;}
}
function mirrorCommitted(record){
 // A legacy client may have edited the previous version while the database
 // was committing. Preserve both copies; never overwrite the unexpected edit.
 try{
  if(localStorage.getItem(KEY)!==legacyExpected)return false;
  try{if(record.raw!==null)localStorage.setItem(KEY,record.raw);else localStorage.removeItem(KEY);}catch{}
  legacyExpected=localStorage.getItem(KEY);
  try{localStorage.setItem(migrationMarker,record.revision);}catch{}
  markerExpected=localStorage.getItem(migrationMarker);
  return true;
 }catch{return false;}
}
async function initializePrimary(){
 let legacy;
 try{legacy=localStorage.getItem(KEY);legacyExpected=legacy;markerExpected=localStorage.getItem(migrationMarker);}catch{readLocal();return;}
 try{
  primaryStore=GracePrimary.create(globalThis.indexedDB,{validate:parseLocalLogbook});
  let record=await primaryStore.read();
  if(!record){
   if(markerExpected){storageMode='blocked';readLocal(legacy);warning('Den primære IndexedDB-logbog kunne ikke findes. Den tidligere kompatibilitetskopi er kun til læsning. Gendan fra en sikkerhedskopi.');return;}
   // Validate all existing records before creating the first database revision.
   if(legacy!==null)parseLocalLogbook(legacy);
   record=await primaryStore.replace(null,legacy,legacy,id());
  }
  if(!record||typeof record.revision!=='string'||(record.raw!==null&&typeof record.raw!=='string'))throw Error('Ugyldig lagringsrevision.');
  primaryRecord=record;storageMode='indexeddb';readLocal(record.raw);
  // An old version or a separate browser tab may have modified the mirror.
  if(legacy!==null&&legacy!==record.raw&&legacy!==record.legacyBefore){
   primaryFailure='legacy-conflict';warning('En tidligere appversion har ændret kompatibilitetskopien. Begge kopier er bevaret. Hent originaldata og sammenflet via sikkerhedskopi.');return;
  }
  if(storageOk&&!mirrorCommitted(record))warning('Logbogen er ændret i en anden fane. Genåbn appen.');
 }catch(error){
  if(markerExpected||readMarker()||await primaryStore?.read().catch(()=>null)){storageMode='blocked';readLocal(legacy);warning('IndexedDB kunne ikke åbnes. Den tidligere kompatibilitetskopi er kun til læsning. Ingen gemte data overskrives.');}
  else {storageMode='legacy';primaryStore=null;primaryRecord=null;readLocal(legacy);}
 }
}
function setSavingState(busy){
 const shell=$('app-shell');shell.inert=busy;for(const dialog of document.querySelectorAll('dialog'))dialog.inert=busy&&dialog.open;
 if(busy){$('save-status').hidden=false;$('save-status').textContent='Gemmer lokalt …';}
 else if(storageOk){$('save-status').hidden=true;$('save-status').textContent='';}
}

function parseLocalLogbook(raw){
  const data=JSON.parse(raw);
  const nextEntries=GraceLog.decode(data),nextRefuels=GraceLog.cleanRefuels(data.refuels);
  const nextLedger=ledgerResult(nextEntries,nextRefuels);
  // All validation takes place before any global state is replaced.
  return {data,entries:nextLedger.entries,refuels:nextRefuels,
    crewNames:GraceLog.cleanRoster(data.crewNames??[]),standaloneNotes:GraceLog.cleanStandaloneNotes(data.standaloneNotes??[]),
    ports:GracePorts.cleanChanges(data.portChanges??[]),hiddenRecentDestinations:cleanHiddenRecent(data.hiddenRecentDestinations),
    boatSpecs:migrateBoatSpecs(data.boatSpecs,data.boatSpecsRevision),maintenanceBook:GraceMaintenance.clean(data.maintenanceBook),maintenancePlan:GraceChecklist.clean(data.maintenancePlan),deletions:readPendingTripDeletions(data.pendingTripDeletions)};
}
function readLocal(raw=undefined){
  localReadVerified=false;primaryFailure='unavailable';
  try{
    lastStored=raw===undefined?localStorage.getItem(KEY):raw;
    if(lastStored!==null){
      primaryFailure='corrupt';const next=parseLocalLogbook(lastStored);GracePorts.applyChanges(next.ports);
      entries=next.entries;refuels=next.refuels;crewNames=next.crewNames;standaloneNotes=next.standaloneNotes;
      hiddenRecentDestinations=next.hiddenRecentDestinations;boatSpecs=next.boatSpecs;maintenanceBook=next.maintenanceBook;maintenancePlan=next.maintenancePlan;pendingTripDeletions=next.deletions;
      backupMeta=cleanBackupMeta(next.data.backupMeta);
    }else{
      entries=[];refuels=[];crewNames=[];standaloneNotes=[];hiddenRecentDestinations=[];boatSpecs=null;maintenanceBook=GraceMaintenance.empty();maintenancePlan=GraceChecklist.empty();pendingTripDeletions=new Map();backupMeta=emptyBackupMeta();
    }
    lastBackupData=backupPayload();localReadVerified=true;primaryFailure='unavailable';
    if(storageMode!=='indexeddb'){const probe=KEY+'.probe';localStorage.setItem(probe,'1');localStorage.removeItem(probe);}
    primaryFailure='';storageOk=true;
  }catch(e){warning(primaryFailure==='corrupt'?'Logbogens gemte data kan ikke læses. Den beskadigede original er ikke overskrevet. Se efter en lokal gendannelseskopi under Sikkerhedskopiering.':'Browserens lokale lager er ikke tilgængeligt. Gem en sikkerhedskopi for at bevare nye registreringer. Tidligere data overskrives ikke.');}
}
function persist(countChange=true,notifySync=true,includePorts=false){
 if(!storageOk)return Promise.resolve(false);
 // Snapshot immediately; writes are queued, so later asynchronous weather
 // lookups cannot unintentionally mutate an earlier transaction.
 const data=JSON.parse(JSON.stringify(backupPayload())),deletions=new Map(pendingTripDeletions);
 for(const trip of data.entries)deletions.delete(trip.id);
 if(deletions.size)data.pendingTripDeletions=[...deletions.values()];
 storageWrites++;setSavingState(true);
 const task=writeQueue.then(async()=>{
  if(!storageOk)return false;
  try{
   if(!sameStorageRevision())throw Error('Logbogen er ændret i en anden fane.');
   if(countChange&&lastBackupData)data.backupMeta=await trackBackupChanges(lastBackupData,data,backupMeta,includePorts);
   const raw=JSON.stringify(data);
   if(storageMode==='indexeddb'){
    const record=await primaryStore.replace(primaryRecord.revision,raw,legacyExpected,id());
    primaryRecord=record;lastStored=record.raw;primaryChannel?.postMessage(record.revision);
    if(!mirrorCommitted(record)){warning('Logbogen er gemt i IndexedDB, men en anden fane har ændret kompatibilitetskopien. Genåbn appen før flere ændringer.');}
   }else{
    localStorage.setItem(KEY,raw);
    if(localStorage.getItem(KEY)!==raw)throw Error('Browserens lagring kunne ikke verificeres.');
    lastStored=raw;
   }
   pendingTripDeletions=deletions;backupMeta=data.backupMeta;lastBackupData=data;
   captureRecoverySnapshot(raw);renderBackupReminder();
   return true;
  }catch(error){warning('Browseren kunne ikke gemme ændringen. '+error.message+' Gem en sikkerhedskopi nu, så de aktuelle registreringer bevares.');return false;}
 }).finally(()=>{
  storageWrites--;if(!storageWrites)setSavingState(false);
  if(countChange&&notifySync&&!storageWrites&&storageOk)window.dispatchEvent(new Event('grace:trip-storage-changed'));
 });
 writeQueue=task.catch(()=>false);return task;
}
function toast(text,bad=false){
  const t=$('toast');t.textContent=text;t.classList.toggle('bad',bad);t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.hidden=true;},4500);
}
function el(tag,cls='',text){
 const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;
}
// Every location uses the same definitions and canonical labels, including offline.
function mountWindMasterdata(){
 const bilingual=bilingualElement;
 for(const host of document.querySelectorAll('[data-wind-masterdata]')){
  const table=el('table','wind-masterdata-table'),head=el('thead'),body=el('tbody'),row=el('tr');
  table.setAttribute('aria-label','Masterdata for vind');
  table.setAttribute('role','table');
  for(const [da,en] of [['Betegnelse i appen','Name in the app'],['Officiel betegnelse / API-parameter','Official name / API parameter'],['Fortolkning og forståelse','Meaning and interpretation']]){
   const th=bilingual('th','',da,en);th.scope='col';row.append(th);
  }
  head.append(row);
  for(const m of GraceLog.windMasterdata){
   const tr=el('tr');tr.dataset.windKey=m.key;
   const name=bilingual('th','wind-masterdata-name',GraceLog.windLabels[m.key],m.labelEn);name.scope='row';
   const official=el('td','wind-masterdata-official'),term=bilingual('span','',m.official,m.officialEn??m.official);official.append(term);
   if(m.api){const code=el('code','wind-masterdata-api',m.api);code.dataset.userText='';official.append(code);}
   tr.append(name,official,bilingual('td','wind-masterdata-meaning',m.da,m.en));body.append(tr);
  }
  table.append(head,body);
  const links=el('p','wind-masterdata-links small');
  links.append(bilingual('span','','Kilder: ','Sources: '));
  for(const [index,[da,en,url]] of [['DMI · observationer','DMI · observations','https://www.dmi.dk/friedata/dokumentation/meteorological-observations-data'],['DMI · historiske data','DMI · historical data','https://www.dmi.dk/friedata/dokumentation/climate-data/parameters-for-station-value'],['Open-Meteo · vejrudsigt','Open-Meteo · forecast','https://open-meteo.com/en/docs']].entries()){
   if(index)links.append(document.createTextNode(' · '));
   const a=bilingual('a','',da,en);a.href=url;a.target='_blank';a.rel='noopener noreferrer';links.append(a);
  }
  host.replaceChildren(bilingual('p','small','Alle vindhastigheder angives i m/s.','All wind speeds are expressed in m/s.'),table,links);
 }
}
mountWindMasterdata();
function mountWindCalculations(){
 const bi=bilingualElement,table=el('table','wind-masterdata-table wind-derived-table'),head=el('thead'),body=el('tbody'),header=el('tr');
 for(const [da,en] of [['Beregning','Calculation'],['Fortolkning og forståelse','Meaning and interpretation']]){
  const th=bi('th','',da,en);th.scope='col';header.append(th);
 }
 head.append(header);
 const baseEn=Object.fromEntries(GraceLog.windMasterdata.map(m=>[m.key,m.labelEn]));
 const rows=[
  ['dmiMean',baseEn.hourly+' · average','Average of the station’s hourly mean wind during the voyage. Covered full clock hours only.'],
  ['dmiHourMax',baseEn.hourly+' · highest','Highest hourly mean wind measured at the DMI station during the voyage. Covered full clock hours only; not the maximum 10-minute mean.'],
  ['dmiGust',baseEn.gust+' · highest','Highest observed DMI gust in the covered complete hours.'],
  ['forecastPeakMean',baseEn.forecastMean+' · max. next 8 hours','Highest predicted model wind speed among available hourly values in the next 8 hours.'],
  [null,baseEn.forecastMean+' · average','Average of forecast values for the comparable complete hours.',GraceLog.windLabels.forecastMean+' · gennemsnit','Gennemsnit af prognoseværdierne for de sammenlignelige hele klokketimer.'],
  [null,baseEn.forecastGust+' · highest in period','Highest predicted gust among the saved forecast hours.',GraceLog.windLabels.forecastGust+' · højeste i perioden','Højeste forventede vindstød i de gemte prognosetimer.'],
  ['ownWind',baseEn.ownWind+' · highest in period','Highest recorded true wind speed (TWS), not a gust.'],
  ['ownGust',baseEn.ownGust+' · highest in period','Highest gust among the onboard records.'],
  ['deviation','Forecast error','Forecast minus observation for each comparable complete hour.'],
  ['mae','Mean absolute error','Average of absolute differences; positive and negative errors do not cancel out.'],
  ['bias','Mean signed error','Average forecast minus observation; positive = overestimated, negative = underestimated.'],
  ['maxDeviation','Largest absolute error','Largest absolute difference in one complete clock hour.'],
  ['over','Overestimated','Positive error: forecast exceeds observation.'],
  ['under','Underestimated','Negative error: forecast is lower than observation.']
 ];
 for(const [key,en,meaningEn,extraLabel,extraMeaning] of rows){
  const r=el('tr'),item=GraceLog.kpiCatalog[key],th=bi('th','wind-masterdata-name',item?.label??extraLabel,en);
  th.scope='row';r.append(th,bi('td','wind-masterdata-meaning',item?.definition??extraMeaning,meaningEn));body.append(r);
 }
 table.append(head,body);$('about-wind-calculations').replaceChildren(table);
}
mountWindCalculations();
// Local section navigation does not change the app route or URL hash.
for(const button of document.querySelectorAll('[data-about-jump]'))button.addEventListener('click',()=>selectAboutSection(button.dataset.aboutJump,{focus:true,scroll:true}));
function stat(label,value,unitText,desc){
 const card=el('div','stat');card.append(el('div','label',label));
 const amount=el('div','value mono',value);if(unitText){const u=el('span','unit',' '+unitText);amount.append(u);}card.append(amount,el('div','description',desc));return card;
}
function instrumentMeter(value,max,endLabel,name){
 const meter=el('div','instrument-meter'),track=el('div','instrument-track'),fill=el('span'),scale=el('div','instrument-scale');
 const bounded=Math.min(max,Math.max(0,value));
 meter.setAttribute('role','meter');meter.setAttribute('aria-label',name);
 meter.setAttribute('aria-valuemin','0');meter.setAttribute('aria-valuemax',String(max));meter.setAttribute('aria-valuenow',String(bounded));
 fill.style.width=(bounded/max*100)+'%';track.append(fill);
 scale.setAttribute('aria-hidden','true');scale.append(el('span','','0'),el('span','',endLabel));meter.append(track,scale);return meter;
}
function fastestLoggedSpeed(list){return GraceInsights.fastestLoggedSpeed(list,GraceLog.topBoatSpeed);}
function renderSpeedGauge(host,average,top,logTop){
 const max=Math.max(10,Math.ceil(Math.max(average??0,top??0,logTop??0)/5)*5);
 const title=el('h4','speed-gauge-title','Bådens fart · sejladsen og logbogen'),readings=el('div','speed-readings');
 const ns='http://www.w3.org/2000/svg',svg=(tag,attrs={},content)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(content!==undefined)n.textContent=content;return n;};
 const dial=svg('svg',{class:'speed-dial',viewBox:'0 0 240 194','aria-hidden':'true'});
 const cx=120,cy=98,point=(v,r)=>{const a=(v/max*270-225)*Math.PI/180;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];},pos=(v,r)=>point(v,r).join(' ');
 // The instrument's dial runs clockwise from lower left to lower right.
 dial.append(svg('circle',{cx,cy,r:94,class:'speed-bezel'}),svg('circle',{cx,cy,r:88,class:'speed-face'}),svg('path',{d:'M '+pos(0,82)+' A 82 82 0 1 1 '+pos(max,82),class:'speed-track'}));
 const major=max===10?2:max===15?3:5,minor=major/2;
 for(let v=0;v<=max;v+=minor){
  const main=Math.abs(v/major-Math.round(v/major))<1e-8,[x1,y1]=point(v,80),[x2,y2]=point(v,main?70:75);
  dial.append(svg('line',{x1,y1,x2,y2,class:main?'speed-tick speed-tick-major':'speed-tick'}));
  if(main){const [x,y]=point(v,59);dial.append(svg('text',{x,y:y+4,'text-anchor':'middle',class:'speed-dial-label'},fmt(v,0)));}
 }
 for(const [value,style,label,length,width] of [[logTop,'--log','Højeste i logbogen',68,3],[top,'--peak','Højeste på sejladsen',54,3.8],[average,'','Gns. på sejladsen',40,5]].sort((a,b)=>(b[0]??-Infinity)-(a[0]??-Infinity))){
  if(Number.isFinite(value)){
   const v=Math.max(0,Math.min(max,value)),[x2,y2]=point(v,length);
   dial.append(svg('line',{x1:cx,y1:cy,x2,y2,class:'speed-pointer speed-pointer'+(style||'--average'),'stroke-width':width,'data-speed-value':value}));
   dial.append(svg('circle',{cx:x2,cy:y2,r:width/2,class:'speed-pointer-tip speed-pointer-tip'+(style||'--average')}));
  }
  const reading=el('span','speed-legend'+(style?' speed-legend'+style:''));
  reading.append(label+' ',el('strong','mono',Number.isFinite(value)?fmt(value,2)+' kn':'–'));readings.append(reading);
 }
 dial.append(svg('circle',{cx,cy,r:7,class:'speed-hub'}),svg('circle',{cx,cy,r:2.5,class:'speed-hub-inner'}),svg('text',{x:cx,y:cy+32,class:'speed-dial-value','text-anchor':'middle'},Number.isFinite(average)?fmt(average,2):'–'),svg('text',{x:cx,y:cy+46,class:'speed-dial-unit','text-anchor':'middle'},'Gns. · kn'));
 host.replaceChildren(title,dial,readings);
}
function tripAverageSpeed(e){return GraceInsights.tripAverageSpeed(e);}
function dieselThroughput(trips,standalone,year){return GraceInsights.dieselThroughput(trips,standalone,year);}
function appendDieselThroughput(card,{litres,fills,capacity},openDetails){
 const box=el('div','annual-diesel-meter');
 box.append(el('h3','','Dieseludskiftning'));
 if(!fills.length)box.append(el('p','','Ingen påfyldninger registreret i perioden.'));
 if(fills.length&&capacity){
  const equivalents=litres/capacity,max=Math.max(1,Math.ceil(equivalents)),meter=el('button');
  meter.type='button';meter.setAttribute('aria-label','Vis påfyldninger bag dieselmåleren, '+fmt(equivalents*100,1)+' procent af en tankfuld');
  meter.setAttribute('aria-controls','annual-kpi-fuelAdded');
  meter.append(el('strong','throughput-value',fmt(equivalents*100,1)+' % af en tankfuld'),
   instrumentMeter(equivalents,max,fmt(max,0)+' × fuld tank','Påfyldt i forhold til tankens kapacitet'));
  meter.addEventListener('click',()=>openDetails(null));
  box.append(meter);
 }else if(fills.length)box.append(el('p','','Tankkapacitet mangler til beregningen.'));
 card.append(box);
}
function appendDieselThroughputDetails(content,{fills,capacity}){
 const basis=capacity?fixed1(fills.reduce((sum,fill)=>sum+fill.litres,0))+' l påfyldt. Påfyldninger på og uden for sejladser regnet mod senest registrerede tankkapacitet ('+fmt(capacity,1)+' l).':'Tankkapacitet mangler til sammenligning.';
 content.append(el('h4','','Bag dieselmåleren'),el('p','',basis+' Måleren viser den tilførte mængde. Den kan ikke afgøre, hvor meget gammel diesel der er tilbage.'));
 if(!fills.length){content.append(el('p','','Ingen påfyldninger registreret i perioden.'));return;}
 content.append(el('p','','Listen følger datoen for optankning.'));
 const rows=el('ul');rows.tabIndex=0;rows.setAttribute('aria-label','Optankninger bag dieselmåleren');
 for(const fill of fills){
  const name=fill.trip?routeText(fill.trip):(fill.place||'Selvstændig optankning');
  const item=el('li');if(fill.trip)item.append(annualTripLink(fill.trip,unit(fill.litres,'l',2),fill.at));else item.append(el('small','',tripDateWithCrew(fill.trip,fill.at)),el('div','',name),el('strong','',unit(fill.litres,'l',2)));
  rows.append(item);
 }
 content.append(rows);
}
function annualTripLink(trip,value='',at=null){
 const button=el('button','annual-trip-link');button.type='button';button.dataset.tripId=trip.id;
 const info=el('span','annual-trip-info'),heading=el('span','annual-trip-heading');heading.append(el('small','',tripDateWithCrew(trip,at??undefined)));if(value)heading.append(el('strong','annual-trip-value',value));info.append(heading,el('span','',routeText(trip)));
 button.append(info,el('span','annual-trip-chevron','›'));button.addEventListener('click',()=>showTrip(trip));return button;
}
const weekdayNames=['Mandag','Tirsdag','Onsdag','Torsdag','Fredag','Lørdag','Søndag'];
function tripWeekday(date){return (new Date(date.slice(0,10)+'T12:00:00Z').getUTCDay()+6)%7;}
let annualActivityMonth=null,annualActivityDay=null,annualActivityYear=null;
function selectAnnualActivityMonth(month,list){annualActivityMonth=month;annualActivityDay=null;for(const b of $('month-chart').querySelectorAll('[data-activity-month]'))b.setAttribute('aria-pressed',String(Number(b.dataset.activityMonth)===month));const picker=$('month-chart').querySelector('select');if(picker)picker.value=month===null?'':String(month);renderSailingWeekdays(list);}
function renderSailingWeekdays(list){
 const host=$('annual-weekdays'),month=annualActivityMonth;
 const scoped=list.filter(trip=>month===null||Number(trip.depart.slice(5,7))===month+1);
 const counts=weekdayNames.map((_,day)=>scoped.filter(trip=>tripWeekday(trip.depart)===day).length);
 const max=Math.max(1,...counts),items=el('ul','weekday-chart'),side=el('div','weekday-drilldown');
 const title=month===null?'Alle måneder':seasonMonths[month][0].toUpperCase()+seasonMonths[month].slice(1);
 const header=el('div','annual-activity-header');header.append(el('strong','',title));
 const reset=el('button','button compact','Vis alle måneder');reset.type='button';reset.hidden=month===null;reset.onclick=()=>selectAnnualActivityMonth(null,list);header.append(reset);
 const buttons=[];
 function selectDay(day=null){
  annualActivityDay=day;
  const subset=day===null?scoped:scoped.filter(t=>tripWeekday(t.depart)===day);
  const a=GraceLog.aggregate(subset);
  for(const [i,b] of buttons.entries())b.setAttribute('aria-pressed',String(day===i));
  const top=el('div','annual-activity-header');top.append(el('strong','',day===null?title:weekdayNames[day]+' · '+title));
  if(day!==null){const clear=el('button','button compact','Alle ugedage');clear.type='button';clear.onclick=()=>selectDay();top.append(clear);}
  const metrics=el('div','weekday-metrics');for(const [label,value] of [['Sejladser',String(a.count)],['Sømil',a.distanceCount?fmt(a.distance,1):'–'],[term('underway'),a.underwayCount?formatHours(a.underway):'–']]){const k=el('span');k.append(el('small','',label),el('strong','',value));metrics.append(k);}
  const rows=el('div','weekday-trip-list');rows.setAttribute('aria-label','Sejladser sorteret efter flest sømil først');for(const trip of GraceLog.filterTrips(subset,{sort:'distance'}))rows.append(annualTripLink(trip,Number.isFinite(trip.distance)?unit(trip.distance,'sm',1):''));
  if(!subset.length)rows.append(el('p','small','Ingen sejladser i perioden.'));
  side.replaceChildren(top,metrics,rows);
 }
 for(const [day,count] of counts.entries()){
  const row=el('li'),button=el('button','weekday-select'),bar=el('span','instrument-track'),fill=el('span');
  button.type='button';bar.setAttribute('aria-hidden','true');fill.style.width=(count/max*100)+'%';bar.append(fill);
  button.append(el('span','',weekdayNames[day]),bar,el('strong','',fmt(count,0)));button.onclick=()=>selectDay(annualActivityDay===day?null:day);buttons.push(button);row.append(button);items.append(row);
 }
 const main=el('div');main.append(header,items);
 const grid=el('div','weekday-layout');grid.append(main,side);host.replaceChildren(grid);selectDay(annualActivityDay);
}
const annualKpiChartMetrics=[
 ['count','sejladser',value=>fmt(value,0)],
 ['distance','sm',value=>fmt(value,1)],
 ['underway','',formatHours],
 ['engineHours','timer',value=>fmt(value,1)]
];
function stage3PeriodPicker(label,english,options,onChange){
 const control=el('label','stage3-period-picker'),caption=el('span','',label),select=el('select');
 caption.dataset.en=english;
 for(const [value,name,en] of options){const option=new Option(name,String(value));if(en)option.dataset.en=en;select.append(option);}
 select.addEventListener('change',()=>onChange(select.value));control.append(caption,select);return {control,select};
}
const stage3MonthOptions=()=>seasonMonths.map((name,i)=>[i,name[0].toUpperCase()+name.slice(1),new Intl.DateTimeFormat('en',{month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2026,i,1)))]);
function appendAnnualKpiChart(card,metric,monthly,openDetails){
 const [key,unitText,format]=metric;
 const values=monthly.map(m=>key==='count'||m[key+'Count']?m[key]:null);
 const max=Math.max(1,...values),figure=el('figure','annual-stat-chart'),bars=el('div','annual-stat-bars');
 bars.setAttribute('role','group');bars.setAttribute('aria-label',card.querySelector('.label').textContent+' fordelt på måneder');
 values.forEach((value,i)=>{
  const label=seasonMonths[i]+': '+(value===null?'ingen registreringer':[format(value),unitText].filter(Boolean).join(' '));
  const button=el('button'),plot=el('span','annual-stat-bar-plot'),bar=el('span');
  button.type='button';button.title=label;button.dataset.kpiMonth=i;
  button.setAttribute('aria-label',label);button.setAttribute('aria-controls','annual-kpi-'+key);
  plot.setAttribute('aria-hidden','true');
  bar.style.setProperty('--bar-height',Math.max(4,(value??0)/max*100)+'%');
  if(!value)bar.dataset.empty='';
  plot.append(bar);button.append(plot,el('span','annual-stat-month',String(i+1)));
  button.addEventListener('click',()=>openDetails(i));bars.append(button);
 });
 const picker=stage3PeriodPicker('Måned','Month',[['','Alle måneder','All months'],...stage3MonthOptions()],value=>openDetails(value===''?null:Number(value)));
 picker.select.dataset.kpiMonthSelect='';figure.append(bars,picker.control);card.append(figure);
}
function showStats(container,a,list=null,year=''){
 const cards=[
  stat(term('voyageCount'),String(a.count),'','Registrerede sejladser'),
  stat(term('distance'),a.distanceCount?fmt(a.distance,0):'–','sm',sejladsCount(a.distanceCount)+' med distance'),
  stat(term('underway'),a.underwayCount?formatHours(a.underway):'–','',sejladsCount(a.underwayCount)+' med tid'),
  stat(term('engine'),a.engineHoursCount?fmt(a.engineHours):'–','t',sejladsCount(a.engineHoursCount)+' med motortid'),
  stat(term('fuelAdded'),a.fuelAddedCount?fixed1(a.fuelAdded):'–','l',sejladsCount(a.fuelAddedCount)+' med tankoplysninger')
 ];
 if(a.distanceCount)cards[1].querySelector('.description').before(el('div','description stat-km','≈ '+fmt(a.distance*1.852,0)+' km'));
 if(Number.isFinite(a.speed)){const average=el('div','description stat-average-speed',term('boatAverage')+' '+unit(a.speed,'kn',2));average.append(el('small','',' · '+unit(a.speed*1.852,'km/t',1)));average.title='Samlet distance divideret med samlet tid undervejs for '+sejladsCount(a.speedCount)+' med begge oplysninger.';cards[2].querySelector('.description').before(average);}
 if(a.engineShare!==null&&Number.isFinite(a.engineShare)){
  const complete=a.engineShareCount===a.count;
  const share=el('div','description stat-engine-share',fmt(a.engineShare,0)+' % af '+(complete?'samlet sejltid':'sammenlignelig sejltid ('+a.engineShareCount+'/'+a.count+' sejladser)'));
  share.title='Motortimer divideret med registreret tid undervejs for sejladser med begge tider. Tid undervejs kan omfatte ophold.';
  cards[3].querySelector('.description').before(share);
 }

 if(list){
  const open=container.dataset.kpiYear===year
   ?new Map([...container.querySelectorAll('details[open]')].map(details=>[details.dataset.metric,details.dataset.month]))
   :new Map();
  container.dataset.kpiYear=year;
  const monthly=Array.from({length:12},(_,month)=>GraceLog.aggregate(list.filter(e=>Number(e.depart.slice(5,7))===month+1)));
  const diesel=dieselThroughput(entries,refuels,year);
  const breakdowns=[
   ['count',null,trip=>trip.crew,'Sejladser i det valgte tidsrum.'],
   ['distance','distance',trip=>unit(trip.distance,'sm',2),'De registrerede distancer, der indgår i summen for det valgte tidsrum.'],
   ['underway','underway',trip=>formatHours(trip.underway),'Tid undervejs kan omfatte ophold.'],
   ['engineHours','engineHours',trip=>unit(trip.engineHours,'t',2),'Sejladser med registreret motortid over 0 timer.'],
   ['fuelAdded','fuelAdded',trip=>unit(trip.fuelAdded,'l',2),'Sejladser med mere end 0 liter tanket, grupperet efter afgangsåret.']
  ];
  cards.forEach((card,i)=>{
   // Keep the variable-height number and description in a shared grid row.
   const heading=el('div','annual-stat-heading');heading.append(...card.childNodes);card.append(heading);
   const {details,selectMonth,render}=buildAnnualKpiDetails(card,list,breakdowns[i],open,year,i===4?diesel:null);
   if(i===4)appendDieselThroughput(card,diesel,selectMonth);
   else appendAnnualKpiChart(card,annualKpiChartMetrics[i],monthly,selectMonth);
   card.append(details);render();
  });
 }
 container.replaceChildren(...cards);
}
function buildAnnualKpiDetails(card,list,[key,field,formatValue,explanation],open,year,diesel){
 const details=el('details','annual-kpi-details'),summary=el('summary'),content=el('div','annual-kpi-breakdown');
 summary.setAttribute('aria-label','Vis detaljer for '+card.querySelector('.label').textContent.toLowerCase());
 details.dataset.metric=key;details.open=open.has(key);
 content.id='annual-kpi-'+key;details.append(summary,content);
 const savedMonth=open.get(key);
 let month=savedMonth==null?null:Number(savedMonth);
 function selectMonth(value){
  month=value;details.open=true;render();
 }
 function render(){
  if(!details.open)month=null;
  if(month===null)delete details.dataset.month;
  else details.dataset.month=String(month);
  const picker=card.querySelector('[data-kpi-month-select]');if(picker)picker.value=month===null?'':String(month);
  for(const button of card.querySelectorAll('[data-kpi-month]')){
   button.setAttribute('aria-pressed',String(month!==null&&Number(button.dataset.kpiMonth)===month));
  }
  content.replaceChildren();
  if(!details.open)return;
  if(month!==null){
   const period=el('div','annual-kpi-period'),title=seasonMonths[month];
   const reset=el('button','button compact','Vis alle måneder');
   reset.type='button';reset.addEventListener('click',()=>{selectMonth(null);summary.focus();});
   period.append(el('strong','',title[0].toUpperCase()+title.slice(1)+(year?' '+year:' · alle år')),reset);
   content.append(period);
  }
  content.append(el('p','',explanation));
  const positiveOnly=key==='engineHours'||key==='fuelAdded';
  const included=GraceLog.chronological(list.filter(trip=>
   (month===null||Number(trip.depart.slice(5,7))===month+1)&&
   (!field||(Number.isFinite(trip[field])&&(!positiveOnly||trip[field]>0)))
  )).reverse();
  if(included.length){
   const rows=el('ul');rows.tabIndex=0;rows.setAttribute('aria-label','Sejladser i nøgletallet');
   for(const trip of included){
    const item=el('li'),value=key==='count'?'':formatValue(trip);item.append(annualTripLink(trip,value));rows.append(item);
   }
   content.append(rows);
  }else content.append(el('p','','Ingen registreringer til dette tal.'));
  if(diesel)appendDieselThroughputDetails(content,diesel);
 }
 details.addEventListener('toggle',render);
 return {details,selectMonth,render};
}
function refreshYears(){
 const now=nowLocal().slice(0,4);const years=[...new Set(entries.map(e=>e.depart.slice(0,4)).concat(refuels.map(r=>r.at.slice(0,4))))].sort().reverse();
 const old=$('year-filter').value;const oldStats=$('stats-year').value;
 const ny=$('notes-year'),oldNotes=ny.value;const noteYears=[...new Set([...years,...standaloneNotes.map(n=>n.date.slice(0,4))])].sort().reverse();ny.replaceChildren(new Option('Alle år',''),...noteYears.map(y=>new Option(y,y)));ny.value=noteYears.includes(oldNotes)?oldNotes:'';
 const yf=$('year-filter');yf.replaceChildren(new Option('Alle år',''),...years.map(y=>new Option(y,y)));yf.value=years.includes(old)?old:'';
 const sy=$('stats-year');const statsYears=[...new Set([now,...years])].sort().reverse();sy.replaceChildren(...statsYears.map(y=>new Option(y,y)),new Option('Alle år','all'));
 sy.value=oldStats==='all'||statsYears.includes(oldStats)?oldStats:(years[0]??now);
}
function routeNames(e){const points=(e.routePoints??[]).map(p=>p.name),legacy=e.via&&!points.some(name=>GraceLog.nameKey(name)===GraceLog.nameKey(e.via))?e.via:'';return [e.from,legacy,...points,e.to].filter(Boolean);}
function routeDisplayName(name){const value=String(name??'');return /^GPS[- ]position(?:\s*·\s*\d[^\n]*)?$/i.test(value.trim())?'GPS position':displayPlaceCoordinates(value);}
function routeText(e){return routeNames(e).map(routeDisplayName).join(" → ");}
function tripDateWithCrew(trip,date=trip?.depart,format=dformat){
 const name=typeof trip?.crew==='string'?trip.crew.trim().replace(/\s+/g,' '):'';
 return format(date)+(name?' · '+name:'');
}
function gpsAccuracyText(accuracy){return Number.isFinite(accuracy)?' · Anslået positionsusikkerhed: ca. '+fmt(accuracy,0)+' m':'';}
function appendGpsAccuracyInfo(host,points){
 if(!points.some(p=>p.position&&Number.isFinite(p.accuracy)))return;
 const info=el('details','info-box gps-accuracy-info');
 info.append(el('summary','','Om positionsusikkerhed'),el('p','help','Usikkerheden er den radius omkring de viste koordinater, hvor enheden vurderer, at den faktiske position befinder sig. Fx betyder 198 m, at den gemte position kan afvige omkring 198 m. Tallet er et skøn, ikke en garanti og ikke en sejlet afstand. Jo mindre tal, desto mere præcis position.'));
 host.append(info);
}
function appendRouteSteps(host,e,deletePlace=null){
 host.replaceChildren();
 const points=e.routePoints??[],steps=[
  [e.from,e.depart,e.harbourPosition??knownPosition(e.from),null,null,e.harbourPosition?'':'register'],
  ...(e.via&&!points.some(p=>GraceLog.nameKey(p.name)===GraceLog.nameKey(e.via))?[[e.via,'',e.viaPosition,null,'legacy']]:[]),
  ...points.map(p=>[p.name,p.at,p.position,p.accuracy,p.id]),
  ...(e.arrive?[[e.arrivalHarbour||e.to,e.arrive,e.arrivalHarbourPosition??e.destinationPosition??knownPosition(e.arrivalHarbour||e.to),null,null,e.arrivalHarbourPosition||e.destinationPosition?'':'register']]:[])
 ];
 for(const [name,at,pos,accuracy,id,source] of steps.sort((a,b)=>(a[1]||'9999').localeCompare(b[1]||'9999'))){
  const row=el('div','route-step'),main=el('div'),tools=el('div','cockpit-record-tools');
  const placeName=el('strong','',routeDisplayName(name));placeName.dataset.userText='';main.append(placeName);
  if(pos)main.append(el('div','small',portCoordinatesText(pos)+gpsAccuracyText(accuracy)+(source==='register'?' · Havneregister':'')));else main.append(el('div','small','Position ikke registreret'));
  tools.append(el('span','small',at?dtformat(at):'Tidspunkt ikke registreret'));
  if(id&&deletePlace){
   const remove=el('button','button compact','Slet');remove.type='button';
   remove.setAttribute('aria-label','Slet sted: '+routeDisplayName(name));
   remove.addEventListener('click',()=>deletePlace(id,name));tools.append(remove);
  }
  row.append(main,tools);row.timeline={at,position:pos,kind:'place'};host.append(row);
 }
 appendGpsAccuracyInfo(host,points);
}

function savedViaPosition(port){
 if(!port.trim())return null;
 const original=entries.find(e=>e.id===editing);
 return original?.via&&GraceLog.nameKey(original.via)===GraceLog.nameKey(port)?original.viaPosition??knownPosition(port):knownPosition(port);
}
function tripWeather(e){return e.windDirection||'–';}
function hasArchivedWind(e){return Number.isFinite(e.wind)&&(e.ownWindOrigin!=='legacy'||GraceLog.ownWindMs(e)!==e.wind);}
function buildButton(label,action,id,cls='button compact'){
 const b=el('button',cls,label);b.type='button';b.dataset.action=action;b.dataset.id=id;return b;
}
function windDirectionArrow(label,direction,reading=null){
 const own=typeof direction==='string',bearings={'N':0,'NØ':45,'Ø':90,'SØ':135,'S':180,'SV':225,'V':270,'NV':315};
 const variable=own&&direction==='Skiftende',calm=!own&&direction===0;
 const deg=own?bearings[direction]:direction;
 if(!variable&&!calm&&(!Number.isFinite(deg)||deg<0||deg>360))return null;
 const explanation=variable?'Skiftende vindretning':calm?'Vindstille (retningskode 0)':'Vind fra '+(own?direction+' ('+deg+'°)':dmiDirectionText(deg));
 const provenance=reading?' · '+dmiProvenance(reading):' · Egen registrering';
 const arrow=el('span','wind-direction-arrow'+(own?' own':''));
 const glyph=el('span','wind-direction-glyph',variable?'↻':calm?'○':'↑');
 if(!variable&&!calm)glyph.style.transform='rotate('+((deg+180)%360)+'deg)';
 // The accessible name and tooltip retain the exact FROM direction and source.
 arrow.setAttribute('role','img');arrow.setAttribute('aria-label',label+': '+explanation+provenance);
 glyph.setAttribute('aria-hidden','true');arrow.title=explanation+provenance;
 arrow.append(glyph);return arrow;
}
function windMeasurementRow(label,direction,reading=null){
 const row=el('div','wind-measure-row');
 const arrow=windDirectionArrow(label,direction,reading);
 const marker=arrow??el('span','wind-arrow-empty');
 if(!arrow)marker.setAttribute('aria-hidden','true');
 const text=el('span','wind-measure',reading?label+': '+unit(reading.speed,'m/s',1):label);
 if(reading){text.title=dmiProvenance(reading);row.title=text.title;}
 row.append(marker,text);return row;
}
function activeQuickTrip(){return GraceLog.chronological(entries.filter(e=>e.quickActive&&!e.arrive)).at(-1)??null;}
function renderQuickTrip(){
 const active=activeQuickTrip();$('sailing-nav').hidden=!active;$('mobile-sailing-nav').hidden=!active;$('quick-trip-btn').textContent=active?'■ Afslut sejlads':'▶ Start sejlads';
 $('quick-wind-btn').hidden=!active;
 $('quick-trip-status').hidden=!active;$('quick-trip-status').textContent=active?'Sejlads i gang · '+active.from+' · Afgang '+dtformat(active.depart)+(active.crew?' · '+active.crew:'')+(entries.filter(e=>e.quickActive&&!e.arrive).length>1?' · Flere igangværende sejladser: vælg den ønskede i oversigten.':''):'';
}
function tripForecastComparison(e){return GraceLog.comparableForecast(e);}
function forecastAccuracy(e,rows){return GraceLog.forecastAccuracy(e,rows);}
function forecastBiasText(bias,average=true,english=false){
 if(!Number.isFinite(bias))return '–';
 // Both metrics use the same direction: DMI forecast minus DMI observation.
 const magnitude=fixed1(Math.abs(bias)),zero=magnitude==='0,0';
 if(english)return 'The DMI forecast was '+(average?'on average ':'')+(zero?'neither too high nor too low (rounded)':magnitude+' m/s too '+(bias>0?'high':'low'));
 return (term('forecast')==='DMI-vejrudsigt'?'DMI-vejrudsigten':term('forecast'))+' var '+(average?'i gns. ':'')+(zero?'hverken for høj eller for lav (afrundet)':magnitude+' m/s '+(bias>0?'for høj':'for lav'));
}
function forecastMeanErrorText(mean){return term('mae')+': '+unit1(mean,'m/s');}
function buildForecastQualityCell(e,spec){
 const cell=el('td','forecast-quality');
 if(!e.arrive){cell.append(el('span','small','Afventer afslutning'));return cell;}
 if(!e.departureForecast){cell.append(el('span','small','Ingen vejrudsigt'));return cell;}
 const comparison=tripForecastComparison(e);
 if(!comparison.rows.length){cell.append(el('span','small','Kan ikke sammenlignes'));cell.title=comparison.reason;return cell;}
 const accuracy=forecastAccuracy(e,comparison.rows);
 const metric=accuracy[spec.metric];
 if(!metric.count){
  const hasForecastValue=comparison.rows.some(row=>Number.isFinite(row[spec.metric]));
  const status=!hasForecastValue?'Mangler værdier i vejrudsigten':e.windHistoryAuto===false?'DMI-målinger fravalgt':'Ingen sammenlignelige DMI-målinger';
  cell.append(el('span','small',status));return cell;
 }
 const line=el('div','forecast-quality-metric '+spec.metric);
 line.append(el('strong','',spec.field==='mean'?unit1(metric.mean,'m/s'):forecastBiasText(metric.bias)));
 cell.append(line);
 return cell;
}
function appendTripDate(host,label,at,activeSort=false){
 const block=el('div','trip-date-line');
 block.append(el('strong','',label),el(activeSort&&at?'strong':'span','small',at?dtformat(at):'–'));host.append(block);
}
const logMetricFields={
 underway:{get label(){return term('underway')},format:formatHours},
 'average-speed':{get label(){return term('boatAverage')+' (kn)'},format:value=>fmt(value,2)},
 'top-speed':{get label(){return term('boatMax')+' (kn)'}},
 'dmi-gust':{get label(){return term('dmiGust')+' (m/s)'},series:'gust'},
 'dmi-peak':{get label(){return term('dmiPeak')+' (m/s)'},series:'peak'},
 'dmi-mean':{get label(){return term('dmiHourMax')+' (m/s)'},series:'mean'},
 'dmi-mean-average':{get label(){return term('dmiMean')+' (m/s)'}},
 'own-gust':{get label(){return term('ownGust')+' (m/s)'}},
 'own-wind':{get label(){return term('ownWind')+' (m/s)'}}
};
function sortedNumberCell(value,sortActive,format=fmt,classes='num'){
 const cell=el('td',classes),text=format(value);
 if(sortActive&&Number.isFinite(value))cell.append(el('strong','',text));else cell.textContent=text;
 return cell;
}
function buildLogMetricCell(e,sort,metric){
 const cell=sortedNumberCell(GraceLog.tripSortValue(e,sort),true,metric.format??fixed1,'num log-metric');
 if(sort==='top-speed'){
  const count=(e.speedObservations??[]).length;
  if(count)cell.append(el('div','small',count+' '+(count===1?'fartmåling':'fartmålinger')));
 }else if(sort==='dmi-mean-average'){
  const {count,total}=GraceLog.tripMeanWind(e);
  if(total!==null)cell.append(el('div','small',count+' af '+total+' '+(total===1?'klokketime':'klokketimer')+' med måling'));
 }else if(metric.series&&e.windHistory){
  const h=e.windHistory,count=GraceLog.tripHistoryPoints(h).filter(p=>Number.isFinite(p[metric.series])).length;
  const total=GraceLog.fullTripHourBounds(h.depart,h.arrive)?.count??0;
  cell.append(el('div','small',count+' af '+total+' '+(total===1?'klokketime':'klokketimer')+' med data'));
 }
 return cell;
}
function stage3LogCell(cell,kind,label='',en=''){
 cell.classList.add('log-cell-'+kind);
 if(label){const caption=el('span','log-card-label',label);if(en)caption.dataset.en=en;caption.dataset.uiText='';cell.prepend(caption);}
 return cell;
}
function stage3LogTime(value){return stage3LogCell(el('td','num log-card-only',value),'underway','Tid undervejs','Time underway');}
function appendRefuelTableRow(host,r,showMetric,dateSort){
 const row=el('tr','refuel-table-row');row.dataset.refuelId=r.id;const date=el('td','date mono');appendTripDate(date,'Optankning',r.at,dateSort);row.append(date);
 const place=el('td','route-cell');place.append(el('div','trip-route-line',displayPlaceCoordinates(r.place)||'Sted ikke angivet'),el('div','small','Motortæller: '+unit(r.meter,'t',4)));
 const diesel=el('td','num fuel-added-cell');diesel.append(el('strong','',fmt(r.litres,2)));if(r.full)diesel.append(el('div','small','Fuld tank'));
 const action=el('td'),wrap=el('div','tr-actions'),edit=el('button','button ghost compact','Redigér');edit.type='button';edit.addEventListener('click',()=>openRefuel(r));wrap.append(edit);action.append(wrap);
 row.append(stage3LogCell(place,'route'),stage3LogCell(el('td','num','–'),'distance'),stage3LogCell(el('td','num','–'),'engine'),stage3LogCell(el('td','num fuel-used-cell','–'),'used'),stage3LogCell(diesel,'added','Tanket (l)','Refuelled (l)'),stage3LogCell(el('td','','–'),'weather'));
 if(showMetric)row.append(stage3LogCell(el('td','num','–'),'metric'));
 row.append(stage3LogTime('–'),stage3LogCell(action,'actions'));stage3LogCell(date,'date');host.append(row);
}
let firstLogTripId=null;
function renderLog(){
 renderQuickTrip();renderBackupReminder();
 const sort=$('sort-filter').value,spec=GraceLog.forecastSortSpec(sort),metric=logMetricFields[sort];
 const dateSort=sort==='asc'||sort==='desc',heading=$('log-metric-heading');
 heading.hidden=!spec&&!metric;
 if(spec){
  const name=spec.metric==='gust'?term('gust'):term('mean');
  const measure=spec.field==='bias'?term('bias'):term('mae');
  heading.replaceChildren(document.createTextNode(term('deviation')),el('div','small',name+' · '+measure));
 }else if(metric)heading.textContent=metric.label;
 for(const [id,selected] of [[heading.id,!!(spec||metric)],['log-date-heading',dateSort],['log-distance-heading',sort==='distance'],['log-engine-heading',sort==='engineHours'],['log-fuel-heading',sort==='fuelUsed']]){
  if(selected)$(id).setAttribute('aria-sort',sort==='asc'||spec?.ascending?'ascending':'descending');
  else $(id).removeAttribute('aria-sort');
 }
 const year=$('year-filter').value,search=$('search').value,list=GraceLog.filterTrips(entries,{year,search,sort});
 firstLogTripId=list[0]?.id??null;
 const q=GraceLog.nameKey(search.trim()),fills=refuels.filter(r=>(!year||r.at.slice(0,4)===year)&&(!q||GraceLog.logDateSearch(r.at,r.at,q)||GraceLog.nameKey(['optankning','diesel',r.place,r.at].join(' ')).includes(q)));
 const mixed=[...list.map(e=>({at:e.depart,trip:e})),...fills.map(r=>({at:r.at,refuel:r}))];
 if(dateSort)mixed.sort((a,b)=>(sort==='asc'?1:-1)*a.at.localeCompare(b.at));else mixed.splice(list.length,fills.length,...fills.sort((a,b)=>b.at.localeCompare(a.at)).map(r=>({at:r.at,refuel:r})));
 
 showStats($('log-stats'),GraceLog.aggregate(list));
 $('result-count').textContent=(list.length===entries.length?sejladsCount(list.length)+' i logbogen':list.length+' af '+sejladsCount(entries.length))+(fills.length?' · '+fills.length+' selvstændige optankninger'+(!dateSort?' (sidst i denne sortering)':''):'')+(GraceLog.forecastSortMetric(sort)?' · '+(GraceLog.forecastSortSpec(sort).field==='bias'?term('bias'):term('mae'))+' for '+(GraceLog.forecastSortMetric(sort)==='gust'?'vindstød':'vindhastighed')+' ('+(GraceLog.forecastSortSpec(sort).field==='bias'?(GraceLog.forecastSortSpec(sort).ascending?'for lav → for høj':'for høj → for lav'):(GraceLog.forecastSortSpec(sort).ascending?'mindst fejl først':'størst fejl først'))+'); sejladser uden sammenlignelige data sidst.':sort.startsWith('dmi-')?' · DMI-stationens historiske timeværdier; sejladser uden data sidst.':!['desc','asc'].includes(sort)?' · Sejladser uden registreret værdi sidst.':'');
 const rows=document.createDocumentFragment();$('tablewrap').hidden=mixed.length===0;$('empty-view').hidden=mixed.length!==0;
 $('empty-title').textContent=entries.length||refuels.length?'Ingen registreringer matcher':'Logbogen er klar';
 $('empty-text').textContent=entries.length||refuels.length?'Prøv at ændre søgningen eller årstallet.':'Registrér din første tur for at opbygge en sejlads- og motorhistorik for '+GraceVessel.name+'.';
 $('empty-add').textContent=entries.length||refuels.length?'＋ Ny sejlads':'＋ Opret første tur';
 for(const record of mixed){
  if(record.refuel){appendRefuelTableRow(rows,record.refuel,!!(spec||metric),dateSort);continue;}const e=record.trip;
  const row=el('tr','log-trip-record');row.dataset.tripId=e.id;
  const date=el('td','date mono log-cell-date');appendTripDate(date,'Afg.',e.depart,dateSort);appendTripDate(date,'Ank.',e.arrive);row.append(date);
  const route=el('td','route-cell'),names=routeNames(e);
  names.forEach((name,i)=>route.append(el('div','trip-route-line',routeDisplayName(name)+(i<names.length-1?' ->':''))));
  if(!e.arrive)route.append(el('span','tag '+(e.quickActive?'':'warn'),e.quickActive?'Sejlads i gang':'Ankomsttid mangler'));
  if(e.crew)route.append(el('div','trip-crew',e.crew));row.append(stage3LogCell(route,'route'));
  const weatherCell=el('td','wind-combined');
  const ownObs=GraceLog.manualRows(e);
  const ownDirection=e.windDirection;
  if(ownDirection)weatherCell.append(windMeasurementRow('Egen retning',ownDirection));
  if(ownObs.length)weatherCell.append(el('div','small',ownObs.length+(ownObs.length===1?' egen måling':' egne målinger')));
  const dmiWindReadings=[['Afg.',e.departureWeather],['Ank.',e.arrivalWeather]].filter(([,w])=>Number.isFinite(w?.speed)||Number.isFinite(w?.direction));
  for(const [label,w] of dmiWindReadings)weatherCell.append(windMeasurementRow((Number.isFinite(w.speed)?GraceLog.dmiWindLabels.current:'DMI · vindretning')+' · '+(label==='Afg.'?'afgang':'ankomst'),w.direction,w));
  if(e.quickWeatherState==='pending'||e.quickWeatherState==='incomplete')weatherCell.append(el('div','small',quickWeatherJobs.has(e.id)?quickWeatherProgressText(e.id):e.quickWeatherState==='pending'?'Vejrdata afventer':'Vejrdata kan suppleres'));
  if(!weatherCell.children.length)weatherCell.textContent='–';
  row.append(stage3LogCell(sortedNumberCell(e.distance,sort==='distance',value=>fmt(value,sort==='distance'?2:1)),'distance','Sømil','Nautical miles'),
   stage3LogCell(sortedNumberCell(e.engineHours,sort==='engineHours',value=>fmt(value,sort==='engineHours'?2:1)),'engine','Motortimer','Engine hours'),
   stage3LogCell(sortedNumberCell(e.fuelUsed,sort==='fuelUsed',fixed1,'num fuel-used-cell'),'used','Forbrugt (l)','Used (l)'),
   stage3LogCell(el('td','num fuel-added-cell',fmt(e.fuelAdded,2)),'added','Tanket (l)','Refuelled (l)'),stage3LogCell(weatherCell,'weather','Vind','Wind'));
  if(spec)row.append(stage3LogCell(buildForecastQualityCell(e,spec),'metric',heading.textContent));
  else if(metric)row.append(stage3LogCell(buildLogMetricCell(e,sort,metric),'metric',metric.label));
  row.append(stage3LogTime(Number.isFinite(e.underway)?formatHours(e.underway):'–'));
  const action=el('td');const wrap=el('div','tr-actions');
   if(e.quickActive&&!e.arrive)wrap.append(buildButton('Tilføj måling','quick-wind',e.id,'button compact'),buildButton('Afslut','quick-finish',e.id,'button primary compact'));
  if(['pending','incomplete'].includes(e.quickWeatherState)&&!quickWeatherJobs.has(e.id))wrap.append(buildButton('Hent vejr','quick-weather',e.id,'button ghost compact'));
  wrap.append(buildButton('Detaljer','view',e.id,'button compact log-card-details'),buildButton('Vejranalyse','analysis',e.id,'button ghost compact'),buildButton('Redigér','edit',e.id,'button ghost compact'));action.append(wrap);row.append(stage3LogCell(action,'actions'));rows.append(row);
 }
 $('trip-rows').replaceChildren(rows);
 $('print-btn').disabled=mixed.length===0;
}
function renderPrintDetails(){
 const list=GraceLog.filterTrips(entries,{year:$('year-filter').value,search:$('search').value,sort:$('sort-filter').value});
 const print=$('print-details');print.replaceChildren();
 if(list.length){print.append(el('h2','','Detaljer og observationer'));for(const e of list){const a=el('article');a.append(el('h3','',dformat(e.depart)+' · '+routeText(e)));
  a.append(el('p','', 'Afgang: '+dtformat(e.depart)+' | Ankomst: '+dtformat(e.arrive)+' | Besætning: '+(e.crew||'–')));
  a.append(el('p','','Distance: '+unit(e.distance,'sm')+' | Tid: '+formatHours(e.underway)+' | Motor: '+unit(e.engineHours,'t')+' | Tæller: '+fmt(e.meterStart)+' → '+fmt(e.meterEnd)+' t'));
  a.append(el('p','','Egen registrering · Vind: '+tripWeather(e)+' | '+GraceLog.windLabels.ownGust+' · højeste i sejladsen: '+unit(GraceLog.tripSortValue(e,'own-gust'),'m/s')+(e.weather&&e.weatherMode!=='auto'?' | Egen vejrobservation: '+e.weather:'')+' | Sø: '+(e.sea||'–')+' | Eget lufttryk ved afgang: '+unit(e.pressure,'hPa')+' | Eget lufttryk ved ankomst: '+arrivalPressureText(e)));
  for(const [label,w] of [['Afgang',e.departureWeather],['Ankomst',e.arrivalWeather]])if(w){
    a.append(el('p','','DMI '+label+' · '+w.from));
    for(const [name,m,value,period] of dmiRows(w))if(m)a.append(el('p','',name+': '+value+' | '+dmiProvenance(m)+(period?' | '+period:'')));
  }
  for(const o of GraceLog.manualRows(e))a.append(el('p','','Egen måling'+(o.at?' · '+dtformat(o.at):' · Uden tidspunkt')+': '+[ownObservationText(o),Number.isFinite(o.knots)?'Fart '+unit(o.knots,'kn',2):''].filter(Boolean).join(' · ')));
  if(hasArchivedWind(e))a.append(el('p','','Oprindelig typisk vind (arkiv): '+unit(e.wind,'m/s',2)));
  if(e.windHistory)a.append(el('p','','Vindgraf: DMI · Vindmålinger · '+e.windHistory.stationName+' · '+historySourceText(e.windHistory,e.departureWeather,e.arrivalWeather)));
  const delta=dmiDelta(e.departureWeather,e.arrivalWeather);if(delta!==null)a.append(renderDmiDelta(el('p'),e.departureWeather,e.arrivalWeather));
  a.append(el('p','','Diesel forbrugt: '+unit1(e.fuelUsed,'l')+(e.fuelMode==='auto'?' (beregnet)':'')+' | Diesel tanket: '+unit(e.fuelAdded,'l',2)+' | Tank ved afgang: '+unit(e.fuelStart,'l',1)+' | Tilbage (beregnet): '+unit1(e.fuelRemaining,'l')+' / '+unit(e.fuelPercent,'%',1)));
  if(e.notes)a.append(el('p','','Notat'+(e.notesFollowUp?' · Til opfølgning':'')+': '+e.notes));if(e.maintenance)a.append(el('p','','Teknik'+(e.maintenanceFollowUp?' · Til opfølgning':'')+': '+e.maintenance));print.append(a);}}
}

const noteKinds={notes:{label:'Logbogsnotat',cls:'lognote'},maintenance:{label:'Teknisk observation / opgave',cls:'tech'}};
function renderNotes(){
 const type=$('notes-type').value,year=$('notes-year').value,q=GraceLog.nameKey($('notes-search').value),parent=$('notes-list'),onlyFollowUp=$('filter-note-followup').checked;parent.replaceChildren();
 const totalFollowUp=entries.reduce((n,e)=>n+Number(!!e.notes&&!!e.notesFollowUp)+Number(!!e.maintenance&&!!e.maintenanceFollowUp),0)+standaloneNotes.filter(n=>n.followUp).length;
 $('notes-followup-count').textContent='('+totalFollowUp+')';
 const records=[];
 for(const e of GraceLog.filterTrips(entries,{year,sort:'desc'})){
  for(const key of ['notes','maintenance']){
   const content=e[key],kind=noteKinds[key],followUp=e[key+'FollowUp']===true;if(!content||(type&&type!==key)||(onlyFollowUp&&!followUp))continue;
   if(q&&!GraceLog.nameKey([content,e.from,e.via,e.to,e.crew,e.depart,kind.label].join(' ')).includes(q))continue;
   records.push({date:e.depart,type:key,content,trip:e,followUp});
  }
 }
 for(const n of standaloneNotes){
  if((year&&n.date.slice(0,4)!==year)||(type&&type!==n.type)||(onlyFollowUp&&!n.followUp))continue;
  if(q&&!GraceLog.nameKey([n.text,n.date,noteKinds[n.type].label].join(' ')).includes(q))continue;
  records.push({date:n.date+'T23:59',type:n.type,content:n.text,note:n,followUp:n.followUp===true});
 }
 records.sort((a,b)=>b.date.localeCompare(a.date));
 for(const item of records){
  const kind=noteKinds[item.type],card=el('article','note-card '+kind.cls+(item.followUp?' followup':'')),head=el('div','note-card-top'),text=el('div'),buttons=el('div','buttons');
  if(item.trip){const e=item.trip;text.append(el('div','note-kind',kind.label),el('h3','',routeText(e)),el('p','small',dtformat(e.depart)+(e.crew?' · '+e.crew:'')));const edit=buildButton('Redigér','edit',e.id);edit.dataset.noteField=item.type;buttons.append(buildButton('Vis tur','view',e.id),edit);}
  else{const n=item.note;text.append(el('div','note-kind',kind.label),el('h3','',dformat(n.date)),el('p','small','Selvstændigt notat'));buttons.append(buildButton('Redigér','note-edit',n.id),buildButton('Slet','note-delete',n.id,'button danger compact'));}
  if(item.followUp)text.append(el('div','note-followup-status','Til opfølgning'));
  const follow=buildButton(item.followUp?'Afslut opfølgning':'Følg op senere',item.trip?'trip-followup':'standalone-followup',(item.trip??item.note).id,'button compact'+(item.followUp?' followup-action':''));follow.dataset.noteType=item.type;buttons.append(follow);
  head.append(text);card.append(head);
  const lines=item.content.split('\n'),preview=Array.from(lines.slice(0,4).join('\n')).slice(0,320).join('');
  if(preview.length<item.content.length){
   const body=el('div','stage4-note-content'),short=el('div','note-body stage4-note-preview',preview+'…'),detail=el('details','stage4-note-details'),summary=el('summary');
   summary.append(bilingualElement('span','stage4-open-note','Vis hele notatet','Read full note'),bilingualElement('span','stage4-close-note','Vis mindre','Show less'));
   detail.append(summary,el('div','note-body',item.content));body.append(short,detail);card.append(body);
  }else card.append(el('div','note-body',item.content));
  buttons.classList.add('stage4-note-actions');card.append(buttons);parent.append(card);
 }
 $('notes-count').textContent=records.length+' '+(records.length===1?'registrering':'registreringer');$('notes-empty').hidden=records.length!==0;$('notes-empty').textContent=onlyFollowUp?'Ingen notater til opfølgning matcher filtrene.':'Ingen notater eller tekniske observationer matcher.';
}
function standaloneNoteError(msg){$('standalone-note-error').textContent=msg;$('standalone-note-error').hidden=!msg;}
function openStandaloneNote(note=null){
 standaloneEditing=note?.id??null;$('standalone-note-heading').textContent=note?'Redigér notat':'Nyt notat';$('standalone-note-date').value=note?.date??nowLocal().slice(0,10);$('standalone-note-type').value=note?.type??'maintenance';$('standalone-note-text').value=note?.text??'';$('standalone-note-followup').checked=note?.followUp===true;standaloneNoteError('');const dialog=$('standalone-note-panel');if(!dialog.open)dialog.showModal();$('standalone-note-heading').focus({preventScroll:true});
}
function closeStandaloneNote(){standaloneEditing=null;if($('standalone-note-panel').open)$('standalone-note-panel').close();standaloneNoteError('');}
async function saveStandaloneNote(event){
 event.preventDefault();
 try{
  const note={id:standaloneEditing??('note-'+id()),date:$('standalone-note-date').value,type:$('standalone-note-type').value,text:$('standalone-note-text').value,followUp:$('standalone-note-followup').checked};
  const next=GraceLog.cleanStandaloneNotes([...standaloneNotes.filter(n=>n.id!==note.id),note]);
  standaloneNotes=next;const saved=await persist();closeStandaloneNote();
  // Reveal the note just saved; don't leave it hidden by the current filters.
  $('notes-search').value='';$('notes-year').value='';if(!note.followUp)$('filter-note-followup').checked=false;
  if(note.type==='notes')$('filter-note-log').checked=true;else $('filter-note-tech').checked=true;
  filterNoteTypes();renderAll();toast(saved?'Notatet er gemt.':'Notatet er gemt i denne session. Gem en sikkerhedskopi.',!saved);
 }catch(e){standaloneNoteError(e.message);}
}
async function deleteStandaloneNote(note){
 if(!confirm('Slet det selvstændige notat fra '+dformat(note.date)+'?'))return;
 standaloneNotes=standaloneNotes.filter(n=>n.id!==note.id);if(standaloneEditing===note.id)closeStandaloneNote();const saved=await persist();renderAll();toast(saved?'Notatet er slettet.':'Notatet er fjernet i denne session. Gem en sikkerhedskopi.',!saved);
}
function tableItems(dest,items){dest.replaceChildren();const body=el('tbody');for(const [k,v] of items){const tr=el('tr');tr.append(el('td','',k),el('td','',v));body.append(tr);}dest.append(body);}
function sejladsCount(n){return n+' '+(n===1?'sejlads':'sejladser');}

const nauticalEarthRadius=6371.0088/1.852,toRadians=Math.PI/180;

const annualRangeMinZoom=.25;
let annualRangeZoom=1,annualRangeMaxZoom=8,annualRangeYear='',annualRangeInput=null,annualRangeCrew='';
$('annual-range-crew').addEventListener('change',()=>{annualRangeCrew=$('annual-range-crew').value;annualRangeZoom=1;annualRangeSelected=null;if(annualRangeInput)renderAnnualRange(...annualRangeInput);});
for(const [id,factor] of [['annual-range-reset',0],['annual-range-out',.5],['annual-range-in',2]]){
 $(id).addEventListener('click',()=>{
  annualRangeZoom=factor?Math.min(annualRangeMaxZoom,Math.max(annualRangeMinZoom,annualRangeZoom*factor)):1;
  if(annualRangeInput)renderAnnualRange(...annualRangeInput);
 });
}
let annualResizeFrame=0;
const annualRangeDialog=$('annual-range-dialog'),annualRangeContent=$('annual-range-content');

window.addEventListener('resize',queueAnnualRange);
$('annual-range-expand').addEventListener('click',()=>{
 annualRangeDialog.append(annualRangeContent);
 annualRangeDialog.showModal();
 $('annual-range-close').focus({preventScroll:true});
 queueAnnualRange();
});
$('annual-range-close').addEventListener('click',()=>annualRangeDialog.close());
annualRangeDialog.addEventListener('close',()=>{
 $('annual-range-home').append(annualRangeContent);
 $('annual-range-expand').focus({preventScroll:true});
 queueAnnualRange();
});
const annualRangeColors=['#176780','#a04f15','#64538b','#277451','#983e66'];
let annualRangeSelected=null,annualRangeHit=null;

$('annual-range-previous').addEventListener('click',()=>stepAnnualRangeTrip(-1));
$('annual-range-next').addEventListener('click',()=>stepAnnualRangeTrip(1));
$('annual-range-popup-close').addEventListener('click',()=>{
 selectAnnualRangeTrip(null);
 $('annual-range-map').focus({preventScroll:true});
});
$('annual-range-map-frame').addEventListener('keydown',event=>{
 if(event.key==='Escape'&&annualRangeSelected!==null){
  event.preventDefault();
  selectAnnualRangeTrip(null);
  $('annual-range-map').focus({preventScroll:true});
 }else if(event.target.id==='annual-range-map'&&['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(event.key)){
  event.preventDefault();
  stepAnnualRangeTrip(['ArrowRight','ArrowUp'].includes(event.key)?1:-1);
 }
});
$('annual-range-map').addEventListener('click',event=>{
 const hit=annualRangeHit;
 if(!hit)return;
 const rect=event.currentTarget.getBoundingClientRect();
 const x=(event.clientX-rect.left)*hit.width/rect.width;
 const y=(event.clientY-rect.top)*hit.height/rect.height;
 const badge=hit.badges.find(badge=>Math.hypot(x-badge.x,y-badge.y)<=11);
 if(badge){selectAnnualRangeTrip(badge.id,true);return;}
 const along=(x-hit.cx)*hit.dx+(y-hit.cy)*hit.dy;
 const across=Math.abs((x-hit.cx)*hit.dy-(y-hit.cy)*hit.dx);
 if(across>16||along<0||along>hit.line){
  if(annualRangeSelected!==null)selectAnnualRangeTrip(null);
  return;
 }
 const segment=hit.segments.find(({end})=>along<=end*hit.scale+.00001);
 if(segment)selectAnnualRangeTrip(segment.trip.id,true);
});

const seasonMonths=['januar','februar','marts','april','maj','juni','juli','august','september','oktober','november','december'];

const boatHullSpeed=1.34*Math.sqrt(8.70/0.3048);

const annualSummaryPanels=[$('annual-sailing-summary'),$('annual-engine-summary')];

for(const panel of annualSummaryPanels)panel.addEventListener('toggle',()=>{if(annualSummarySideBySide())for(const peer of annualSummaryPanels)if(peer!==panel&&peer.open!==panel.open)peer.open=panel.open;});
let summaryWasSideBySide=false;window.addEventListener('resize',()=>{const side=annualSummarySideBySide();if(side&&!summaryWasSideBySide&&annualSummaryPanels.some(p=>p.open))for(const p of annualSummaryPanels)p.open=true;summaryWasSideBySide=side;});

// The recovery store is a secondary archive, not a second authority.
let recoveryArchive=null,recoveryRecords={current:null,previous:null},recoveryReady=false,recoveryPending=false,recoveryError='',recoverySaving=false,recoverySequence=0;
function renderRecoveryStatus(){
 const current=recoveryRecords.current,previous=recoveryRecords.previous,damaged=recoveryRecords.damaged;
 const status=$('recovery-status');
 const date=record=>GraceDmi.localTime(record.at);
 status.textContent=recoveryError?recoveryError:recoveryPending?(primaryFailure==='corrupt'?'Logbogens original kan ikke læses. ':'')+'Der findes en gyldig lokal kopi fra '+date(current)+' ('+current.count+' sejladser). Synkronisering er sat på pause, indtil du har taget stilling.':!recoveryReady?'Kontrollerer browserens gendannelseslager …':recoverySaving?'Opdaterer den lokale gendannelseskopi …':current?(recoveryRecords.fallenBack?'Den seneste kopi kunne ikke læses. Gyldig forrige kopi: ':'Seneste lokale kopi: ')+date(current)+' · '+current.count+' sejladser'+(previous?' · Forrige kopi: '+date(previous):'')+'.':'Der er endnu ingen gemt lokal gendannelseskopi.';
 $('recovery-download').hidden=!current;$('recovery-download-previous').hidden=!previous;
 $('recovery-damaged').hidden=!(damaged||primaryFailure==='corrupt'&&lastStored!==null);
 $('recovery-legacy-export').hidden=$('recovery-legacy-resolve').hidden=primaryFailure!=='legacy-conflict';
 $('recovery-repair').hidden=!(recoveryPending&&primaryFailure==='corrupt'&&current);
 $('recovery-restore').hidden=!recoveryPending||!storageOk;
 $('recovery-continue').hidden=!recoveryPending||!storageOk;
 $('recovery-warning').hidden=!recoveryPending;
 if(recoveryPending)$('recovery-details').open=true;
}
function captureRecoverySnapshot(raw){
 if(!recoveryReady||recoveryPending||!recoveryArchive||typeof raw!=='string')return;
 const sequence=++recoverySequence;
 recoverySaving=true;recoveryError='';renderRecoveryStatus();
 recoveryArchive.capture(raw).then(records=>{
  if(sequence!==recoverySequence)return;
  recoveryRecords=records;recoverySaving=false;renderRecoveryStatus();
 }).catch(()=>{
  if(sequence!==recoverySequence)return;
  recoverySaving=false;recoveryError='Gendannelseskopien kunne ikke opdateres. Den normale lokale lagring er uændret; gem en ekstern sikkerhedskopi.';renderRecoveryStatus();
 });
}
async function startRecoveryArchive(initialRaw,verified){
 try{
  if(!globalThis.GraceStorageRecovery)throw Error('Gendannelsesmodulet kunne ikke indlæses.');
  recoveryArchive=GraceStorageRecovery.create(globalThis.indexedDB,()=>sameStorageRevision()?lastStored:null,{validate:parseLocalLogbook});
  recoveryRecords=await recoveryArchive.read();
  recoveryPending=!!recoveryRecords.current&&(!verified||initialRaw===null);
 }catch{recoveryError='Lokal gendannelseskopi er ikke tilgængelig i denne browser. Gem en ekstern sikkerhedskopi.';}
 finally{
  recoveryReady=true;renderRecoveryStatus();
  if(!recoveryPending&&verified&&lastStored!==null&&!recoveryError)captureRecoverySnapshot(lastStored);
  window.dispatchEvent(new Event('grace:trip-storage-changed'));
 }
}
function recoveryFile(record){
 if(!record)throw Error('Ingen gendannelseskopi.');
 const data=JSON.parse(record.raw);
 parseLocalLogbook(record.raw);
 // A recovery file is a normal backup, not an instruction to delete cloud data.
 const {pendingTripDeletions,...backup}=data;
 return {name:backupFilename(GraceVessel.filename+'-lokal-gendannelse','json',record.at),raw:JSON.stringify(backup,null,2)};
}
function downloadRecovery(record){
 try{const file=recoveryFile(record);download(file.name,'application/json',file.raw);$('recovery-result').textContent='Gendannelseskopien er klargjort. Kontrollér downloadmappen.';}
 catch(error){$('recovery-result').textContent='Kopien kunne ikke klargøres: '+error.message;}
}
function finishRecoveryChoice(){
 recoveryPending=false;renderRecoveryStatus();if(lastStored!==null&&storageOk)captureRecoverySnapshot(lastStored);window.dispatchEvent(new Event('grace:trip-storage-changed'));
}
$('recovery-open').addEventListener('click',()=>{navigate('data');$('recovery-details').open=true;$('recovery-details').scrollIntoView({block:'center'});});
$('recovery-download').addEventListener('click',()=>downloadRecovery(recoveryRecords.current));
$('recovery-download-previous').addEventListener('click',()=>downloadRecovery(recoveryRecords.previous));
$('recovery-damaged').addEventListener('click',()=>{
 const record=primaryFailure==='legacy-conflict'?{raw:localStorage.getItem(KEY),at:new Date().toISOString()}:primaryFailure==='corrupt'&&lastStored!==null?{raw:lastStored,at:new Date().toISOString()}:recoveryRecords.damaged;
 if(!record)return;
 download(backupFilename(GraceVessel.filename+'-beskadigede-originaldata','txt',record.at),'text/plain',record.raw);
 $('recovery-result').textContent='Originaldata er klargjort til download. Filen er ikke en almindelig JSON-sikkerhedskopi.';
});
$('recovery-legacy-export').addEventListener('click',()=>{
 try{const raw=localStorage.getItem(KEY);parseLocalLogbook(raw);download(backupFilename(GraceVessel.filename+'-tidligere-lager','json'),'application/json',raw);$('recovery-result').textContent='Tidligere lager klargjort. Kontrollér filen før du fortsætter.';}
 catch{const raw=localStorage.getItem(KEY);if(raw!==null)download(backupFilename(GraceVessel.filename+'-tidligere-lager','txt'),'text/plain',raw);$('recovery-result').textContent='Tidligere lager kan ikke læses som JSON. Originaldata er klargjort som tekst.';}
});
$('recovery-legacy-resolve').addEventListener('click',async()=>{
 if(primaryFailure!=='legacy-conflict'||!primaryRecord)return;
 if(!confirm('Har du gemt både den tidligere lagerkopi og en JSON-sikkerhedskopi af den primære logbog? Fortsæt med IndexedDB som primært lager. Du kan bagefter sammenflette den tidligere JSON-kopi.'))return;
 const actual=await primaryStore.read();if(actual?.revision!==primaryRecord.revision||localStorage.getItem(KEY)!==legacyExpected){$('recovery-result').textContent='Data er ændret. Genåbn appen.';return;}
 try{primaryRecord=await primaryStore.replace(primaryRecord.revision,primaryRecord.raw,legacyExpected,id());primaryChannel?.postMessage(primaryRecord.revision);if(!mirrorCommitted(primaryRecord))throw Error('Kopien kunne ikke opdateres.');}catch(error){$('recovery-result').textContent=error.message;return;}
 readLocal(primaryRecord.raw);$('storage-warning').hidden=true;finishRecoveryChoice();renderAll();toast('IndexedDB er aktiv. Sammenflet eventuelt den tidligere JSON-kopi.');
});
$('recovery-repair').addEventListener('click',async()=>{
 if(!recoveryPending||primaryFailure!=='corrupt'||!recoveryRecords.current)return;
 const button=$('recovery-repair'),original=lastStored,candidate=recoveryRecords.current;
 // Do not discard new registrations that were only made in memory.
 if(entries.length||refuels.length||standaloneNotes.length||crewNames.length||boatSpecs||GracePorts.getChanges().length||hiddenRecentDestinations.length){
  $('recovery-result').textContent='Der er registreringer i denne session. Gem dem som JSON-sikkerhedskopi, genåbn appen og prøv gendannelse igen.';return;
 }
 if(!confirm('Gendan logbogen fra den gyldige lokale kopi med '+candidate.count+' sejladser? Den beskadigede original bevares separat på denne enhed. Ventende online-sletninger gendannes ikke.'))return;
 button.disabled=true;
 try{
  const file=recoveryFile(candidate);
  const archived=await recoveryArchive.quarantine(original);
  if(archived.current?.raw!==candidate.raw||!sameStorageRevision())throw Error('Data er ændret under gendannelse. Genåbn appen og kontrollér kopien igen.');
  // The damaged original is committed in IndexedDB before replacement.
  if(storageMode==='indexeddb'){
   primaryRecord=await primaryStore.replace(primaryRecord.revision,file.raw,legacyExpected,id());primaryChannel?.postMessage(primaryRecord.revision);
   if(!mirrorCommitted(primaryRecord))throw Error('Kompatibilitetskopien er ændret. Genåbn appen.');
  }else localStorage.setItem(KEY,file.raw);
  recoveryRecords=archived;
  readLocal(file.raw);
  if(!storageOk)throw Error('Logbogen kunne ikke genåbnes. Originaldata er bevaret.');
  $('storage-warning').hidden=true;$('save-status').hidden=true;$('data-status').textContent='Lokal lagring er aktiv på denne enhed.';
  finishRecoveryChoice();renderAll();retryQuickWeather();scheduleArchiveForecasts();
  $('recovery-result').textContent='Logbogen er gendannet. Den beskadigede original kan hentes separat.';
  toast('Logbogen er gendannet fra lokal kopi.');
 }catch(error){$('recovery-result').textContent='Gendannelse blev afbrudt: '+error.message;}
 finally{button.disabled=false;renderRecoveryStatus();}
});
$('recovery-restore').addEventListener('click',async()=>{
 if(!recoveryPending||!storageOk)return;
 const button=$('recovery-restore'),old=$('import-mode').value;button.disabled=true;
 try{
  const file=recoveryFile(recoveryRecords.current);$('import-mode').value='merge';
  const restored=await importFile(new File([file.raw],file.name,{type:'application/json'}));
  if(restored){finishRecoveryChoice();$('recovery-result').textContent='Lokal kopi sammenflettet. Eksisterende registreringer er bevaret.';}
  else $('recovery-result').textContent='Gendannelse blev ikke gennemført. Se resultatet under Gendan fra sikkerhedskopi.';
 }catch(error){$('recovery-result').textContent=error.message;}
 finally{$('import-mode').value=old;button.disabled=false;}
});
$('recovery-continue').addEventListener('click',()=>{
 if(!recoveryPending||!storageOk)return;
 if(confirm('Vil du fortsætte med logbogen på denne enhed uden at sammenflette den tidligere lokale kopi? Gem gerne kopien som JSON først.'))finishRecoveryChoice();
});
window.addEventListener('storage',event=>{
 if((event.key===KEY||event.key===migrationMarker||event.key===null)&&storageOk&&!sameStorageRevision()){
  warning('Logbogen er ændret i en anden fane. Genåbn appen, før du redigerer. Igangværende ændringer i denne fane kan eksporteres som JSON.');
 }
});
async function renderPersistentStorage(){
 const status=$('persistent-storage-status'),button=$('request-persistent-storage');
 $('storage-mode-status').textContent=storageMode==='indexeddb'?'Primært lager: IndexedDB. Kompatibilitetskopien bevares.':storageMode==='blocked'?'Primært lager kan ikke åbnes. Kun læsning.':'Primært lager: browserens localStorage (IndexedDB kunne ikke klargøres).';
 $('local-storage-size').textContent='Logbogens gemte data: '+fmt(new Blob([lastStored??'']).size/1024,1)+' KiB (uden appfiler).';
 if(!navigator.storage?.persisted){status.textContent='Browseren oplyser ikke, om lokalt lager er beskyttet mod automatisk rydning.';button.hidden=true;return;}
 try{
  const saved=await navigator.storage.persisted();
  status.textContent=saved?'Vedvarende browserlager er aktivt. Det erstatter ikke en sikkerhedskopi.':'Browseren kan automatisk rydde lokale data ved pladsmangel. Enheden kan eventuelt beskytte lageret.';
  button.hidden=saved||!navigator.storage.persist;
 }catch{status.textContent='Browserlagerets beskyttelse kunne ikke kontrolleres.';button.hidden=true;}
}
$('request-persistent-storage').addEventListener('click',async()=>{
 try{await navigator.storage.persist();}catch{}
 await renderPersistentStorage();
});
window.addEventListener('grace:preferences-changed',()=>{if(view==='data')renderLastProjectBackup();if(view==='boat')renderMaintenance();});
function renderData(){ if($('trip-revision-details').open)renderTripRevisionList();renderBackupReminder();renderLastProjectBackup();renderRecoveryStatus();void renderPersistentStorage();$('backup-count').textContent=entries.length+' '+(entries.length===1?'registreret sejlads':'registrerede sejladser')+' · '+standaloneNotes.length+' selvstændige notater · '+crewNames.length+' gemte navne · '+GracePorts.getChanges().length+' tilpassede havne · '+refuels.length+' selvstændige optankninger.';$('csv-btn').disabled=!entries.length;$('refuel-export').disabled=!refuels.length&&!entries.some(trip=>trip.fuelAdded>0);if(storageOk)$('data-status').textContent='Lokal lagring er aktiv på denne enhed.'; }

let pendingPortField=null;
let portSelected=null,portPicking=false,portView={lat:55.8,lon:11.85,zoom:1},portPins=[];
let portRecordsLimit=40;

$('port-show-list').addEventListener('click',()=>stage4PortPane('list'));
$('port-show-map').addEventListener('click',()=>stage4PortPane('map'));
$('port-edit-selected').addEventListener('click',()=>stage4ShowPortEditor());

const regionAreas={
 'Fyn':['assens','svendborg','middelfart','kerteminde','nordfyns','faaborg midtfyn','odense','nyborg','fyn'],
 'Sjælland':['koebenhavn','holbaek','halsnaes','helsingoer','odsherred','frederikssund','lejre','roskilde','kalundborg','slagelse','naestved','koege','stevns','greve','fredensborg','gentofte','rungsted','hoersholm','rudersdal','broendby','dragoer','taarnby','hvidovre','vordingborg','sjaelland','faxe','ringsted','soroe','solroed','ishoej','hilleroed','gribskov','alleroed'],
 'Jylland':['aabenraa','aalborg','aarhus','bronderslev','broenderslev','fredericia','frederikshavn','haderslev','hedensted','hjoerring','horsens','holstebro','kolding','lemvig','mariagerfjord','morsoe','norddjurs','odder','randers','ringkoebing skjern','skive','struer','syddjurs','soenderborg','thisted','toender','vejle','vesthimmerland','viborg','esbjerg','jylland','herning','silkeborg','favrskov','rebild','jammerbugt','laesoe','vejen','billund','varde','ikast brande'],
 'Lolland':['lolland'],'Falster':['falster'],'Møn':['moen'],'Bornholm':['bornholm'],'Langeland':['langeland'],'Ærø':['aeroe'],'Samsø':['samsoe']
};
const regionNames=Object.keys(regionAreas);

const placeTypeLabels={unknown:['Ikke angivet','Not specified'],harbour:['Havn / marina','Harbour / marina'],anchorage:['Ankerplads','Anchorage'],waypoint:['Passage / waypoint','Waypoint / passage'],other:['Andet sted','Other place']};

const registryCoordinateFields=['lat','lon'].flatMap(axis=>['deg','min','frac'].map(part=>({axis,part,input:$('port-'+axis+'-'+part)})));
registryCoordinateFields.forEach(({axis,part,input},index)=>{
 input.addEventListener('input',event=>{
  updateRegistryDmm(axis);
  if(event?.isComposing||event?.inputType&&event.inputType!=='insertText'||document.activeElement!==input)return;
  if(input.selectionEnd!==null&&input.selectionEnd!==undefined&&input.selectionEnd!==input.value.length)return;
  const complete=part==='frac'?/^\d{3}$/.test(input.value):/^\d{2}$/.test(input.value);
  if(!complete||part==='min'&&Number(input.value)>=60)return;
  const next=registryCoordinateFields[index+1]?.input??$('port-save');
  if(!next.disabled&&!next.hidden)next.focus();
 });
});

const registryDecimalFields=['lat','lon'].map(axis=>({axis,input:$('port-'+axis+'-decimal')}));
for(const {axis,input} of registryDecimalFields){
 input.addEventListener('input',()=>{
  const text=input.value.trim();
  $('port-edit-'+axis).value=/^\d{1,2}(?:[.,]\d+)?$/.test(text)?text.replace(',','.'):'';
  drawPortMap();
 });
}

$('port-coordinate-switch').addEventListener('click',()=>{
 const decimalMode=$('port-dmm-fields').hidden;
 const activeFields=decimalMode?registryDecimalFields:registryCoordinateFields;
 const incomplete=activeFields.find(({axis,input})=>input.value.trim()&&!$('port-edit-'+axis).value);
 if(incomplete){portError('Ret eller ryd den ufuldstændige koordinat inden formatskift.');incomplete.input.focus();return;}
 const position={};
 for(const axis of ['lat','lon']){
  const value=$('port-edit-'+axis).value;
  if(value)position[axis]=Number(value.replace(',','.'));
 }
 setRegistryCoordinates(position);
 setRegistryCoordinateFormat(decimalMode?'dmm':'dd');
 portError('');
});
const portTiles=new Map();
let detailedPortMap=false,portTileFrame=0;
// Map-only GPS session: no storage, no network transmission and no location
// requests while the map is not the active, visible view. The browser
// controls permission. Do not pan or zoom automatically on refresh.
let portGpsActive=false,portGpsFix=null,portGpsTimer=null,portGpsExpiry=null,portGpsRequest=0,portGpsPending=false,portGpsCenter=false,portGpsError='',portGpsOfferCreate=false;

const mercatorY=lat=>(1-Math.asinh(Math.tan(Math.max(-85,Math.min(85,lat))*Math.PI/180))/Math.PI)/2;

const portStationSources={metObs:'Vejrobservationer',climateData:'Klimadata',oceanObs:'Havobservationer'};
const portStationSnapshot={"metObs":[{"lat":55.4749,"lon":10.3305,"id":"05408","name":"H. C. Andersen Airport","active":false},{"lat":56.4702,"lon":8.1257,"id":"24025","name":"FJALTRING","active":false},{"lat":55.4709,"lon":10.3188,"id":"05408","name":"H. C. Andersen Airport","active":true},{"lat":55.0977,"lon":10.1025,"id":"05435","name":"Bøjden","active":false},{"lat":55.0978,"lon":10.1009,"id":"05435","name":"Bøjden","active":true},{"lat":55.0741,"lon":10.4211,"id":"05440","name":"Ulbølle","active":false},{"lat":55.0721,"lon":10.4249,"id":"05440","name":"Ulbølle","active":true},{"lat":55.8764,"lon":12.4121,"id":"06188","name":"Sjælsmark","active":true},{"lat":55.0677,"lon":14.7494,"id":"06190","name":"Bornholms Lufthavn","active":true},{"lat":55.3218,"lon":15.1875,"id":"06191","name":"Christiansø Fyr","active":false},{"lat":56.4702,"lon":8.1262,"id":"24025","name":"FJALTRING","active":false},{"lat":56.6553,"lon":8.5476,"id":"24043","name":"Semb","active":true},{"lat":56.5499,"lon":8.3037,"id":"24056","name":"Lemvig","active":false},{"lat":56.5485,"lon":8.278,"id":"24056","name":"Lemvig","active":false},{"lat":56.55,"lon":8.2783,"id":"24056","name":"Lemvig","active":true},{"lat":56.423,"lon":8.6649,"id":"24097","name":"SØNDER HJERM","active":false},{"lat":56.4359,"lon":8.6828,"id":"24097","name":"KVIUM","active":false},{"lat":56.3534,"lon":8.6201,"id":"24102","name":"Holstebro","active":true},{"lat":56.4561,"lon":8.4116,"id":"24110","name":"FRUERHØJ","active":false},{"lat":56.2744,"lon":8.2903,"id":"24140","name":"STABY","active":false},{"lat":56.2712,"lon":8.3129,"id":"24140","name":"STABY","active":false},{"lat":56.2663,"lon":8.2454,"id":"24140","name":"STABY","active":false},{"lat":56.2656,"lon":8.2476,"id":"24140","name":"STABY","active":false},{"lat":56.2662,"lon":8.2434,"id":"24140","name":"STABY","active":false},{"lat":56.2592,"lon":8.239,"id":"24140","name":"STABY","active":false},{"lat":56.2604,"lon":8.1659,"id":"24142","name":"Øby","active":true},{"lat":56.184,"lon":8.4863,"id":"24171","name":"Grønbjerg","active":true},{"lat":56.2356,"lon":8.8727,"id":"24200","name":"ØRRE","active":false},{"lat":56.235,"lon":8.8724,"id":"24200","name":"ØRRE","active":false},{"lat":56.2355,"lon":8.8721,"id":"24200","name":"ØRRE","active":false},{"lat":56.236,"lon":8.8729,"id":"24200","name":"ØRRE","active":false},{"lat":56.2348,"lon":8.8737,"id":"24200","name":"ØRRE","active":false},{"lat":56.1406,"lon":9.2872,"id":"24270","name":"BODHOLT","active":false},{"lat":56.1407,"lon":9.2676,"id":"24270","name":"BODHOLT","active":false},{"lat":54.7567,"lon":10.7094,"id":"05450","name":"Søndenbro","active":true},{"lat":54.9463,"lon":10.7234,"id":"05455","name":"Rudkøbing","active":true},{"lat":56.1407,"lon":9.2674,"id":"24270","name":"BODHOLT","active":false},{"lat":56.1408,"lon":9.267,"id":"24270","name":"BODHOLT","active":false},{"lat":56.0506,"lon":8.1044,"id":"24340","name":"NØRRE LYNGVIG FYR","active":false},{"lat":55.3041,"lon":10.7279,"id":"05469","name":"Rosilde","active":false},{"lat":55.3041,"lon":10.728,"id":"05469","name":"Rosilde","active":false},{"lat":56.0494,"lon":8.1041,"id":"24340","name":"NØRRE LYNGVIG FYR","active":false},{"lat":56.0506,"lon":8.1045,"id":"24340","name":"NØRRE LYNGVIG FYR","active":false},{"lat":55.3474,"lon":10.7618,"id":"05469","name":"Rosilde","active":false},{"lat":55.3474,"lon":10.7618,"id":"05469","name":"Juelsberg","active":false},{"lat":57.5705,"lon":10.1074,"id":"05005","name":"Uggerby","active":true},{"lat":57.4185,"lon":9.7607,"id":"05009","name":"Nørre Lyngby N","active":false},{"lat":57.4219,"lon":9.7612,"id":"05009","name":"Nørre Lyngby N","active":true},{"lat":57.4029,"lon":10.2704,"id":"05015","name":"Lendum","active":true},{"lat":57.2746,"lon":11.0292,"id":"05031","name":"Byrum","active":true},{"lat":57.2215,"lon":10.471,"id":"05035","name":"Voerså Hede","active":true},{"lat":56.9564,"lon":10.2232,"id":"05042","name":"Møllegård Huse","active":true},{"lat":56.8136,"lon":9.8247,"id":"05065","name":"Mørkeskov","active":false},{"lat":56.814,"lon":9.8245,"id":"05065","name":"Mørkeskov","active":true},{"lat":56.7157,"lon":10.1644,"id":"05070","name":"Havnø","active":true},{"lat":56.6646,"lon":9.7204,"id":"05075","name":"Hørby","active":false},{"lat":56.6509,"lon":9.7012,"id":"05075","name":"Hannerup","active":true},{"lat":56.879,"lon":9.4041,"id":"05081","name":"Gatten","active":true},{"lat":57.0143,"lon":9.2889,"id":"05085","name":"Aggersund","active":false},{"lat":57.0143,"lon":9.2877,"id":"05085","name":"Aggersund","active":true},{"lat":57.1518,"lon":8.9649,"id":"05089","name":"Lild Strand","active":true},{"lat":56.9514,"lon":8.3774,"id":"05095","name":"Nørre Vorupør","active":false},{"lat":56.951,"lon":8.3769,"id":"05095","name":"Nørre Vorupør","active":true},{"lat":56.8334,"lon":8.7296,"id":"05105","name":"Erslev","active":true},{"lat":56.7637,"lon":9.0945,"id":"05109","name":"Junget","active":true},{"lat":56.2763,"lon":9.6213,"id":"05135","name":"Grønbæk","active":false},{"lat":56.2761,"lon":9.6256,"id":"05135","name":"Grønbæk","active":true},{"lat":56.5665,"lon":10.1004,"id":"05140","name":"Hald","active":true},{"lat":56.5062,"lon":10.4403,"id":"05150","name":"Hevringholm","active":true},{"lat":56.1103,"lon":10.5466,"id":"05160","name":"Sibirien","active":true},{"lat":55.8322,"lon":10.6185,"id":"05165","name":"Tranebjerg Øst","active":false},{"lat":55.9126,"lon":10.2535,"id":"05169","name":"Hov","active":false},{"lat":55.9117,"lon":10.2565,"id":"05169","name":"Hov","active":false},{"lat":55.9115,"lon":10.253,"id":"05169","name":"Hov","active":true},{"lat":57.5859,"lon":10.3494,"id":"20020","name":"GÅRDBOGÅRD","active":false},{"lat":56.1496,"lon":9.7877,"id":"05185","name":"Flensted","active":false},{"lat":56.1496,"lon":9.7875,"id":"05185","name":"Flensted","active":false},{"lat":56.0761,"lon":9.3298,"id":"05199","name":"Gludsted Plantage Nv","active":false},{"lat":55.9603,"lon":9.3768,"id":"05202","name":"Nørre Snede","active":true},{"lat":55.961,"lon":9.7022,"id":"05205","name":"Vestbirk","active":true},{"lat":55.7102,"lon":9.9962,"id":"05220","name":"Juelsminde","active":true},{"lat":55.8314,"lon":9.5533,"id":"05225","name":"Hesselballe","active":false},{"lat":55.8311,"lon":9.5531,"id":"05225","name":"Hesselballe","active":true},{"lat":55.8528,"lon":9.0163,"id":"05269","name":"Blåhøj Kirkeby","active":false},{"lat":55.8528,"lon":9.0162,"id":"05269","name":"Blåhøj Kirkeby","active":false},{"lat":55.848,"lon":9.0164,"id":"05269","name":"Blåhøj Kirkeby","active":true},{"lat":55.9654,"lon":9.1168,"id":"05272","name":"Brande","active":true},{"lat":56.0372,"lon":9.1594,"id":"05276","name":"Voulund Testfelt P","active":false},{"lat":56.0626,"lon":8.9854,"id":"05277","name":"Høgild","active":true},{"lat":56.6489,"lon":8.5246,"id":"05290","name":"Hvidbjerg","active":false},{"lat":56.6553,"lon":8.5476,"id":"05290","name":"Semb","active":true},{"lat":56.5032,"lon":8.1465,"id":"05296","name":"Trans","active":true},{"lat":56.481,"lon":8.5653,"id":"05298","name":"Struer","active":true},{"lat":56.2604,"lon":8.1659,"id":"05300","name":"Øby","active":false},{"lat":56.2601,"lon":8.1653,"id":"05300","name":"Øby","active":true},{"lat":56.1828,"lon":8.4716,"id":"05305","name":"Grønbjerg","active":false},{"lat":56.0048,"lon":8.4971,"id":"24355","name":"HANNING","active":false},{"lat":56.1826,"lon":8.4712,"id":"05305","name":"Grønbjerg","active":false},{"lat":56.1789,"lon":8.4795,"id":"05305","name":"Grønbjerg","active":false},{"lat":56.1837,"lon":8.4871,"id":"05305","name":"Grønbjerg","active":true},{"lat":55.7246,"lon":8.6933,"id":"05320","name":"Skovlund","active":false},{"lat":55.7247,"lon":8.6933,"id":"05320","name":"Skovlund","active":false},{"lat":55.7246,"lon":8.6932,"id":"05320","name":"Skovlund","active":true},{"lat":55.7199,"lon":8.3425,"id":"05329","name":"Outrup","active":false},{"lat":55.723,"lon":8.3327,"id":"05329","name":"Outrup","active":true},{"lat":55.4929,"lon":8.9036,"id":"05343","name":"Holsted","active":true},{"lat":55.3286,"lon":8.7433,"id":"05345","name":"Ribe Renseanlæg","active":false},{"lat":55.329,"lon":8.7436,"id":"05345","name":"Ribe Renseanlæg","active":true},{"lat":55.0561,"lon":8.8326,"id":"05350","name":"Bredebro","active":false},{"lat":55.0562,"lon":8.8327,"id":"05350","name":"Bredebro","active":true},{"lat":54.9872,"lon":8.6652,"id":"05355","name":"Emmerlev Klev","active":true},{"lat":54.9377,"lon":9.4092,"id":"05365","name":"Kliplev","active":false},{"lat":56.0073,"lon":8.483,"id":"24355","name":"HANNING","active":false},{"lat":56.0082,"lon":8.4833,"id":"24355","name":"HANNING","active":false},{"lat":56.0078,"lon":8.4834,"id":"24355","name":"HANNING","active":false},{"lat":56.0068,"lon":8.4851,"id":"24355","name":"HANNING","active":false},{"lat":55.9571,"lon":8.6196,"id":"24380","name":"Borris","active":false},{"lat":55.9126,"lon":8.5112,"id":"24380","name":"Tarm","active":false},{"lat":55.9114,"lon":8.511,"id":"24380","name":"Tarm","active":true},{"lat":56.0636,"lon":9.149,"id":"24427","name":"KØLKÆR ØST","active":false},{"lat":56.0627,"lon":8.9855,"id":"24430","name":"Høgild","active":true},{"lat":55.9171,"lon":8.9262,"id":"24485","name":"DØVLING","active":false},{"lat":55.9174,"lon":8.9261,"id":"24485","name":"DØVLING","active":false},{"lat":55.9169,"lon":8.9339,"id":"24485","name":"DØVLING","active":false},{"lat":55.8527,"lon":9.0162,"id":"24490","name":"Blåhøj Kirkeby","active":false},{"lat":55.848,"lon":9.0164,"id":"24490","name":"Blåhøj Kirkeby","active":true},{"lat":55.723,"lon":8.3327,"id":"25045","name":"Outrup","active":false},{"lat":55.7228,"lon":8.3443,"id":"25045","name":"Outrup","active":true},{"lat":55.7272,"lon":8.2407,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.7265,"lon":8.2365,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.7263,"lon":8.2362,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.7296,"lon":8.2452,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.7278,"lon":8.2453,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.7283,"lon":8.2457,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.728,"lon":8.2447,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.6032,"lon":8.797,"id":"25104","name":"Agerbæk","active":true},{"lat":55.5122,"lon":8.3161,"id":"25135","name":"LANGLI","active":false},{"lat":55.4415,"lon":8.3989,"id":"25140","name":"NORDBY","active":false},{"lat":55.4451,"lon":8.401,"id":"25140","name":"NORDBY","active":false},{"lat":55.4412,"lon":8.3987,"id":"25140","name":"NORDBY","active":false},{"lat":55.4473,"lon":8.4007,"id":"25140","name":"NORDBY","active":false},{"lat":55.4443,"lon":8.3989,"id":"25140","name":"NORDBY","active":false},{"lat":55.446,"lon":8.4043,"id":"25140","name":"NORDBY","active":false},{"lat":55.4498,"lon":8.4032,"id":"25140","name":"NORDBY","active":false},{"lat":55.4407,"lon":8.3946,"id":"25140","name":"NORDBY","active":false},{"lat":55.4409,"lon":8.3943,"id":"25140","name":"NORDBY","active":false},{"lat":55.4494,"lon":8.4039,"id":"25140","name":"NORDBY","active":false},{"lat":55.4484,"lon":8.3999,"id":"25140","name":"NORDBY","active":false},{"lat":55.4483,"lon":8.4003,"id":"25140","name":"NORDBY","active":false},{"lat":55.4484,"lon":8.4,"id":"25140","name":"NORDBY","active":false},{"lat":55.5213,"lon":8.5231,"id":"25161","name":"Oksvang Andrup","active":true},{"lat":55.6064,"lon":8.5955,"id":"25185","name":"VESTERVANG","active":false},{"lat":55.5868,"lon":8.5942,"id":"25185","name":"ROUSTHØJE","active":false},{"lat":55.5852,"lon":8.5855,"id":"25185","name":"ROUSTHØJE","active":false},{"lat":55.5847,"lon":8.5852,"id":"25185","name":"ROUSTHØJE","active":false},{"lat":55.5843,"lon":8.5862,"id":"25185","name":"ROUSTHØJE","active":false},{"lat":55.698,"lon":8.5555,"id":"25192","name":"FIRHØJE","active":false},{"lat":55.6879,"lon":9.001,"id":"25235","name":"HEJNSVIG","active":false},{"lat":55.471,"lon":9.0906,"id":"25270","name":"Askov","active":true},{"lat":55.3286,"lon":8.7433,"id":"25339","name":"Ribe Renseanlæg","active":true},{"lat":55.2607,"lon":8.7728,"id":"25355","name":"LUNDSMARK","active":false},{"lat":55.3201,"lon":9.6398,"id":"26075","name":"KNUD LYNG","active":false},{"lat":55.3205,"lon":9.6392,"id":"26075","name":"KNUD LYNG","active":false},{"lat":55.2558,"lon":9.6644,"id":"26080","name":"HAJSTRUP","active":false},{"lat":54.9316,"lon":9.4116,"id":"05365","name":"Kliplev","active":true},{"lat":55.0646,"lon":9.6811,"id":"05375","name":"Nørreløkke","active":false},{"lat":55.0646,"lon":9.68,"id":"05375","name":"Nørreløkke","active":true},{"lat":55.147,"lon":9.2058,"id":"05381","name":"Rangstrup","active":false},{"lat":55.147,"lon":9.2057,"id":"05381","name":"Rangstrup","active":true},{"lat":55.2217,"lon":9.292,"id":"05384","name":"Vojens Airport","active":true},{"lat":55.2555,"lon":9.6684,"id":"05395","name":"Hajstrup","active":true},{"lat":55.4927,"lon":9.8949,"id":"05400","name":"Båring","active":false},{"lat":55.4935,"lon":9.8953,"id":"05400","name":"Båring","active":true},{"lat":55.5815,"lon":10.393,"id":"05406","name":"Tørresø","active":true},{"lat":55.3474,"lon":10.7618,"id":"05469","name":"Regstrup","active":true},{"lat":55.4069,"lon":11.8623,"id":"05499","name":"Mulstrup","active":false},{"lat":55.4069,"lon":11.8621,"id":"05499","name":"Mulstrup","active":false},{"lat":55.4026,"lon":11.8648,"id":"05499","name":"Mulstrup","active":true},{"lat":55.5633,"lon":11.709,"id":"05505","name":"Tåstrup Huse","active":false},{"lat":55.5633,"lon":11.709,"id":"05505","name":"Store Merløse","active":false},{"lat":55.5506,"lon":11.7039,"id":"05505","name":"Store Merløse","active":true},{"lat":55.5271,"lon":11.238,"id":"05510","name":"Rye","active":false},{"lat":55.5266,"lon":11.2383,"id":"05510","name":"Rye","active":false},{"lat":55.5183,"lon":11.2329,"id":"05510","name":"Rye","active":false},{"lat":55.2556,"lon":9.6681,"id":"26080","name":"HAJSTRUP","active":false},{"lat":55.2555,"lon":9.6684,"id":"26080","name":"HAJSTRUP","active":false},{"lat":55.2324,"lon":9.1234,"id":"26120","name":"ÅBØL","active":false},{"lat":55.5184,"lon":11.2328,"id":"05510","name":"Rye","active":true},{"lat":55.7521,"lon":11.3309,"id":"05529","name":"Havnsø","active":false},{"lat":55.7489,"lon":11.3374,"id":"05529","name":"Havnsø","active":true},{"lat":55.6366,"lon":11.4942,"id":"05537","name":"Mørkøv Syd","active":true},{"lat":55.8689,"lon":11.6053,"id":"05545","name":"Kollekolle","active":false},{"lat":55.8687,"lon":11.6064,"id":"05545","name":"Kollekolle","active":false},{"lat":55.8601,"lon":11.6284,"id":"05545","name":"Kollekolle","active":true},{"lat":56.0428,"lon":12.292,"id":"05575","name":"Græsted","active":false},{"lat":56.0429,"lon":12.2918,"id":"05575","name":"Græsted","active":true},{"lat":55.6878,"lon":12.5742,"id":"05735","name":"Botanisk Have","active":false},{"lat":55.6877,"lon":12.5739,"id":"05735","name":"Botanisk Have","active":false},{"lat":55.6858,"lon":12.5768,"id":"05735","name":"Livgardens Kaserne","active":false},{"lat":55.6866,"lon":12.5755,"id":"05735","name":"Botanisk Have","active":true},{"lat":55.2932,"lon":12.4223,"id":"05880","name":"Møllebjerggård","active":false},{"lat":55.2931,"lon":12.4218,"id":"05880","name":"Møllebjerggård","active":true},{"lat":55.2075,"lon":12.098,"id":"05889","name":"Orup","active":false},{"lat":55.2076,"lon":12.0981,"id":"05889","name":"Orup","active":true},{"lat":55.0983,"lon":11.8285,"id":"05935","name":"Køng","active":false},{"lat":55.0987,"lon":11.8285,"id":"05935","name":"Køng","active":true},{"lat":54.9798,"lon":11.5336,"id":"05945","name":"Nørreby","active":false},{"lat":54.98,"lon":11.5336,"id":"05945","name":"Nørreby","active":true},{"lat":54.826,"lon":11.1541,"id":"05960","name":"Nakskov","active":false},{"lat":54.8238,"lon":11.1539,"id":"05960","name":"Nakskov","active":false},{"lat":54.6573,"lon":11.3515,"id":"05970","name":"Rødbyhavn","active":true},{"lat":54.7793,"lon":11.931,"id":"05981","name":"Bjørup","active":false},{"lat":54.7793,"lon":11.9312,"id":"05981","name":"Bjørup","active":true},{"lat":54.9922,"lon":12.4538,"id":"05986","name":"Ny Borre","active":false},{"lat":54.9923,"lon":12.4537,"id":"05986","name":"Ny Borre","active":false},{"lat":54.9963,"lon":12.444,"id":"05986","name":"Borre","active":false},{"lat":54.96,"lon":12.24,"id":"05986","name":"Neble","active":true},{"lat":55.163,"lon":14.9683,"id":"05994","name":"Østerlars","active":true},{"lat":56.93,"lon":8.6412,"id":"06019","name":"Silstrup","active":true},{"lat":57.1125,"lon":8.5991,"id":"06021","name":"HANSTHOLM FYR","active":false},{"lat":57.122,"lon":8.5949,"id":"06021","name":"Hanstholm","active":false},{"lat":57.1248,"lon":8.6023,"id":"06021","name":"Hanstholm","active":true},{"lat":57.0482,"lon":10.0521,"id":"06029","name":"Grønlandshavnen","active":true},{"lat":57.0963,"lon":9.8505,"id":"06030","name":"Flyvestation Ålborg","active":true},{"lat":57.1852,"lon":9.9527,"id":"06031","name":"TYLSTRUP II","active":false},{"lat":57.1852,"lon":9.9527,"id":"06031","name":"TYLSTRUP","active":false},{"lat":57.1852,"lon":9.9527,"id":"06031","name":"Tylstrup","active":true},{"lat":57.3828,"lon":10.3349,"id":"06032","name":"Stenhøj","active":true},{"lat":57.5845,"lon":9.9421,"id":"06033","name":"HIRTSHALS FYR","active":false},{"lat":57.5955,"lon":9.958,"id":"06033","name":"Hirtshals","active":true},{"lat":57.5044,"lon":10.2227,"id":"06034","name":"Sindal Flyveplads","active":false},{"lat":57.5044,"lon":10.2227,"id":"06034","name":"Sindal Lufthavn","active":true},{"lat":57.5044,"lon":10.2228,"id":"06034","name":"Sindal Lufthavn","active":false},{"lat":57.2964,"lon":10.9229,"id":"06038","name":"Vesterø Havn","active":true},{"lat":56.1618,"lon":9.9033,"id":"06039","name":"Galten","active":true},{"lat":57.5834,"lon":10.3473,"id":"20020","name":"GÅRDBOGÅRD","active":false},{"lat":57.7363,"lon":10.6318,"id":"06041","name":"Skagen Fyr","active":false},{"lat":57.7364,"lon":10.6316,"id":"06041","name":"Skagen Fyr","active":true},{"lat":57.4361,"lon":10.549,"id":"06042","name":"Frederikshavn","active":true},{"lat":57.4064,"lon":10.5157,"id":"06043","name":"Frederikshavn","active":false},{"lat":57.2189,"lon":10.6723,"id":"06044","name":"LÆSØ RENDE FYR","active":false},{"lat":56.9902,"lon":10.3089,"id":"06044","name":"Hals","active":true},{"lat":56.7141,"lon":10.1169,"id":"06048","name":"HADSUNDBROEN","active":false},{"lat":57.6053,"lon":10.3553,"id":"20020","name":"KYLLESBÆK","active":false},{"lat":57.5728,"lon":10.3337,"id":"20020","name":"NØRRE-SØRIG","active":false},{"lat":56.5604,"lon":10.0929,"id":"06049","name":"Hald Vest","active":true},{"lat":56.7637,"lon":8.3207,"id":"06051","name":"Vestervig","active":false},{"lat":56.7687,"lon":8.3214,"id":"06051","name":"Vestervig","active":true},{"lat":56.705,"lon":8.2206,"id":"06052","name":"Thyborøn","active":false},{"lat":56.7004,"lon":8.2215,"id":"06052","name":"Thyborøn","active":false},{"lat":56.7068,"lon":8.215,"id":"06052","name":"Thyborøn","active":true},{"lat":57.5739,"lon":10.3409,"id":"20020","name":"NØRRE-SØRIG","active":false},{"lat":56.3717,"lon":8.1206,"id":"06055","name":"Torsminde","active":true},{"lat":56.383,"lon":8.6705,"id":"06056","name":"Mejrup","active":true},{"lat":56.0005,"lon":8.1293,"id":"06058","name":"Hvide Sande","active":false},{"lat":56.0072,"lon":8.1413,"id":"06058","name":"Hvide Sande","active":true},{"lat":56.2935,"lon":9.1138,"id":"06060","name":"Flyvestation Karup","active":false},{"lat":56.2934,"lon":9.1139,"id":"06060","name":"Flyvestation Karup","active":true},{"lat":56.5536,"lon":9.1648,"id":"06062","name":"SKIVE LUFTHAVN","active":false},{"lat":56.891,"lon":9.1654,"id":"06063","name":"Rønbjerg Huse Havn","active":true},{"lat":56.6928,"lon":9.482,"id":"06065","name":"Ålestrup","active":false},{"lat":56.6932,"lon":9.4968,"id":"06065","name":"Ålestrup","active":false},{"lat":57.5686,"lon":10.3245,"id":"20020","name":"NØRRE-SØRIG","active":false},{"lat":56.7558,"lon":9.5067,"id":"06065","name":"Års Syd","active":true},{"lat":55.9912,"lon":8.3538,"id":"06066","name":"Stauning Lufthavn","active":true},{"lat":56.0939,"lon":9.1811,"id":"06068","name":"Isenvad","active":true},{"lat":57.565,"lon":10.3458,"id":"20020","name":"NØRRE SØRIG","active":false},{"lat":57.5722,"lon":10.3452,"id":"20020","name":"NØRRE SØRIG","active":false},{"lat":56.4931,"lon":9.5709,"id":"06069","name":"Foulum","active":true},{"lat":56.3083,"lon":10.6254,"id":"06070","name":"Århus Lufthavn","active":true},{"lat":55.2981,"lon":14.7726,"id":"06193","name":"Hammer Odde Fyr","active":false},{"lat":56.4435,"lon":10.9574,"id":"06071","name":"Fornæs Fyr","active":false},{"lat":56.3027,"lon":10.1272,"id":"06072","name":"Ødum","active":true},{"lat":56.0954,"lon":10.5134,"id":"06073","name":"Sletterhage Fyr","active":false},{"lat":56.0955,"lon":10.5135,"id":"06073","name":"Sletterhage Fyr","active":true},{"lat":57.5728,"lon":10.3446,"id":"20020","name":"NØRRE SØRIG","active":false},{"lat":57.5653,"lon":10.3459,"id":"20020","name":"NØRRE SØRIG","active":false},{"lat":56.1945,"lon":10.1703,"id":"06074","name":"Kirstinesminde Flyveplads","active":false},{"lat":56.0803,"lon":10.1353,"id":"06074","name":"Århus Syd","active":false},{"lat":56.736,"lon":11.6511,"id":"06079","name":"Anholt Fyr","active":false},{"lat":57.5705,"lon":10.1073,"id":"20030","name":"Uggerby","active":true},{"lat":56.7034,"lon":11.547,"id":"06079","name":"Anholt By","active":false},{"lat":56.7011,"lon":11.5436,"id":"06079","name":"Anholt By","active":false},{"lat":56.7169,"lon":11.5098,"id":"06079","name":"Anholt Havn","active":true},{"lat":55.5281,"lon":8.5626,"id":"06080","name":"Esbjerg Lufthavn","active":false},{"lat":57.5845,"lon":9.9422,"id":"20050","name":"HIRTSHALS FYR","active":false},{"lat":57.5735,"lon":9.9658,"id":"20050","name":"HIRTSHALS","active":false},{"lat":55.5281,"lon":8.5627,"id":"06080","name":"Esbjerg Lufthavn","active":true},{"lat":55.5576,"lon":8.083,"id":"06081","name":"Blåvandshuk Fyr","active":false},{"lat":55.5575,"lon":8.0828,"id":"06081","name":"Blåvandshuk Fyr","active":true},{"lat":55.9591,"lon":8.6242,"id":"06082","name":"Borris","active":true},{"lat":57.4185,"lon":9.7608,"id":"20055","name":"Nørre Lyngby N","active":true},{"lat":57.381,"lon":10.0095,"id":"20059","name":"GULDAGER","active":false},{"lat":55.4483,"lon":8.4003,"id":"06088","name":"Nordby","active":false},{"lat":55.4484,"lon":8.4,"id":"06088","name":"Nordby","active":false},{"lat":55.4426,"lon":8.3869,"id":"06088","name":"Nordby","active":true},{"lat":55.4956,"lon":8.398,"id":"06089","name":"Sædenstrand Fyr","active":false},{"lat":55.2908,"lon":8.6551,"id":"06093","name":"Vester Vedsted","active":false},{"lat":55.1908,"lon":8.56,"id":"06096","name":"Rømø/Juvre","active":false},{"lat":55.1904,"lon":8.5599,"id":"06096","name":"Rømø/Juvre","active":true},{"lat":55.868,"lon":9.7872,"id":"06102","name":"HORSENS/BYGHOLM","active":false},{"lat":55.8583,"lon":9.7985,"id":"06102","name":"Bygholm Landbrugsskole","active":true},{"lat":55.7379,"lon":9.1674,"id":"06104","name":"Billund Lufthavn","active":true},{"lat":55.2331,"lon":9.1248,"id":"26120","name":"ÅBØL","active":false},{"lat":55.2321,"lon":9.1215,"id":"26120","name":"ÅBØL","active":false},{"lat":55.2289,"lon":9.1377,"id":"26120","name":"ÅBØL","active":false},{"lat":55.7383,"lon":9.1744,"id":"06104","name":"Billund Lufthavn","active":false},{"lat":55.4376,"lon":9.3338,"id":"06108","name":"Kolding Lufthavn","active":true},{"lat":55.4715,"lon":9.1124,"id":"06109","name":"ASKOV II","active":false},{"lat":55.298,"lon":14.7738,"id":"06193","name":"Hammer Odde Fyr","active":false},{"lat":55.4715,"lon":9.1124,"id":"06109","name":"ASKOV","active":false},{"lat":55.4715,"lon":9.1124,"id":"06109","name":"Askov","active":true},{"lat":55.2251,"lon":9.2634,"id":"06110","name":"Flyvestation Skrydstrup","active":false},{"lat":55.2252,"lon":9.2634,"id":"06110","name":"Flyvestation Skrydstrup","active":true},{"lat":55.2976,"lon":9.7994,"id":"06111","name":"Bågø Fyr","active":false},{"lat":54.8987,"lon":9.123,"id":"06116","name":"Store Jyndevad","active":false},{"lat":54.8986,"lon":9.1229,"id":"06116","name":"Store Jyndevad","active":false},{"lat":54.8978,"lon":9.1282,"id":"06116","name":"Store Jyndevad","active":false},{"lat":54.8977,"lon":9.1284,"id":"06116","name":"Store Jyndevad","active":true},{"lat":57.3803,"lon":10.002,"id":"20059","name":"GULDAGER","active":false},{"lat":54.9616,"lon":9.793,"id":"06118","name":"Sønderborg Lufthavn","active":true},{"lat":54.8529,"lon":9.988,"id":"06119","name":"Kegnæs Fyr","active":false},{"lat":54.8528,"lon":9.988,"id":"06119","name":"Kegnæs Fyr","active":false},{"lat":54.8527,"lon":9.9881,"id":"06119","name":"Kegnæs Fyr","active":true},{"lat":57.4606,"lon":9.9854,"id":"20060","name":"HJØRRING","active":false},{"lat":55.4735,"lon":10.3297,"id":"06120","name":"Odense Lufthavn","active":false},{"lat":55.4749,"lon":10.3305,"id":"06120","name":"Odense Lufthavn","active":false},{"lat":55.4748,"lon":10.3304,"id":"06120","name":"H. C. Andersen Airport","active":false},{"lat":55.4749,"lon":10.3305,"id":"06120","name":"H. C. Andersen Airport","active":true},{"lat":55.3106,"lon":9.8928,"id":"06123","name":"Tvingsbjerg Fyr","active":false},{"lat":55.2444,"lon":9.8882,"id":"06123","name":"Assens/Torø","active":true},{"lat":57.4608,"lon":9.9857,"id":"20060","name":"HJØRRING","active":false},{"lat":55.0142,"lon":10.5686,"id":"06124","name":"Sydfyns Flyveplads","active":false},{"lat":55.0144,"lon":10.5693,"id":"06124","name":"Sydfyns Flyveplads","active":false},{"lat":55.0144,"lon":10.5693,"id":"06124","name":"Elvira Madigan Airport","active":true},{"lat":55.3088,"lon":10.4398,"id":"06126","name":"Årslev","active":true},{"lat":55.8469,"lon":10.596,"id":"06132","name":"TRANEBJERG","active":false},{"lat":55.8475,"lon":10.5967,"id":"06132","name":"TRANEBJERG","active":false},{"lat":55.8315,"lon":10.6217,"id":"06132","name":"Tranebjerg Øst","active":false},{"lat":55.811,"lon":10.5839,"id":"06134","name":"Tranebjerg Syd","active":true},{"lat":55.3224,"lon":11.3879,"id":"06135","name":"Flakkebjerg","active":true},{"lat":55.2979,"lon":14.7718,"id":"06193","name":"Hammer Odde Fyr","active":true},{"lat":55.2465,"lon":11.3285,"id":"06136","name":"Tystofte","active":true},{"lat":54.8205,"lon":10.9939,"id":"06138","name":"Langø","active":true},{"lat":54.7309,"lon":10.7216,"id":"06139","name":"KELDSNOR FYR","active":false},{"lat":54.8275,"lon":11.3292,"id":"06141","name":"Abed","active":true},{"lat":54.8357,"lon":10.9617,"id":"06142","name":"ALBUEN FYR","active":false},{"lat":54.8357,"lon":10.9604,"id":"06142","name":"ALBUEN FYR","active":false},{"lat":54.6977,"lon":11.4451,"id":"06143","name":"MARIBO FLYVEPLADS","active":false},{"lat":54.6977,"lon":11.4451,"id":"06143","name":"LOLLAND FALSTER AIRPORT","active":false},{"lat":54.6977,"lon":11.4451,"id":"06143","name":"Lolland Falster Airport","active":true},{"lat":57.4584,"lon":9.9895,"id":"20060","name":"HJØRRING","active":false},{"lat":54.4536,"lon":12.1791,"id":"06147","name":"Gedser Rev Fyrskib","active":false},{"lat":54.879,"lon":12.1841,"id":"06147","name":"Vindebæk Kyst","active":true},{"lat":54.5639,"lon":11.964,"id":"06149","name":"Gedser Fyr","active":false},{"lat":54.56,"lon":11.9709,"id":"06149","name":"Gedser Odde","active":false},{"lat":54.5687,"lon":11.9435,"id":"06149","name":"Gedser","active":true},{"lat":57.4699,"lon":9.9456,"id":"20060","name":"HJØRRING","active":false},{"lat":55.0828,"lon":11.7655,"id":"06150","name":"FLYVESTATION AVNØ","active":false},{"lat":55.1317,"lon":8.5494,"id":"26130","name":"KONGSMARK","active":false},{"lat":55.1278,"lon":8.5513,"id":"26130","name":"KONGSMARK","active":false},{"lat":55.1291,"lon":8.5493,"id":"26130","name":"KONGSMARK","active":false},{"lat":55.1285,"lon":8.5488,"id":"26130","name":"KONGSMARK","active":false},{"lat":55.147,"lon":9.2057,"id":"26210","name":"Rangstrup","active":true},{"lat":55.0561,"lon":8.8326,"id":"26340","name":"Bredebro","active":true},{"lat":55.1598,"lon":11.1339,"id":"06151","name":"Omø Fyr","active":false},{"lat":54.982,"lon":9.35,"id":"26345","name":"Tinglev","active":true},{"lat":55.0277,"lon":9.7463,"id":"26356","name":"Nordborg","active":true},{"lat":54.9872,"lon":8.6652,"id":"26358","name":"Emmerlev Klev","active":false},{"lat":54.9266,"lon":8.8447,"id":"26375","name":"TØNDER FLYVEPLADS","active":false},{"lat":54.9007,"lon":9.1293,"id":"26400","name":"STORE JYNDEVAD","active":false},{"lat":54.8961,"lon":9.1222,"id":"26400","name":"STORE JYNDEVAD","active":false},{"lat":54.9004,"lon":9.1263,"id":"26400","name":"STORE JYNDEVAD","active":false},{"lat":54.9007,"lon":9.1277,"id":"26400","name":"STORE JYNDEVAD","active":false},{"lat":54.9008,"lon":9.1281,"id":"26400","name":"STORE JYNDEVAD","active":true},{"lat":54.9399,"lon":9.6014,"id":"26440","name":"GRÅSTEN","active":false},{"lat":54.9399,"lon":9.6011,"id":"26440","name":"GRÅSTEN","active":false},{"lat":54.9402,"lon":9.6017,"id":"26440","name":"GRÅSTEN","active":false},{"lat":54.9395,"lon":9.6013,"id":"26440","name":"GRÅSTEN","active":false},{"lat":54.948,"lon":9.6424,"id":"26440","name":"AVNBØL","active":false},{"lat":54.9443,"lon":9.6005,"id":"26440","name":"FISKBÆK","active":false},{"lat":57.468,"lon":9.9689,"id":"20060","name":"HJØRRING","active":false},{"lat":54.9444,"lon":9.6011,"id":"26440","name":"FISKBÆK","active":false},{"lat":54.9699,"lon":9.5149,"id":"26445","name":"TUMBØL","active":false},{"lat":54.9629,"lon":9.5646,"id":"26445","name":"FELSTED","active":false},{"lat":55.0646,"lon":9.6811,"id":"26450","name":"Nørreløkke","active":false},{"lat":54.9515,"lon":9.7719,"id":"26470","name":"RØNHAVE","active":false},{"lat":54.9526,"lon":9.7687,"id":"26470","name":"RØNHAVE","active":false},{"lat":54.9526,"lon":9.7685,"id":"26470","name":"RØNHAVE","active":false},{"lat":54.9526,"lon":9.7687,"id":"26471","name":"RØNHAVE II","active":false},{"lat":54.9035,"lon":10.0528,"id":"26485","name":"SARUPHAV","active":false},{"lat":57.2746,"lon":11.0292,"id":"27008","name":"Byrum","active":true},{"lat":57.2635,"lon":10.9239,"id":"27010","name":"VESTERØ","active":false},{"lat":57.2662,"lon":10.9244,"id":"27010","name":"VESTERØ","active":false},{"lat":57.2673,"lon":10.9308,"id":"27010","name":"VESTERØ","active":false},{"lat":57.2672,"lon":10.9253,"id":"27010","name":"VESTERØ","active":false},{"lat":57.2951,"lon":10.936,"id":"27010","name":"VESTERØ HAVN","active":false},{"lat":57.288,"lon":10.927,"id":"27010","name":"VESTERØ HAVN","active":false},{"lat":56.7064,"lon":11.543,"id":"27020","name":"ANHOLT","active":false},{"lat":56.736,"lon":11.6511,"id":"27020","name":"ANHOLT FYR","active":false},{"lat":56.7034,"lon":11.547,"id":"27020","name":"ANHOLT BY","active":false},{"lat":56.7011,"lon":11.5436,"id":"27020","name":"ANHOLT BY","active":false},{"lat":56.704,"lon":11.5468,"id":"27020","name":"ANHOLT","active":false},{"lat":56.197,"lon":11.7095,"id":"27030","name":"HESSELØ FYR","active":false},{"lat":56.1948,"lon":11.7106,"id":"27030","name":"HESSELØ","active":false},{"lat":56.1943,"lon":11.7106,"id":"27030","name":"HESSELØ","active":false},{"lat":56.1943,"lon":11.7111,"id":"27030","name":"HESSELØ","active":false},{"lat":55.8324,"lon":10.5965,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8334,"lon":10.5908,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8334,"lon":10.5894,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8331,"lon":10.5894,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8336,"lon":10.591,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8469,"lon":10.596,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8475,"lon":10.5967,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8322,"lon":10.6185,"id":"27082","name":"Tranebjerg Øst","active":true},{"lat":55.7701,"lon":10.5508,"id":"27100","name":"VESBORG FYR","active":false},{"lat":55.7702,"lon":10.5506,"id":"27100","name":"VESBORG FYR","active":false},{"lat":55.6028,"lon":10.3494,"id":"28030","name":"EINSIDELSBORG","active":false},{"lat":55.6028,"lon":10.3494,"id":"28030","name":"EGEBJERGGÅRD","active":false},{"lat":55.6006,"lon":10.3476,"id":"28030","name":"EGEBJERGGÅRD","active":false},{"lat":55.601,"lon":10.3471,"id":"28030","name":"EGEBJERGGÅRD","active":false},{"lat":55.5942,"lon":10.3569,"id":"28030","name":"AGERNÆS","active":false},{"lat":55.5942,"lon":10.3571,"id":"28030","name":"AGERNÆS","active":false},{"lat":55.5677,"lon":10.3412,"id":"28032","name":"Roerslev","active":false},{"lat":55.5674,"lon":10.341,"id":"28032","name":"Roerslev","active":false},{"lat":55.537,"lon":10.4822,"id":"28070","name":"HOFMANSGAVE","active":false},{"lat":55.5375,"lon":10.4817,"id":"28070","name":"HOFMANSGAVE","active":false},{"lat":55.4927,"lon":9.8948,"id":"28110","name":"Båring","active":true},{"lat":55.3846,"lon":9.8504,"id":"28133","name":"ESKØR","active":false},{"lat":55.4002,"lon":9.8652,"id":"28133","name":"TYBRIND","active":false},{"lat":55.4392,"lon":10.3063,"id":"28188","name":"Næsbyhoved-Broby","active":false},{"lat":55.4273,"lon":10.2551,"id":"28188","name":"Korup","active":true},{"lat":55.3042,"lon":10.7279,"id":"28240","name":"Rosilde","active":false},{"lat":55.3474,"lon":10.7618,"id":"28240","name":"Rosilde","active":false},{"lat":55.3474,"lon":10.7618,"id":"28240","name":"Juelsberg","active":false},{"lat":55.3474,"lon":10.7618,"id":"28240","name":"Regstrup","active":true},{"lat":55.3088,"lon":10.4398,"id":"28280","name":"Årslev","active":false},{"lat":55.3257,"lon":10.438,"id":"28280","name":"Højby","active":false},{"lat":55.199,"lon":10.4756,"id":"28295","name":"Rudme","active":true},{"lat":55.1461,"lon":10.3262,"id":"28305","name":"Korinth","active":true},{"lat":55.3347,"lon":10.2454,"id":"28335","name":"GUNDESTRUP","active":false},{"lat":55.3343,"lon":10.2451,"id":"28335","name":"GUNDESTRUP","active":false},{"lat":55.0977,"lon":10.1024,"id":"28385","name":"Bøjden","active":true},{"lat":55.1451,"lon":10.3455,"id":"28400","name":"KORINTH","active":false},{"lat":55.1443,"lon":10.3446,"id":"28400","name":"KORINTH","active":false},{"lat":55.1454,"lon":10.3449,"id":"28400","name":"KORINTH","active":false},{"lat":55.1452,"lon":10.3449,"id":"28400","name":"KORINTH","active":false},{"lat":55.1453,"lon":10.3463,"id":"28400","name":"KORINTH","active":false},{"lat":55.149,"lon":10.3303,"id":"28400","name":"KORINTH","active":false},{"lat":55.1479,"lon":10.3364,"id":"28400","name":"KORINTH","active":false},{"lat":55.0731,"lon":10.4301,"id":"28406","name":"ULBØLLE","active":false},{"lat":55.0806,"lon":10.4396,"id":"28406","name":"VESTER SKERNINGE","active":false},{"lat":55.0803,"lon":10.4391,"id":"28406","name":"VESTER SKERNINGE","active":false},{"lat":55.073,"lon":10.4285,"id":"28406","name":"ULBØLLE","active":false},{"lat":55.0741,"lon":10.421,"id":"28406","name":"ULBØLLE","active":false},{"lat":55.0718,"lon":10.4242,"id":"28406","name":"ULBØLLE","active":false},{"lat":55.2042,"lon":10.7198,"id":"28429","name":"GLORUP","active":false},{"lat":55.2042,"lon":10.72,"id":"28429","name":"GLORUP","active":false},{"lat":55.2035,"lon":10.8116,"id":"28435","name":"REVSØRE","active":false},{"lat":55.2045,"lon":10.8075,"id":"28435","name":"REVSØRE","active":false},{"lat":55.1954,"lon":10.7975,"id":"28435","name":"BØSØRE","active":false},{"lat":54.9691,"lon":10.2072,"id":"28490","name":"SKJOLDNÆS FYR","active":false},{"lat":54.9695,"lon":10.2069,"id":"28490","name":"SKJOLDNÆS FYR","active":false},{"lat":54.7567,"lon":10.7094,"id":"28552","name":"Søndenbro","active":true},{"lat":54.8272,"lon":10.7007,"id":"28565","name":"HUMBLE","active":false},{"lat":54.9462,"lon":10.7234,"id":"28590","name":"Rudkøbing","active":true},{"lat":55.0445,"lon":10.6073,"id":"28592","name":"Vindeby","active":false},{"lat":55.0505,"lon":10.6204,"id":"28592","name":"Vindeby","active":true},{"lat":55.8686,"lon":11.6064,"id":"29020","name":"Kollekolle","active":true},{"lat":55.6733,"lon":11.4802,"id":"29062","name":"STIGS BJERGBY","active":false},{"lat":55.6727,"lon":11.4812,"id":"29062","name":"STIGS BJERGBY","active":false},{"lat":55.6596,"lon":11.5064,"id":"29062","name":"MØRKØV","active":false},{"lat":55.6625,"lon":11.4027,"id":"29063","name":"JYDERUP","active":false},{"lat":55.6857,"lon":11.4472,"id":"29065","name":"RØRTE HUSE","active":false},{"lat":55.875,"lon":11.9567,"id":"29125","name":"Jægerspris","active":false},{"lat":55.8498,"lon":12.0009,"id":"29125","name":"Jægerspris","active":true},{"lat":55.639,"lon":11.4935,"id":"29194","name":"Mørkøv Syd","active":true},{"lat":55.5136,"lon":11.7635,"id":"29210","name":"ALLINDELILLE","active":false},{"lat":55.5216,"lon":11.8328,"id":"29210","name":"VALSØLILLE","active":false},{"lat":55.5273,"lon":11.767,"id":"29210","name":"ALLINDELILLE","active":false},{"lat":55.4069,"lon":11.862,"id":"29243","name":"Mulstrup","active":false},{"lat":55.4026,"lon":11.8648,"id":"29243","name":"Mulstrup","active":true},{"lat":55.4026,"lon":11.6722,"id":"29271","name":"ALSTEDGÅRD II","active":false},{"lat":55.4415,"lon":11.3886,"id":"29300","name":"GUDUM","active":false},{"lat":55.4425,"lon":11.3779,"id":"29300","name":"GUDUM","active":false},{"lat":55.4411,"lon":11.388,"id":"29300","name":"GUDUM","active":false},{"lat":55.4397,"lon":11.3884,"id":"29300","name":"GUDUM","active":false},{"lat":55.4405,"lon":11.3879,"id":"29300","name":"GUDUM","active":false},{"lat":55.5271,"lon":11.2379,"id":"29330","name":"Rye","active":false},{"lat":55.5184,"lon":11.2341,"id":"29330","name":"Rye","active":true},{"lat":55.4062,"lon":11.552,"id":"29332","name":"Lynge","active":true},{"lat":55.4644,"lon":11.2101,"id":"29340","name":"DRØSSELBJERG","active":false},{"lat":55.4642,"lon":11.2112,"id":"29340","name":"DRØSSELBJERG","active":false},{"lat":55.2465,"lon":11.3284,"id":"29440","name":"Tystofte","active":true},{"lat":55.3191,"lon":11.3921,"id":"29450","name":"FLAKKEBJERG","active":false},{"lat":55.326,"lon":11.3888,"id":"29450","name":"FLAKKEBJERG","active":false},{"lat":55.3256,"lon":11.3886,"id":"29450","name":"FLAKKEBJERG","active":false},{"lat":55.3082,"lon":11.3959,"id":"29450","name":"FLAKKEBJERG","active":false},{"lat":55.3147,"lon":11.3923,"id":"29450","name":"FLAKKEBJERG","active":false},{"lat":56.1193,"lon":12.3428,"id":"30010","name":"NAKKEHOVED FYR","active":false},{"lat":56.1189,"lon":12.3443,"id":"30010","name":"NAKKEHOVED FYR","active":false},{"lat":56.1193,"lon":12.3422,"id":"30010","name":"NAKKEHOVED FYR","active":false},{"lat":56.0428,"lon":12.2918,"id":"30075","name":"Græsted","active":false},{"lat":55.9756,"lon":11.8559,"id":"30110","name":"SPODSBJERG FYR","active":false},{"lat":55.9756,"lon":11.8557,"id":"30110","name":"SPODSBJERG FYR","active":false},{"lat":55.9761,"lon":11.8559,"id":"30110","name":"SPODSBJERG FYR","active":false},{"lat":55.9672,"lon":12.4658,"id":"30116","name":"Søholm","active":true},{"lat":55.7839,"lon":11.9413,"id":"30123","name":"SVANHOLM","active":false},{"lat":55.7822,"lon":11.9409,"id":"30123","name":"SVANHOLM","active":false},{"lat":55.847,"lon":12.0465,"id":"30130","name":"FREDERIKSSUND","active":false},{"lat":55.8447,"lon":12.0489,"id":"30130","name":"FREDERIKSSUND","active":false},{"lat":55.9401,"lon":12.3048,"id":"30170","name":"LILLE DYREHAVEGÅRD","active":false},{"lat":55.9401,"lon":12.3047,"id":"30170","name":"LILLE DYREHAVEGÅRD","active":false},{"lat":55.8796,"lon":12.4115,"id":"30187","name":"Kettinge","active":false},{"lat":55.7161,"lon":12.5622,"id":"30215","name":"Meteorologisk Institut","active":false},{"lat":55.7103,"lon":12.5641,"id":"30215","name":"Meteorologisk Institut","active":true},{"lat":55.6877,"lon":12.5742,"id":"30370","name":"BOTANISK HAVE","active":false},{"lat":55.6814,"lon":12.5403,"id":"30380","name":"LANDBOHØJSKOLEN","active":false},{"lat":55.639,"lon":12.4341,"id":"30383","name":"AVEDØRE","active":false},{"lat":55.631,"lon":12.444,"id":"30383","name":"AVEDØRELEJREN","active":false},{"lat":55.6211,"lon":12.2227,"id":"30390","name":"BARFREDSHØJ","active":false},{"lat":55.6229,"lon":12.2714,"id":"30390","name":"THORSBRO VANDVÆRK","active":false},{"lat":55.6225,"lon":12.2725,"id":"30390","name":"THORSBRO VANDVÆRK II","active":false},{"lat":55.623,"lon":12.2726,"id":"30390","name":"THORSBRO VANDVÆRK II","active":false},{"lat":55.6343,"lon":12.0747,"id":"30414","name":"Roskilde","active":false},{"lat":55.6429,"lon":12.0424,"id":"30414","name":"Roskilde","active":true},{"lat":55.6216,"lon":12.0455,"id":"30421","name":"LEDREBORG ALLE II","active":false},{"lat":55.5613,"lon":12.0244,"id":"30450","name":"VIBY S.","active":false},{"lat":55.5605,"lon":12.0233,"id":"30450","name":"VIBY S.","active":false},{"lat":55.5606,"lon":12.0228,"id":"30450","name":"VIBY S.","active":false},{"lat":55.5559,"lon":12.0157,"id":"30450","name":"VIBY S.","active":false},{"lat":55.5559,"lon":12.0159,"id":"30450","name":"VIBY S.","active":false},{"lat":55.2932,"lon":12.4223,"id":"31040","name":"Møllebjerggård","active":true},{"lat":55.2904,"lon":12.4535,"id":"31050","name":"STEVNS FYR","active":false},{"lat":55.2904,"lon":12.4533,"id":"31050","name":"STEVNS FYR","active":false},{"lat":55.2906,"lon":12.4532,"id":"31050","name":"STEVNS FYR","active":false},{"lat":55.2907,"lon":12.4541,"id":"31050","name":"STEVNS FYR","active":false},{"lat":55.312,"lon":12.2411,"id":"31080","name":"BARUP","active":false},{"lat":55.3283,"lon":12.2448,"id":"31080","name":"HELLESTED","active":false},{"lat":55.2772,"lon":12.2331,"id":"31085","name":"STORE SPJELLERUP","active":false},{"lat":55.2686,"lon":12.1898,"id":"31095","name":"VIVEDE OVERDREV","active":false},{"lat":55.2741,"lon":12.1981,"id":"31095","name":"TÅGERUP","active":false},{"lat":55.3747,"lon":11.7153,"id":"31141","name":"TYVELSE","active":false},{"lat":55.3746,"lon":11.715,"id":"31141","name":"TYVELSE","active":false},{"lat":55.2897,"lon":11.6465,"id":"31149","name":"KYSE OVERDREV","active":false},{"lat":55.0984,"lon":11.8285,"id":"31185","name":"Køng","active":true},{"lat":55.1058,"lon":11.8668,"id":"31190","name":"LUNDBY","active":false},{"lat":55.1102,"lon":11.87,"id":"31190","name":"LUNDBY","active":false},{"lat":55.1098,"lon":11.8709,"id":"31190","name":"LUNDBY","active":false},{"lat":55.1082,"lon":11.8694,"id":"31190","name":"LUNDBY","active":false},{"lat":55.0765,"lon":11.9461,"id":"31190","name":"UDBY","active":false},{"lat":55.0768,"lon":11.9475,"id":"31190","name":"UDBY","active":false},{"lat":55.0731,"lon":11.9518,"id":"31190","name":"UDBY","active":false},{"lat":55.0676,"lon":11.968,"id":"31190","name":"SKALLERUP","active":false},{"lat":55.0777,"lon":11.9477,"id":"31190","name":"UDBY","active":false},{"lat":55.0662,"lon":11.9376,"id":"31190","name":"SKALLERUP","active":false},{"lat":55.2074,"lon":12.0979,"id":"31199","name":"Orup","active":true},{"lat":55.1039,"lon":12.1741,"id":"31215","name":"BØNSVIG STRAND","active":false},{"lat":54.9963,"lon":12.444,"id":"31259","name":"Borre","active":false},{"lat":54.9595,"lon":12.245,"id":"31259","name":"Neble","active":true},{"lat":54.981,"lon":12.2788,"id":"31270","name":"STEGE","active":false},{"lat":54.9813,"lon":12.2779,"id":"31270","name":"STEGE","active":false},{"lat":54.9832,"lon":12.277,"id":"31270","name":"STEGE","active":false},{"lat":55.0038,"lon":12.2938,"id":"31270","name":"STEGE N","active":false},{"lat":54.974,"lon":12.2735,"id":"31270","name":"STEGE","active":false},{"lat":54.9942,"lon":12.3028,"id":"31270","name":"STEGE ØST","active":false},{"lat":54.9122,"lon":12.1616,"id":"31285","name":"DAME","active":false},{"lat":54.9227,"lon":12.1497,"id":"31285","name":"STORE DAMME","active":false},{"lat":54.8694,"lon":12.1154,"id":"31290","name":"NÆSGÅRD","active":false},{"lat":54.8667,"lon":12.1151,"id":"31290","name":"NÆSGÅRD","active":false},{"lat":54.8073,"lon":11.3405,"id":"31350","name":"Tjennemarke","active":false},{"lat":54.8733,"lon":11.2331,"id":"31365","name":"NORDLUNDE","active":false},{"lat":54.873,"lon":11.2334,"id":"31365","name":"NORDLUNDE","active":false},{"lat":54.9288,"lon":11.0611,"id":"31378","name":"TORSLUNDE STRAND","active":false},{"lat":54.826,"lon":11.1541,"id":"31400","name":"Nakskov","active":true},{"lat":54.8824,"lon":11.7911,"id":"31470","name":"STEFFENSMINDE","active":false},{"lat":54.8963,"lon":11.8025,"id":"31470","name":"ØSTER KIPPINGE","active":false},{"lat":54.8996,"lon":11.8002,"id":"31470","name":"ØSTER KIPPINGE","active":false},{"lat":54.8867,"lon":11.7482,"id":"31470","name":"ALSTRUP STRAND","active":false},{"lat":54.8857,"lon":11.7472,"id":"31470","name":"ALSTRUP STRAND","active":false},{"lat":54.8869,"lon":11.749,"id":"31470","name":"ALSTRUP STRAND","active":false},{"lat":54.8869,"lon":11.779,"id":"31470","name":"ALSTRUP","active":false},{"lat":54.7906,"lon":11.9451,"id":"31495","name":"NØRRE ØRSLEV","active":false},{"lat":54.7921,"lon":11.9432,"id":"31495","name":"NØRRE ØRSLEV","active":false},{"lat":54.8032,"lon":11.9601,"id":"31495","name":"LISTRUP","active":false},{"lat":54.8095,"lon":11.9699,"id":"31495","name":"LISTRUP","active":false},{"lat":54.7926,"lon":11.9101,"id":"31509","name":"Systofte Skovby Nord","active":false},{"lat":54.779,"lon":11.9315,"id":"31509","name":"Systofte Skovby Nord","active":false},{"lat":54.779,"lon":11.9315,"id":"31509","name":"Bjørup","active":true},{"lat":54.7761,"lon":11.8944,"id":"31510","name":"NYKØBING F. VANDVÆRK","active":false},{"lat":54.776,"lon":11.8947,"id":"31510","name":"NYKØBING F. VANDVÆRK","active":false},{"lat":54.7587,"lon":11.8939,"id":"31510","name":"NYKØBING F.","active":false},{"lat":54.7589,"lon":11.8938,"id":"31510","name":"NYKØBING F.","active":false},{"lat":54.7594,"lon":11.8948,"id":"31510","name":"NYKØBING F.","active":false},{"lat":54.764,"lon":11.6495,"id":"31526","name":"Sakskøbing","active":false},{"lat":54.7942,"lon":11.6365,"id":"31526","name":"Sakskøbing","active":true},{"lat":54.6935,"lon":11.6663,"id":"31540","name":"HERRITSLEV","active":false},{"lat":54.7349,"lon":11.62,"id":"31540","name":"HEJREDE","active":false},{"lat":54.7372,"lon":11.6126,"id":"31540","name":"HEJREDE","active":false},{"lat":54.7369,"lon":11.6127,"id":"31540","name":"HEJREDE","active":false},{"lat":54.7433,"lon":11.6249,"id":"31540","name":"ETTEHAVE RODE","active":false},{"lat":54.6573,"lon":11.3515,"id":"31570","name":"Rødbyhavn","active":true},{"lat":54.5639,"lon":11.964,"id":"31620","name":"GEDSER FYR","active":false},{"lat":54.5638,"lon":11.9637,"id":"31620","name":"GEDSER FYR","active":false},{"lat":57.4359,"lon":10.0117,"id":"20060","name":"HJØRRING VANDVÆRK","active":false},{"lat":55.3215,"lon":15.1875,"id":"32010","name":"CHRISTIANSØ FYR","active":false},{"lat":55.3216,"lon":15.1874,"id":"32010","name":"CHRISTIANSØ FYR","active":false},{"lat":55.3206,"lon":15.187,"id":"32010","name":"CHRISTIANSØ FYR","active":false},{"lat":55.3217,"lon":15.1876,"id":"32010","name":"CHRISTIANSØ FYR","active":false},{"lat":55.2118,"lon":14.8911,"id":"32060","name":"RØ BY","active":false},{"lat":55.2347,"lon":14.8759,"id":"32060","name":"BÅDSTED","active":false},{"lat":55.1763,"lon":14.81,"id":"32080","name":"KLEMENSKER","active":false},{"lat":55.1767,"lon":14.8114,"id":"32080","name":"KLEMENSKER","active":false},{"lat":55.1767,"lon":14.8115,"id":"32080","name":"KLEMENSKER","active":false},{"lat":55.1728,"lon":14.8109,"id":"32080","name":"KLEMENSKER","active":false},{"lat":55.1725,"lon":14.8573,"id":"32082","name":"KLEMENSKER Ø","active":false},{"lat":55.1164,"lon":14.8053,"id":"32110","name":"VESTERMARIE","active":false},{"lat":55.1091,"lon":14.8246,"id":"32110","name":"VESTERMARIE","active":false},{"lat":55.1073,"lon":14.8224,"id":"32110","name":"VESTERMARIE","active":false},{"lat":55.1059,"lon":14.8261,"id":"32110","name":"VESTERMARIE","active":false},{"lat":55.1069,"lon":14.8205,"id":"32110","name":"Vestermarie","active":false},{"lat":55.1447,"lon":14.9258,"id":"32156","name":"ØSTERLARS SV","active":false},{"lat":55.1635,"lon":14.97,"id":"32175","name":"Østerlars","active":true},{"lat":55.0628,"lon":15.0838,"id":"32210","name":"ELISEGÅRD","active":false},{"lat":55.0642,"lon":15.1039,"id":"32210","name":"SLAMREHUSE","active":false},{"lat":55.0721,"lon":14.9195,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0689,"lon":14.9266,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.068,"lon":14.9267,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0681,"lon":14.9223,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0716,"lon":14.9183,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0699,"lon":14.9251,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0753,"lon":14.92,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":57.4363,"lon":10.0119,"id":"20060","name":"HJØRRING VANDVÆRK","active":false},{"lat":57.4314,"lon":10.0141,"id":"20060","name":"HJØRRING","active":false},{"lat":57.4306,"lon":10.0159,"id":"20060","name":"HJØRRING","active":false},{"lat":57.4029,"lon":10.2705,"id":"20085","name":"Lendum","active":true},{"lat":57.4419,"lon":10.5347,"id":"20100","name":"FREDERIKSHAVN","active":false},{"lat":57.4704,"lon":10.47,"id":"20100","name":"MARIENDAL","active":false},{"lat":57.4344,"lon":10.5121,"id":"20100","name":"HÅNBÆK VANDVÆRK","active":false},{"lat":57.4217,"lon":10.5039,"id":"20100","name":"BANGSBO VANDVÆRK","active":false},{"lat":57.4411,"lon":10.5164,"id":"20100","name":"FREDERIKSHAVN","active":false},{"lat":57.4583,"lon":10.4946,"id":"20100","name":"FREDERIKSHAVN","active":false},{"lat":57.4599,"lon":10.492,"id":"20100","name":"FREDERIKSHAVN","active":false},{"lat":57.4569,"lon":10.5079,"id":"20100","name":"FREDERIKSHAVN","active":false},{"lat":57.3849,"lon":10.5149,"id":"20105","name":"HEDEN","active":false},{"lat":57.4853,"lon":10.6253,"id":"20110","name":"HIRSHOLM FYR","active":false},{"lat":57.2825,"lon":9.9592,"id":"20119","name":"Brønderslev","active":true},{"lat":57.1786,"lon":10.0871,"id":"20150","name":"RAVNSTRUP","active":false},{"lat":57.2118,"lon":10.1551,"id":"20150","name":"KLOKKERHOLM","active":false},{"lat":55.0734,"lon":14.9214,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.075,"lon":14.906,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0713,"lon":14.9043,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0716,"lon":14.9045,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0742,"lon":14.9287,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0053,"lon":15.0705,"id":"32299","name":"DUEODDE","active":false},{"lat":57.2321,"lon":10.2354,"id":"20150","name":"DANNERHØJ","active":false},{"lat":57.2065,"lon":10.1558,"id":"20150","name":"KLOKKERHOLM","active":false},{"lat":57.2644,"lon":10.205,"id":"20150","name":"HELLUM","active":false},{"lat":57.2594,"lon":10.2073,"id":"20150","name":"HELLUM","active":false},{"lat":57.2594,"lon":10.2074,"id":"20150","name":"HELLUM","active":false},{"lat":57.2691,"lon":10.0649,"id":"20155","name":"ÅHOLM","active":false},{"lat":57.1979,"lon":9.63,"id":"20195","name":"LUNDERGÅRD","active":false},{"lat":57.2191,"lon":9.6478,"id":"20195","name":"PANDRUP","active":false},{"lat":57.2093,"lon":9.6368,"id":"20195","name":"LUNDERGÅRD","active":false},{"lat":57.2189,"lon":9.6476,"id":"20195","name":"PANDRUP","active":false},{"lat":57.21,"lon":9.6666,"id":"20195","name":"PANDRUP","active":false},{"lat":57.1849,"lon":9.9542,"id":"20210","name":"TYLSTRUP","active":false},{"lat":57.1851,"lon":9.9522,"id":"20210","name":"TYLSTRUP","active":false},{"lat":57.1852,"lon":9.9529,"id":"20210","name":"TYLSTRUP","active":false},{"lat":57.1972,"lon":9.9468,"id":"20210","name":"TYLSTRUP","active":false},{"lat":57.2214,"lon":10.4708,"id":"20228","name":"Voerså Hede","active":true},{"lat":57.0224,"lon":10.2311,"id":"20272","name":"SPRINGBORG","active":false},{"lat":57.0224,"lon":10.231,"id":"20272","name":"SPRINGBORG","active":false},{"lat":56.9556,"lon":10.2275,"id":"20279","name":"Møllegård Huse","active":true},{"lat":56.8792,"lon":10.2617,"id":"20285","name":"DOKKEDAL S","active":false},{"lat":56.8784,"lon":10.2615,"id":"20285","name":"DOKKEDAL S","active":false},{"lat":56.8788,"lon":10.2605,"id":"20285","name":"DOKKEDAL S","active":false},{"lat":57.0105,"lon":10.0351,"id":"20315","name":"Klarup","active":true},{"lat":57.1008,"lon":9.2273,"id":"20365","name":"UDKLIT","active":false},{"lat":57.1002,"lon":9.2299,"id":"20365","name":"UDKLIT","active":false},{"lat":57.0945,"lon":9.5253,"id":"20375","name":"Brovst","active":false},{"lat":57.0888,"lon":9.4837,"id":"20375","name":"Brovst","active":true},{"lat":57.0398,"lon":9.2023,"id":"20390","name":"GØTTRUP","active":false},{"lat":57.0553,"lon":9.2108,"id":"20390","name":"GØTTRUP","active":false},{"lat":57.0401,"lon":9.203,"id":"20390","name":"GØTTRUP","active":false},{"lat":57.0143,"lon":9.2889,"id":"20400","name":"Aggersund","active":true},{"lat":56.89,"lon":9.0903,"id":"20410","name":"LIVØ","active":false},{"lat":56.8924,"lon":9.0906,"id":"20410","name":"LIVØ","active":false},{"lat":56.8927,"lon":9.0922,"id":"20410","name":"LIVØ","active":false},{"lat":56.8868,"lon":9.097,"id":"20410","name":"LIVØ","active":false},{"lat":56.8874,"lon":9.0958,"id":"20410","name":"LIVØ","active":false},{"lat":56.8929,"lon":9.0922,"id":"20410","name":"LIVØ","active":false},{"lat":56.9012,"lon":9.1798,"id":"20415","name":"RØNBJERG","active":false},{"lat":56.9016,"lon":9.1798,"id":"20415","name":"RØNBJERG","active":false},{"lat":56.9063,"lon":9.1872,"id":"20415","name":"RØNBJERG","active":false},{"lat":56.9789,"lon":9.6642,"id":"20453","name":"GELSTRUP","active":false},{"lat":56.8813,"lon":9.4015,"id":"20490","name":"GATTEN","active":false},{"lat":56.8821,"lon":9.4007,"id":"20490","name":"GATTEN","active":false},{"lat":56.8852,"lon":9.4149,"id":"20490","name":"GATTEN","active":false},{"lat":56.8791,"lon":9.4042,"id":"20490","name":"GATTEN","active":false},{"lat":56.8792,"lon":9.4041,"id":"20490","name":"GATTEN","active":false},{"lat":56.8789,"lon":9.4041,"id":"20490","name":"GATTEN","active":false},{"lat":56.8334,"lon":9.4366,"id":"20500","name":"HORNUM","active":false},{"lat":56.8333,"lon":9.4375,"id":"20500","name":"HORNUM","active":false},{"lat":56.8335,"lon":9.438,"id":"20500","name":"HORNUM","active":false},{"lat":56.8335,"lon":9.438,"id":"20501","name":"HORNUM II","active":false},{"lat":56.7885,"lon":9.2577,"id":"20512","name":"SJØRUP GÅRDE","active":false},{"lat":56.772,"lon":9.3262,"id":"20530","name":"FARSØ","active":false},{"lat":56.7736,"lon":9.3434,"id":"20530","name":"FARSØ","active":false},{"lat":56.7772,"lon":9.3435,"id":"20530","name":"FARSØ","active":false},{"lat":56.7799,"lon":9.3391,"id":"20530","name":"FARSØ","active":false},{"lat":55.1593,"lon":11.1348,"id":"06151","name":"Omø Fyr","active":true},{"lat":55.5728,"lon":12.2786,"id":"06153","name":"MOSEDE","active":false},{"lat":55.3746,"lon":11.715,"id":"06153","name":"TYVELSE","active":false},{"lat":55.2075,"lon":11.8605,"id":"06154","name":"Brandelev","active":true},{"lat":56.7693,"lon":9.3357,"id":"20530","name":"FARSØ","active":false},{"lat":55.7154,"lon":11.7088,"id":"06156","name":"Holbæk","active":false},{"lat":55.7358,"lon":11.6035,"id":"06156","name":"Holbæk Flyveplads","active":true},{"lat":55.7436,"lon":10.8691,"id":"06159","name":"Røsnæs Fyr","active":false},{"lat":56.7691,"lon":9.3374,"id":"20530","name":"FARSØ","active":false},{"lat":56.7691,"lon":9.3375,"id":"20530","name":"FARSØ","active":false},{"lat":55.7435,"lon":10.8694,"id":"06159","name":"Røsnæs Fyr","active":true},{"lat":56.7575,"lon":9.5059,"id":"20552","name":"Års Syd","active":true},{"lat":55.764,"lon":12.3105,"id":"06160","name":"FLYVESTATION VÆRLØSE","active":false},{"lat":55.7638,"lon":12.3245,"id":"06160","name":"FLYVESTATION VÆRLØSE","active":false},{"lat":55.7668,"lon":12.3289,"id":"06160","name":"FLYVESTATION VÆRLØSE","active":false},{"lat":56.1944,"lon":11.7088,"id":"06165","name":"HESSELØ","active":false},{"lat":56.196,"lon":11.7099,"id":"06165","name":"HESSELØ","active":false},{"lat":56.1193,"lon":12.3429,"id":"06168","name":"Nakkehoved Fyr","active":false},{"lat":56.1193,"lon":12.3424,"id":"06168","name":"Nakkehoved Fyr","active":true},{"lat":56.0067,"lon":11.2805,"id":"06169","name":"Gniben","active":false},{"lat":56.0064,"lon":11.2792,"id":"06169","name":"Gniben","active":false},{"lat":56.0084,"lon":11.2785,"id":"06169","name":"Gniben","active":false},{"lat":56.0083,"lon":11.2787,"id":"06169","name":"Gniben","active":true},{"lat":55.5867,"lon":12.1366,"id":"06170","name":"Roskilde Lufthavn","active":false},{"lat":55.5868,"lon":12.1363,"id":"06170","name":"Roskilde Lufthavn","active":true},{"lat":55.4634,"lon":12.1913,"id":"06174","name":"Køge","active":false},{"lat":55.3955,"lon":12.149,"id":"06174","name":"Tessebølle","active":true},{"lat":56.7657,"lon":9.5765,"id":"20555","name":"BORREMOSE","active":false},{"lat":56.7676,"lon":9.5745,"id":"20555","name":"BORREMOSE","active":false},{"lat":54.9465,"lon":12.5401,"id":"06179","name":"MØN FYR","active":false},{"lat":55.614,"lon":12.6455,"id":"06180","name":"Københavns Lufthavn","active":false},{"lat":55.614,"lon":12.6454,"id":"06180","name":"Københavns Lufthavn","active":true},{"lat":55.7664,"lon":12.5263,"id":"06181","name":"Jægersborg","active":true},{"lat":56.7675,"lon":9.575,"id":"20555","name":"BORREMOSE","active":false},{"lat":55.5364,"lon":12.7114,"id":"06183","name":"Drogden Fyr","active":true},{"lat":55.7161,"lon":12.5622,"id":"06184","name":"DANMARKS METEOROLOGISKE INST.","active":false},{"lat":55.7179,"lon":12.5678,"id":"06184","name":"DANMARKS METEOROLOGISKE INST.","active":false},{"lat":55.716,"lon":12.562,"id":"06184","name":"DMI","active":false},{"lat":56.6509,"lon":9.7012,"id":"20561","name":"Hannerup","active":false},{"lat":55.6814,"lon":12.5403,"id":"06186","name":"Landbohøjskolen","active":false},{"lat":55.6861,"lon":12.5439,"id":"06186","name":"Landbohøjskolen","active":true},{"lat":55.6886,"lon":12.5985,"id":"06187","name":"Københavns Toldbod","active":true},{"lat":55.0557,"lon":15.0953,"id":"06197","name":"Nexø Vest","active":true},{"lat":57.7363,"lon":10.6318,"id":"20000","name":"SKAGEN FYR","active":false},{"lat":57.7425,"lon":10.557,"id":"20000","name":"HØJEN FYR","active":false},{"lat":57.7365,"lon":10.6318,"id":"20000","name":"SKAGEN FYR","active":false},{"lat":57.7363,"lon":10.6318,"id":"20000","name":"Skagen Fyr","active":false},{"lat":57.657,"lon":10.3893,"id":"20012","name":"KANDESTEDERNE","active":false},{"lat":57.5676,"lon":10.2784,"id":"20020","name":"KÆRHOLT","active":false},{"lat":56.6627,"lon":9.7696,"id":"20565","name":"HØRBY SKOLEBY","active":false},{"lat":56.6627,"lon":9.7695,"id":"20565","name":"HØRBY SKOLEBY","active":false},{"lat":56.6525,"lon":9.745,"id":"20565","name":"HØRBY","active":false},{"lat":56.8361,"lon":9.8747,"id":"20590","name":"SKØRPING","active":false},{"lat":56.8387,"lon":9.8774,"id":"20590","name":"SKØRPING","active":false},{"lat":56.8136,"lon":9.8247,"id":"20600","name":"Mørkeskov","active":true},{"lat":56.815,"lon":10.0585,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8174,"lon":10.0556,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8157,"lon":10.0579,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8131,"lon":10.0581,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8192,"lon":10.0599,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8107,"lon":10.0446,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8118,"lon":10.0404,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8121,"lon":10.0407,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8041,"lon":10.0439,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8081,"lon":10.069,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8117,"lon":10.0634,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.812,"lon":10.0572,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.7157,"lon":10.1645,"id":"20670","name":"Havnø","active":true},{"lat":57.1518,"lon":8.9649,"id":"21020","name":"Lild Strand","active":true},{"lat":57.0403,"lon":8.6583,"id":"21055","name":"HINDING","active":false},{"lat":57.0403,"lon":8.6585,"id":"21055","name":"HINDING","active":false},{"lat":57.0402,"lon":8.659,"id":"21055","name":"HINDING","active":false},{"lat":56.9319,"lon":8.64,"id":"21060","name":"SILSTRUP","active":false},{"lat":56.9316,"lon":8.6401,"id":"21060","name":"SILSTRUP","active":false},{"lat":56.93,"lon":8.6412,"id":"21060","name":"SILSTRUP","active":false},{"lat":57.0375,"lon":8.4682,"id":"21075","name":"KLITMØLLER HUSE","active":false},{"lat":57.0375,"lon":8.4687,"id":"21075","name":"KLITMØLLER HUSE","active":false},{"lat":56.951,"lon":8.3769,"id":"21080","name":"Nørre Vorupør","active":true},{"lat":56.7637,"lon":8.3207,"id":"21100","name":"Vestervig","active":false},{"lat":56.7793,"lon":8.3316,"id":"21100","name":"Vestervig","active":true},{"lat":56.8756,"lon":8.4848,"id":"21108","name":"HØRSTED","active":false},{"lat":56.8334,"lon":8.7297,"id":"21120","name":"Erslev","active":true},{"lat":56.7637,"lon":9.0946,"id":"21160","name":"Junget","active":true},{"lat":56.65,"lon":8.9323,"id":"21170","name":"ODDENSE","active":false},{"lat":56.6487,"lon":8.9365,"id":"21170","name":"ODDENSE","active":false},{"lat":56.6638,"lon":8.9007,"id":"21170","name":"FRAMMERSLEV","active":false},{"lat":56.6394,"lon":8.9114,"id":"21170","name":"OTTING","active":false},{"lat":56.5446,"lon":9.1916,"id":"21208","name":"Skive Lufthavn","active":true},{"lat":56.5099,"lon":9.6116,"id":"21280","name":"TJELE","active":false},{"lat":56.5107,"lon":9.6108,"id":"21280","name":"TJELE","active":false},{"lat":56.5113,"lon":9.6126,"id":"21280","name":"TJELE","active":false},{"lat":56.484,"lon":9.6011,"id":"21280","name":"VELDS","active":false},{"lat":56.4809,"lon":9.6337,"id":"21280","name":"ØRUM","active":false},{"lat":56.4953,"lon":9.5032,"id":"21306","name":"Rødding","active":true},{"lat":56.4122,"lon":9.3502,"id":"21310","name":"FOLKEKUREN","active":false},{"lat":56.3872,"lon":9.3085,"id":"21310","name":"STANGHEDE","active":false},{"lat":56.3905,"lon":9.3018,"id":"21310","name":"STANGHEDE","active":false},{"lat":56.2964,"lon":9.1166,"id":"21366","name":"FLYVESTATION KARUP II","active":false},{"lat":56.2934,"lon":9.1139,"id":"21368","name":"Flyvestation Karup","active":true},{"lat":56.2761,"lon":9.6256,"id":"21430","name":"Grønbæk","active":false},{"lat":56.2745,"lon":9.6315,"id":"21430","name":"Grønbæk","active":true},{"lat":56.3545,"lon":9.6026,"id":"21440","name":"TANGE","active":false},{"lat":56.5664,"lon":10.0983,"id":"22020","name":"Hald","active":true},{"lat":56.4328,"lon":9.9617,"id":"22055","name":"STEVNSTRUP","active":false},{"lat":56.5062,"lon":10.4403,"id":"22080","name":"Hevringsholm","active":true},{"lat":56.4178,"lon":10.7799,"id":"22130","name":"OVER SLEMMING","active":false},{"lat":56.4226,"lon":10.7986,"id":"22130","name":"DJURSGÅRD","active":false},{"lat":56.4225,"lon":10.798,"id":"22130","name":"DJURSGÅRD","active":false},{"lat":56.1103,"lon":10.5466,"id":"22162","name":"Sibirien","active":true},{"lat":56.3037,"lon":10.6619,"id":"22189","name":"Tirstrup","active":true},{"lat":56.3612,"lon":10.4054,"id":"22208","name":"SKAFØGÅRD","active":false},{"lat":56.361,"lon":10.4052,"id":"22208","name":"SKAFØGÅRD","active":false},{"lat":56.3597,"lon":10.386,"id":"22208","name":"SKAFØGÅRD","active":false},{"lat":56.3033,"lon":10.128,"id":"22230","name":"ØDUM","active":false},{"lat":56.3028,"lon":10.1273,"id":"22230","name":"ØDUM","active":false},{"lat":56.316,"lon":10.1573,"id":"22230","name":"RØVED","active":false},{"lat":56.308,"lon":10.1292,"id":"22232","name":"Ødum","active":false},{"lat":56.3244,"lon":10.0791,"id":"22232","name":"Ødum","active":true},{"lat":56.393,"lon":10.0983,"id":"22244","name":"ØLST","active":false},{"lat":56.1222,"lon":10.1847,"id":"22360","name":"VIBY J.","active":false},{"lat":56.122,"lon":10.1846,"id":"22360","name":"VIBY J.","active":false},{"lat":56.1223,"lon":10.1844,"id":"22360","name":"VIBY J.","active":false},{"lat":56.1651,"lon":10.081,"id":"22375","name":"BRABRAND NV","active":false},{"lat":56.165,"lon":10.0812,"id":"22375","name":"BRABRAND NV","active":false},{"lat":56.1496,"lon":9.7876,"id":"22410","name":"Flensted","active":false},{"lat":56.1496,"lon":9.7876,"id":"22410","name":"Låsby","active":false},{"lat":56.1581,"lon":9.8145,"id":"22410","name":"Låsby","active":true},{"lat":56.1056,"lon":9.4024,"id":"22414","name":"Christianshede","active":false},{"lat":56.1045,"lon":9.4352,"id":"22414","name":"Christianshede","active":true},{"lat":56.1667,"lon":9.5436,"id":"22420","name":"SILKEBORG","active":false},{"lat":56.1776,"lon":9.567,"id":"22420","name":"SILKEBORG SØHOLT","active":false},{"lat":56.1604,"lon":9.5589,"id":"22420","name":"SILKEBORG VANDVÆRK","active":false},{"lat":56.1559,"lon":9.5397,"id":"22420","name":"SILKEBORG","active":false},{"lat":56.1561,"lon":9.5398,"id":"22420","name":"SILKEBORG","active":false},{"lat":56.0978,"lon":9.6817,"id":"22500","name":"HIMMELBJERGET","active":false},{"lat":56.0954,"lon":9.6717,"id":"22500","name":"HIMMELBJERGET","active":false},{"lat":56.0444,"lon":9.9227,"id":"22540","name":"SKANDERBORG","active":false},{"lat":56.0482,"lon":9.92,"id":"22540","name":"SKANDERBORG","active":false},{"lat":56.0485,"lon":9.9201,"id":"22540","name":"SKANDERBORG","active":false},{"lat":56.0485,"lon":9.9205,"id":"22540","name":"SKANDERBORG","active":false},{"lat":55.927,"lon":10.257,"id":"22595","name":"SPØTTRUP STRAND","active":false},{"lat":55.961,"lon":9.7021,"id":"23100","name":"Vestbirk","active":true},{"lat":56.0438,"lon":10.2084,"id":"23105","name":"Malling","active":true},{"lat":55.8661,"lon":10.0038,"id":"23125","name":"VORSØ","active":false},{"lat":55.8672,"lon":10.0041,"id":"23125","name":"VORSØ","active":false},{"lat":55.8658,"lon":10.0031,"id":"23125","name":"VORSØ","active":false},{"lat":55.7102,"lon":9.9962,"id":"23133","name":"Juelsminde","active":true},{"lat":55.4302,"lon":9.2388,"id":"23142","name":"Vester Neble","active":false},{"lat":55.5625,"lon":9.4055,"id":"23142","name":"Vester Neble","active":true},{"lat":55.7813,"lon":9.6465,"id":"23155","name":"BÅSTRUP","active":false},{"lat":55.8314,"lon":9.5533,"id":"23160","name":"Hesseballe","active":true},{"lat":55.5891,"lon":9.3952,"id":"23310","name":"BRAKKER S","active":false},{"lat":55.5904,"lon":9.3947,"id":"23310","name":"BRAKKER S","active":false},{"lat":55.59,"lon":9.3947,"id":"23310","name":"BRAKKER S","active":false},{"lat":55.5877,"lon":9.3881,"id":"23310","name":"BRAKKER S","active":false},{"lat":55.5022,"lon":9.4257,"id":"23320","name":"HARTE","active":false},{"lat":55.5076,"lon":9.4302,"id":"23320","name":"HARTE","active":false},{"lat":55.526,"lon":9.4024,"id":"23320","name":"HARTE","active":false},{"lat":55.5257,"lon":9.4033,"id":"23320","name":"HARTE","active":false},{"lat":55.506,"lon":9.4289,"id":"23320","name":"HARTE","active":false},{"lat":55.4715,"lon":9.4844,"id":"23327","name":"Kolding","active":false},{"lat":55.2561,"lon":9.4715,"id":"23360","name":"Haderslev","active":true},{"lat":56.5132,"lon":8.1199,"id":"24020","name":"BOVBJERG FYR","active":false},{"lat":56.5132,"lon":8.1204,"id":"24020","name":"BOVBJERG FYR","active":false},{"lat":56.5131,"lon":8.1204,"id":"24020","name":"BOVBJERG FYR","active":false},{"lat":56.5298,"lon":8.1301,"id":"24020","name":"FERRING","active":false},{"lat":56.5073,"lon":8.1276,"id":"24020","name":"TRANS","active":false},{"lat":56.4997,"lon":8.1289,"id":"24020","name":"TRANS","active":false}],"oceanObs":[{"lat":57.7165,"lon":10.5951,"id":"20002","name":"Skagen Havn","active":false},{"lat":57.716,"lon":10.5927,"id":"20003","name":"SKAGEN HAVN","active":false},{"lat":57.7165,"lon":10.5951,"id":"20003","name":"Skagen Havn","active":true},{"lat":57.5951,"lon":9.9625,"id":"20043","name":"Hirtshals Havn II","active":true},{"lat":57.5951,"lon":9.9625,"id":"20047","name":"Hirtshals Havn I","active":true},{"lat":57.5951,"lon":9.9625,"id":"20048","name":"Hirtshals Havn","active":false},{"lat":57.5942,"lon":9.9622,"id":"20049","name":"Hirtshals Havn","active":true},{"lat":57.4358,"lon":10.5475,"id":"20098","name":"Frederikshavn","active":false},{"lat":57.4358,"lon":10.5475,"id":"20101","name":"Frederikshavn I","active":false},{"lat":57.4357,"lon":10.5479,"id":"20101","name":"Frederikshavn I","active":true},{"lat":57.4357,"lon":10.5479,"id":"20102","name":"Frederikshavn II","active":true},{"lat":56.9901,"lon":10.3084,"id":"20262","name":"Hals Havn II","active":true},{"lat":57.0486,"lon":10.052,"id":"20299","name":"Grønlandshavnen I","active":true},{"lat":57.0488,"lon":9.9414,"id":"20302","name":"ÅLBORG ØST I","active":false},{"lat":57.0525,"lon":9.9576,"id":"20302","name":"Ålborg Øst I","active":true},{"lat":57.0284,"lon":9.4017,"id":"20333","name":"Haverslev Havn","active":true},{"lat":56.8924,"lon":9.1668,"id":"20412","name":"Rønbjerg Huse Havn","active":true},{"lat":56.9678,"lon":9.2459,"id":"20423","name":"Løgstør Havn","active":true},{"lat":56.6388,"lon":9.8038,"id":"20566","name":"Hobro Havn I","active":true},{"lat":56.6388,"lon":9.8038,"id":"20567","name":"Hobro Havn II","active":true},{"lat":56.6378,"lon":9.8094,"id":"20567","name":"Hobro Havn II","active":false},{"lat":56.7052,"lon":10.3292,"id":"20676","name":"Als Odde","active":true},{"lat":57.1216,"lon":8.6015,"id":"21008","name":"Hanstholm Havn","active":false},{"lat":57.1182,"lon":8.5943,"id":"21009","name":"Hanstholm Havn I","active":false},{"lat":57.12,"lon":8.5955,"id":"21009","name":"Hanstholm Havn I","active":true},{"lat":57.12,"lon":8.5955,"id":"21011","name":"Hanstholm Havn II","active":true},{"lat":56.9538,"lon":8.6941,"id":"21058","name":"Thisted Havn","active":true},{"lat":56.7948,"lon":8.8635,"id":"21138","name":"Nykøbing Mors Havn","active":true},{"lat":56.5701,"lon":9.0519,"id":"21191","name":"Skive Havn","active":true},{"lat":56.6105,"lon":10.3054,"id":"22008","name":"Udbyhøj Havn I","active":false},{"lat":56.607,"lon":10.3016,"id":"22008","name":"Udbyhøj Havn I","active":true},{"lat":56.607,"lon":10.3016,"id":"22009","name":"Udbyhøj Havn II","active":false},{"lat":56.6105,"lon":10.3054,"id":"22009","name":"Udbyhøj Havn II","active":true},{"lat":56.4569,"lon":10.0396,"id":"22058","name":"Randers Havn I","active":true},{"lat":56.4569,"lon":10.0396,"id":"22059","name":"Randers Havn II","active":true},{"lat":56.4121,"lon":10.922,"id":"22121","name":"Grenå Havn I","active":true},{"lat":56.4121,"lon":10.922,"id":"22122","name":"Grenå Havn II","active":true},{"lat":56.1466,"lon":10.2226,"id":"22331","name":"Århus Havn I","active":true},{"lat":56.1693,"lon":10.2236,"id":"22332","name":"Århus Havn","active":false},{"lat":56.1466,"lon":10.2226,"id":"22333","name":"Århus Havn II","active":true},{"lat":55.9121,"lon":10.2589,"id":"22598","name":"Hov Havn I","active":true},{"lat":55.9121,"lon":10.2589,"id":"22599","name":"Hov Havn II","active":true},{"lat":55.8549,"lon":9.8576,"id":"23126","name":"Horsens Havn S","active":true},{"lat":55.8561,"lon":9.8673,"id":"23128","name":"Horsens Havn N","active":true},{"lat":55.7156,"lon":10.0163,"id":"23131","name":"Juelsminde Havn II","active":true},{"lat":55.7156,"lon":10.0163,"id":"23132","name":"Juelsminde Havn","active":true},{"lat":55.7071,"lon":9.5431,"id":"23259","name":"Vejle Havn","active":true},{"lat":55.5595,"lon":9.753,"id":"23289","name":"Fredericia Havn II","active":true},{"lat":55.5602,"lon":9.7532,"id":"23292","name":"Fredericia Havn","active":false},{"lat":55.5602,"lon":9.7532,"id":"23293","name":"Fredericia Havn","active":false},{"lat":55.5595,"lon":9.753,"id":"23293","name":"Fredericia Havn","active":true},{"lat":55.4899,"lon":9.4824,"id":"23322","name":"Kolding Havn","active":true},{"lat":56.5507,"lon":8.3067,"id":"24032","name":"Lemvig Havn","active":true},{"lat":56.4945,"lon":8.5854,"id":"24053","name":"Struer","active":true},{"lat":55.4713,"lon":8.4237,"id":"25136","name":"FANØ","active":false},{"lat":55.4713,"lon":8.4237,"id":"25136","name":"Esbjerg Havn","active":true},{"lat":55.4401,"lon":8.2602,"id":"25137","name":"Grådyb Barre","active":true},{"lat":54.9967,"lon":11.8868,"id":"31232","name":"Vordingborg Havn","active":true},{"lat":55.4602,"lon":8.4397,"id":"25148","name":"Esbjerg Havn","active":false},{"lat":55.4602,"lon":8.4397,"id":"25149","name":"Esbjerg Havn I","active":false},{"lat":55.4606,"lon":8.4431,"id":"25149","name":"Esbjerg Havn I","active":true},{"lat":55.4606,"lon":8.4431,"id":"25151","name":"Esbjerg Havn II","active":true},{"lat":55.4602,"lon":8.4397,"id":"25152","name":"Esbjerg Havn","active":false},{"lat":55.0448,"lon":9.427,"id":"26239","name":"Åbenrå Havn","active":true},{"lat":54.9628,"lon":8.6619,"id":"26359","name":"Vidåslusen/Højer","active":false},{"lat":54.9947,"lon":9.9851,"id":"26457","name":"Fynshav Havn I","active":false},{"lat":54.9944,"lon":9.9856,"id":"26457","name":"Fynshav Havn I","active":true},{"lat":54.9947,"lon":9.985,"id":"26458","name":"Fynshav Havn","active":false},{"lat":54.9944,"lon":9.9856,"id":"26459","name":"Fynshav Havn II","active":true},{"lat":55.0604,"lon":10.6214,"id":"27000","name":"Svendborg","active":true},{"lat":57.2961,"lon":10.9241,"id":"27014","name":"Vesterø Havn","active":true},{"lat":55.8155,"lon":10.6399,"id":"27083","name":"Ballen Havn II","active":true},{"lat":55.8155,"lon":10.6399,"id":"27084","name":"Ballen Havn","active":true},{"lat":55.516,"lon":10.5701,"id":"28068","name":"GABET","active":false},{"lat":55.4689,"lon":10.5301,"id":"28068","name":"ODENSE FJORD","active":true},{"lat":55.4388,"lon":10.4214,"id":"28086","name":"ODENSE FJORD","active":false},{"lat":55.4376,"lon":10.4226,"id":"28086","name":"Odense Kanal Stige Ø","active":true},{"lat":55.4386,"lon":10.4245,"id":"28087","name":"ODENSE FJORD STIGE Ø","active":false},{"lat":55.4386,"lon":10.4245,"id":"28087","name":"Odense Fjord Stige Ø","active":true},{"lat":55.5064,"lon":9.7362,"id":"28119","name":"Middelfart Havn","active":true},{"lat":55.4925,"lon":9.7292,"id":"28121","name":"Middelfart Lystbådehavn","active":true},{"lat":55.2878,"lon":10.8264,"id":"28231","name":"Slipshavn II","active":true},{"lat":55.288,"lon":10.8268,"id":"28232","name":"Slipshavn","active":false},{"lat":55.288,"lon":10.8268,"id":"28233","name":"Slipshavn","active":false},{"lat":55.2878,"lon":10.8264,"id":"28234","name":"Slipshavn","active":true},{"lat":54.7516,"lon":10.6724,"id":"28547","name":"Bagenkop Havn II","active":true},{"lat":54.7517,"lon":10.6724,"id":"28548","name":"Bagenkop Havn","active":true},{"lat":55.9728,"lon":11.3694,"id":"29002","name":"Havnebyen/Sjællands Odde","active":true},{"lat":55.9436,"lon":11.7685,"id":"29006","name":"Rørvig Havn","active":true},{"lat":55.9134,"lon":11.6752,"id":"29014","name":"Nykøbing Sjælland Havn","active":true},{"lat":55.7214,"lon":11.7089,"id":"29038","name":"Holbæk Havn I","active":true},{"lat":55.7214,"lon":11.7089,"id":"29039","name":"Holbæk Havn II","active":true},{"lat":55.6736,"lon":11.0973,"id":"29141","name":"Kalundborg Havn","active":true},{"lat":55.5173,"lon":11.1194,"id":"29336","name":"Reersø Havn","active":true},{"lat":55.3355,"lon":11.139,"id":"29392","name":"Korsør Havn","active":false},{"lat":55.3355,"lon":11.139,"id":"29393","name":"Korsør Havn I","active":false},{"lat":55.3315,"lon":11.1409,"id":"29393","name":"Korsør Havn I","active":false},{"lat":55.3307,"lon":11.1422,"id":"29393","name":"Korsør Havn I","active":true},{"lat":55.3307,"lon":11.1422,"id":"29394","name":"Korsør Havn II","active":true},{"lat":55.3323,"lon":11.1309,"id":"29395","name":"Korsør Fiskerihavn","active":true},{"lat":55.2518,"lon":11.2879,"id":"29421","name":"Skælskør Havn","active":true},{"lat":55.2458,"lon":11.2469,"id":"29422","name":"Skælskør Fjord","active":true},{"lat":56.0934,"lon":12.4571,"id":"30015","name":"Hornbæk Havn II","active":true},{"lat":56.0934,"lon":12.4571,"id":"30017","name":"Hornbæk Havn","active":true},{"lat":56.0934,"lon":12.4571,"id":"30018","name":"Hornbæk Havn","active":false},{"lat":55.9534,"lon":12.5353,"id":"30042","name":"Sletten Havn","active":true},{"lat":55.9653,"lon":12.0005,"id":"30106","name":"Frederiksværk Havn","active":true},{"lat":55.9655,"lon":11.8448,"id":"30112","name":"Hundested Havn","active":true},{"lat":55.8563,"lon":12.0091,"id":"30119","name":"Jægerspris Kignæs Havn","active":true},{"lat":55.8117,"lon":11.8773,"id":"30121","name":"Kyndbyværket","active":true},{"lat":55.8278,"lon":12.0626,"id":"30129","name":"Frederikssund S","active":true},{"lat":55.8491,"lon":12.5715,"id":"30202","name":"Vedbæk Havn I","active":true},{"lat":55.8491,"lon":12.5715,"id":"30203","name":"Vedbæk Havn II","active":true},{"lat":55.7316,"lon":12.5823,"id":"30328","name":"Hellerup Havn","active":true},{"lat":55.6426,"lon":12.6514,"id":"30333","name":"Kastrup Havn II","active":true},{"lat":55.6894,"lon":12.5997,"id":"30334","name":"Københavns Havn II","active":true},{"lat":55.7042,"lon":12.5988,"id":"30336","name":"Københavns Havn","active":false},{"lat":55.7044,"lon":12.599,"id":"30336","name":"Københavns Havn","active":false},{"lat":55.7043,"lon":12.5989,"id":"30336","name":"Københavns Havn","active":false},{"lat":55.6894,"lon":12.5997,"id":"30336","name":"Københavns Havn","active":true},{"lat":55.6894,"lon":12.5992,"id":"30337","name":"Københavns Havn","active":false},{"lat":55.6894,"lon":12.5992,"id":"30338","name":"Københavns Havn","active":false},{"lat":55.6896,"lon":12.5993,"id":"30339","name":"Københavns Havn","active":false},{"lat":55.6894,"lon":12.5997,"id":"30341","name":"Københavns Havn (Old)","active":false},{"lat":55.7043,"lon":12.5989,"id":"30341","name":"Københavns Havn (Old)","active":false},{"lat":55.6361,"lon":12.6865,"id":"30346","name":"Nordre Røse Fyr","active":false},{"lat":55.5364,"lon":12.7113,"id":"30357","name":"Drogden Fyr","active":true},{"lat":55.5935,"lon":12.6785,"id":"30361","name":"Dragør Havn I","active":true},{"lat":55.5935,"lon":12.6785,"id":"30363","name":"Dragør Havn II","active":true},{"lat":55.5984,"lon":12.3565,"id":"30396","name":"Hundige Havn","active":true},{"lat":55.6509,"lon":12.0771,"id":"30407","name":"Roskilde Havn I","active":true},{"lat":55.6509,"lon":12.0771,"id":"30409","name":"Roskilde Havn II","active":true},{"lat":55.4555,"lon":12.1965,"id":"30478","name":"Køge Havn I","active":true},{"lat":55.4555,"lon":12.1965,"id":"30479","name":"Køge Havn II","active":true},{"lat":55.2543,"lon":12.3744,"id":"31061","name":"Rødvig Havn II","active":true},{"lat":55.2543,"lon":12.3744,"id":"31063","name":"Rødvig Havn","active":true},{"lat":55.2533,"lon":12.3734,"id":"31063","name":"Rødvig Havn","active":false},{"lat":55.1251,"lon":12.0425,"id":"31212","name":"Præstø Havn","active":true},{"lat":54.9838,"lon":12.2803,"id":"31272","name":"Stege Havn","active":true},{"lat":54.953,"lon":12.4651,"id":"31282","name":"Klintholm Havn","active":true},{"lat":54.8279,"lon":11.1364,"id":"31417","name":"Nakskov I","active":false},{"lat":54.828,"lon":11.1363,"id":"31417","name":"Nakskov I","active":true},{"lat":54.8023,"lon":11.6353,"id":"31463","name":"Sakskøbing Havn","active":true},{"lat":54.8352,"lon":11.7944,"id":"31473","name":"Guldborgsundtunnel Falster","active":false},{"lat":54.835,"lon":11.8002,"id":"31473","name":"Guldborgsundtunnel Falster","active":true},{"lat":54.7701,"lon":11.861,"id":"31513","name":"Nykøbing Falster Havn","active":true},{"lat":54.6551,"lon":11.3474,"id":"31572","name":"Rødbyhavns Havn","active":false},{"lat":54.6551,"lon":11.3474,"id":"31573","name":"Rødbyhavns Havn I","active":false},{"lat":54.6561,"lon":11.3475,"id":"31573","name":"Rødbyhavns Havn I","active":true},{"lat":54.6561,"lon":11.3475,"id":"31574","name":"Rødbyhavns Havn II","active":true},{"lat":54.5723,"lon":11.9241,"id":"31616","name":"Gedser Havn I","active":false},{"lat":54.5721,"lon":11.9245,"id":"31616","name":"Gedser Havn I","active":true},{"lat":54.5723,"lon":11.9241,"id":"31618","name":"Gedser Havn","active":false},{"lat":54.5721,"lon":11.9245,"id":"31623","name":"Gedser Havn II","active":true},{"lat":55.249,"lon":14.8368,"id":"32048","name":"Tejn Havn","active":true},{"lat":56.7053,"lon":8.2225,"id":"9004201","name":"Thyborøn Havn","active":true},{"lat":56.7077,"lon":8.2088,"id":"9004203","name":"Thyborøn Kyst","active":true},{"lat":56.5246,"lon":8.1152,"id":"9004303","name":"Ferring","active":true},{"lat":56.3704,"lon":8.1201,"id":"9005101","name":"Thorsminde Havn","active":true},{"lat":56.3726,"lon":8.1136,"id":"9005103","name":"Thorsminde Kyst I","active":true},{"lat":56.3726,"lon":8.1136,"id":"9005104","name":"Thorsminde Kyst II","active":true},{"lat":56.3716,"lon":8.1259,"id":"9005110","name":"Thorsminde Fjord","active":true},{"lat":56.4165,"lon":8.1729,"id":"9005112","name":"Nees","active":true},{"lat":56.2959,"lon":8.2768,"id":"9005113","name":"Felsted Kog/Klosterhul","active":true},{"lat":56.0005,"lon":8.129,"id":"9005201","name":"Hvide Sande Havn","active":true},{"lat":55.9989,"lon":8.1145,"id":"9005203","name":"Hvide Sande Indsejling","active":false},{"lat":55.9967,"lon":8.1098,"id":"9005203","name":"Hvide Sande Indsejling","active":false},{"lat":56.0011,"lon":8.1218,"id":"9005203","name":"Hvide Sande Indsejling","active":true},{"lat":55.9999,"lon":8.1295,"id":"9005210","name":"Hvide Sande Fjord","active":true},{"lat":56.0875,"lon":8.2396,"id":"9005212","name":"Ringkøbing Havn","active":true},{"lat":55.8494,"lon":8.2794,"id":"9005213","name":"Bork Havn","active":true},{"lat":55.4716,"lon":8.4237,"id":"9006401","name":"Esbjerg Havn","active":true},{"lat":54.9628,"lon":8.6619,"id":"9006501","name":"Vidåslusen/Højer","active":true},{"lat":54.9628,"lon":8.6619,"id":"9006502","name":"Vidåslusen/Højer II","active":true},{"lat":55.1308,"lon":8.6858,"id":"9006601","name":"Ballum Sluse","active":true},{"lat":55.34,"lon":8.676,"id":"9006701","name":"Ribe Kammersluse I","active":true},{"lat":55.339,"lon":8.6725,"id":"9006703","name":"Ribe Kammersluse II","active":false},{"lat":55.3405,"lon":8.6724,"id":"9006703","name":"Ribe Kammersluse II","active":true},{"lat":55.0871,"lon":8.5654,"id":"9006801","name":"Havneby Havn I","active":true},{"lat":55.0871,"lon":8.5654,"id":"9006802","name":"Havneby Havn II","active":true},{"lat":55.1863,"lon":8.6875,"id":"9006901","name":"Brøns Sluse I","active":true},{"lat":55.1863,"lon":8.6875,"id":"9006902","name":"Brøns Sluse II","active":true},{"lat":55.2764,"lon":8.5739,"id":"9007101","name":"Mandø I","active":true},{"lat":55.2764,"lon":8.5739,"id":"9007102","name":"Mandø II","active":true},{"lat":55.2519,"lon":9.5092,"id":"9010101","name":"Haderslev Havn I","active":true},{"lat":55.2519,"lon":9.5092,"id":"9010102","name":"Haderslev Havn II","active":true},{"lat":54.9107,"lon":9.7853,"id":"9010201","name":"Sønderborg Havn I","active":true},{"lat":54.9107,"lon":9.7853,"id":"9010202","name":"Sønderborg Havn II","active":true},{"lat":55.5663,"lon":10.08,"id":"9020101","name":"Bogense Havn I","active":true},{"lat":55.5663,"lon":10.08,"id":"9020102","name":"Bogense Havn II","active":true},{"lat":55.2706,"lon":9.8897,"id":"9020201","name":"Assens Havn I","active":true},{"lat":55.2706,"lon":9.8897,"id":"9020202","name":"Assens Havn II","active":true},{"lat":55.0934,"lon":10.2412,"id":"9020301","name":"Fåborg Havn I","active":true},{"lat":55.0934,"lon":10.2412,"id":"9020302","name":"Fåborg Havn II","active":true},{"lat":55.4508,"lon":10.6651,"id":"9020401","name":"Kerteminde Havn I","active":true},{"lat":55.4508,"lon":10.6651,"id":"9020402","name":"Kerteminde Havn II","active":true},{"lat":55.1766,"lon":11.6471,"id":"9030101","name":"Karrebæksminde I","active":true},{"lat":55.1766,"lon":11.6471,"id":"9030102","name":"Karrebæksminde II","active":true},{"lat":54.995,"lon":12.1666,"id":"9030201","name":"Kalvehave I","active":true},{"lat":54.995,"lon":12.1666,"id":"9030202","name":"Kalvehave II","active":true},{"lat":54.8231,"lon":12.1373,"id":"9030301","name":"Hesnæs Havn I","active":true},{"lat":54.8231,"lon":12.1373,"id":"9030302","name":"Hesnæs Havn II","active":true},{"lat":55.0932,"lon":14.6896,"id":"9030401","name":"Rønne Havn I","active":true},{"lat":55.0932,"lon":14.6896,"id":"9030402","name":"Rønne Havn II","active":true},{"lat":54.8368,"lon":11.4879,"id":"9030501","name":"Bandholm Havn I","active":true},{"lat":54.8368,"lon":11.4879,"id":"9030502","name":"Bandholm Havn II","active":true}],"climateData":[{"lat":57.5705,"lon":10.1074,"id":"05005","name":"Uggerby","active":true},{"lat":57.4185,"lon":9.7607,"id":"05009","name":"Nørre Lyngby N","active":false},{"lat":57.4219,"lon":9.7612,"id":"05009","name":"Nørre Lyngby N","active":true},{"lat":57.4029,"lon":10.2704,"id":"05015","name":"Lendum","active":true},{"lat":57.2746,"lon":11.0292,"id":"05031","name":"Byrum","active":true},{"lat":57.2215,"lon":10.471,"id":"05035","name":"Voerså Hede","active":true},{"lat":56.9564,"lon":10.2232,"id":"05042","name":"Møllegård Huse","active":true},{"lat":56.8136,"lon":9.8247,"id":"05065","name":"Mørkeskov","active":false},{"lat":56.814,"lon":9.8245,"id":"05065","name":"Mørkeskov","active":true},{"lat":56.7157,"lon":10.1644,"id":"05070","name":"Havnø","active":true},{"lat":56.6646,"lon":9.7204,"id":"05075","name":"Hørby","active":false},{"lat":56.6509,"lon":9.7012,"id":"05075","name":"Hannerup","active":true},{"lat":56.879,"lon":9.4041,"id":"05081","name":"Gatten","active":true},{"lat":57.0143,"lon":9.2889,"id":"05085","name":"Aggersund","active":false},{"lat":57.0143,"lon":9.2877,"id":"05085","name":"Aggersund","active":true},{"lat":57.1518,"lon":8.9649,"id":"05089","name":"Lild Strand","active":true},{"lat":56.9514,"lon":8.3774,"id":"05095","name":"Nørre Vorupør","active":false},{"lat":56.951,"lon":8.3769,"id":"05095","name":"Nørre Vorupør","active":true},{"lat":56.8334,"lon":8.7296,"id":"05105","name":"Erslev","active":true},{"lat":56.7637,"lon":9.0945,"id":"05109","name":"Junget","active":true},{"lat":56.2763,"lon":9.6213,"id":"05135","name":"Grønbæk","active":false},{"lat":56.2761,"lon":9.6256,"id":"05135","name":"Grønbæk","active":true},{"lat":56.5665,"lon":10.1004,"id":"05140","name":"Hald","active":true},{"lat":56.5062,"lon":10.4403,"id":"05150","name":"Hevringholm","active":true},{"lat":56.1103,"lon":10.5466,"id":"05160","name":"Sibirien","active":true},{"lat":55.8322,"lon":10.6185,"id":"05165","name":"Tranebjerg Øst","active":false},{"lat":55.9126,"lon":10.2535,"id":"05169","name":"Hov","active":false},{"lat":55.9117,"lon":10.2565,"id":"05169","name":"Hov","active":false},{"lat":55.9115,"lon":10.253,"id":"05169","name":"Hov","active":true},{"lat":56.1496,"lon":9.7877,"id":"05185","name":"Flensted","active":false},{"lat":56.1496,"lon":9.7875,"id":"05185","name":"Flensted","active":false},{"lat":56.0761,"lon":9.3298,"id":"05199","name":"Gludsted Plantage Nv","active":false},{"lat":55.9603,"lon":9.3768,"id":"05202","name":"Nørre Snede","active":true},{"lat":55.961,"lon":9.7022,"id":"05205","name":"Vestbirk","active":true},{"lat":55.7102,"lon":9.9962,"id":"05220","name":"Juelsminde","active":true},{"lat":55.8314,"lon":9.5533,"id":"05225","name":"Hesselballe","active":false},{"lat":55.8311,"lon":9.5531,"id":"05225","name":"Hesselballe","active":true},{"lat":55.8528,"lon":9.0163,"id":"05269","name":"Blåhøj Kirkeby","active":false},{"lat":55.8528,"lon":9.0162,"id":"05269","name":"Blåhøj Kirkeby","active":false},{"lat":55.848,"lon":9.0164,"id":"05269","name":"Blåhøj Kirkeby","active":true},{"lat":55.9654,"lon":9.1168,"id":"05272","name":"Brande","active":true},{"lat":56.0372,"lon":9.1594,"id":"05276","name":"Voulund Testfelt P","active":false},{"lat":56.0626,"lon":8.9854,"id":"05277","name":"Høgild","active":true},{"lat":56.6489,"lon":8.5246,"id":"05290","name":"Hvidbjerg","active":false},{"lat":56.6553,"lon":8.5476,"id":"05290","name":"Semb","active":true},{"lat":56.5032,"lon":8.1465,"id":"05296","name":"Trans","active":true},{"lat":56.481,"lon":8.5653,"id":"05298","name":"Struer","active":true},{"lat":56.2604,"lon":8.1659,"id":"05300","name":"Øby","active":false},{"lat":56.2601,"lon":8.1653,"id":"05300","name":"Øby","active":true},{"lat":56.1828,"lon":8.4716,"id":"05305","name":"Grønbjerg","active":false},{"lat":56.1826,"lon":8.4712,"id":"05305","name":"Grønbjerg","active":false},{"lat":56.1789,"lon":8.4795,"id":"05305","name":"Grønbjerg","active":false},{"lat":56.1837,"lon":8.4871,"id":"05305","name":"Grønbjerg","active":true},{"lat":55.7246,"lon":8.6933,"id":"05320","name":"Skovlund","active":false},{"lat":55.7247,"lon":8.6933,"id":"05320","name":"Skovlund","active":false},{"lat":55.7246,"lon":8.6932,"id":"05320","name":"Skovlund","active":true},{"lat":55.7199,"lon":8.3425,"id":"05329","name":"Outrup","active":false},{"lat":55.723,"lon":8.3327,"id":"05329","name":"Outrup","active":true},{"lat":55.4929,"lon":8.9036,"id":"05343","name":"Holsted","active":true},{"lat":55.3286,"lon":8.7433,"id":"05345","name":"Ribe Renseanlæg","active":false},{"lat":55.329,"lon":8.7436,"id":"05345","name":"Ribe Renseanlæg","active":true},{"lat":55.0561,"lon":8.8326,"id":"05350","name":"Bredebro","active":false},{"lat":55.0562,"lon":8.8327,"id":"05350","name":"Bredebro","active":true},{"lat":54.9872,"lon":8.6652,"id":"05355","name":"Emmerlev Klev","active":true},{"lat":54.9377,"lon":9.4092,"id":"05365","name":"Kliplev","active":false},{"lat":54.9316,"lon":9.4116,"id":"05365","name":"Kliplev","active":true},{"lat":55.0646,"lon":9.6811,"id":"05375","name":"Nørreløkke","active":false},{"lat":55.0646,"lon":9.68,"id":"05375","name":"Nørreløkke","active":true},{"lat":55.147,"lon":9.2058,"id":"05381","name":"Rangstrup","active":false},{"lat":55.147,"lon":9.2057,"id":"05381","name":"Rangstrup","active":true},{"lat":55.2217,"lon":9.292,"id":"05384","name":"Vojens Airport","active":true},{"lat":55.2555,"lon":9.6684,"id":"05395","name":"Hajstrup","active":true},{"lat":55.4927,"lon":9.8949,"id":"05400","name":"Båring","active":false},{"lat":55.4935,"lon":9.8953,"id":"05400","name":"Båring","active":true},{"lat":55.5815,"lon":10.393,"id":"05406","name":"Tørresø","active":true},{"lat":55.4749,"lon":10.3305,"id":"05408","name":"H. C. Andersen Airport","active":false},{"lat":55.4709,"lon":10.3188,"id":"05408","name":"H. C. Andersen Airport","active":true},{"lat":55.0977,"lon":10.1025,"id":"05435","name":"Bøjden","active":false},{"lat":55.0978,"lon":10.1009,"id":"05435","name":"Bøjden","active":true},{"lat":55.0741,"lon":10.4211,"id":"05440","name":"Ulbølle","active":false},{"lat":55.0721,"lon":10.4249,"id":"05440","name":"Ulbølle","active":true},{"lat":54.7567,"lon":10.7094,"id":"05450","name":"Søndenbro","active":true},{"lat":54.9463,"lon":10.7234,"id":"05455","name":"Rudkøbing","active":true},{"lat":55.3041,"lon":10.7279,"id":"05469","name":"Rosilde","active":false},{"lat":55.3041,"lon":10.728,"id":"05469","name":"Rosilde","active":false},{"lat":55.3474,"lon":10.7618,"id":"05469","name":"Rosilde","active":false},{"lat":55.3474,"lon":10.7618,"id":"05469","name":"Juelsberg","active":false},{"lat":55.3474,"lon":10.7618,"id":"05469","name":"Regstrup","active":true},{"lat":55.4069,"lon":11.8623,"id":"05499","name":"Mulstrup","active":false},{"lat":55.4069,"lon":11.8621,"id":"05499","name":"Mulstrup","active":false},{"lat":55.4026,"lon":11.8648,"id":"05499","name":"Mulstrup","active":true},{"lat":55.5633,"lon":11.709,"id":"05505","name":"Tåstrup Huse","active":false},{"lat":55.5633,"lon":11.709,"id":"05505","name":"Store Merløse","active":false},{"lat":55.5506,"lon":11.7039,"id":"05505","name":"Store Merløse","active":true},{"lat":55.5271,"lon":11.238,"id":"05510","name":"Rye","active":false},{"lat":55.5266,"lon":11.2383,"id":"05510","name":"Rye","active":false},{"lat":55.5183,"lon":11.2329,"id":"05510","name":"Rye","active":false},{"lat":55.5184,"lon":11.2328,"id":"05510","name":"Rye","active":true},{"lat":55.7521,"lon":11.3309,"id":"05529","name":"Havnsø","active":false},{"lat":55.7489,"lon":11.3374,"id":"05529","name":"Havnsø","active":true},{"lat":55.6366,"lon":11.4942,"id":"05537","name":"Mørkøv Syd","active":true},{"lat":55.8689,"lon":11.6053,"id":"05545","name":"Kollekolle","active":false},{"lat":55.8687,"lon":11.6064,"id":"05545","name":"Kollekolle","active":false},{"lat":55.8601,"lon":11.6284,"id":"05545","name":"Kollekolle","active":true},{"lat":56.0428,"lon":12.292,"id":"05575","name":"Græsted","active":false},{"lat":56.0429,"lon":12.2918,"id":"05575","name":"Græsted","active":true},{"lat":55.6878,"lon":12.5742,"id":"05735","name":"Botanisk Have","active":false},{"lat":55.6877,"lon":12.5739,"id":"05735","name":"Botanisk Have","active":false},{"lat":55.6858,"lon":12.5768,"id":"05735","name":"Livgardens Kaserne","active":false},{"lat":55.6866,"lon":12.5755,"id":"05735","name":"Botanisk Have","active":true},{"lat":55.2932,"lon":12.4223,"id":"05880","name":"Møllebjerggård","active":false},{"lat":55.2931,"lon":12.4218,"id":"05880","name":"Møllebjerggård","active":true},{"lat":55.2075,"lon":12.098,"id":"05889","name":"Orup","active":false},{"lat":55.2076,"lon":12.0981,"id":"05889","name":"Orup","active":true},{"lat":55.0983,"lon":11.8285,"id":"05935","name":"Køng","active":false},{"lat":55.0987,"lon":11.8285,"id":"05935","name":"Køng","active":true},{"lat":54.9798,"lon":11.5336,"id":"05945","name":"Nørreby","active":false},{"lat":54.98,"lon":11.5336,"id":"05945","name":"Nørreby","active":true},{"lat":54.826,"lon":11.1541,"id":"05960","name":"Nakskov","active":false},{"lat":54.8238,"lon":11.1539,"id":"05960","name":"Nakskov","active":false},{"lat":54.6573,"lon":11.3515,"id":"05970","name":"Rødbyhavn","active":true},{"lat":54.7793,"lon":11.931,"id":"05981","name":"Bjørup","active":false},{"lat":54.7793,"lon":11.9312,"id":"05981","name":"Bjørup","active":true},{"lat":54.9922,"lon":12.4538,"id":"05986","name":"Ny Borre","active":false},{"lat":54.9923,"lon":12.4537,"id":"05986","name":"Ny Borre","active":false},{"lat":54.9963,"lon":12.444,"id":"05986","name":"Borre","active":false},{"lat":54.96,"lon":12.24,"id":"05986","name":"Neble","active":true},{"lat":55.163,"lon":14.9683,"id":"05994","name":"Østerlars","active":true},{"lat":56.93,"lon":8.6412,"id":"06019","name":"Silstrup","active":true},{"lat":57.1125,"lon":8.5991,"id":"06021","name":"HANSTHOLM FYR","active":false},{"lat":57.122,"lon":8.5949,"id":"06021","name":"Hanstholm","active":false},{"lat":57.1248,"lon":8.6023,"id":"06021","name":"Hanstholm","active":true},{"lat":57.0482,"lon":10.0521,"id":"06029","name":"Grønlandshavnen","active":true},{"lat":57.0963,"lon":9.8505,"id":"06030","name":"Flyvestation Ålborg","active":true},{"lat":57.1852,"lon":9.9527,"id":"06031","name":"TYLSTRUP II","active":false},{"lat":57.1852,"lon":9.9527,"id":"06031","name":"TYLSTRUP","active":false},{"lat":57.1852,"lon":9.9527,"id":"06031","name":"Tylstrup","active":true},{"lat":57.3828,"lon":10.3349,"id":"06032","name":"Stenhøj","active":true},{"lat":57.5845,"lon":9.9421,"id":"06033","name":"HIRTSHALS FYR","active":false},{"lat":57.5955,"lon":9.958,"id":"06033","name":"Hirtshals","active":true},{"lat":57.2964,"lon":10.9229,"id":"06038","name":"Vesterø Havn","active":true},{"lat":56.1618,"lon":9.9033,"id":"06039","name":"Galten","active":true},{"lat":57.7363,"lon":10.6318,"id":"06041","name":"Skagen Fyr","active":false},{"lat":57.7364,"lon":10.6316,"id":"06041","name":"Skagen Fyr","active":true},{"lat":57.4361,"lon":10.549,"id":"06042","name":"Frederikshavn","active":true},{"lat":57.4064,"lon":10.5157,"id":"06043","name":"Frederikshavn","active":false},{"lat":57.2189,"lon":10.6723,"id":"06044","name":"LÆSØ RENDE FYR","active":false},{"lat":56.9902,"lon":10.3089,"id":"06044","name":"Hals","active":true},{"lat":56.7141,"lon":10.1169,"id":"06048","name":"HADSUNDBROEN","active":false},{"lat":56.5604,"lon":10.0929,"id":"06049","name":"Hald Vest","active":true},{"lat":56.7637,"lon":8.3207,"id":"06051","name":"Vestervig","active":false},{"lat":56.7687,"lon":8.3214,"id":"06051","name":"Vestervig","active":true},{"lat":56.705,"lon":8.2206,"id":"06052","name":"Thyborøn","active":false},{"lat":56.7004,"lon":8.2215,"id":"06052","name":"Thyborøn","active":false},{"lat":56.7068,"lon":8.215,"id":"06052","name":"Thyborøn","active":true},{"lat":56.3717,"lon":8.1206,"id":"06055","name":"Torsminde","active":true},{"lat":56.383,"lon":8.6705,"id":"06056","name":"Mejrup","active":true},{"lat":56.0005,"lon":8.1293,"id":"06058","name":"Hvide Sande","active":false},{"lat":56.0072,"lon":8.1413,"id":"06058","name":"Hvide Sande","active":true},{"lat":56.2935,"lon":9.1138,"id":"06060","name":"Flyvestation Karup","active":false},{"lat":56.2934,"lon":9.1139,"id":"06060","name":"Flyvestation Karup","active":true},{"lat":56.5536,"lon":9.1648,"id":"06062","name":"SKIVE LUFTHAVN","active":false},{"lat":56.891,"lon":9.1654,"id":"06063","name":"Rønbjerg Huse Havn","active":true},{"lat":56.6928,"lon":9.482,"id":"06065","name":"Ålestrup","active":false},{"lat":56.6932,"lon":9.4968,"id":"06065","name":"Ålestrup","active":false},{"lat":56.7558,"lon":9.5067,"id":"06065","name":"Års Syd","active":true},{"lat":55.9912,"lon":8.3538,"id":"06066","name":"Stauning Lufthavn","active":true},{"lat":56.0939,"lon":9.1811,"id":"06068","name":"Isenvad","active":true},{"lat":56.4931,"lon":9.5709,"id":"06069","name":"Foulum","active":true},{"lat":56.3083,"lon":10.6254,"id":"06070","name":"Århus Lufthavn","active":true},{"lat":56.4435,"lon":10.9574,"id":"06071","name":"Fornæs Fyr","active":false},{"lat":56.3027,"lon":10.1272,"id":"06072","name":"Ødum","active":true},{"lat":56.0954,"lon":10.5134,"id":"06073","name":"Sletterhage Fyr","active":false},{"lat":56.0955,"lon":10.5135,"id":"06073","name":"Sletterhage Fyr","active":true},{"lat":56.1945,"lon":10.1703,"id":"06074","name":"Kirstinesminde Flyveplads","active":false},{"lat":56.0803,"lon":10.1353,"id":"06074","name":"Århus Syd","active":false},{"lat":56.736,"lon":11.6511,"id":"06079","name":"Anholt Fyr","active":false},{"lat":56.7034,"lon":11.547,"id":"06079","name":"Anholt By","active":false},{"lat":56.7011,"lon":11.5436,"id":"06079","name":"Anholt By","active":false},{"lat":56.7169,"lon":11.5098,"id":"06079","name":"Anholt Havn","active":true},{"lat":55.5281,"lon":8.5626,"id":"06080","name":"Esbjerg Lufthavn","active":false},{"lat":55.5281,"lon":8.5627,"id":"06080","name":"Esbjerg Lufthavn","active":true},{"lat":55.5576,"lon":8.083,"id":"06081","name":"Blåvandshuk Fyr","active":false},{"lat":55.5575,"lon":8.0828,"id":"06081","name":"Blåvandshuk Fyr","active":true},{"lat":55.9591,"lon":8.6242,"id":"06082","name":"Borris","active":true},{"lat":55.4483,"lon":8.4003,"id":"06088","name":"Nordby","active":false},{"lat":55.4484,"lon":8.4,"id":"06088","name":"Nordby","active":false},{"lat":55.4426,"lon":8.3869,"id":"06088","name":"Nordby","active":true},{"lat":55.4956,"lon":8.398,"id":"06089","name":"Sædenstrand Fyr","active":false},{"lat":55.2908,"lon":8.6551,"id":"06093","name":"Vester Vedsted","active":false},{"lat":55.1908,"lon":8.56,"id":"06096","name":"Rømø/Juvre","active":false},{"lat":55.1904,"lon":8.5599,"id":"06096","name":"Rømø/Juvre","active":true},{"lat":55.868,"lon":9.7872,"id":"06102","name":"HORSENS/BYGHOLM","active":false},{"lat":55.8583,"lon":9.7985,"id":"06102","name":"Bygholm Landbrugsskole","active":true},{"lat":55.7379,"lon":9.1674,"id":"06104","name":"Billund Lufthavn","active":true},{"lat":55.7383,"lon":9.1744,"id":"06104","name":"Billund Lufthavn","active":false},{"lat":55.4376,"lon":9.3338,"id":"06108","name":"Kolding Lufthavn","active":true},{"lat":55.4715,"lon":9.1124,"id":"06109","name":"ASKOV II","active":false},{"lat":55.4715,"lon":9.1124,"id":"06109","name":"ASKOV","active":false},{"lat":55.4715,"lon":9.1124,"id":"06109","name":"Askov","active":true},{"lat":55.2251,"lon":9.2634,"id":"06110","name":"Flyvestation Skrydstrup","active":false},{"lat":55.2252,"lon":9.2634,"id":"06110","name":"Flyvestation Skrydstrup","active":true},{"lat":55.2976,"lon":9.7994,"id":"06111","name":"Bågø Fyr","active":false},{"lat":54.8987,"lon":9.123,"id":"06116","name":"Store Jyndevad","active":false},{"lat":54.8986,"lon":9.1229,"id":"06116","name":"Store Jyndevad","active":false},{"lat":54.8978,"lon":9.1282,"id":"06116","name":"Store Jyndevad","active":false},{"lat":54.8977,"lon":9.1284,"id":"06116","name":"Store Jyndevad","active":true},{"lat":54.9616,"lon":9.793,"id":"06118","name":"Sønderborg Lufthavn","active":true},{"lat":54.8529,"lon":9.988,"id":"06119","name":"Kegnæs Fyr","active":false},{"lat":54.8528,"lon":9.988,"id":"06119","name":"Kegnæs Fyr","active":false},{"lat":54.8527,"lon":9.9881,"id":"06119","name":"Kegnæs Fyr","active":true},{"lat":55.4735,"lon":10.3297,"id":"06120","name":"Odense Lufthavn","active":false},{"lat":55.4749,"lon":10.3305,"id":"06120","name":"Odense Lufthavn","active":false},{"lat":55.4748,"lon":10.3304,"id":"06120","name":"H. C. Andersen Airport","active":false},{"lat":55.4749,"lon":10.3305,"id":"06120","name":"H. C. Andersen Airport","active":true},{"lat":55.3106,"lon":9.8928,"id":"06123","name":"Tvingsbjerg Fyr","active":false},{"lat":55.2444,"lon":9.8882,"id":"06123","name":"Assens/Torø","active":true},{"lat":55.0142,"lon":10.5686,"id":"06124","name":"Sydfyns Flyveplads","active":false},{"lat":55.0144,"lon":10.5693,"id":"06124","name":"Sydfyns Flyveplads","active":false},{"lat":55.0144,"lon":10.5693,"id":"06124","name":"Elvira Madigan Airport","active":true},{"lat":55.3088,"lon":10.4398,"id":"06126","name":"Årslev","active":true},{"lat":55.8469,"lon":10.596,"id":"06132","name":"TRANEBJERG","active":false},{"lat":55.8475,"lon":10.5967,"id":"06132","name":"TRANEBJERG","active":false},{"lat":55.8315,"lon":10.6217,"id":"06132","name":"Tranebjerg Øst","active":false},{"lat":55.811,"lon":10.5839,"id":"06134","name":"Tranebjerg Syd","active":true},{"lat":55.3224,"lon":11.3879,"id":"06135","name":"Flakkebjerg","active":true},{"lat":55.2465,"lon":11.3285,"id":"06136","name":"Tystofte","active":true},{"lat":54.8205,"lon":10.9939,"id":"06138","name":"Langø","active":true},{"lat":54.7309,"lon":10.7216,"id":"06139","name":"KELDSNOR FYR","active":false},{"lat":54.8275,"lon":11.3292,"id":"06141","name":"Abed","active":true},{"lat":54.8357,"lon":10.9617,"id":"06142","name":"ALBUEN FYR","active":false},{"lat":54.8357,"lon":10.9604,"id":"06142","name":"ALBUEN FYR","active":false},{"lat":54.6977,"lon":11.4451,"id":"06143","name":"MARIBO FLYVEPLADS","active":false},{"lat":54.6977,"lon":11.4451,"id":"06143","name":"LOLLAND FALSTER AIRPORT","active":false},{"lat":54.6977,"lon":11.4451,"id":"06143","name":"Lolland Falster Airport","active":true},{"lat":54.4536,"lon":12.1791,"id":"06147","name":"Gedser Rev Fyrskib","active":false},{"lat":54.879,"lon":12.1841,"id":"06147","name":"Vindebæk Kyst","active":true},{"lat":54.5639,"lon":11.964,"id":"06149","name":"Gedser Fyr","active":false},{"lat":54.56,"lon":11.9709,"id":"06149","name":"Gedser Odde","active":false},{"lat":54.5687,"lon":11.9435,"id":"06149","name":"Gedser","active":true},{"lat":55.0828,"lon":11.7655,"id":"06150","name":"FLYVESTATION AVNØ","active":false},{"lat":55.1598,"lon":11.1339,"id":"06151","name":"Omø Fyr","active":false},{"lat":55.1593,"lon":11.1348,"id":"06151","name":"Omø Fyr","active":true},{"lat":55.5728,"lon":12.2786,"id":"06153","name":"MOSEDE","active":false},{"lat":55.3746,"lon":11.715,"id":"06153","name":"TYVELSE","active":false},{"lat":55.2075,"lon":11.8605,"id":"06154","name":"Brandelev","active":true},{"lat":55.7154,"lon":11.7088,"id":"06156","name":"Holbæk","active":false},{"lat":55.7358,"lon":11.6035,"id":"06156","name":"Holbæk Flyveplads","active":true},{"lat":55.7436,"lon":10.8691,"id":"06159","name":"Røsnæs Fyr","active":false},{"lat":55.7435,"lon":10.8694,"id":"06159","name":"Røsnæs Fyr","active":true},{"lat":55.764,"lon":12.3105,"id":"06160","name":"FLYVESTATION VÆRLØSE","active":false},{"lat":55.7638,"lon":12.3245,"id":"06160","name":"FLYVESTATION VÆRLØSE","active":false},{"lat":55.7668,"lon":12.3289,"id":"06160","name":"FLYVESTATION VÆRLØSE","active":false},{"lat":56.1944,"lon":11.7088,"id":"06165","name":"HESSELØ","active":false},{"lat":56.196,"lon":11.7099,"id":"06165","name":"HESSELØ","active":false},{"lat":56.1193,"lon":12.3429,"id":"06168","name":"Nakkehoved Fyr","active":false},{"lat":56.1193,"lon":12.3424,"id":"06168","name":"Nakkehoved Fyr","active":true},{"lat":56.0067,"lon":11.2805,"id":"06169","name":"Gniben","active":false},{"lat":56.0064,"lon":11.2792,"id":"06169","name":"Gniben","active":false},{"lat":56.0084,"lon":11.2785,"id":"06169","name":"Gniben","active":false},{"lat":56.0083,"lon":11.2787,"id":"06169","name":"Gniben","active":true},{"lat":55.5867,"lon":12.1366,"id":"06170","name":"Roskilde Lufthavn","active":false},{"lat":55.5868,"lon":12.1363,"id":"06170","name":"Roskilde Lufthavn","active":true},{"lat":55.4634,"lon":12.1913,"id":"06174","name":"Køge","active":false},{"lat":55.3955,"lon":12.149,"id":"06174","name":"Tessebølle","active":true},{"lat":54.9465,"lon":12.5401,"id":"06179","name":"MØN FYR","active":false},{"lat":55.614,"lon":12.6455,"id":"06180","name":"Københavns Lufthavn","active":false},{"lat":55.614,"lon":12.6454,"id":"06180","name":"Københavns Lufthavn","active":true},{"lat":55.7664,"lon":12.5263,"id":"06181","name":"Jægersborg","active":true},{"lat":55.5328,"lon":12.7155,"id":"06183","name":"DROGDEN FYRSKIB","active":false},{"lat":55.5364,"lon":12.7114,"id":"06183","name":"Drogden Fyr","active":true},{"lat":55.7161,"lon":12.5622,"id":"06184","name":"DANMARKS METEOROLOGISKE INST.","active":false},{"lat":55.7179,"lon":12.5678,"id":"06184","name":"DANMARKS METEOROLOGISKE INST.","active":false},{"lat":55.716,"lon":12.562,"id":"06184","name":"DMI","active":false},{"lat":55.6814,"lon":12.5403,"id":"06186","name":"Landbohøjskolen","active":false},{"lat":55.6861,"lon":12.5439,"id":"06186","name":"Landbohøjskolen","active":true},{"lat":55.6886,"lon":12.5985,"id":"06187","name":"Københavns Toldbod","active":true},{"lat":55.8764,"lon":12.4121,"id":"06188","name":"Sjælsmark","active":true},{"lat":55.0677,"lon":14.7494,"id":"06190","name":"Bornholms Lufthavn","active":true},{"lat":55.3218,"lon":15.1875,"id":"06191","name":"Christiansø Fyr","active":false},{"lat":55.2981,"lon":14.7726,"id":"06193","name":"Hammer Odde Fyr","active":false},{"lat":55.298,"lon":14.7738,"id":"06193","name":"Hammer Odde Fyr","active":false},{"lat":55.2979,"lon":14.7718,"id":"06193","name":"Hammer Odde Fyr","active":true},{"lat":55.0557,"lon":15.0953,"id":"06197","name":"Nexø Vest","active":true},{"lat":57.7363,"lon":10.6318,"id":"20000","name":"SKAGEN FYR","active":false},{"lat":57.7425,"lon":10.557,"id":"20000","name":"HØJEN FYR","active":false},{"lat":57.7365,"lon":10.6318,"id":"20000","name":"SKAGEN FYR","active":false},{"lat":57.7363,"lon":10.6318,"id":"20000","name":"Skagen Fyr","active":false},{"lat":57.6584,"lon":10.4677,"id":"20010","name":"HULSIG","active":false},{"lat":57.6582,"lon":10.463,"id":"20010","name":"HULSIG","active":false},{"lat":57.6565,"lon":10.4502,"id":"20010","name":"RANNERØD","active":false},{"lat":57.6597,"lon":10.4616,"id":"20010","name":"HULSIG","active":false},{"lat":57.6583,"lon":10.463,"id":"20010","name":"HULSIG","active":false},{"lat":57.657,"lon":10.3893,"id":"20012","name":"KANDESTEDERNE","active":false},{"lat":57.6289,"lon":10.4371,"id":"20014","name":"BUNKEN","active":false},{"lat":57.6291,"lon":10.4373,"id":"20014","name":"BUNKEN","active":false},{"lat":57.5859,"lon":10.3494,"id":"20020","name":"GÅRDBOGÅRD","active":false},{"lat":57.5676,"lon":10.2784,"id":"20020","name":"KÆRHOLT","active":false},{"lat":57.5834,"lon":10.3473,"id":"20020","name":"GÅRDBOGÅRD","active":false},{"lat":57.6053,"lon":10.3553,"id":"20020","name":"KYLLESBÆK","active":false},{"lat":57.5728,"lon":10.3337,"id":"20020","name":"NØRRE-SØRIG","active":false},{"lat":57.5739,"lon":10.3409,"id":"20020","name":"NØRRE-SØRIG","active":false},{"lat":57.5686,"lon":10.3245,"id":"20020","name":"NØRRE-SØRIG","active":false},{"lat":57.565,"lon":10.3458,"id":"20020","name":"NØRRE SØRIG","active":false},{"lat":57.5722,"lon":10.3452,"id":"20020","name":"NØRRE SØRIG","active":false},{"lat":57.5728,"lon":10.3446,"id":"20020","name":"NØRRE SØRIG","active":false},{"lat":57.5653,"lon":10.3459,"id":"20020","name":"NØRRE SØRIG","active":false},{"lat":57.5791,"lon":10.1826,"id":"20025","name":"TVERSTED","active":false},{"lat":57.5705,"lon":10.1073,"id":"20030","name":"Uggerby","active":true},{"lat":57.5845,"lon":9.9422,"id":"20050","name":"HIRTSHALS FYR","active":false},{"lat":57.5735,"lon":9.9658,"id":"20050","name":"HIRTSHALS","active":false},{"lat":57.4733,"lon":9.8763,"id":"20052","name":"SØNDERLEV","active":false},{"lat":57.4736,"lon":9.9099,"id":"20052","name":"MELLEMMØLLE GÅRDE","active":false},{"lat":57.474,"lon":9.9097,"id":"20052","name":"MELLEMMØLLE GÅRDE","active":false},{"lat":57.4787,"lon":9.9083,"id":"20052","name":"SØNDERLEV","active":false},{"lat":57.4185,"lon":9.7608,"id":"20055","name":"Nørre Lyngby N","active":true},{"lat":57.3888,"lon":9.9001,"id":"20058","name":"SMIDSTRUP","active":false},{"lat":57.3867,"lon":9.8717,"id":"20058","name":"VEJBY","active":false},{"lat":57.3887,"lon":9.9004,"id":"20058","name":"SMIDSTRUP","active":false},{"lat":57.3926,"lon":9.9296,"id":"20058","name":"RAKKEBY","active":false},{"lat":57.381,"lon":10.0095,"id":"20059","name":"GULDAGER","active":false},{"lat":57.3803,"lon":10.002,"id":"20059","name":"GULDAGER","active":false},{"lat":57.4606,"lon":9.9854,"id":"20060","name":"HJØRRING","active":false},{"lat":57.4608,"lon":9.9857,"id":"20060","name":"HJØRRING","active":false},{"lat":57.4584,"lon":9.9895,"id":"20060","name":"HJØRRING","active":false},{"lat":57.4699,"lon":9.9456,"id":"20060","name":"HJØRRING","active":false},{"lat":57.468,"lon":9.9689,"id":"20060","name":"HJØRRING","active":false},{"lat":57.4359,"lon":10.0117,"id":"20060","name":"HJØRRING VANDVÆRK","active":false},{"lat":57.4363,"lon":10.0119,"id":"20060","name":"HJØRRING VANDVÆRK","active":false},{"lat":57.4314,"lon":10.0141,"id":"20060","name":"HJØRRING","active":false},{"lat":57.4306,"lon":10.0159,"id":"20060","name":"HJØRRING","active":false},{"lat":57.4781,"lon":10.0558,"id":"20065","name":"KLASTRUP","active":false},{"lat":57.4782,"lon":10.0557,"id":"20065","name":"KLASTRUP","active":false},{"lat":57.4777,"lon":10.0637,"id":"20065","name":"KLASTRUP","active":false},{"lat":57.4933,"lon":10.2122,"id":"20079","name":"TÅGHOLT","active":false},{"lat":57.5007,"lon":10.2495,"id":"20079","name":"MOSBJERG","active":false},{"lat":57.4029,"lon":10.2705,"id":"20085","name":"Lendum","active":true},{"lat":57.4262,"lon":10.4047,"id":"20090","name":"ÅSTED VANDVÆRK","active":false},{"lat":57.4419,"lon":10.5347,"id":"20100","name":"FREDERIKSHAVN","active":false},{"lat":57.4704,"lon":10.47,"id":"20100","name":"MARIENDAL","active":false},{"lat":57.4344,"lon":10.5121,"id":"20100","name":"HÅNBÆK VANDVÆRK","active":false},{"lat":57.4217,"lon":10.5039,"id":"20100","name":"BANGSBO VANDVÆRK","active":false},{"lat":57.4411,"lon":10.5164,"id":"20100","name":"FREDERIKSHAVN","active":false},{"lat":57.4583,"lon":10.4946,"id":"20100","name":"FREDERIKSHAVN","active":false},{"lat":57.4599,"lon":10.492,"id":"20100","name":"FREDERIKSHAVN","active":false},{"lat":57.4569,"lon":10.5079,"id":"20100","name":"FREDERIKSHAVN","active":false},{"lat":57.3849,"lon":10.5149,"id":"20105","name":"HEDEN","active":false},{"lat":57.4853,"lon":10.6253,"id":"20110","name":"HIRSHOLM FYR","active":false},{"lat":57.2825,"lon":9.9592,"id":"20119","name":"Brønderslev","active":true},{"lat":57.3354,"lon":10.5166,"id":"20120","name":"SÆBY","active":false},{"lat":57.3337,"lon":10.5157,"id":"20120","name":"SÆBY","active":false},{"lat":57.3324,"lon":10.5108,"id":"20120","name":"SÆBY","active":false},{"lat":57.3322,"lon":10.5176,"id":"20120","name":"SÆBY","active":false},{"lat":57.3347,"lon":10.4958,"id":"20120","name":"SÆBY VANDFORSYNING","active":false},{"lat":57.3349,"lon":10.4961,"id":"20120","name":"SÆBY VANDFORSYNING","active":false},{"lat":57.3351,"lon":10.4961,"id":"20120","name":"SÆBY VANDFORSYNING","active":false},{"lat":57.3348,"lon":10.4966,"id":"20120","name":"SÆBY VANDFORSYNING","active":false},{"lat":57.3186,"lon":10.3844,"id":"20125","name":"HØRBY","active":false},{"lat":57.3149,"lon":10.385,"id":"20125","name":"HØRBY","active":false},{"lat":57.312,"lon":10.3925,"id":"20125","name":"HØRBY","active":false},{"lat":57.3236,"lon":10.3796,"id":"20125","name":"HØRBY","active":false},{"lat":57.3254,"lon":10.3829,"id":"20125","name":"HØRBY","active":false},{"lat":57.2748,"lon":10.3602,"id":"20127","name":"DYBVAD","active":false},{"lat":57.2848,"lon":10.3324,"id":"20127","name":"NYBORG","active":false},{"lat":57.2976,"lon":10.1828,"id":"20140","name":"KIRKHOLT","active":false},{"lat":57.2945,"lon":10.1889,"id":"20140","name":"KIRKHOLT","active":false},{"lat":57.3033,"lon":10.1861,"id":"20140","name":"KIRKHOLT","active":false},{"lat":57.3038,"lon":10.1856,"id":"20140","name":"KIRKHOLT","active":false},{"lat":57.3038,"lon":10.1854,"id":"20140","name":"KIRKHOLT","active":false},{"lat":57.2478,"lon":10.2853,"id":"20147","name":"FLAUENSKJOLD","active":false},{"lat":57.2481,"lon":10.2848,"id":"20147","name":"FLAUENSKJOLD","active":false},{"lat":57.1786,"lon":10.0871,"id":"20150","name":"RAVNSTRUP","active":false},{"lat":57.2118,"lon":10.1551,"id":"20150","name":"KLOKKERHOLM","active":false},{"lat":57.2321,"lon":10.2354,"id":"20150","name":"DANNERHØJ","active":false},{"lat":57.2065,"lon":10.1558,"id":"20150","name":"KLOKKERHOLM","active":false},{"lat":57.2644,"lon":10.205,"id":"20150","name":"HELLUM","active":false},{"lat":57.2594,"lon":10.2073,"id":"20150","name":"HELLUM","active":false},{"lat":57.2594,"lon":10.2074,"id":"20150","name":"HELLUM","active":false},{"lat":57.2297,"lon":10.0523,"id":"20153","name":"HEBBELSTRUP","active":false},{"lat":57.2401,"lon":10.0329,"id":"20153","name":"HVILSHØJ MARK","active":false},{"lat":57.2237,"lon":10.0735,"id":"20153","name":"HOLLENSTED","active":false},{"lat":57.2257,"lon":10.0426,"id":"20153","name":"HVILSHØJ","active":false},{"lat":57.2691,"lon":10.0649,"id":"20155","name":"ÅHOLM","active":false},{"lat":57.3131,"lon":9.9749,"id":"20160","name":"SERRITSLEV","active":false},{"lat":57.313,"lon":9.9746,"id":"20160","name":"SERRITSLEV","active":false},{"lat":57.3078,"lon":9.9714,"id":"20160","name":"SERRITSLEV","active":false},{"lat":57.3078,"lon":9.9713,"id":"20160","name":"SERRITSLEV","active":false},{"lat":57.3079,"lon":9.9714,"id":"20160","name":"SERRITSLEV","active":false},{"lat":57.3206,"lon":9.7273,"id":"20182","name":"INGSTRUP","active":false},{"lat":57.3201,"lon":9.7266,"id":"20182","name":"INGSTRUP","active":false},{"lat":57.3144,"lon":9.7083,"id":"20182","name":"INGSTRUP","active":false},{"lat":57.3144,"lon":9.7085,"id":"20182","name":"INGSTRUP","active":false},{"lat":57.1979,"lon":9.63,"id":"20195","name":"LUNDERGÅRD","active":false},{"lat":57.2191,"lon":9.6478,"id":"20195","name":"PANDRUP","active":false},{"lat":57.2093,"lon":9.6368,"id":"20195","name":"LUNDERGÅRD","active":false},{"lat":57.2189,"lon":9.6476,"id":"20195","name":"PANDRUP","active":false},{"lat":57.21,"lon":9.6666,"id":"20195","name":"PANDRUP","active":false},{"lat":57.1845,"lon":9.7569,"id":"20199","name":"SKOVENGENE","active":false},{"lat":57.1844,"lon":9.757,"id":"20199","name":"SKOVENGENE","active":false},{"lat":57.2055,"lon":9.7899,"id":"20200","name":"CENTRALGÅRDEN","active":false},{"lat":57.2064,"lon":9.7897,"id":"20200","name":"CENTRALGÅRDEN","active":false},{"lat":57.2067,"lon":9.7874,"id":"20200","name":"CENTRALGÅRDEN","active":false},{"lat":57.2066,"lon":9.7884,"id":"20200","name":"CENTRALGÅRDEN","active":false},{"lat":57.1849,"lon":9.9542,"id":"20210","name":"TYLSTRUP","active":false},{"lat":57.1851,"lon":9.9522,"id":"20210","name":"TYLSTRUP","active":false},{"lat":57.1852,"lon":9.9529,"id":"20210","name":"TYLSTRUP","active":false},{"lat":57.1972,"lon":9.9468,"id":"20210","name":"TYLSTRUP","active":false},{"lat":57.1167,"lon":10.0957,"id":"20213","name":"LANGHOLT","active":false},{"lat":57.105,"lon":10.0812,"id":"20213","name":"LANGHOLT","active":false},{"lat":57.1716,"lon":10.149,"id":"20219","name":"HJALLERUP","active":false},{"lat":57.1853,"lon":10.2247,"id":"20220","name":"THORUP","active":false},{"lat":57.1852,"lon":10.2254,"id":"20220","name":"THORUP","active":false},{"lat":57.1806,"lon":10.2234,"id":"20220","name":"THORUP","active":false},{"lat":57.1831,"lon":10.203,"id":"20220","name":"TOLSTRUP","active":false},{"lat":57.1853,"lon":10.228,"id":"20220","name":"THORUP","active":false},{"lat":57.1794,"lon":10.334,"id":"20223","name":"ØRSØ","active":false},{"lat":57.1334,"lon":10.2789,"id":"20225","name":"RØRHOLT","active":false},{"lat":57.2214,"lon":10.4708,"id":"20228","name":"Voerså Hede","active":true},{"lat":57.2064,"lon":10.4855,"id":"20230","name":"VOERSÅ","active":false},{"lat":57.2091,"lon":10.4812,"id":"20230","name":"VOERSÅ","active":false},{"lat":57.2066,"lon":10.4746,"id":"20230","name":"VOERSÅ","active":false},{"lat":57.2127,"lon":10.4917,"id":"20230","name":"VOERSÅ","active":false},{"lat":57.2084,"lon":10.4878,"id":"20230","name":"VOERSÅ","active":false},{"lat":57.2097,"lon":10.4936,"id":"20230","name":"VOERSÅ","active":false},{"lat":57.2093,"lon":10.4923,"id":"20230","name":"VOERSÅ","active":false},{"lat":57.1235,"lon":10.3778,"id":"20240","name":"GERÅ","active":false},{"lat":57.1125,"lon":10.3721,"id":"20240","name":"MELHOLT","active":false},{"lat":57.1048,"lon":10.363,"id":"20240","name":"MELHOLT","active":false},{"lat":57,"lon":10.3089,"id":"20270","name":"HALS","active":false},{"lat":57.0005,"lon":10.3099,"id":"20270","name":"HALS","active":false},{"lat":56.9939,"lon":10.3143,"id":"20270","name":"HALS","active":false},{"lat":56.9999,"lon":10.2981,"id":"20270","name":"HALS","active":false},{"lat":57.0087,"lon":10.3005,"id":"20270","name":"HALS","active":false},{"lat":57.0224,"lon":10.2311,"id":"20272","name":"SPRINGBORG","active":false},{"lat":57.0224,"lon":10.231,"id":"20272","name":"SPRINGBORG","active":false},{"lat":57.046,"lon":10.1663,"id":"20275","name":"GANDRUP","active":false},{"lat":57.0292,"lon":10.1784,"id":"20275","name":"GANDRUP ENGE","active":false},{"lat":56.9556,"lon":10.2275,"id":"20279","name":"Møllegård Huse","active":true},{"lat":56.9295,"lon":10.2487,"id":"20280","name":"NOPSAGÅRD","active":false},{"lat":56.9258,"lon":10.2585,"id":"20280","name":"DOKKEDAL","active":false},{"lat":56.9276,"lon":10.2589,"id":"20280","name":"DOKKEDAL","active":false},{"lat":56.9261,"lon":10.2577,"id":"20280","name":"DOKKEDAL","active":false},{"lat":56.8792,"lon":10.2617,"id":"20285","name":"DOKKEDAL S","active":false},{"lat":56.8784,"lon":10.2615,"id":"20285","name":"DOKKEDAL S","active":false},{"lat":56.8788,"lon":10.2605,"id":"20285","name":"DOKKEDAL S","active":false},{"lat":56.7951,"lon":10.2655,"id":"20286","name":"ØSTER HURUP","active":false},{"lat":56.7953,"lon":10.2641,"id":"20286","name":"ØSTER HURUP","active":false},{"lat":56.8043,"lon":10.2651,"id":"20286","name":"ØSTER HURUP","active":false},{"lat":56.7933,"lon":10.2617,"id":"20286","name":"ØSTER HURUP","active":false},{"lat":56.8812,"lon":10.0124,"id":"20291","name":"BLENSTRUP","active":false},{"lat":56.8798,"lon":10.0197,"id":"20291","name":"BLENSTRUP","active":false},{"lat":56.8831,"lon":10.0196,"id":"20291","name":"BLENSTRUP","active":false},{"lat":56.8782,"lon":10.0299,"id":"20291","name":"DOLLERUP","active":false},{"lat":56.8768,"lon":10.0351,"id":"20291","name":"DOLLERUP","active":false},{"lat":56.9624,"lon":10.0406,"id":"20292","name":"TORDERUP","active":false},{"lat":56.9262,"lon":9.9875,"id":"20295","name":"FJELLERAD","active":false},{"lat":56.9216,"lon":10.0145,"id":"20295","name":"FJELLERAD","active":false},{"lat":56.9406,"lon":10.0215,"id":"20295","name":"GUNDERUP","active":false},{"lat":56.9272,"lon":10.0181,"id":"20300","name":"FJELLERAD","active":false},{"lat":57.0088,"lon":10.0492,"id":"20300","name":"KLARUP","active":false},{"lat":57.0145,"lon":10.0505,"id":"20300","name":"KLARUP","active":false},{"lat":57.0155,"lon":10.0525,"id":"20300","name":"KLARUP","active":false},{"lat":57.0279,"lon":10.0596,"id":"20300","name":"KLARUP","active":false},{"lat":57.0132,"lon":10.0399,"id":"20300","name":"KLARUP","active":false},{"lat":57.0105,"lon":10.0351,"id":"20315","name":"Klarup","active":true},{"lat":57.0828,"lon":9.5758,"id":"20320","name":"KLAVSHOLM","active":false},{"lat":57.0967,"lon":9.5747,"id":"20320","name":"SØNDER ØKSE","active":false},{"lat":57.0978,"lon":9.5826,"id":"20320","name":"SØNDER ØKSE","active":false},{"lat":57.0904,"lon":9.5845,"id":"20320","name":"SØNDER ØKSE","active":false},{"lat":57.0906,"lon":9.584,"id":"20320","name":"SØNDER ØKSE","active":false},{"lat":57.1216,"lon":9.5837,"id":"20320","name":"NØRRE ØKSE","active":false},{"lat":57.0458,"lon":9.4892,"id":"20330","name":"ATTRUP","active":false},{"lat":57.0489,"lon":9.4714,"id":"20330","name":"ATTRUP","active":false},{"lat":57.1684,"lon":9.4741,"id":"20340","name":"TRANUM KLIT","active":false},{"lat":57.1335,"lon":9.3897,"id":"20350","name":"HJORTDAL","active":false},{"lat":57.1331,"lon":9.3889,"id":"20350","name":"HJORTDAL","active":false},{"lat":57.1332,"lon":9.3885,"id":"20350","name":"HJORTDAL","active":false},{"lat":57.1375,"lon":9.3732,"id":"20350","name":"HJORTDAL","active":false},{"lat":57.1517,"lon":9.3639,"id":"20352","name":"SLETTESTRAND","active":false},{"lat":57.1522,"lon":9.3633,"id":"20352","name":"SLETTESTRAND","active":false},{"lat":57.1509,"lon":9.3636,"id":"20352","name":"SLETTESTRAND","active":false},{"lat":57.1508,"lon":9.3634,"id":"20352","name":"SLETTESTRAND","active":false},{"lat":57.1523,"lon":9.3633,"id":"20352","name":"SLETTESTRAND","active":false},{"lat":57.0769,"lon":9.2687,"id":"20360","name":"ÅGÅRD","active":false},{"lat":57.0835,"lon":9.255,"id":"20360","name":"FJERRITSLEV","active":false},{"lat":57.0864,"lon":9.2633,"id":"20360","name":"FJERRITSLEV","active":false},{"lat":57.0869,"lon":9.263,"id":"20360","name":"FJERRITSLEV","active":false},{"lat":57.086,"lon":9.2636,"id":"20360","name":"FJERRITSLEV","active":false},{"lat":57.0858,"lon":9.2648,"id":"20360","name":"FJERRITSLEV","active":false},{"lat":57.1008,"lon":9.2273,"id":"20365","name":"UDKLIT","active":false},{"lat":57.1002,"lon":9.2299,"id":"20365","name":"UDKLIT","active":false},{"lat":57.1324,"lon":9.181,"id":"20367","name":"KLIM STRAND","active":false},{"lat":57.1327,"lon":9.1814,"id":"20367","name":"KLIM STRAND","active":false},{"lat":57.1342,"lon":9.1307,"id":"20370","name":"THORUP STRAND","active":false},{"lat":57.1337,"lon":9.1313,"id":"20370","name":"THORUP STRAND","active":false},{"lat":57.1336,"lon":9.1313,"id":"20370","name":"THORUP STRAND","active":false},{"lat":57.1329,"lon":9.1324,"id":"20370","name":"THORUP STRAND","active":false},{"lat":57.0945,"lon":9.5253,"id":"20375","name":"Brovst","active":false},{"lat":57.0888,"lon":9.4837,"id":"20375","name":"Brovst","active":true},{"lat":57.0731,"lon":9.1662,"id":"20380","name":"KLIM","active":false},{"lat":57.0875,"lon":9.1655,"id":"20380","name":"KLIM","active":false},{"lat":57.0828,"lon":9.148,"id":"20380","name":"ULLERUP","active":false},{"lat":57.0931,"lon":9.1297,"id":"20380","name":"LILLE ULLERUP","active":false},{"lat":57.0866,"lon":9.1637,"id":"20380","name":"KLIM ODDE","active":false},{"lat":57.0855,"lon":9.1633,"id":"20380","name":"KLIM ODDE","active":false},{"lat":57.0802,"lon":9.1666,"id":"20380","name":"KLIM ODDE","active":false},{"lat":57.0849,"lon":9.1633,"id":"20380","name":"KLIM ODDE","active":false},{"lat":57.0398,"lon":9.2023,"id":"20390","name":"GØTTRUP","active":false},{"lat":57.0553,"lon":9.2108,"id":"20390","name":"GØTTRUP","active":false},{"lat":57.0401,"lon":9.203,"id":"20390","name":"GØTTRUP","active":false},{"lat":57.0143,"lon":9.2889,"id":"20400","name":"Aggersund","active":true},{"lat":56.89,"lon":9.0903,"id":"20410","name":"LIVØ","active":false},{"lat":56.8924,"lon":9.0906,"id":"20410","name":"LIVØ","active":false},{"lat":56.8927,"lon":9.0922,"id":"20410","name":"LIVØ","active":false},{"lat":56.8868,"lon":9.097,"id":"20410","name":"LIVØ","active":false},{"lat":56.8874,"lon":9.0958,"id":"20410","name":"LIVØ","active":false},{"lat":56.8929,"lon":9.0922,"id":"20410","name":"LIVØ","active":false},{"lat":56.9012,"lon":9.1798,"id":"20415","name":"RØNBJERG","active":false},{"lat":56.9016,"lon":9.1798,"id":"20415","name":"RØNBJERG","active":false},{"lat":56.9063,"lon":9.1872,"id":"20415","name":"RØNBJERG","active":false},{"lat":56.944,"lon":9.3433,"id":"20430","name":"SKARP SALLING","active":false},{"lat":56.9503,"lon":9.3595,"id":"20430","name":"SKARP SALLING","active":false},{"lat":56.9526,"lon":9.3541,"id":"20430","name":"SKARP SALLING","active":false},{"lat":56.9506,"lon":9.3612,"id":"20430","name":"SKARP SALLING","active":false},{"lat":56.9512,"lon":9.3629,"id":"20430","name":"SKARP SALLING","active":false},{"lat":56.9892,"lon":9.4678,"id":"20440","name":"FARSTRUP","active":false},{"lat":56.9851,"lon":9.4619,"id":"20440","name":"FARSTRUP","active":false},{"lat":56.9852,"lon":9.4619,"id":"20440","name":"FARSTRUP","active":false},{"lat":56.9825,"lon":9.4648,"id":"20440","name":"FARSTRUP","active":false},{"lat":56.9616,"lon":9.6093,"id":"20450","name":"LUNDBÆK","active":false},{"lat":56.9603,"lon":9.6071,"id":"20450","name":"LUNDBÆK","active":false},{"lat":56.9546,"lon":9.5968,"id":"20450","name":"LUNDBÆK","active":false},{"lat":56.9547,"lon":9.5978,"id":"20450","name":"LUNDBÆK","active":false},{"lat":56.9789,"lon":9.6642,"id":"20453","name":"GELSTRUP","active":false},{"lat":56.9985,"lon":9.7071,"id":"20455","name":"SØNDERHOLM","active":false},{"lat":57.0024,"lon":9.7549,"id":"20455","name":"SØNDERHOLM","active":false},{"lat":57.0021,"lon":9.8229,"id":"20457","name":"FREJLEV","active":false},{"lat":57.0191,"lon":9.9039,"id":"20460","name":"SCHEELSMINDE","active":false},{"lat":56.9708,"lon":9.8556,"id":"20460","name":"SVENSTRUP J.","active":false},{"lat":56.9691,"lon":9.8558,"id":"20460","name":"SVENSTRUP J.","active":false},{"lat":56.9262,"lon":9.8196,"id":"20470","name":"ELLIDSHØJ","active":false},{"lat":56.9173,"lon":9.8256,"id":"20470","name":"STØVRING HEDE","active":false},{"lat":56.9175,"lon":9.8256,"id":"20470","name":"STØVRING HEDE","active":false},{"lat":56.9174,"lon":9.8257,"id":"20470","name":"STØVRING HEDE","active":false},{"lat":56.9174,"lon":9.8254,"id":"20470","name":"STØVRING HEDE","active":false},{"lat":56.9054,"lon":9.6238,"id":"20480","name":"VEGGERBY","active":false},{"lat":56.9054,"lon":9.6237,"id":"20480","name":"VEGGERBY","active":false},{"lat":56.8813,"lon":9.4015,"id":"20490","name":"GATTEN","active":false},{"lat":56.8821,"lon":9.4007,"id":"20490","name":"GATTEN","active":false},{"lat":56.8852,"lon":9.4149,"id":"20490","name":"GATTEN","active":false},{"lat":56.8791,"lon":9.4042,"id":"20490","name":"GATTEN","active":false},{"lat":56.8792,"lon":9.4041,"id":"20490","name":"GATTEN","active":false},{"lat":56.8789,"lon":9.4041,"id":"20490","name":"GATTEN","active":false},{"lat":56.8334,"lon":9.4366,"id":"20500","name":"HORNUM","active":false},{"lat":56.8333,"lon":9.4375,"id":"20500","name":"HORNUM","active":false},{"lat":56.8335,"lon":9.438,"id":"20500","name":"HORNUM","active":false},{"lat":56.8335,"lon":9.438,"id":"20501","name":"HORNUM II","active":false},{"lat":56.7963,"lon":9.2113,"id":"20510","name":"MYRHØJ","active":false},{"lat":56.7998,"lon":9.2109,"id":"20510","name":"MYRHØJ","active":false},{"lat":56.7677,"lon":9.2097,"id":"20510","name":"RISGÅRDE","active":false},{"lat":56.7885,"lon":9.2577,"id":"20512","name":"SJØRUP GÅRDE","active":false},{"lat":56.6809,"lon":9.2143,"id":"20520","name":"LOVNS","active":false},{"lat":56.7004,"lon":9.2025,"id":"20520","name":"HVALPSUND","active":false},{"lat":56.6923,"lon":9.1953,"id":"20520","name":"HVALPSUND","active":false},{"lat":56.772,"lon":9.3262,"id":"20530","name":"FARSØ","active":false},{"lat":56.7736,"lon":9.3434,"id":"20530","name":"FARSØ","active":false},{"lat":56.7772,"lon":9.3435,"id":"20530","name":"FARSØ","active":false},{"lat":56.7799,"lon":9.3391,"id":"20530","name":"FARSØ","active":false},{"lat":56.7693,"lon":9.3357,"id":"20530","name":"FARSØ","active":false},{"lat":56.7691,"lon":9.3374,"id":"20530","name":"FARSØ","active":false},{"lat":56.7691,"lon":9.3375,"id":"20530","name":"FARSØ","active":false},{"lat":56.8014,"lon":9.5112,"id":"20540","name":"ÅRS","active":false},{"lat":56.8142,"lon":9.5638,"id":"20540","name":"GUNDESTRUP","active":false},{"lat":56.8018,"lon":9.5068,"id":"20540","name":"ÅRS","active":false},{"lat":56.7982,"lon":9.5175,"id":"20540","name":"ÅRS","active":false},{"lat":56.8063,"lon":9.4862,"id":"20540","name":"ÅRS","active":false},{"lat":56.8005,"lon":9.498,"id":"20540","name":"ÅRS","active":false},{"lat":56.7823,"lon":9.5093,"id":"20550","name":"NYRUP","active":false},{"lat":56.764,"lon":9.5015,"id":"20550","name":"NYRUP","active":false},{"lat":56.7581,"lon":9.4517,"id":"20550","name":"VESTRUP","active":false},{"lat":56.7483,"lon":9.4624,"id":"20550","name":"MEJLSTRUP","active":false},{"lat":56.7647,"lon":9.4709,"id":"20550","name":"MORUM","active":false},{"lat":56.7575,"lon":9.5059,"id":"20552","name":"Års Syd","active":true},{"lat":56.7657,"lon":9.5765,"id":"20555","name":"BORREMOSE","active":false},{"lat":56.7676,"lon":9.5745,"id":"20555","name":"BORREMOSE","active":false},{"lat":56.7675,"lon":9.575,"id":"20555","name":"BORREMOSE","active":false},{"lat":56.7111,"lon":9.619,"id":"20560","name":"NØRAGER","active":false},{"lat":56.6906,"lon":9.6503,"id":"20560","name":"NØRAGER","active":false},{"lat":56.7054,"lon":9.625,"id":"20560","name":"NØRAGER","active":false},{"lat":56.6509,"lon":9.7012,"id":"20561","name":"Hannerup","active":false},{"lat":56.602,"lon":9.6587,"id":"20562","name":"HVORNUM","active":false},{"lat":56.605,"lon":9.6716,"id":"20562","name":"HVORNUM","active":false},{"lat":56.568,"lon":9.819,"id":"20563","name":"HANDEST","active":false},{"lat":56.5679,"lon":9.8191,"id":"20563","name":"HANDEST","active":false},{"lat":56.6627,"lon":9.7696,"id":"20565","name":"HØRBY SKOLEBY","active":false},{"lat":56.6627,"lon":9.7695,"id":"20565","name":"HØRBY SKOLEBY","active":false},{"lat":56.6525,"lon":9.745,"id":"20565","name":"HØRBY","active":false},{"lat":56.7849,"lon":9.6773,"id":"20570","name":"HAVERSLEV","active":false},{"lat":56.784,"lon":9.6753,"id":"20570","name":"HAVERSLEV","active":false},{"lat":56.7856,"lon":9.6981,"id":"20570","name":"HAVERSLEV","active":false},{"lat":56.7858,"lon":9.6981,"id":"20570","name":"HAVERSLEV","active":false},{"lat":56.7858,"lon":9.6765,"id":"20570","name":"HAVERSLEV","active":false},{"lat":56.8361,"lon":9.8747,"id":"20590","name":"SKØRPING","active":false},{"lat":56.8387,"lon":9.8774,"id":"20590","name":"SKØRPING","active":false},{"lat":56.8136,"lon":9.8247,"id":"20600","name":"Mørkeskov","active":true},{"lat":56.815,"lon":10.0585,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8174,"lon":10.0556,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8157,"lon":10.0579,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8131,"lon":10.0581,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8192,"lon":10.0599,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8107,"lon":10.0446,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8118,"lon":10.0404,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8121,"lon":10.0407,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8041,"lon":10.0439,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8081,"lon":10.069,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.8117,"lon":10.0634,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.812,"lon":10.0572,"id":"20610","name":"TERNDRUP","active":false},{"lat":56.7694,"lon":9.8601,"id":"20620","name":"ARDEN","active":false},{"lat":56.7691,"lon":9.8569,"id":"20620","name":"ARDEN","active":false},{"lat":56.7661,"lon":9.8539,"id":"20620","name":"ARDEN","active":false},{"lat":56.767,"lon":9.8772,"id":"20620","name":"ARDEN","active":false},{"lat":56.7712,"lon":9.8674,"id":"20620","name":"ARDEN","active":false},{"lat":56.7255,"lon":9.8958,"id":"20630","name":"STENSTRUP","active":false},{"lat":56.7338,"lon":9.8898,"id":"20630","name":"STENSTRUPGÅRD","active":false},{"lat":56.733,"lon":9.8888,"id":"20630","name":"STENSTRUPGÅRD","active":false},{"lat":56.733,"lon":9.8898,"id":"20630","name":"STENSTRUPGÅRD","active":false},{"lat":56.7133,"lon":9.9447,"id":"20640","name":"STUBBERUP","active":false},{"lat":56.7064,"lon":9.9443,"id":"20640","name":"STUBBERUP","active":false},{"lat":56.7157,"lon":10.1645,"id":"20670","name":"Havnø","active":true},{"lat":57.0954,"lon":8.7125,"id":"21012","name":"VIGSØ","active":false},{"lat":57.0954,"lon":8.7134,"id":"21012","name":"VIGSØ","active":false},{"lat":57.0966,"lon":8.7169,"id":"21012","name":"VIGSØ","active":false},{"lat":57.0944,"lon":8.7138,"id":"21012","name":"VIGSØ","active":false},{"lat":57.1007,"lon":8.9001,"id":"21015","name":"HJARDEMÅL KLIT","active":false},{"lat":57.1518,"lon":8.9649,"id":"21020","name":"Lild Strand","active":true},{"lat":57.0874,"lon":8.9962,"id":"21030","name":"FRØSTRUP","active":false},{"lat":57.0877,"lon":9.0026,"id":"21030","name":"FRØSTRUP","active":false},{"lat":57.0881,"lon":9.003,"id":"21030","name":"FRØSTRUP","active":false},{"lat":57.0859,"lon":8.9976,"id":"21030","name":"FRØSTRUP","active":false},{"lat":57.0882,"lon":8.9933,"id":"21030","name":"FRØSTRUP","active":false},{"lat":57.0914,"lon":9.036,"id":"21035","name":"KÆRUP HOLME","active":false},{"lat":57.0609,"lon":9.0219,"id":"21035","name":"LYNGE","active":false},{"lat":57.06,"lon":9.0211,"id":"21035","name":"LYNGE","active":false},{"lat":57.0292,"lon":8.9959,"id":"21040","name":"ØSLØS","active":false},{"lat":57.0271,"lon":9.0071,"id":"21040","name":"ØSLØS","active":false},{"lat":57.0269,"lon":9.0069,"id":"21040","name":"ØSLØS","active":false},{"lat":57.0289,"lon":9.0089,"id":"21040","name":"ØSLØS","active":false},{"lat":57.029,"lon":9.0097,"id":"21040","name":"ØSLØS","active":false},{"lat":57.0475,"lon":9.0148,"id":"21040","name":"ØSLØS","active":false},{"lat":56.9986,"lon":8.8354,"id":"21050","name":"HOVSØR","active":false},{"lat":57.0019,"lon":8.8383,"id":"21050","name":"HOVSØR","active":false},{"lat":57.0149,"lon":8.8486,"id":"21050","name":"ØSTERILD","active":false},{"lat":57.0114,"lon":8.8454,"id":"21050","name":"HOVSØR","active":false},{"lat":57.0215,"lon":8.8424,"id":"21050","name":"ØSTERILD","active":false},{"lat":56.9835,"lon":8.7996,"id":"21051","name":"SENNELS ÅS","active":false},{"lat":57.0403,"lon":8.6583,"id":"21055","name":"HINDING","active":false},{"lat":57.0403,"lon":8.6585,"id":"21055","name":"HINDING","active":false},{"lat":57.0402,"lon":8.659,"id":"21055","name":"HINDING","active":false},{"lat":57.0275,"lon":8.5559,"id":"21056","name":"VILSBØL KLITPLANTAGE","active":false},{"lat":57.0177,"lon":8.5741,"id":"21057","name":"VESTER VANDET","active":false},{"lat":56.9319,"lon":8.64,"id":"21060","name":"SILSTRUP","active":false},{"lat":56.9316,"lon":8.6401,"id":"21060","name":"SILSTRUP","active":false},{"lat":56.93,"lon":8.6412,"id":"21060","name":"SILSTRUP","active":false},{"lat":57.0359,"lon":8.5354,"id":"21074","name":"KLITMØLLER","active":false},{"lat":57.0375,"lon":8.4682,"id":"21075","name":"KLITMØLLER HUSE","active":false},{"lat":57.0375,"lon":8.4687,"id":"21075","name":"KLITMØLLER HUSE","active":false},{"lat":56.951,"lon":8.3769,"id":"21080","name":"Nørre Vorupør","active":true},{"lat":56.8395,"lon":8.3619,"id":"21085","name":"SVANKÆR","active":false},{"lat":56.8235,"lon":8.2634,"id":"21090","name":"LODBJERG FYR","active":false},{"lat":56.8234,"lon":8.2632,"id":"21090","name":"LODBJERG FYR","active":false},{"lat":56.7637,"lon":8.3207,"id":"21100","name":"Vestervig","active":false},{"lat":56.7793,"lon":8.3316,"id":"21100","name":"Vestervig","active":true},{"lat":56.8756,"lon":8.4848,"id":"21108","name":"HØRSTED","active":false},{"lat":56.8504,"lon":8.4904,"id":"21110","name":"HØRDUM","active":false},{"lat":56.8512,"lon":8.4909,"id":"21110","name":"HØRDUM","active":false},{"lat":56.8508,"lon":8.4893,"id":"21110","name":"HØRDUM","active":false},{"lat":56.8355,"lon":8.4818,"id":"21110","name":"HØRDUM","active":false},{"lat":56.8444,"lon":8.5056,"id":"21110","name":"HØRDUM","active":false},{"lat":56.8445,"lon":8.5056,"id":"21110","name":"HØRDUM","active":false},{"lat":56.8334,"lon":8.7297,"id":"21120","name":"Erslev","active":true},{"lat":56.7443,"lon":8.611,"id":"21125","name":"ØSTER HVIDBJERG","active":false},{"lat":56.7202,"lon":8.6606,"id":"21130","name":"EMB","active":false},{"lat":56.7169,"lon":8.6842,"id":"21130","name":"EMB","active":false},{"lat":56.701,"lon":8.6936,"id":"21130","name":"ØSTER ASSELS","active":false},{"lat":56.6964,"lon":8.6943,"id":"21130","name":"ØSTER ASSELS","active":false},{"lat":56.6964,"lon":8.6945,"id":"21130","name":"ØSTER ASSELS","active":false},{"lat":56.802,"lon":8.8677,"id":"21140","name":"NYKØBING M.","active":false},{"lat":56.7937,"lon":8.8459,"id":"21140","name":"NYKØBING M. VANDVÆRK","active":false},{"lat":56.7936,"lon":8.8471,"id":"21140","name":"NYKØBING M. VANDVÆRK","active":false},{"lat":56.7935,"lon":8.8474,"id":"21140","name":"NYKØBING M. VANDVÆRK","active":false},{"lat":56.7937,"lon":8.847,"id":"21140","name":"NYKØBING M. VANDVÆRK","active":false},{"lat":56.7741,"lon":8.8284,"id":"21140","name":"NYKØBING M.","active":false},{"lat":56.8504,"lon":8.8247,"id":"21145","name":"ALSTED","active":false},{"lat":56.8465,"lon":8.8247,"id":"21145","name":"ALSTED","active":false},{"lat":56.8466,"lon":8.8243,"id":"21145","name":"ALSTED","active":false},{"lat":56.8006,"lon":9.0078,"id":"21149","name":"FUR","active":false},{"lat":56.8003,"lon":9.0085,"id":"21149","name":"FUR","active":false},{"lat":56.7637,"lon":9.0946,"id":"21160","name":"Junget","active":true},{"lat":56.7052,"lon":8.9823,"id":"21165","name":"ROSLEV","active":false},{"lat":56.7068,"lon":8.974,"id":"21165","name":"ROSLEV","active":false},{"lat":56.7084,"lon":8.9752,"id":"21165","name":"ROSLEV","active":false},{"lat":56.65,"lon":8.9323,"id":"21170","name":"ODDENSE","active":false},{"lat":56.6487,"lon":8.9365,"id":"21170","name":"ODDENSE","active":false},{"lat":56.6638,"lon":8.9007,"id":"21170","name":"FRAMMERSLEV","active":false},{"lat":56.6394,"lon":8.9114,"id":"21170","name":"OTTING","active":false},{"lat":56.5738,"lon":8.8341,"id":"21175","name":"HÅSUM KÆR","active":false},{"lat":56.5729,"lon":8.8293,"id":"21175","name":"HÅSUM KÆR","active":false},{"lat":56.5725,"lon":8.8284,"id":"21175","name":"HÅSUM KÆR","active":false},{"lat":56.58,"lon":8.8387,"id":"21175","name":"HÅSUM","active":false},{"lat":56.5801,"lon":8.8386,"id":"21175","name":"HÅSUM","active":false},{"lat":56.6276,"lon":9.044,"id":"21180","name":"ØSTER LYBY","active":false},{"lat":56.4933,"lon":9.0552,"id":"21195","name":"TASTUM","active":false},{"lat":56.4948,"lon":9.0565,"id":"21195","name":"TASTUM","active":false},{"lat":56.5432,"lon":9.1068,"id":"21200","name":"SØVANG","active":false},{"lat":56.5354,"lon":9.0564,"id":"21200","name":"SKIVE VANDVÆRK","active":false},{"lat":56.5446,"lon":9.1916,"id":"21208","name":"Skive Lufthavn","active":true},{"lat":56.5253,"lon":9.2462,"id":"21215","name":"KVOSTED","active":false},{"lat":56.5258,"lon":9.2459,"id":"21215","name":"KVOSTED","active":false},{"lat":56.4855,"lon":9.2125,"id":"21217","name":"SPARKÆR","active":false},{"lat":56.512,"lon":9.337,"id":"21220","name":"LØGSTRUP","active":false},{"lat":56.5126,"lon":9.3372,"id":"21220","name":"LØGSTRUP","active":false},{"lat":56.5142,"lon":9.337,"id":"21220","name":"LØGSTRUP","active":false},{"lat":56.5151,"lon":9.343,"id":"21220","name":"LØGSTRUP","active":false},{"lat":56.5138,"lon":9.3424,"id":"21220","name":"LØGSTRUP","active":false},{"lat":56.5093,"lon":9.332,"id":"21220","name":"LØGSTRUP","active":false},{"lat":56.6209,"lon":9.3301,"id":"21230","name":"ULBJERG","active":false},{"lat":56.6275,"lon":9.3506,"id":"21230","name":"ULBJERG","active":false},{"lat":56.6271,"lon":9.3428,"id":"21230","name":"ULBJERG","active":false},{"lat":56.6349,"lon":9.352,"id":"21230","name":"ULBJERG","active":false},{"lat":56.694,"lon":9.5027,"id":"21240","name":"ÅLESTRUP","active":false},{"lat":56.693,"lon":9.4957,"id":"21240","name":"ÅLESTRUP","active":false},{"lat":56.6912,"lon":9.4909,"id":"21240","name":"ÅLESTRUP","active":false},{"lat":56.7022,"lon":9.4775,"id":"21240","name":"ÅLESTRUP","active":false},{"lat":56.6488,"lon":9.4493,"id":"21245","name":"ETTRUP","active":false},{"lat":56.5776,"lon":9.5017,"id":"21260","name":"VESTER BJERREGRAV","active":false},{"lat":56.58,"lon":9.5037,"id":"21260","name":"BJERREGRAV","active":false},{"lat":56.5814,"lon":9.494,"id":"21260","name":"BJERREGRAV","active":false},{"lat":56.5797,"lon":9.4946,"id":"21260","name":"BJERREGRAV","active":false},{"lat":56.5306,"lon":9.4776,"id":"21265","name":"LØVEL","active":false},{"lat":56.5894,"lon":9.6306,"id":"21270","name":"KLEJTRUP","active":false},{"lat":56.5918,"lon":9.632,"id":"21270","name":"KLEJTRUP","active":false},{"lat":56.5916,"lon":9.6328,"id":"21270","name":"KLEJTRUP","active":false},{"lat":56.5914,"lon":9.6328,"id":"21270","name":"KLEJTRUP","active":false},{"lat":56.5954,"lon":9.6326,"id":"21270","name":"KLEJTRUP","active":false},{"lat":56.5953,"lon":9.6326,"id":"21270","name":"KLEJTRUP","active":false},{"lat":56.5099,"lon":9.6116,"id":"21280","name":"TJELE","active":false},{"lat":56.5107,"lon":9.6108,"id":"21280","name":"TJELE","active":false},{"lat":56.5113,"lon":9.6126,"id":"21280","name":"TJELE","active":false},{"lat":56.484,"lon":9.6011,"id":"21280","name":"VELDS","active":false},{"lat":56.4809,"lon":9.6337,"id":"21280","name":"ØRUM","active":false},{"lat":56.4519,"lon":9.442,"id":"21295","name":"OVERLUND","active":false},{"lat":56.4452,"lon":9.4036,"id":"21302","name":"VIBORG SYGEHUS VEST","active":true},{"lat":56.4953,"lon":9.5032,"id":"21306","name":"Rødding","active":true},{"lat":56.4122,"lon":9.3502,"id":"21310","name":"FOLKEKUREN","active":false},{"lat":56.3872,"lon":9.3085,"id":"21310","name":"STANGHEDE","active":false},{"lat":56.3905,"lon":9.3018,"id":"21310","name":"STANGHEDE","active":false},{"lat":56.4105,"lon":9.4105,"id":"21312","name":"VIBORG FLYVEPLADS","active":false},{"lat":56.4151,"lon":9.4202,"id":"21312","name":"RINDSHOLM","active":false},{"lat":56.4273,"lon":9.0849,"id":"21320","name":"SJØRUP","active":false},{"lat":56.4278,"lon":9.0851,"id":"21320","name":"SJØRUP","active":false},{"lat":56.4273,"lon":9.0851,"id":"21320","name":"SJØRUP","active":false},{"lat":56.4275,"lon":9.0864,"id":"21320","name":"SJØRUP","active":false},{"lat":56.3793,"lon":9.0876,"id":"21330","name":"RESEN","active":false},{"lat":56.3818,"lon":9.0884,"id":"21330","name":"RESEN","active":false},{"lat":56.3943,"lon":9.088,"id":"21330","name":"RESEN","active":false},{"lat":56.396,"lon":9.0764,"id":"21335","name":"RESEN NØRREHEDE","active":false},{"lat":56.3946,"lon":9.0847,"id":"21335","name":"RESEN NØRREHEDE","active":false},{"lat":56.3944,"lon":9.0852,"id":"21335","name":"RESEN NØRREHEDE","active":false},{"lat":56.3938,"lon":9.1519,"id":"21340","name":"SEJBÆK","active":false},{"lat":56.3953,"lon":9.1549,"id":"21340","name":"SEJBÆK","active":false},{"lat":56.338,"lon":9.2085,"id":"21355","name":"FIREHUSE","active":false},{"lat":56.3452,"lon":9.2119,"id":"21355","name":"FIREHUSE","active":false},{"lat":56.3458,"lon":9.1147,"id":"21360","name":"HØGILD VANDMØLLE","active":false},{"lat":56.3457,"lon":9.1149,"id":"21360","name":"HØGILD VANDMØLLE","active":false},{"lat":56.2964,"lon":9.1166,"id":"21366","name":"FLYVESTATION KARUP II","active":false},{"lat":56.2934,"lon":9.1139,"id":"21368","name":"Flyvestation Karup","active":true},{"lat":56.3077,"lon":9.1582,"id":"21370","name":"KARUP","active":false},{"lat":56.2881,"lon":9.2032,"id":"21370","name":"KARUP","active":false},{"lat":56.3067,"lon":9.166,"id":"21370","name":"KARUP","active":false},{"lat":56.3081,"lon":9.1686,"id":"21370","name":"KARUP","active":false},{"lat":56.3114,"lon":9.1716,"id":"21370","name":"KARUP","active":false},{"lat":56.3239,"lon":9.2666,"id":"21380","name":"HAVREDAL","active":false},{"lat":56.325,"lon":9.2673,"id":"21380","name":"HAVREDAL","active":false},{"lat":56.324,"lon":9.2744,"id":"21380","name":"HAVREDAL","active":false},{"lat":56.3344,"lon":9.2725,"id":"21380","name":"HAVREDAL","active":false},{"lat":56.3232,"lon":9.2702,"id":"21380","name":"HAVREDAL","active":false},{"lat":56.2808,"lon":9.2786,"id":"21390","name":"KNUDSTRUP","active":false},{"lat":56.2765,"lon":9.2807,"id":"21390","name":"KNUDSTRUP","active":false},{"lat":56.2788,"lon":9.2854,"id":"21390","name":"KNUDSTRUP","active":false},{"lat":56.2854,"lon":9.2754,"id":"21390","name":"TORNING VESTERMARK","active":false},{"lat":56.2586,"lon":9.2072,"id":"21400","name":"VALLERBÆK NYGÅRD","active":false},{"lat":56.2715,"lon":9.2168,"id":"21400","name":"VALLERBÆK","active":false},{"lat":56.3887,"lon":9.55,"id":"21405","name":"VINDUM SKOV","active":false},{"lat":56.3833,"lon":9.5522,"id":"21405","name":"VINDUM HEDE","active":false},{"lat":56.2313,"lon":9.2808,"id":"21410","name":"KOMPEDAL","active":false},{"lat":56.2287,"lon":9.2977,"id":"21410","name":"GRÅMOSE","active":false},{"lat":56.2276,"lon":9.3045,"id":"21410","name":"GRÅMOSE","active":false},{"lat":56.2367,"lon":9.3221,"id":"21410","name":"GRÅMOSE","active":false},{"lat":56.229,"lon":9.316,"id":"21410","name":"GRÅMOSE","active":false},{"lat":56.2694,"lon":9.4975,"id":"21420","name":"HINGE","active":false},{"lat":56.2667,"lon":9.5176,"id":"21420","name":"HINGE","active":false},{"lat":56.2756,"lon":9.5189,"id":"21420","name":"HINGE","active":false},{"lat":56.2842,"lon":9.5106,"id":"21420","name":"NØRSKOVLUND","active":false},{"lat":56.2786,"lon":9.4957,"id":"21420","name":"ASTRUP","active":false},{"lat":56.2761,"lon":9.6256,"id":"21430","name":"Grønbæk","active":false},{"lat":56.2745,"lon":9.6315,"id":"21430","name":"Grønbæk","active":true},{"lat":56.3005,"lon":9.4605,"id":"21433","name":"LEVRING","active":false},{"lat":56.3004,"lon":9.4606,"id":"21433","name":"LEVRING","active":false},{"lat":56.3583,"lon":9.4828,"id":"21437","name":"RØDKÆRSBRO","active":false},{"lat":56.3584,"lon":9.4824,"id":"21437","name":"RØDKÆRSBRO","active":false},{"lat":56.3584,"lon":9.4822,"id":"21437","name":"RØDKÆRSBRO","active":false},{"lat":56.3545,"lon":9.6026,"id":"21440","name":"TANGE","active":false},{"lat":56.3779,"lon":9.6577,"id":"21450","name":"BJERRINGBRO","active":false},{"lat":56.3734,"lon":9.6474,"id":"21450","name":"BJERRINGBRO","active":false},{"lat":56.4614,"lon":9.7628,"id":"21460","name":"TINDBÆK","active":false},{"lat":56.3639,"lon":9.7601,"id":"21470","name":"HVORSLEV","active":false},{"lat":56.3572,"lon":9.7363,"id":"21471","name":"GERNING","active":false},{"lat":56.3543,"lon":9.714,"id":"21471","name":"TIND","active":false},{"lat":56.6422,"lon":10.1807,"id":"22005","name":"HAVNDAL","active":false},{"lat":56.6389,"lon":10.1886,"id":"22005","name":"HAVNDAL","active":false},{"lat":56.6289,"lon":10.3201,"id":"22007","name":"SØDRINGHOLM","active":false},{"lat":56.6405,"lon":10.3163,"id":"22007","name":"SØDRINGHOLM","active":false},{"lat":56.5464,"lon":9.937,"id":"22015","name":"ASFERG","active":false},{"lat":56.5536,"lon":9.9372,"id":"22015","name":"ASFERG","active":false},{"lat":56.554,"lon":9.9375,"id":"22015","name":"ASFERG","active":false},{"lat":56.5473,"lon":9.9591,"id":"22015","name":"ASFERG","active":false},{"lat":56.544,"lon":9.9208,"id":"22015","name":"ASFERG","active":false},{"lat":56.5664,"lon":10.0983,"id":"22020","name":"Hald","active":true},{"lat":56.6144,"lon":10.0363,"id":"22025","name":"HEM","active":false},{"lat":56.6131,"lon":10.0341,"id":"22025","name":"HEM","active":false},{"lat":56.6026,"lon":9.9418,"id":"22030","name":"SVENSTRUP","active":false},{"lat":56.6036,"lon":9.9431,"id":"22030","name":"SVENSTRUP","active":false},{"lat":56.628,"lon":9.9398,"id":"22030","name":"SVENSTRUP","active":false},{"lat":56.6079,"lon":9.9963,"id":"22030","name":"KJELLERUP SKOV","active":false},{"lat":56.6341,"lon":9.9793,"id":"22030","name":"KLOSTERMARKEN","active":false},{"lat":56.4528,"lon":9.8337,"id":"22040","name":"ÅLUM","active":false},{"lat":56.454,"lon":9.8349,"id":"22040","name":"ÅLUM","active":false},{"lat":56.4548,"lon":9.8348,"id":"22040","name":"ÅLUM","active":false},{"lat":56.4622,"lon":9.8434,"id":"22040","name":"ÅLUM","active":false},{"lat":56.4523,"lon":9.8482,"id":"22040","name":"ÅLUM","active":false},{"lat":56.4866,"lon":9.9095,"id":"22045","name":"ØSTER BJERREGRAV","active":false},{"lat":56.4855,"lon":9.9301,"id":"22045","name":"ØSTER BJERREGRAV","active":false},{"lat":56.4824,"lon":9.931,"id":"22045","name":"ØSTER BJERREGRAV","active":false},{"lat":56.4824,"lon":9.9315,"id":"22045","name":"ØSTER BJERREGRAV","active":false},{"lat":56.4328,"lon":9.9617,"id":"22055","name":"STEVNSTRUP","active":false},{"lat":56.4519,"lon":10.0467,"id":"22060","name":"STRØMMEN","active":false},{"lat":56.4519,"lon":10.0461,"id":"22060","name":"STRØMMEN","active":false},{"lat":56.4481,"lon":10.0183,"id":"22060","name":"RANDERS","active":false},{"lat":56.482,"lon":10.153,"id":"22062","name":"ALBÆK","active":false},{"lat":56.4802,"lon":10.1474,"id":"22062","name":"ALBÆK","active":false},{"lat":56.4802,"lon":10.1479,"id":"22062","name":"ALBÆK","active":false},{"lat":56.5023,"lon":10.3095,"id":"22065","name":"STENALT","active":false},{"lat":56.502,"lon":10.306,"id":"22065","name":"STENALT","active":false},{"lat":56.4969,"lon":10.3054,"id":"22065","name":"STENALT","active":false},{"lat":56.494,"lon":10.2722,"id":"22065","name":"HOLLANDSBJERG","active":false},{"lat":56.4503,"lon":10.446,"id":"22070","name":"LØVENHOLM","active":false},{"lat":56.4248,"lon":10.411,"id":"22070","name":"AUNING","active":false},{"lat":56.4249,"lon":10.4107,"id":"22070","name":"AUNING","active":false},{"lat":56.4309,"lon":10.4023,"id":"22070","name":"AUNING","active":false},{"lat":56.4687,"lon":10.4094,"id":"22075","name":"SORVAD","active":false},{"lat":56.5062,"lon":10.4403,"id":"22080","name":"Hevringsholm","active":true},{"lat":56.5023,"lon":10.6574,"id":"22090","name":"MEILGAARD","active":false},{"lat":56.5011,"lon":10.6552,"id":"22090","name":"MEILGAARD","active":false},{"lat":56.5009,"lon":10.6552,"id":"22090","name":"MEILGAARD","active":false},{"lat":56.4371,"lon":10.6338,"id":"22095","name":"RAMTEN","active":false},{"lat":56.4377,"lon":10.634,"id":"22095","name":"RAMTEN","active":false},{"lat":56.4407,"lon":10.6812,"id":"22095","name":"ØRUM","active":false},{"lat":56.4359,"lon":10.6218,"id":"22095","name":"RAMTEN","active":false},{"lat":56.4363,"lon":10.6213,"id":"22095","name":"RAMTEN","active":false},{"lat":56.4362,"lon":10.6217,"id":"22095","name":"RAMTEN","active":false},{"lat":56.3964,"lon":10.7139,"id":"22096","name":"KOLINDSUND","active":false},{"lat":56.3969,"lon":10.7137,"id":"22096","name":"FANNERUP","active":false},{"lat":56.5214,"lon":10.8029,"id":"22100","name":"LANGHOLM","active":false},{"lat":56.5029,"lon":10.818,"id":"22102","name":"STOKKEBRO","active":false},{"lat":56.4992,"lon":10.8314,"id":"22102","name":"GJERRILD","active":false},{"lat":56.5045,"lon":10.8258,"id":"22102","name":"STOKKEBRO","active":false},{"lat":56.5046,"lon":10.818,"id":"22102","name":"STOKKEBRO","active":false},{"lat":56.3893,"lon":10.9122,"id":"22125","name":"FUGLSANG","active":false},{"lat":56.4178,"lon":10.7799,"id":"22130","name":"OVER SLEMMING","active":false},{"lat":56.4226,"lon":10.7986,"id":"22130","name":"DJURSGÅRD","active":false},{"lat":56.4225,"lon":10.798,"id":"22130","name":"DJURSGÅRD","active":false},{"lat":56.3491,"lon":10.8084,"id":"22140","name":"LYNGDAL","active":false},{"lat":56.349,"lon":10.8092,"id":"22140","name":"LYNGDAL","active":false},{"lat":56.3491,"lon":10.8088,"id":"22140","name":"LYNGDAL","active":false},{"lat":56.3496,"lon":10.8088,"id":"22140","name":"LYNGDAL","active":false},{"lat":56.3446,"lon":10.785,"id":"22140","name":"TRUSTRUP","active":false},{"lat":56.3417,"lon":10.7528,"id":"22140","name":"TRUSTRUP","active":false},{"lat":56.3362,"lon":10.7556,"id":"22140","name":"TRUSTRUP","active":false},{"lat":56.2698,"lon":10.7396,"id":"22145","name":"GRAVLEV","active":false},{"lat":56.1934,"lon":10.6742,"id":"22150","name":"EBELTOFT","active":false},{"lat":56.2162,"lon":10.6752,"id":"22150","name":"EBELTOFT","active":false},{"lat":56.1825,"lon":10.6798,"id":"22150","name":"EBELTOFT","active":false},{"lat":56.1814,"lon":10.6766,"id":"22150","name":"EBELTOFT","active":false},{"lat":56.1769,"lon":10.6706,"id":"22150","name":"EBELTOFT","active":false},{"lat":56.1982,"lon":10.6876,"id":"22150","name":"EBELTOFT","active":false},{"lat":56.2153,"lon":10.676,"id":"22150","name":"EBELTOFT","active":false},{"lat":56.2154,"lon":10.6761,"id":"22150","name":"EBELTOFT","active":false},{"lat":56.2068,"lon":10.689,"id":"22150","name":"EBELTOFT","active":false},{"lat":56.202,"lon":10.7144,"id":"22152","name":"BOESLUM","active":false},{"lat":56.1793,"lon":10.7156,"id":"22155","name":"ELSEGÅRDE","active":false},{"lat":56.1693,"lon":10.7241,"id":"22155","name":"ELSEGÅRDE","active":false},{"lat":56.1103,"lon":10.5466,"id":"22162","name":"Sibirien","active":true},{"lat":56.1989,"lon":10.4279,"id":"22165","name":"TVED","active":false},{"lat":56.1989,"lon":10.428,"id":"22165","name":"TVED","active":false},{"lat":56.1988,"lon":10.4282,"id":"22165","name":"TVED","active":false},{"lat":56.2008,"lon":10.4281,"id":"22165","name":"TVED","active":false},{"lat":56.2152,"lon":10.5434,"id":"22170","name":"TOGGERBO","active":false},{"lat":56.2153,"lon":10.5432,"id":"22170","name":"TOGGERBO","active":false},{"lat":56.2149,"lon":10.5434,"id":"22170","name":"TOGGERBO","active":false},{"lat":56.2609,"lon":10.6218,"id":"22180","name":"ULSTRUP","active":false},{"lat":56.2596,"lon":10.6166,"id":"22180","name":"ULSTRUP","active":false},{"lat":56.2498,"lon":10.6169,"id":"22180","name":"ULSTRUP","active":false},{"lat":56.3037,"lon":10.6619,"id":"22189","name":"Tirstrup","active":true},{"lat":56.3874,"lon":10.5542,"id":"22202","name":"ATTRUP DJURS","active":false},{"lat":56.386,"lon":10.4767,"id":"22204","name":"MARIE MAGDALENE","active":false},{"lat":56.3873,"lon":10.4804,"id":"22204","name":"MARIE MAGDALENE","active":false},{"lat":56.3612,"lon":10.4054,"id":"22208","name":"SKAFØGÅRD","active":false},{"lat":56.361,"lon":10.4052,"id":"22208","name":"SKAFØGÅRD","active":false},{"lat":56.3597,"lon":10.386,"id":"22208","name":"SKAFØGÅRD","active":false},{"lat":56.2895,"lon":10.3819,"id":"22212","name":"HAVHUSENE","active":false},{"lat":56.2856,"lon":10.3802,"id":"22212","name":"HAVHUSENE","active":false},{"lat":56.2889,"lon":10.3799,"id":"22212","name":"HAVHUSENE","active":false},{"lat":56.2902,"lon":10.3693,"id":"22212","name":"HAVHUSENE","active":false},{"lat":56.3843,"lon":10.2488,"id":"22215","name":"LIME","active":false},{"lat":56.3868,"lon":10.2448,"id":"22215","name":"LIME","active":false},{"lat":56.3883,"lon":10.2512,"id":"22216","name":"LIME II","active":false},{"lat":56.3033,"lon":10.128,"id":"22230","name":"ØDUM","active":false},{"lat":56.3028,"lon":10.1273,"id":"22230","name":"ØDUM","active":false},{"lat":56.316,"lon":10.1573,"id":"22230","name":"RØVED","active":false},{"lat":56.308,"lon":10.1292,"id":"22232","name":"Ødum","active":false},{"lat":56.3244,"lon":10.0791,"id":"22232","name":"Ødum","active":true},{"lat":56.393,"lon":10.0983,"id":"22244","name":"ØLST","active":false},{"lat":56.3876,"lon":10.055,"id":"22245","name":"ASKILDRUP","active":false},{"lat":56.3727,"lon":9.9201,"id":"22250","name":"OVER LØJSTRUP","active":false},{"lat":56.3772,"lon":9.9289,"id":"22250","name":"STORE LØJSTRUP","active":false},{"lat":56.3769,"lon":9.9299,"id":"22250","name":"STORE LØJSTRUP","active":false},{"lat":56.3885,"lon":9.9606,"id":"22250","name":"STORE LUNDGÅRD","active":false},{"lat":56.3726,"lon":9.9518,"id":"22250","name":"LINDKÆR","active":false},{"lat":56.373,"lon":9.9497,"id":"22250","name":"LINDKÆR","active":false},{"lat":56.3763,"lon":9.9477,"id":"22250","name":"LINDKÆR","active":false},{"lat":56.3761,"lon":9.9481,"id":"22250","name":"LINDKÆR","active":false},{"lat":56.2574,"lon":9.8946,"id":"22260","name":"FRIJSENBORG","active":false},{"lat":56.2577,"lon":9.8582,"id":"22260","name":"HAMMEL","active":false},{"lat":56.2589,"lon":9.8725,"id":"22260","name":"HAMMEL","active":false},{"lat":56.2609,"lon":9.8791,"id":"22260","name":"HAMMEL","active":false},{"lat":56.2565,"lon":9.8692,"id":"22260","name":"HAMMEL","active":false},{"lat":56.2534,"lon":9.8649,"id":"22260","name":"HAMMEL","active":false},{"lat":56.2597,"lon":9.8762,"id":"22260","name":"HAMMEL","active":false},{"lat":56.242,"lon":9.8645,"id":"22260","name":"HAMMEL","active":false},{"lat":56.2451,"lon":9.7495,"id":"22265","name":"GJERN","active":false},{"lat":56.2195,"lon":9.996,"id":"22280","name":"LADING","active":false},{"lat":56.2196,"lon":9.9959,"id":"22280","name":"LADING","active":false},{"lat":56.2417,"lon":10.2277,"id":"22320","name":"ELSTED","active":false},{"lat":56.2417,"lon":10.2275,"id":"22320","name":"ELSTED","active":false},{"lat":56.231,"lon":10.2068,"id":"22320","name":"TERP NØ","active":false},{"lat":56.2318,"lon":10.2085,"id":"22320","name":"TERP NØ","active":false},{"lat":56.2464,"lon":10.2301,"id":"22320","name":"ELSTED","active":false},{"lat":56.1222,"lon":10.1847,"id":"22360","name":"VIBY J.","active":false},{"lat":56.122,"lon":10.1846,"id":"22360","name":"VIBY J.","active":false},{"lat":56.1223,"lon":10.1844,"id":"22360","name":"VIBY J.","active":false},{"lat":56.1609,"lon":10.1259,"id":"22367","name":"BRABRAND","active":false},{"lat":56.1651,"lon":10.081,"id":"22375","name":"BRABRAND NV","active":false},{"lat":56.165,"lon":10.0812,"id":"22375","name":"BRABRAND NV","active":false},{"lat":56.1269,"lon":9.9879,"id":"22390","name":"TÅSTRUP","active":false},{"lat":56.1215,"lon":9.9534,"id":"22392","name":"STJÆR","active":false},{"lat":56.1829,"lon":9.9334,"id":"22400","name":"SJELLE","active":false},{"lat":56.183,"lon":9.935,"id":"22400","name":"SJELLE","active":false},{"lat":56.1496,"lon":9.7876,"id":"22410","name":"Flensted","active":false},{"lat":56.1496,"lon":9.7876,"id":"22410","name":"Låsby","active":false},{"lat":56.1581,"lon":9.8145,"id":"22410","name":"Låsby","active":true},{"lat":56.1631,"lon":9.7751,"id":"22412","name":"SORRING VANDVÆRK","active":false},{"lat":56.1056,"lon":9.4024,"id":"22414","name":"Christianshede","active":false},{"lat":56.1045,"lon":9.4352,"id":"22414","name":"Christianshede","active":true},{"lat":56.2093,"lon":9.7438,"id":"22415","name":"SKANNERUP","active":false},{"lat":56.1667,"lon":9.5436,"id":"22420","name":"SILKEBORG","active":false},{"lat":56.1776,"lon":9.567,"id":"22420","name":"SILKEBORG SØHOLT","active":false},{"lat":56.1604,"lon":9.5589,"id":"22420","name":"SILKEBORG VANDVÆRK","active":false},{"lat":56.1559,"lon":9.5397,"id":"22420","name":"SILKEBORG","active":false},{"lat":56.1561,"lon":9.5398,"id":"22420","name":"SILKEBORG","active":false},{"lat":56.1636,"lon":9.4905,"id":"22422","name":"HVINNINGDAL","active":false},{"lat":56.2092,"lon":9.4593,"id":"22435","name":"SINDING","active":false},{"lat":56.2083,"lon":9.4594,"id":"22435","name":"SINDING","active":false},{"lat":56.204,"lon":9.4472,"id":"22435","name":"SINDING","active":false},{"lat":56.0856,"lon":9.3493,"id":"22450","name":"KOLPENSIG","active":false},{"lat":56.0862,"lon":9.3484,"id":"22450","name":"KOLPENSIG","active":false},{"lat":56.0858,"lon":9.3482,"id":"22450","name":"KOLPENSIG","active":false},{"lat":56.0856,"lon":9.3485,"id":"22450","name":"KOLPENSIG","active":false},{"lat":56.0736,"lon":9.3341,"id":"22451","name":"GLUDSTED PLANTAGE","active":false},{"lat":56.0227,"lon":9.5129,"id":"22460","name":"BRYRUP","active":false},{"lat":56.0227,"lon":9.5108,"id":"22460","name":"BRYRUP","active":false},{"lat":56.0225,"lon":9.5113,"id":"22460","name":"BRYRUP","active":false},{"lat":56.0274,"lon":9.5122,"id":"22460","name":"BRYRUP","active":false},{"lat":56.0324,"lon":9.5162,"id":"22460","name":"VELLING BRYRUP","active":false},{"lat":56.0978,"lon":9.6817,"id":"22500","name":"HIMMELBJERGET","active":false},{"lat":56.0954,"lon":9.6717,"id":"22500","name":"HIMMELBJERGET","active":false},{"lat":56.0803,"lon":9.7023,"id":"22502","name":"GAMMEL RYE","active":false},{"lat":56.1234,"lon":9.7055,"id":"22505","name":"LAVEN","active":false},{"lat":56.0913,"lon":9.7586,"id":"22510","name":"RY","active":false},{"lat":55.9811,"lon":9.8085,"id":"22520","name":"EJER","active":false},{"lat":55.9841,"lon":9.8201,"id":"22520","name":"EJER","active":false},{"lat":55.9762,"lon":9.8316,"id":"22520","name":"EJER BAVNEHØJ","active":false},{"lat":55.9782,"lon":9.827,"id":"22520","name":"EJER BAVNEHØJ","active":false},{"lat":55.9725,"lon":9.8208,"id":"22520","name":"BJØDSTRUP","active":false},{"lat":55.973,"lon":9.833,"id":"22520","name":"BJØDSTRUP","active":false},{"lat":55.9732,"lon":9.8329,"id":"22520","name":"BJØDSTRUP","active":false},{"lat":55.9782,"lon":9.8267,"id":"22520","name":"EJER BAVNEHØJ","active":false},{"lat":55.9774,"lon":9.8265,"id":"22520","name":"EJER BAVNEHØJ","active":false},{"lat":55.9778,"lon":9.8267,"id":"22520","name":"EJER BAVNEHØJ","active":false},{"lat":56.0361,"lon":9.9084,"id":"22530","name":"SKANDERBORG CENTRALRENSEANLÆG","active":false},{"lat":56.0365,"lon":9.9082,"id":"22530","name":"SKANDERBORG CENTRALRENSEANLÆG","active":false},{"lat":56.0444,"lon":9.9227,"id":"22540","name":"SKANDERBORG","active":false},{"lat":56.0482,"lon":9.92,"id":"22540","name":"SKANDERBORG","active":false},{"lat":56.0485,"lon":9.9201,"id":"22540","name":"SKANDERBORG","active":false},{"lat":56.0485,"lon":9.9205,"id":"22540","name":"SKANDERBORG","active":false},{"lat":56.0852,"lon":10.0357,"id":"22550","name":"HØRNING","active":false},{"lat":56.0856,"lon":10.0352,"id":"22550","name":"HØRNING","active":false},{"lat":56.0856,"lon":10.0336,"id":"22550","name":"HØRNING","active":false},{"lat":56.0069,"lon":10.0119,"id":"22563","name":"TAMMESTRUP ØDE","active":false},{"lat":55.9963,"lon":10.024,"id":"22564","name":"GJESING","active":false},{"lat":56.0357,"lon":10.1955,"id":"22570","name":"MALLING","active":false},{"lat":56.0353,"lon":10.1915,"id":"22570","name":"MALLING","active":false},{"lat":56.0346,"lon":10.1955,"id":"22570","name":"MALLING","active":false},{"lat":56.0347,"lon":10.1956,"id":"22570","name":"MALLING","active":false},{"lat":56.0345,"lon":10.1954,"id":"22570","name":"MALLING","active":false},{"lat":56.0365,"lon":10.1856,"id":"22570","name":"MALLING","active":false},{"lat":56.0537,"lon":10.207,"id":"22571","name":"BEDER","active":false},{"lat":55.969,"lon":10.1468,"id":"22590","name":"ODDER S","active":false},{"lat":55.9686,"lon":10.1469,"id":"22590","name":"ODDER S","active":false},{"lat":55.9707,"lon":10.1784,"id":"22590","name":"ODDER","active":false},{"lat":55.9885,"lon":10.1757,"id":"22590","name":"ODDER","active":false},{"lat":55.9494,"lon":10.254,"id":"22593","name":"DYNGBY","active":false},{"lat":55.927,"lon":10.257,"id":"22595","name":"SPØTTRUP STRAND","active":false},{"lat":55.9127,"lon":10.2533,"id":"22600","name":"HOV","active":false},{"lat":55.9126,"lon":10.2535,"id":"22600","name":"HOV","active":false},{"lat":55.85,"lon":10.0663,"id":"22615","name":"ALRØ","active":false},{"lat":55.9852,"lon":9.287,"id":"23020","name":"EJSTRUPHOLM","active":false},{"lat":55.9838,"lon":9.2809,"id":"23020","name":"EJSTRUPHOLM","active":false},{"lat":55.9743,"lon":9.2752,"id":"23020","name":"EJSTRUPHOLM","active":false},{"lat":56.0194,"lon":9.3527,"id":"23030","name":"HAMPEN","active":false},{"lat":56.0197,"lon":9.3518,"id":"23030","name":"HAMPEN","active":false},{"lat":56.0201,"lon":9.3526,"id":"23030","name":"HAMPEN","active":false},{"lat":56.0197,"lon":9.3536,"id":"23030","name":"HAMPEN","active":false},{"lat":56.0208,"lon":9.3504,"id":"23030","name":"HAMPEN","active":false},{"lat":56.0206,"lon":9.3502,"id":"23030","name":"HAMPEN","active":false},{"lat":56.0267,"lon":9.3517,"id":"23030","name":"HAMPEN","active":false},{"lat":56.0267,"lon":9.3511,"id":"23030","name":"HAMPEN","active":false},{"lat":56.0265,"lon":9.3509,"id":"23030","name":"HAMPEN","active":false},{"lat":56.0263,"lon":9.3509,"id":"23030","name":"HAMPEN","active":false},{"lat":56.0043,"lon":9.3913,"id":"23040","name":"PALSGÅRD","active":false},{"lat":55.9999,"lon":9.405,"id":"23040","name":"PALSGÅRD","active":false},{"lat":55.9998,"lon":9.4045,"id":"23040","name":"PALSGÅRD","active":false},{"lat":55.969,"lon":9.3943,"id":"23050","name":"NØRRE SNEDE","active":false},{"lat":55.9637,"lon":9.3945,"id":"23050","name":"NØRRE SNEDE","active":false},{"lat":55.9648,"lon":9.3925,"id":"23050","name":"NØRRE SNEDE","active":false},{"lat":55.964,"lon":9.3965,"id":"23050","name":"NØRRE SNEDE","active":false},{"lat":55.9622,"lon":9.3934,"id":"23050","name":"NØRRE SNEDE","active":false},{"lat":55.9605,"lon":9.3931,"id":"23050","name":"NØRRE SNEDE","active":false},{"lat":55.9691,"lon":9.3853,"id":"23050","name":"NØRRE SNEDE","active":false},{"lat":55.9742,"lon":9.3942,"id":"23050","name":"NØRRE SNEDE","active":false},{"lat":55.9624,"lon":9.3837,"id":"23050","name":"NØRRE SNEDE","active":false},{"lat":55.9684,"lon":9.4889,"id":"23060","name":"TRANHOLMGÅRD","active":false},{"lat":55.9544,"lon":9.4801,"id":"23060","name":"RISHEDE","active":false},{"lat":55.9546,"lon":9.4795,"id":"23060","name":"RISHEDE","active":false},{"lat":55.958,"lon":9.4777,"id":"23060","name":"RISHEDE","active":false},{"lat":55.9575,"lon":9.4774,"id":"23060","name":"RISHEDE","active":false},{"lat":55.8966,"lon":9.5163,"id":"23070","name":"LINNERUP","active":false},{"lat":55.9016,"lon":9.4903,"id":"23070","name":"LINNERUP","active":false},{"lat":55.9014,"lon":9.4931,"id":"23070","name":"LINNERUP","active":false},{"lat":55.8979,"lon":9.4929,"id":"23070","name":"LINNERUP","active":false},{"lat":55.8829,"lon":9.5977,"id":"23075","name":"SKOVBY","active":false},{"lat":55.8991,"lon":9.6092,"id":"23080","name":"ÅSTEDBRO","active":false},{"lat":55.8988,"lon":9.6094,"id":"23080","name":"ÅSTEDBRO","active":false},{"lat":55.9201,"lon":9.5952,"id":"23090","name":"HÅRUP","active":false},{"lat":55.9126,"lon":9.5868,"id":"23090","name":"HÅRUP","active":false},{"lat":55.9139,"lon":9.5922,"id":"23090","name":"HÅRUP","active":false},{"lat":55.9215,"lon":9.6038,"id":"23090","name":"HÅRUP","active":false},{"lat":56.0492,"lon":9.5893,"id":"23095","name":"LØNDAL","active":false},{"lat":56.0523,"lon":9.5869,"id":"23095","name":"LØNDAL","active":false},{"lat":56.0525,"lon":9.5861,"id":"23095","name":"LØNDAL","active":false},{"lat":56.0525,"lon":9.5862,"id":"23095","name":"LØNDAL","active":false},{"lat":56.0525,"lon":9.5864,"id":"23095","name":"LØNDAL","active":false},{"lat":56.0509,"lon":9.6488,"id":"23097","name":"VISSING KLOSTER","active":false},{"lat":55.961,"lon":9.7021,"id":"23100","name":"Vestbirk","active":true},{"lat":56.0438,"lon":10.2084,"id":"23105","name":"Malling","active":true},{"lat":55.9139,"lon":9.9284,"id":"23120","name":"TVINGSTRUP","active":false},{"lat":55.911,"lon":9.9317,"id":"23120","name":"TVINGSTRUP","active":false},{"lat":55.9111,"lon":9.9264,"id":"23120","name":"TVINGSTRUP","active":false},{"lat":55.913,"lon":9.9324,"id":"23120","name":"TVINGSTRUP","active":false},{"lat":55.8661,"lon":10.0038,"id":"23125","name":"VORSØ","active":false},{"lat":55.8672,"lon":10.0041,"id":"23125","name":"VORSØ","active":false},{"lat":55.8658,"lon":10.0031,"id":"23125","name":"VORSØ","active":false},{"lat":55.826,"lon":9.9442,"id":"23130","name":"SEJET","active":false},{"lat":55.8268,"lon":9.9438,"id":"23130","name":"SEJET","active":false},{"lat":55.7102,"lon":9.9962,"id":"23133","name":"Juelsminde","active":true},{"lat":55.7339,"lon":9.9123,"id":"23135","name":"BRETH","active":false},{"lat":55.728,"lon":9.8811,"id":"23135","name":"BRETH","active":false},{"lat":55.7285,"lon":9.874,"id":"23135","name":"BRETH","active":false},{"lat":55.7291,"lon":9.8749,"id":"23135","name":"BRETH","active":false},{"lat":55.8603,"lon":9.7887,"id":"23140","name":"BYGHOLM","active":false},{"lat":55.8599,"lon":9.7881,"id":"23140","name":"BYGHOLM","active":false},{"lat":55.8671,"lon":9.7692,"id":"23140","name":"HATTING","active":false},{"lat":55.868,"lon":9.7872,"id":"23141","name":"FORSKNINGSCENTER BYGHOLM","active":false},{"lat":55.868,"lon":9.7872,"id":"23141","name":"HORSENS/BYGHOLM","active":false},{"lat":55.4302,"lon":9.2388,"id":"23142","name":"Vester Neble","active":false},{"lat":55.5625,"lon":9.4055,"id":"23142","name":"Vester Neble","active":true},{"lat":55.8518,"lon":9.7034,"id":"23145","name":"KORNING","active":false},{"lat":55.8571,"lon":9.7262,"id":"23145","name":"KORNING","active":false},{"lat":55.8572,"lon":9.7259,"id":"23145","name":"KORNING","active":false},{"lat":55.7533,"lon":9.6813,"id":"23154","name":"HEDENSTED","active":false},{"lat":55.7407,"lon":9.676,"id":"23154","name":"ASSENDRUP","active":false},{"lat":55.7723,"lon":9.6864,"id":"23154","name":"HEDENSTED","active":false},{"lat":55.7813,"lon":9.6465,"id":"23155","name":"BÅSTRUP","active":false},{"lat":55.8314,"lon":9.5533,"id":"23160","name":"Hesseballe","active":true},{"lat":55.8514,"lon":9.4862,"id":"23180","name":"TØRRING","active":false},{"lat":55.8514,"lon":9.486,"id":"23180","name":"TØRRING","active":false},{"lat":55.862,"lon":9.4911,"id":"23180","name":"TØRRING","active":false},{"lat":55.8601,"lon":9.4905,"id":"23180","name":"TØRRING","active":false},{"lat":55.8817,"lon":9.4158,"id":"23200","name":"ØRNSHOLT","active":false},{"lat":55.8816,"lon":9.4158,"id":"23200","name":"ØRNSHOLT","active":false},{"lat":55.8816,"lon":9.4156,"id":"23200","name":"ØRNSHOLT","active":false},{"lat":55.9093,"lon":9.2527,"id":"23210","name":"THYREGOD","active":false},{"lat":55.9094,"lon":9.2567,"id":"23210","name":"THYREGOD","active":false},{"lat":55.9098,"lon":9.2587,"id":"23210","name":"THYREGOD","active":false},{"lat":55.8428,"lon":9.2335,"id":"23220","name":"GIVE","active":false},{"lat":55.8449,"lon":9.232,"id":"23220","name":"GIVE","active":false},{"lat":55.8451,"lon":9.2316,"id":"23220","name":"GIVE","active":false},{"lat":55.8382,"lon":9.2065,"id":"23220","name":"GIVE","active":false},{"lat":55.8059,"lon":9.3149,"id":"23230","name":"GIVSKUD","active":false},{"lat":55.8179,"lon":9.3476,"id":"23230","name":"GIVSKUD","active":false},{"lat":55.8026,"lon":9.3352,"id":"23230","name":"KULHEDE","active":false},{"lat":55.8023,"lon":9.3358,"id":"23230","name":"KULHEDE","active":false},{"lat":55.6954,"lon":9.3826,"id":"23250","name":"BREDSTEN","active":false},{"lat":55.6984,"lon":9.385,"id":"23250","name":"BREDSTEN","active":false},{"lat":55.6948,"lon":9.3811,"id":"23250","name":"BREDSTEN","active":false},{"lat":55.7267,"lon":9.5321,"id":"23260","name":"VEJLE GREJSDAL","active":false},{"lat":55.7232,"lon":9.5332,"id":"23260","name":"VEJLE GREJSDAL","active":false},{"lat":55.727,"lon":9.5326,"id":"23260","name":"VEJLE GREJSDAL","active":false},{"lat":55.7293,"lon":9.5334,"id":"23260","name":"VEJLE GREJSDAL","active":false},{"lat":55.693,"lon":9.5195,"id":"23262","name":"VEJLE","active":false},{"lat":55.6723,"lon":9.5754,"id":"23262","name":"VINDING","active":false},{"lat":55.7013,"lon":9.5148,"id":"23262","name":"VEJLE","active":false},{"lat":55.6363,"lon":9.6443,"id":"23270","name":"BØRKOP","active":false},{"lat":55.6268,"lon":9.6467,"id":"23270","name":"BØRKOP","active":false},{"lat":55.626,"lon":9.6335,"id":"23270","name":"BØRKOP","active":false},{"lat":55.5499,"lon":9.7267,"id":"23295","name":"SANDAL","active":false},{"lat":55.551,"lon":9.7161,"id":"23295","name":"ERRITSØ","active":false},{"lat":55.5305,"lon":9.6782,"id":"23297","name":"SØNDERSKOV","active":false},{"lat":55.5306,"lon":9.6783,"id":"23297","name":"SØNDERSKOV","active":false},{"lat":55.5912,"lon":9.5455,"id":"23300","name":"HÅSTRUP","active":false},{"lat":55.5913,"lon":9.5456,"id":"23300","name":"HÅSTRUP","active":false},{"lat":55.5914,"lon":9.5388,"id":"23300","name":"HÅSTRUP","active":false},{"lat":55.6157,"lon":9.2951,"id":"23309","name":"EGTVED","active":false},{"lat":55.6183,"lon":9.3145,"id":"23309","name":"EGTVED","active":false},{"lat":55.5991,"lon":9.3912,"id":"23309","name":"BRAKKER","active":false},{"lat":55.6295,"lon":9.3016,"id":"23309","name":"EGTVED","active":false},{"lat":55.5891,"lon":9.3952,"id":"23310","name":"BRAKKER S","active":false},{"lat":55.5904,"lon":9.3947,"id":"23310","name":"BRAKKER S","active":false},{"lat":55.59,"lon":9.3947,"id":"23310","name":"BRAKKER S","active":false},{"lat":55.5877,"lon":9.3881,"id":"23310","name":"BRAKKER S","active":false},{"lat":55.5022,"lon":9.4257,"id":"23320","name":"HARTE","active":false},{"lat":55.5076,"lon":9.4302,"id":"23320","name":"HARTE","active":false},{"lat":55.526,"lon":9.4024,"id":"23320","name":"HARTE","active":false},{"lat":55.5257,"lon":9.4033,"id":"23320","name":"HARTE","active":false},{"lat":55.506,"lon":9.4289,"id":"23320","name":"HARTE","active":false},{"lat":55.4715,"lon":9.4844,"id":"23327","name":"Kolding","active":false},{"lat":55.4602,"lon":9.6158,"id":"23330","name":"SØNDER STENDERUP","active":false},{"lat":55.4412,"lon":9.6398,"id":"23330","name":"SØNDER STENDERUP","active":false},{"lat":55.4573,"lon":9.6055,"id":"23330","name":"SØNDER STENDERUP","active":false},{"lat":55.4613,"lon":9.6188,"id":"23330","name":"SØNDER STENDERUP","active":false},{"lat":55.4622,"lon":9.6157,"id":"23330","name":"SØNDER STENDERUP","active":false},{"lat":55.4566,"lon":9.6027,"id":"23330","name":"SØNDER STENDERUP","active":false},{"lat":55.4625,"lon":9.6087,"id":"23330","name":"SØNDER STENDERUP","active":false},{"lat":55.4609,"lon":9.5591,"id":"23330","name":"AGTRUP","active":false},{"lat":55.4643,"lon":9.2956,"id":"23335","name":"LUNDERSKOV","active":false},{"lat":55.4642,"lon":9.2958,"id":"23335","name":"LUNDERSKOV","active":false},{"lat":55.4898,"lon":9.2916,"id":"23335","name":"LUNDERSKOV","active":false},{"lat":55.4679,"lon":9.3127,"id":"23335","name":"LUNDERSKOV","active":false},{"lat":55.4284,"lon":9.2868,"id":"23340","name":"VAMDRUP","active":false},{"lat":55.4178,"lon":9.4371,"id":"23350","name":"FOVSLET","active":false},{"lat":55.4089,"lon":9.4522,"id":"23350","name":"FOVSLET","active":false},{"lat":55.4154,"lon":9.4072,"id":"23350","name":"ØDIS","active":false},{"lat":55.2561,"lon":9.4715,"id":"23360","name":"Haderslev","active":true},{"lat":56.5132,"lon":8.1199,"id":"24020","name":"BOVBJERG FYR","active":false},{"lat":56.5132,"lon":8.1204,"id":"24020","name":"BOVBJERG FYR","active":false},{"lat":56.5131,"lon":8.1204,"id":"24020","name":"BOVBJERG FYR","active":false},{"lat":56.5298,"lon":8.1301,"id":"24020","name":"FERRING","active":false},{"lat":56.5073,"lon":8.1276,"id":"24020","name":"TRANS","active":false},{"lat":56.4997,"lon":8.1289,"id":"24020","name":"TRANS","active":false},{"lat":56.4702,"lon":8.1257,"id":"24025","name":"FJALTRING","active":false},{"lat":56.4702,"lon":8.1262,"id":"24025","name":"FJALTRING","active":false},{"lat":56.5535,"lon":8.2932,"id":"24030","name":"NØRMARK","active":false},{"lat":56.5538,"lon":8.2935,"id":"24030","name":"NØRMARK","active":false},{"lat":56.5537,"lon":8.2931,"id":"24030","name":"NØRMARK","active":false},{"lat":56.5537,"lon":8.2932,"id":"24030","name":"NØRMARK","active":false},{"lat":56.5536,"lon":8.2932,"id":"24030","name":"NØRMARK","active":false},{"lat":56.5534,"lon":8.2947,"id":"24030","name":"NØRMARK","active":false},{"lat":56.5538,"lon":8.2936,"id":"24030","name":"NØRMARK","active":false},{"lat":56.5223,"lon":8.4901,"id":"24040","name":"HVISTENDAL","active":false},{"lat":56.5224,"lon":8.4906,"id":"24040","name":"HVISTENDAL","active":false},{"lat":56.5226,"lon":8.4908,"id":"24040","name":"HVISTENDAL","active":false},{"lat":56.5048,"lon":8.4874,"id":"24040","name":"GUDUM J.","active":false},{"lat":56.6634,"lon":8.435,"id":"24042","name":"JESTRUP","active":false},{"lat":56.6553,"lon":8.5476,"id":"24043","name":"Semb","active":true},{"lat":56.6197,"lon":8.5732,"id":"24045","name":"SØNDBJERG","active":false},{"lat":56.5335,"lon":8.5594,"id":"24050","name":"HUMLUM","active":false},{"lat":56.5403,"lon":8.5526,"id":"24050","name":"HUMLUM","active":false},{"lat":56.5387,"lon":8.5527,"id":"24050","name":"HUMLUM","active":false},{"lat":56.5398,"lon":8.5614,"id":"24050","name":"HUMLUM","active":false},{"lat":56.5414,"lon":8.5603,"id":"24050","name":"HUMLUM","active":false},{"lat":56.5341,"lon":8.5486,"id":"24050","name":"HUMLUM","active":false},{"lat":56.5358,"lon":8.5415,"id":"24050","name":"HUMLUM","active":false},{"lat":56.5312,"lon":8.5678,"id":"24050","name":"HUMLUM","active":false},{"lat":56.5499,"lon":8.3037,"id":"24056","name":"Lemvig","active":false},{"lat":56.5485,"lon":8.278,"id":"24056","name":"Lemvig","active":false},{"lat":56.55,"lon":8.2783,"id":"24056","name":"Lemvig","active":true},{"lat":56.4794,"lon":8.7832,"id":"24060","name":"VINDERUP","active":false},{"lat":56.481,"lon":8.7852,"id":"24060","name":"VINDERUP","active":false},{"lat":56.4834,"lon":8.7837,"id":"24060","name":"VINDERUP","active":false},{"lat":56.4796,"lon":8.7725,"id":"24060","name":"VINDERUP","active":false},{"lat":56.4515,"lon":8.8762,"id":"24060","name":"SEVEL","active":false},{"lat":56.4712,"lon":8.9631,"id":"24070","name":"MOGENSTRUP","active":false},{"lat":56.4733,"lon":8.9711,"id":"24070","name":"MOGENSTRUP","active":false},{"lat":56.4736,"lon":8.9713,"id":"24070","name":"MOGENSTRUP","active":false},{"lat":56.4705,"lon":8.9611,"id":"24070","name":"MOGENSTRUP","active":false},{"lat":56.383,"lon":9.0319,"id":"24078","name":"HØSTRUP","active":false},{"lat":56.3827,"lon":9.0321,"id":"24078","name":"HØSTRUP","active":false},{"lat":56.3704,"lon":8.9889,"id":"24080","name":"HADERUPLUND","active":false},{"lat":56.3704,"lon":8.989,"id":"24080","name":"HADERUPLUND","active":false},{"lat":56.3701,"lon":8.9878,"id":"24080","name":"HADERUPLUND","active":false},{"lat":56.3701,"lon":8.9877,"id":"24080","name":"HADERUPLUND","active":false},{"lat":56.37,"lon":8.9885,"id":"24080","name":"HADERUPLUND","active":false},{"lat":56.3699,"lon":8.9884,"id":"24080","name":"HADERUPLUND","active":false},{"lat":56.3521,"lon":8.9374,"id":"24085","name":"OVER FELDBORG","active":false},{"lat":56.3462,"lon":8.9165,"id":"24086","name":"VESTER FELDBORG","active":false},{"lat":56.3038,"lon":8.8844,"id":"24090","name":"HODSAGER","active":false},{"lat":56.3621,"lon":8.7485,"id":"24093","name":"SAVSTRUP","active":false},{"lat":56.364,"lon":8.7442,"id":"24093","name":"SAVSTRUP","active":false},{"lat":56.364,"lon":8.7444,"id":"24093","name":"SAVSTRUP","active":false},{"lat":56.423,"lon":8.6649,"id":"24097","name":"SØNDER HJERM","active":false},{"lat":56.4359,"lon":8.6828,"id":"24097","name":"KVIUM","active":false},{"lat":56.3534,"lon":8.6201,"id":"24102","name":"Holstebro","active":true},{"lat":56.323,"lon":8.6223,"id":"24105","name":"NØRRE FELDING","active":false},{"lat":56.3224,"lon":8.6221,"id":"24105","name":"NØRRE FELDING","active":false},{"lat":56.3298,"lon":8.6153,"id":"24105","name":"NØRRE FELDING","active":false},{"lat":56.3298,"lon":8.6154,"id":"24105","name":"NØRRE FELDING","active":false},{"lat":56.3294,"lon":8.6156,"id":"24105","name":"NØRRE FELDING","active":false},{"lat":56.318,"lon":8.6208,"id":"24105","name":"NØRRE FELDING","active":false},{"lat":56.3921,"lon":8.4774,"id":"24108","name":"FALSIG","active":false},{"lat":56.3921,"lon":8.4772,"id":"24108","name":"FALSIG","active":false},{"lat":56.4561,"lon":8.4116,"id":"24110","name":"FRUERHØJ","active":false},{"lat":56.412,"lon":8.3076,"id":"24120","name":"BÆKMARKSBRO","active":false},{"lat":56.413,"lon":8.3087,"id":"24120","name":"BÆKMARKSBRO","active":false},{"lat":56.4084,"lon":8.3059,"id":"24120","name":"BÆKMARKSBRO","active":false},{"lat":56.4131,"lon":8.3156,"id":"24120","name":"BÆKMARKSBRO","active":false},{"lat":56.4088,"lon":8.3093,"id":"24120","name":"BÆKMARKSBRO","active":false},{"lat":56.4289,"lon":8.3623,"id":"24120","name":"MØBORG N","active":false},{"lat":56.4407,"lon":8.2213,"id":"24121","name":"BØVLINGBJERG","active":false},{"lat":56.4408,"lon":8.2213,"id":"24121","name":"BØVLINGBJERG","active":false},{"lat":56.4407,"lon":8.2216,"id":"24121","name":"BØVLINGBJERG","active":false},{"lat":56.4294,"lon":8.2136,"id":"24121","name":"BØVLINGBJERG","active":false},{"lat":56.3953,"lon":8.2148,"id":"24127","name":"NEES","active":false},{"lat":56.3271,"lon":8.331,"id":"24130","name":"NØRRE VOSBORG","active":false},{"lat":56.331,"lon":8.3435,"id":"24130","name":"NØRRE VOSBORG","active":false},{"lat":56.3306,"lon":8.3437,"id":"24130","name":"NØRRE VOSBORG","active":false},{"lat":56.3347,"lon":8.3512,"id":"24130","name":"SKÆRUM MØLLE","active":false},{"lat":56.3337,"lon":8.3516,"id":"24130","name":"SKÆRUM MØLLE","active":false},{"lat":56.3414,"lon":8.3477,"id":"24130","name":"VEMB","active":false},{"lat":56.2744,"lon":8.2903,"id":"24140","name":"STABY","active":false},{"lat":56.2712,"lon":8.3129,"id":"24140","name":"STABY","active":false},{"lat":56.2663,"lon":8.2454,"id":"24140","name":"STABY","active":false},{"lat":56.2656,"lon":8.2476,"id":"24140","name":"STABY","active":false},{"lat":56.2662,"lon":8.2434,"id":"24140","name":"STABY","active":false},{"lat":56.2592,"lon":8.239,"id":"24140","name":"STABY","active":false},{"lat":56.2604,"lon":8.1659,"id":"24142","name":"Øby","active":true},{"lat":56.1737,"lon":8.2555,"id":"24148","name":"ALRUM","active":false},{"lat":56.1737,"lon":8.2558,"id":"24148","name":"ALRUM","active":false},{"lat":56.1737,"lon":8.2561,"id":"24148","name":"ALRUM","active":false},{"lat":56.254,"lon":8.3959,"id":"24158","name":"ULFBORG PLANTAGE","active":false},{"lat":56.2411,"lon":8.4276,"id":"24158","name":"KRONHEDE","active":false},{"lat":56.2534,"lon":8.4658,"id":"24160","name":"STRÅSØ","active":false},{"lat":56.2534,"lon":8.4664,"id":"24160","name":"STRÅSØ","active":false},{"lat":56.2629,"lon":8.4317,"id":"24160","name":"LYSTLUND","active":false},{"lat":56.2672,"lon":8.4265,"id":"24160","name":"LYSTLUND","active":false},{"lat":56.1775,"lon":8.5241,"id":"24170","name":"NØRRE OMME","active":false},{"lat":56.1738,"lon":8.5422,"id":"24170","name":"GRØNBJERG","active":false},{"lat":56.1825,"lon":8.4721,"id":"24170","name":"GRØNBJERG","active":false},{"lat":56.184,"lon":8.4863,"id":"24171","name":"Grønbjerg","active":true},{"lat":56.2115,"lon":8.6774,"id":"24180","name":"RØDDINGLUND","active":false},{"lat":56.2114,"lon":8.6956,"id":"24180","name":"RØDDINGLUND","active":false},{"lat":56.2069,"lon":8.6732,"id":"24180","name":"RØDDINGLUND","active":false},{"lat":56.2069,"lon":8.6731,"id":"24180","name":"RØDDINGLUND","active":false},{"lat":56.2052,"lon":8.7177,"id":"24180","name":"RØDDING","active":false},{"lat":56.205,"lon":8.7177,"id":"24180","name":"RØDDING","active":false},{"lat":56.2356,"lon":8.8727,"id":"24200","name":"ØRRE","active":false},{"lat":56.235,"lon":8.8724,"id":"24200","name":"ØRRE","active":false},{"lat":56.2355,"lon":8.8721,"id":"24200","name":"ØRRE","active":false},{"lat":56.236,"lon":8.8729,"id":"24200","name":"ØRRE","active":false},{"lat":56.2348,"lon":8.8737,"id":"24200","name":"ØRRE","active":false},{"lat":56.2676,"lon":8.9984,"id":"24210","name":"SIMMELKÆR","active":false},{"lat":56.2706,"lon":8.9913,"id":"24210","name":"SIMMELKÆR","active":false},{"lat":56.2702,"lon":9,"id":"24210","name":"SIMMELKÆR","active":false},{"lat":56.3138,"lon":9.0427,"id":"24220","name":"GROVE","active":false},{"lat":56.3048,"lon":9.0331,"id":"24220","name":"GROVE","active":false},{"lat":56.2398,"lon":9.0905,"id":"24240","name":"ILSKOV","active":false},{"lat":56.2407,"lon":9.0929,"id":"24240","name":"ILSKOV","active":false},{"lat":56.241,"lon":9.0937,"id":"24240","name":"ILSKOV","active":false},{"lat":56.2316,"lon":9.0952,"id":"24240","name":"ILSKOV","active":false},{"lat":56.2345,"lon":9.0982,"id":"24240","name":"ILSKOV","active":false},{"lat":56.2264,"lon":9.0784,"id":"24240","name":"ILSKOV","active":false},{"lat":56.2365,"lon":9.065,"id":"24240","name":"ILSKOV","active":false},{"lat":56.2377,"lon":9.0977,"id":"24240","name":"ILSKOV","active":false},{"lat":56.237,"lon":9.0972,"id":"24240","name":"ILSKOV","active":false},{"lat":56.2388,"lon":9.0951,"id":"24240","name":"ILSKOV","active":false},{"lat":56.2376,"lon":9.098,"id":"24240","name":"ILSKOV","active":false},{"lat":56.2255,"lon":9.183,"id":"24250","name":"MUNKLINDE","active":false},{"lat":56.2257,"lon":9.1834,"id":"24250","name":"MUNKLINDE","active":false},{"lat":56.2267,"lon":9.1845,"id":"24250","name":"MUNKLINDE","active":false},{"lat":56.2267,"lon":9.1841,"id":"24250","name":"MUNKLINDE","active":false},{"lat":56.2268,"lon":9.1841,"id":"24250","name":"MUNKLINDE","active":false},{"lat":56.1406,"lon":9.2872,"id":"24270","name":"BODHOLT","active":false},{"lat":56.1407,"lon":9.2676,"id":"24270","name":"BODHOLT","active":false},{"lat":56.1407,"lon":9.2674,"id":"24270","name":"BODHOLT","active":false},{"lat":56.1408,"lon":9.267,"id":"24270","name":"BODHOLT","active":false},{"lat":56.1677,"lon":9.3512,"id":"24275","name":"ENGESVANG","active":false},{"lat":56.17,"lon":9.3553,"id":"24275","name":"ENGESVANG","active":false},{"lat":56.1785,"lon":9.3294,"id":"24275","name":"ENGESVANG","active":false},{"lat":56.1428,"lon":9.1583,"id":"24280","name":"IKAST VANDVÆRK","active":false},{"lat":56.1429,"lon":9.1589,"id":"24280","name":"IKAST VANDVÆRK","active":false},{"lat":56.1429,"lon":9.1588,"id":"24280","name":"IKAST VANDVÆRK","active":false},{"lat":56.143,"lon":9.1591,"id":"24280","name":"IKAST VANDVÆRK","active":false},{"lat":56.1299,"lon":9.1489,"id":"24280","name":"IKAST","active":false},{"lat":56.1351,"lon":8.9915,"id":"24290","name":"HERNING","active":false},{"lat":56.1434,"lon":8.9908,"id":"24290","name":"HERNING","active":false},{"lat":56.1433,"lon":8.9906,"id":"24290","name":"HERNING","active":false},{"lat":56.1534,"lon":8.9829,"id":"24290","name":"HERNING","active":false},{"lat":56.1664,"lon":8.9872,"id":"24290","name":"GULLESTRUP","active":false},{"lat":56.1665,"lon":8.9868,"id":"24290","name":"GULLESTRUP","active":false},{"lat":56.1337,"lon":8.9631,"id":"24291","name":"HERNING VANDVÆRK","active":false},{"lat":56.1491,"lon":8.7847,"id":"24305","name":"TRØSTRUP MARK","active":false},{"lat":56.1534,"lon":8.7749,"id":"24305","name":"TRØSTRUP MARK","active":false},{"lat":56.0951,"lon":8.639,"id":"24310","name":"VIDEBÆK","active":false},{"lat":56.0915,"lon":8.6361,"id":"24310","name":"VIDEBÆK","active":false},{"lat":56.0921,"lon":8.6306,"id":"24310","name":"VIDEBÆK","active":false},{"lat":56.092,"lon":8.6305,"id":"24310","name":"VIDEBÆK","active":false},{"lat":56.0867,"lon":8.6136,"id":"24310","name":"VIDEBÆK","active":false},{"lat":56.0874,"lon":8.6138,"id":"24310","name":"VIDEBÆK","active":false},{"lat":56.0874,"lon":8.6137,"id":"24310","name":"VIDEBÆK","active":false},{"lat":56.0925,"lon":8.61,"id":"24310","name":"VIDEBÆK","active":false},{"lat":56.0841,"lon":8.6351,"id":"24310","name":"VIDEBÆK","active":false},{"lat":56.0994,"lon":8.4325,"id":"24315","name":"ØLSTRUP","active":false},{"lat":56.0481,"lon":8.313,"id":"24320","name":"VELLING","active":false},{"lat":56.0481,"lon":8.3145,"id":"24320","name":"VELLING","active":false},{"lat":56.026,"lon":8.3141,"id":"24320","name":"VELLING","active":false},{"lat":56.0924,"lon":8.2425,"id":"24330","name":"RINGKØBING","active":false},{"lat":56.0949,"lon":8.2465,"id":"24330","name":"RINGKØBING VANDVÆRK","active":false},{"lat":56.0506,"lon":8.1044,"id":"24340","name":"NØRRE LYNGVIG FYR","active":false},{"lat":56.0494,"lon":8.1041,"id":"24340","name":"NØRRE LYNGVIG FYR","active":false},{"lat":56.0506,"lon":8.1045,"id":"24340","name":"NØRRE LYNGVIG FYR","active":false},{"lat":55.8959,"lon":8.2135,"id":"24350","name":"TIPPERNE","active":false},{"lat":55.896,"lon":8.2147,"id":"24350","name":"TIPPERNE","active":false},{"lat":55.8958,"lon":8.2144,"id":"24350","name":"TIPPERNE","active":false},{"lat":55.8281,"lon":8.2931,"id":"24352","name":"OBLING","active":false},{"lat":55.8278,"lon":8.2926,"id":"24352","name":"OBLING","active":false},{"lat":56.0048,"lon":8.4971,"id":"24355","name":"HANNING","active":false},{"lat":56.0073,"lon":8.483,"id":"24355","name":"HANNING","active":false},{"lat":56.0082,"lon":8.4833,"id":"24355","name":"HANNING","active":false},{"lat":56.0078,"lon":8.4834,"id":"24355","name":"HANNING","active":false},{"lat":56.0068,"lon":8.4851,"id":"24355","name":"HANNING","active":false},{"lat":55.9043,"lon":8.4882,"id":"24358","name":"TARM V","active":false},{"lat":55.9041,"lon":8.4881,"id":"24358","name":"TARM V","active":false},{"lat":55.9571,"lon":8.6196,"id":"24380","name":"Borris","active":false},{"lat":55.9126,"lon":8.5112,"id":"24380","name":"Tarm","active":false},{"lat":55.9114,"lon":8.511,"id":"24380","name":"Tarm","active":true},{"lat":55.958,"lon":8.7215,"id":"24390","name":"NY AHLERGÅRD","active":false},{"lat":55.9562,"lon":8.7242,"id":"24390","name":"AHLER ØSTERGÅRD","active":false},{"lat":55.9849,"lon":8.7064,"id":"24390","name":"GÅSDAL","active":false},{"lat":55.9547,"lon":8.7966,"id":"24393","name":"SØNDER FELDING","active":false},{"lat":56.0374,"lon":8.9032,"id":"24400","name":"HARRESKOV","active":false},{"lat":56.0891,"lon":8.9114,"id":"24420","name":"STUDSGÅRD","active":false},{"lat":56.0881,"lon":8.9143,"id":"24420","name":"STUDSGÅRD","active":false},{"lat":56.089,"lon":8.9093,"id":"24420","name":"STUDSGÅRD","active":false},{"lat":56.0884,"lon":8.9124,"id":"24420","name":"STUDSGÅRD","active":false},{"lat":56.0785,"lon":8.8864,"id":"24420","name":"VOLSGÅRD","active":false},{"lat":56.0655,"lon":9.1497,"id":"24426","name":"KØLKÆR ØST","active":false},{"lat":56.0659,"lon":9.159,"id":"24426","name":"KØLKÆR ØST","active":false},{"lat":56.0636,"lon":9.149,"id":"24427","name":"KØLKÆR ØST","active":false},{"lat":56.0627,"lon":8.9855,"id":"24430","name":"Høgild","active":true},{"lat":56.0116,"lon":9.035,"id":"24450","name":"ARNBORG","active":false},{"lat":56.0194,"lon":8.9924,"id":"24450","name":"ARNBORG","active":false},{"lat":56.0372,"lon":9.1593,"id":"24456","name":"VOULUND TESTFELT R","active":false},{"lat":56.0167,"lon":9.0858,"id":"24459","name":"FASTERHOLT BAKKELY","active":false},{"lat":56.0063,"lon":9.1118,"id":"24459","name":"FASTERHOLT","active":false},{"lat":56.0064,"lon":9.1055,"id":"24459","name":"FASTERHOLT","active":false},{"lat":56.0064,"lon":9.1056,"id":"24459","name":"FASTERHOLT","active":false},{"lat":55.9627,"lon":9.1203,"id":"24470","name":"BRANDE ELVÆRK","active":false},{"lat":55.962,"lon":9.1211,"id":"24470","name":"BRANDE ELVÆRK","active":false},{"lat":55.9658,"lon":9.1174,"id":"24470","name":"BRANDE","active":false},{"lat":55.9719,"lon":9.1158,"id":"24470","name":"BRANDE","active":false},{"lat":55.9171,"lon":8.9262,"id":"24485","name":"DØVLING","active":false},{"lat":55.9174,"lon":8.9261,"id":"24485","name":"DØVLING","active":false},{"lat":55.9169,"lon":8.9339,"id":"24485","name":"DØVLING","active":false},{"lat":55.8527,"lon":9.0162,"id":"24490","name":"Blåhøj Kirkeby","active":false},{"lat":55.848,"lon":9.0164,"id":"24490","name":"Blåhøj Kirkeby","active":true},{"lat":55.8232,"lon":8.7559,"id":"24500","name":"PÅBØL","active":false},{"lat":55.8567,"lon":8.7422,"id":"24500","name":"HOVEN","active":false},{"lat":55.7996,"lon":8.5021,"id":"24510","name":"LYNE","active":false},{"lat":55.7701,"lon":8.9181,"id":"25030","name":"GRINDSTED L/S","active":false},{"lat":55.7697,"lon":8.9176,"id":"25030","name":"GRINDSTED L/S","active":false},{"lat":55.7696,"lon":8.9189,"id":"25030","name":"GRINDSTED L/S","active":false},{"lat":55.8395,"lon":8.6682,"id":"25032","name":"KRAGERIS","active":false},{"lat":55.8419,"lon":8.6682,"id":"25032","name":"KRAGERIS","active":false},{"lat":55.8039,"lon":8.5842,"id":"25034","name":"ØLGOD","active":false},{"lat":55.8075,"lon":8.5861,"id":"25034","name":"ØLGOD","active":false},{"lat":55.7104,"lon":8.4991,"id":"25039","name":"STUNDSIG","active":false},{"lat":55.7291,"lon":8.4946,"id":"25039","name":"HINDSIG","active":false},{"lat":55.7613,"lon":8.4351,"id":"25040","name":"KVONG","active":false},{"lat":55.7576,"lon":8.4369,"id":"25040","name":"KVONG","active":false},{"lat":55.7572,"lon":8.4426,"id":"25040","name":"KVONG","active":false},{"lat":55.7608,"lon":8.4348,"id":"25040","name":"KVONG","active":false},{"lat":55.758,"lon":8.4396,"id":"25040","name":"KVONG","active":false},{"lat":55.7638,"lon":8.4322,"id":"25040","name":"KVONG","active":false},{"lat":55.7643,"lon":8.4314,"id":"25040","name":"KVONG","active":false},{"lat":55.7595,"lon":8.4368,"id":"25040","name":"KVONG","active":false},{"lat":55.7586,"lon":8.4369,"id":"25040","name":"KVONG","active":false},{"lat":55.7571,"lon":8.4452,"id":"25040","name":"KVONG","active":false},{"lat":55.7738,"lon":8.4205,"id":"25040","name":"ÅSTED","active":false},{"lat":55.7217,"lon":8.3976,"id":"25042","name":"VESTER DEBEL","active":false},{"lat":55.7217,"lon":8.4019,"id":"25042","name":"VESTER DEBEL","active":false},{"lat":55.7516,"lon":8.371,"id":"25043","name":"LUNDE","active":false},{"lat":55.723,"lon":8.3327,"id":"25045","name":"Outrup","active":false},{"lat":55.7228,"lon":8.3443,"id":"25045","name":"Outrup","active":true},{"lat":55.7404,"lon":8.3046,"id":"25050","name":"DEJRUP","active":false},{"lat":55.7398,"lon":8.3056,"id":"25050","name":"DEJRUP","active":false},{"lat":55.7441,"lon":8.294,"id":"25050","name":"HENNEBJERG","active":false},{"lat":55.7179,"lon":8.2851,"id":"25055","name":"NEDER FIDDE","active":false},{"lat":55.6903,"lon":8.2826,"id":"25057","name":"DYREBY","active":false},{"lat":55.6879,"lon":8.2823,"id":"25057","name":"DYREBY","active":false},{"lat":55.7272,"lon":8.2407,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.7265,"lon":8.2365,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.7263,"lon":8.2362,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.7296,"lon":8.2452,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.7278,"lon":8.2453,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.7283,"lon":8.2457,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.728,"lon":8.2447,"id":"25060","name":"HENNE KIRKEBY","active":false},{"lat":55.8155,"lon":8.1977,"id":"25075","name":"NYMINDEGAB","active":false},{"lat":55.8156,"lon":8.1981,"id":"25075","name":"NYMINDEGAB","active":false},{"lat":55.7374,"lon":8.1814,"id":"25080","name":"HENNE STRAND","active":false},{"lat":55.7393,"lon":8.1801,"id":"25080","name":"HENNE STRAND","active":false},{"lat":55.6721,"lon":8.2242,"id":"25086","name":"BØRSMOSE N","active":false},{"lat":55.6222,"lon":8.2956,"id":"25089","name":"OKSBØL","active":false},{"lat":55.6223,"lon":8.2951,"id":"25089","name":"OKSBØL","active":false},{"lat":55.6247,"lon":8.2681,"id":"25090","name":"ÅL","active":false},{"lat":55.6245,"lon":8.27,"id":"25090","name":"ÅL","active":false},{"lat":55.621,"lon":8.1511,"id":"25090","name":"VEJERS","active":false},{"lat":55.6191,"lon":8.1518,"id":"25090","name":"VEJERS","active":false},{"lat":55.6189,"lon":8.152,"id":"25090","name":"VEJERS","active":false},{"lat":55.6186,"lon":8.1519,"id":"25090","name":"VEJERS","active":false},{"lat":55.616,"lon":8.1465,"id":"25090","name":"VEJERS","active":false},{"lat":55.6032,"lon":8.797,"id":"25104","name":"Agerbæk","active":true},{"lat":55.5538,"lon":8.1129,"id":"25110","name":"BLÅVAND RADIO","active":false},{"lat":55.5519,"lon":8.115,"id":"25110","name":"BLÅVAND","active":false},{"lat":55.5523,"lon":8.1173,"id":"25110","name":"BLÅVAND","active":false},{"lat":55.5535,"lon":8.1407,"id":"25110","name":"BLÅVAND","active":false},{"lat":55.5536,"lon":8.1411,"id":"25110","name":"BLÅVAND","active":false},{"lat":55.5567,"lon":8.1393,"id":"25120","name":"OKSBY","active":false},{"lat":55.5562,"lon":8.1403,"id":"25120","name":"OKSBY","active":false},{"lat":55.5565,"lon":8.1408,"id":"25120","name":"OKSBY","active":false},{"lat":55.5559,"lon":8.1419,"id":"25120","name":"OKSBY","active":false},{"lat":55.5418,"lon":8.2383,"id":"25132","name":"HO","active":false},{"lat":55.5122,"lon":8.3161,"id":"25135","name":"LANGLI","active":false},{"lat":55.3456,"lon":8.2285,"id":"25138","name":"Fanø Bugt","active":true},{"lat":55.4415,"lon":8.3989,"id":"25140","name":"NORDBY","active":false},{"lat":55.4451,"lon":8.401,"id":"25140","name":"NORDBY","active":false},{"lat":55.4412,"lon":8.3987,"id":"25140","name":"NORDBY","active":false},{"lat":55.4473,"lon":8.4007,"id":"25140","name":"NORDBY","active":false},{"lat":55.4443,"lon":8.3989,"id":"25140","name":"NORDBY","active":false},{"lat":55.446,"lon":8.4043,"id":"25140","name":"NORDBY","active":false},{"lat":55.4498,"lon":8.4032,"id":"25140","name":"NORDBY","active":false},{"lat":55.4407,"lon":8.3946,"id":"25140","name":"NORDBY","active":false},{"lat":55.4409,"lon":8.3943,"id":"25140","name":"NORDBY","active":false},{"lat":55.4494,"lon":8.4039,"id":"25140","name":"NORDBY","active":false},{"lat":55.4484,"lon":8.3999,"id":"25140","name":"NORDBY","active":false},{"lat":55.4483,"lon":8.4003,"id":"25140","name":"NORDBY","active":false},{"lat":55.4484,"lon":8.4,"id":"25140","name":"NORDBY","active":false},{"lat":55.3524,"lon":8.4672,"id":"25145","name":"SØNDERHO","active":false},{"lat":55.3532,"lon":8.4672,"id":"25145","name":"SØNDERHO","active":false},{"lat":55.5213,"lon":8.5231,"id":"25161","name":"Oksvang Andrup","active":true},{"lat":55.5159,"lon":8.3741,"id":"25172","name":"HJERTING","active":false},{"lat":55.516,"lon":8.3741,"id":"25172","name":"HJERTING","active":false},{"lat":55.6271,"lon":8.4932,"id":"25180","name":"VARDE","active":false},{"lat":55.6224,"lon":8.5255,"id":"25180","name":"VARDE","active":false},{"lat":55.6137,"lon":8.5159,"id":"25180","name":"VARDE","active":false},{"lat":55.6136,"lon":8.5166,"id":"25180","name":"VARDE","active":false},{"lat":55.6135,"lon":8.5158,"id":"25180","name":"VARDE","active":false},{"lat":55.6293,"lon":8.4779,"id":"25180","name":"VARDE","active":false},{"lat":55.6291,"lon":8.4763,"id":"25180","name":"VARDE","active":false},{"lat":55.5982,"lon":8.438,"id":"25180","name":"TOFTNÆS","active":false},{"lat":55.6064,"lon":8.5955,"id":"25185","name":"VESTERVANG","active":false},{"lat":55.5868,"lon":8.5942,"id":"25185","name":"ROUSTHØJE","active":false},{"lat":55.5852,"lon":8.5855,"id":"25185","name":"ROUSTHØJE","active":false},{"lat":55.5847,"lon":8.5852,"id":"25185","name":"ROUSTHØJE","active":false},{"lat":55.5843,"lon":8.5862,"id":"25185","name":"ROUSTHØJE","active":false},{"lat":55.6496,"lon":8.5768,"id":"25190","name":"KARLSGÅRDE","active":false},{"lat":55.6498,"lon":8.5768,"id":"25190","name":"KARLSGÅRDE","active":false},{"lat":55.698,"lon":8.5555,"id":"25192","name":"FIRHØJE","active":false},{"lat":55.7055,"lon":8.6454,"id":"25193","name":"LETBÆK MØLLE","active":false},{"lat":55.7174,"lon":8.5989,"id":"25193","name":"TISTRUP","active":false},{"lat":55.7212,"lon":8.6622,"id":"25193","name":"KRARUP","active":false},{"lat":55.7154,"lon":8.6462,"id":"25193","name":"KRARUP","active":false},{"lat":55.7018,"lon":8.7686,"id":"25195","name":"ANSAGER","active":false},{"lat":55.7065,"lon":8.7627,"id":"25195","name":"ANSAGER","active":false},{"lat":55.5995,"lon":8.8008,"id":"25200","name":"AGERBÆK","active":false},{"lat":55.6023,"lon":8.8087,"id":"25200","name":"AGERBÆK","active":false},{"lat":55.6014,"lon":8.8048,"id":"25200","name":"AGERBÆK","active":false},{"lat":55.602,"lon":8.8056,"id":"25200","name":"AGERBÆK","active":false},{"lat":55.6068,"lon":8.8227,"id":"25200","name":"AGERBÆK","active":false},{"lat":55.6071,"lon":8.8227,"id":"25200","name":"AGERBÆK","active":false},{"lat":55.6071,"lon":8.8231,"id":"25200","name":"AGERBÆK","active":false},{"lat":55.6197,"lon":8.802,"id":"25200","name":"AGERBÆK","active":false},{"lat":55.5952,"lon":8.7989,"id":"25200","name":"AGERBÆK","active":false},{"lat":55.5966,"lon":8.8026,"id":"25200","name":"AGERBÆK","active":false},{"lat":55.5874,"lon":8.7405,"id":"25201","name":"FÅBORG","active":false},{"lat":55.4841,"lon":8.9115,"id":"25205","name":"HOLSTED","active":false},{"lat":55.5173,"lon":8.9143,"id":"25205","name":"HOLSTED","active":false},{"lat":55.601,"lon":8.9394,"id":"25220","name":"HOVBORG","active":false},{"lat":55.6011,"lon":8.9436,"id":"25220","name":"HOVBORG","active":false},{"lat":55.6014,"lon":8.9438,"id":"25220","name":"HOVBORG","active":false},{"lat":55.6486,"lon":8.9507,"id":"25230","name":"DONSLUND","active":false},{"lat":55.6511,"lon":8.9515,"id":"25230","name":"DONSLUND","active":false},{"lat":55.6523,"lon":8.9518,"id":"25230","name":"DONSLUND","active":false},{"lat":55.6506,"lon":8.9329,"id":"25230","name":"DONSLUND","active":false},{"lat":55.65,"lon":8.9453,"id":"25230","name":"DONSLUND","active":false},{"lat":55.6501,"lon":8.9302,"id":"25230","name":"DONSLUND","active":false},{"lat":55.6605,"lon":8.9963,"id":"25230","name":"NEBEL","active":false},{"lat":55.6879,"lon":9.001,"id":"25235","name":"HEJNSVIG","active":false},{"lat":55.6771,"lon":9.0874,"id":"25245","name":"SKJOLDBJERG","active":false},{"lat":55.6804,"lon":9.1003,"id":"25245","name":"SKJOLDBJERG","active":false},{"lat":55.6505,"lon":9.1061,"id":"25250","name":"SLAUGGÅRD","active":false},{"lat":55.5632,"lon":9.2404,"id":"25260","name":"VEERST","active":false},{"lat":55.5634,"lon":9.2407,"id":"25260","name":"VEERST","active":false},{"lat":55.5647,"lon":9.2401,"id":"25260","name":"VEERST","active":false},{"lat":55.571,"lon":9.2289,"id":"25260","name":"VEERST","active":false},{"lat":55.5724,"lon":9.2176,"id":"25260","name":"VEERST","active":false},{"lat":55.5195,"lon":9.1824,"id":"25265","name":"GESTEN","active":false},{"lat":55.471,"lon":9.0906,"id":"25270","name":"Askov","active":true},{"lat":55.4812,"lon":9.0138,"id":"25275","name":"BRØRUP","active":false},{"lat":55.4738,"lon":9.0127,"id":"25275","name":"BRØRUP","active":false},{"lat":55.4738,"lon":9.0125,"id":"25275","name":"BRØRUP","active":false},{"lat":55.4869,"lon":9.0098,"id":"25275","name":"BRØRUP","active":false},{"lat":55.5576,"lon":9.1231,"id":"25282","name":"ASBO","active":false},{"lat":55.5288,"lon":8.9822,"id":"25300","name":"STILDE","active":false},{"lat":55.5288,"lon":8.9826,"id":"25300","name":"STILDE","active":false},{"lat":55.5292,"lon":8.9826,"id":"25300","name":"STILDE","active":false},{"lat":55.4533,"lon":8.9581,"id":"25317","name":"FØVLING","active":false},{"lat":55.5112,"lon":8.7852,"id":"25319","name":"SØNDER VEJRUP","active":false},{"lat":55.5112,"lon":8.7851,"id":"25319","name":"SØNDER VEJRUP","active":false},{"lat":55.5129,"lon":8.7884,"id":"25319","name":"SØNDER VEJRUP","active":false},{"lat":55.4664,"lon":8.6251,"id":"25325","name":"SNEUM","active":false},{"lat":55.4658,"lon":8.5892,"id":"25325","name":"TJÆREBORG","active":false},{"lat":55.4685,"lon":8.595,"id":"25325","name":"TJÆREBORGVAD","active":false},{"lat":55.4586,"lon":8.6368,"id":"25325","name":"SNEUM KIRKE","active":false},{"lat":55.4178,"lon":8.8919,"id":"25330","name":"TOBØL","active":false},{"lat":55.4147,"lon":8.8885,"id":"25330","name":"TOBØL","active":false},{"lat":55.4219,"lon":8.9009,"id":"25330","name":"TOBØL","active":false},{"lat":55.4157,"lon":8.8984,"id":"25330","name":"TOBØL","active":false},{"lat":55.4006,"lon":8.7778,"id":"25335","name":"HJORTLUND","active":false},{"lat":55.3991,"lon":8.7474,"id":"25335","name":"GREDSTEDBRO","active":false},{"lat":55.3286,"lon":8.7433,"id":"25339","name":"Ribe Renseanlæg","active":true},{"lat":55.2666,"lon":8.7065,"id":"25350","name":"HVIDING","active":false},{"lat":55.2658,"lon":8.7,"id":"25350","name":"HVIDING","active":false},{"lat":55.2659,"lon":8.6999,"id":"25350","name":"HVIDING","active":false},{"lat":55.266,"lon":8.6995,"id":"25350","name":"HVIDING","active":false},{"lat":55.266,"lon":8.6996,"id":"25350","name":"HVIDING","active":false},{"lat":55.2659,"lon":8.6997,"id":"25350","name":"HVIDING","active":false},{"lat":55.2607,"lon":8.7728,"id":"25355","name":"LUNDSMARK","active":false},{"lat":55.2579,"lon":8.9135,"id":"25360","name":"SPANDET","active":false},{"lat":55.253,"lon":8.9108,"id":"25360","name":"SPANDET","active":false},{"lat":55.2555,"lon":8.9081,"id":"25360","name":"SPANDET","active":false},{"lat":55.255,"lon":8.9078,"id":"25360","name":"SPANDET","active":false},{"lat":55.2553,"lon":8.9083,"id":"25360","name":"SPANDET","active":false},{"lat":55.2541,"lon":8.909,"id":"25360","name":"SPANDET","active":false},{"lat":55.2542,"lon":8.9085,"id":"25360","name":"SPANDET","active":false},{"lat":55.4194,"lon":9.1539,"id":"26010","name":"SKODBORG","active":false},{"lat":55.4214,"lon":9.1526,"id":"26010","name":"SKODBORG","active":false},{"lat":55.4173,"lon":9.158,"id":"26010","name":"SKODBORG","active":false},{"lat":55.4149,"lon":9.1605,"id":"26010","name":"SKODBORG","active":false},{"lat":55.4188,"lon":9.0115,"id":"26014","name":"DOVER","active":false},{"lat":55.4152,"lon":9.0064,"id":"26014","name":"SKOVLUND","active":false},{"lat":55.4198,"lon":9.0139,"id":"26014","name":"SKOVLUND","active":false},{"lat":55.4106,"lon":8.9685,"id":"26015","name":"LINTRUP","active":false},{"lat":55.3696,"lon":9.0585,"id":"26020","name":"RØDDING","active":false},{"lat":55.3661,"lon":9.0601,"id":"26020","name":"RØDDING","active":false},{"lat":55.3615,"lon":9.0526,"id":"26020","name":"RØDDING","active":false},{"lat":55.2979,"lon":9.0589,"id":"26030","name":"GRAM","active":false},{"lat":55.3037,"lon":9.0806,"id":"26030","name":"GRAM","active":false},{"lat":55.2853,"lon":9.0515,"id":"26030","name":"GRAM","active":false},{"lat":55.311,"lon":9.063,"id":"26030","name":"GRAM","active":false},{"lat":55.3172,"lon":9.0252,"id":"26030","name":"GRAM","active":false},{"lat":55.3173,"lon":9.0247,"id":"26030","name":"GRAM","active":false},{"lat":55.2837,"lon":9.0605,"id":"26030","name":"GRAM","active":false},{"lat":55.3106,"lon":9.1534,"id":"26040","name":"ØSTER LINDET","active":false},{"lat":55.3035,"lon":9.1466,"id":"26040","name":"ØSTER LINDET","active":false},{"lat":55.325,"lon":9.2506,"id":"26050","name":"OKSENVAD","active":false},{"lat":55.3199,"lon":9.246,"id":"26050","name":"OKSENVAD","active":false},{"lat":55.3198,"lon":9.246,"id":"26050","name":"OKSENVAD","active":false},{"lat":55.3213,"lon":9.2455,"id":"26050","name":"OKSENVAD","active":false},{"lat":55.3214,"lon":9.2454,"id":"26050","name":"OKSENVAD","active":false},{"lat":55.3203,"lon":9.2506,"id":"26050","name":"OKSENVAD","active":false},{"lat":55.3547,"lon":9.3593,"id":"26060","name":"STEPPING","active":false},{"lat":55.3551,"lon":9.3596,"id":"26060","name":"STEPPING","active":false},{"lat":55.3544,"lon":9.3577,"id":"26060","name":"STEPPING","active":false},{"lat":55.3494,"lon":9.3587,"id":"26060","name":"STEPPING","active":false},{"lat":55.3493,"lon":9.3587,"id":"26060","name":"STEPPING","active":false},{"lat":55.3492,"lon":9.3582,"id":"26060","name":"STEPPING","active":false},{"lat":55.3492,"lon":9.3581,"id":"26060","name":"STEPPING","active":false},{"lat":55.3917,"lon":9.4359,"id":"26065","name":"BRÆNORE","active":false},{"lat":55.3552,"lon":9.4822,"id":"26070","name":"CHRISTIANSFELD","active":false},{"lat":55.3541,"lon":9.4813,"id":"26070","name":"CHRISTIANSFELD","active":false},{"lat":55.3572,"lon":9.5129,"id":"26070","name":"CHRISTIANSFELD","active":false},{"lat":55.3521,"lon":9.4873,"id":"26070","name":"CHRISTIANSFELD","active":false},{"lat":55.353,"lon":9.4845,"id":"26070","name":"CHRISTIANSFELD","active":false},{"lat":55.3515,"lon":9.4848,"id":"26070","name":"CHRISTIANSFELD","active":false},{"lat":55.3532,"lon":9.4853,"id":"26070","name":"CHRISTIANSFELD","active":false},{"lat":55.3482,"lon":9.4874,"id":"26070","name":"CHRISTIANSFELD","active":false},{"lat":55.3201,"lon":9.6398,"id":"26075","name":"KNUD LYNG","active":false},{"lat":55.3205,"lon":9.6392,"id":"26075","name":"KNUD LYNG","active":false},{"lat":55.2558,"lon":9.6644,"id":"26080","name":"HAJSTRUP","active":false},{"lat":55.2556,"lon":9.6681,"id":"26080","name":"HAJSTRUP","active":false},{"lat":55.2555,"lon":9.6684,"id":"26080","name":"HAJSTRUP","active":false},{"lat":55.2438,"lon":9.4435,"id":"26090","name":"HADERSLEV V","active":false},{"lat":55.2472,"lon":9.4276,"id":"26090","name":"HADERSLEV V","active":false},{"lat":55.247,"lon":9.4275,"id":"26090","name":"HADERSLEV V","active":false},{"lat":55.2255,"lon":9.2636,"id":"26097","name":"FLYVESTATION SKRYDSTRUP","active":false},{"lat":55.2095,"lon":9.1735,"id":"26102","name":"HJARTBRO","active":false},{"lat":55.2427,"lon":9.1945,"id":"26103","name":"KOLSNAP ENGE","active":false},{"lat":55.2324,"lon":9.1234,"id":"26120","name":"ÅBØL","active":false},{"lat":55.2331,"lon":9.1248,"id":"26120","name":"ÅBØL","active":false},{"lat":55.2321,"lon":9.1215,"id":"26120","name":"ÅBØL","active":false},{"lat":55.2289,"lon":9.1377,"id":"26120","name":"ÅBØL","active":false},{"lat":55.1317,"lon":8.5494,"id":"26130","name":"KONGSMARK","active":false},{"lat":55.1278,"lon":8.5513,"id":"26130","name":"KONGSMARK","active":false},{"lat":55.1291,"lon":8.5493,"id":"26130","name":"KONGSMARK","active":false},{"lat":55.1285,"lon":8.5488,"id":"26130","name":"KONGSMARK","active":false},{"lat":55.0861,"lon":8.564,"id":"26135","name":"HAVNEBY","active":false},{"lat":55.1965,"lon":8.7402,"id":"26140","name":"BRØNS","active":false},{"lat":55.1934,"lon":8.7549,"id":"26140","name":"BRØNS","active":false},{"lat":55.1949,"lon":8.7195,"id":"26140","name":"BRØNS","active":false},{"lat":55.1955,"lon":8.7512,"id":"26140","name":"BRØNS","active":false},{"lat":55.212,"lon":8.7018,"id":"26140","name":"VESTER ÅBØLLING","active":false},{"lat":55.1715,"lon":8.7523,"id":"26150","name":"SKÆRBÆK","active":false},{"lat":55.1633,"lon":8.7671,"id":"26150","name":"SKÆRBÆK","active":false},{"lat":55.1633,"lon":8.7662,"id":"26150","name":"SKÆRBÆK","active":false},{"lat":55.1632,"lon":8.7662,"id":"26150","name":"SKÆRBÆK","active":false},{"lat":55.128,"lon":8.8269,"id":"26154","name":"VINUM","active":false},{"lat":55.1373,"lon":8.8602,"id":"26155","name":"TEVRING","active":false},{"lat":55.1377,"lon":8.8607,"id":"26155","name":"TEVRING","active":false},{"lat":55.1508,"lon":8.9567,"id":"26170","name":"ARRILD","active":false},{"lat":55.1514,"lon":8.9574,"id":"26170","name":"ARRILD","active":false},{"lat":55.1473,"lon":8.9616,"id":"26170","name":"ARRILD","active":false},{"lat":55.1476,"lon":8.9612,"id":"26170","name":"ARRILD","active":false},{"lat":55.1399,"lon":8.9865,"id":"26172","name":"ROOST","active":false},{"lat":55.1399,"lon":8.9867,"id":"26172","name":"ROOST","active":false},{"lat":55.1477,"lon":9.0668,"id":"26180","name":"MANDBJERG","active":false},{"lat":55.1649,"lon":9.0521,"id":"26185","name":"MANDBJERG N","active":false},{"lat":55.193,"lon":9.0649,"id":"26190","name":"TOFTLUND","active":false},{"lat":55.1929,"lon":9.0661,"id":"26190","name":"TOFTLUND","active":false},{"lat":55.1833,"lon":9.0674,"id":"26190","name":"TOFTLUND","active":false},{"lat":55.1832,"lon":9.0675,"id":"26190","name":"TOFTLUND","active":false},{"lat":55.1748,"lon":9.1532,"id":"26200","name":"HYRUP","active":false},{"lat":55.1783,"lon":9.154,"id":"26200","name":"HYRUP","active":false},{"lat":55.1708,"lon":9.321,"id":"26206","name":"ABKÆR","active":false},{"lat":55.1687,"lon":9.3188,"id":"26206","name":"ABKÆR","active":false},{"lat":55.147,"lon":9.2057,"id":"26210","name":"Rangstrup","active":true},{"lat":55.1214,"lon":9.2608,"id":"26213","name":"HORSBYG","active":false},{"lat":55.1241,"lon":9.2021,"id":"26214","name":"BJØRNSKOV","active":false},{"lat":55.155,"lon":9.4841,"id":"26230","name":"DUNDELUND","active":false},{"lat":55.1575,"lon":9.487,"id":"26230","name":"DIERNÆS","active":false},{"lat":55.1578,"lon":9.4783,"id":"26230","name":"DIERNÆS","active":false},{"lat":55.1578,"lon":9.4784,"id":"26230","name":"DIERNÆS","active":false},{"lat":55.0481,"lon":9.4141,"id":"26240","name":"ÅBENRÅ","active":false},{"lat":55.0495,"lon":9.4091,"id":"26240","name":"ÅBENRÅ","active":false},{"lat":55.0494,"lon":9.4272,"id":"26240","name":"ÅBENRÅ","active":false},{"lat":55.0496,"lon":9.427,"id":"26240","name":"ÅBENRÅ","active":false},{"lat":55.0489,"lon":9.4307,"id":"26240","name":"ÅBENRÅ","active":false},{"lat":55.0536,"lon":9.4221,"id":"26240","name":"ÅBENRÅ","active":false},{"lat":55.0429,"lon":9.4332,"id":"26240","name":"ÅBENRÅ","active":false},{"lat":55.0337,"lon":9.3936,"id":"26240","name":"ÅBENRÅ","active":false},{"lat":55.0338,"lon":9.3945,"id":"26240","name":"ÅBENRÅ","active":false},{"lat":55.0361,"lon":9.3032,"id":"26242","name":"HJORDKÆR","active":false},{"lat":55.0943,"lon":9.3258,"id":"26244","name":"LUNDERUP MARK","active":false},{"lat":55.0942,"lon":9.3249,"id":"26244","name":"LUNDERUP MARK","active":false},{"lat":55.1066,"lon":9.2213,"id":"26250","name":"GOLDBÆK","active":false},{"lat":55.108,"lon":9.2105,"id":"26250","name":"GOLDBÆK","active":false},{"lat":55.0759,"lon":9.2193,"id":"26260","name":"HELLEVAD","active":false},{"lat":55.0758,"lon":9.2192,"id":"26260","name":"HELLEVAD","active":false},{"lat":55.1051,"lon":9.1606,"id":"26270","name":"MELLERUP","active":false},{"lat":55.1071,"lon":9.1393,"id":"26270","name":"HØJSET","active":false},{"lat":55.107,"lon":9.1393,"id":"26270","name":"HØJSET","active":false},{"lat":55.107,"lon":9.1396,"id":"26270","name":"HØJSET","active":false},{"lat":55.0278,"lon":9.1821,"id":"26280","name":"FOVERUP","active":false},{"lat":55.0277,"lon":9.1805,"id":"26280","name":"FOVERUP","active":false},{"lat":55.0289,"lon":9.179,"id":"26280","name":"FOVERUP","active":false},{"lat":54.9839,"lon":9.0718,"id":"26287","name":"HOLME ØSTER HØJST","active":false},{"lat":54.9839,"lon":9.0717,"id":"26287","name":"HOLME ØSTER HØJST","active":false},{"lat":54.984,"lon":9.0715,"id":"26287","name":"HOLME ØSTER HØJST","active":false},{"lat":54.9841,"lon":9.0714,"id":"26287","name":"HOLME ØSTER HØJST","active":false},{"lat":55.0701,"lon":9.0708,"id":"26290","name":"ØSTER TERP","active":false},{"lat":55.0717,"lon":9.06,"id":"26290","name":"ØSTER TERP","active":false},{"lat":55.0733,"lon":9.0518,"id":"26290","name":"ØSTER TERP","active":false},{"lat":55.0752,"lon":9.0531,"id":"26290","name":"ØSTER TERP","active":false},{"lat":55.0828,"lon":9.0573,"id":"26290","name":"ØSTER TERP","active":false},{"lat":55.0821,"lon":9.0598,"id":"26290","name":"ØSTER TERP","active":false},{"lat":55.0823,"lon":9.0602,"id":"26290","name":"ØSTER TERP","active":false},{"lat":55.078,"lon":9.1048,"id":"26293","name":"BEDSTED NØRREMARK","active":false},{"lat":55.0878,"lon":9.007,"id":"26310","name":"BJERNDRUP","active":false},{"lat":55.0917,"lon":9.0172,"id":"26310","name":"BJERNDRUP","active":false},{"lat":55.092,"lon":9.0174,"id":"26310","name":"BJERNDRUP","active":false},{"lat":55.0884,"lon":9.0067,"id":"26310","name":"BJERNDRUP","active":false},{"lat":55.057,"lon":8.9635,"id":"26321","name":"LØGUMKLOSTER Ø","active":false},{"lat":55.0524,"lon":8.9408,"id":"26321","name":"LØGUMKLOSTER SV","active":false},{"lat":54.9793,"lon":8.8631,"id":"26335","name":"ABILD","active":false},{"lat":54.9804,"lon":8.8418,"id":"26335","name":"ABILD","active":false},{"lat":55.0561,"lon":8.8326,"id":"26340","name":"Bredebro","active":true},{"lat":54.982,"lon":9.35,"id":"26345","name":"Tinglev","active":true},{"lat":55.0897,"lon":8.6603,"id":"26350","name":"BALLUM","active":false},{"lat":55.092,"lon":8.6564,"id":"26350","name":"BALLUM","active":false},{"lat":55.0937,"lon":8.6676,"id":"26350","name":"BALLUM","active":false},{"lat":55.0277,"lon":9.7463,"id":"26356","name":"Nordborg","active":true},{"lat":54.9872,"lon":8.6652,"id":"26358","name":"Emmerlev Klev","active":false},{"lat":54.9125,"lon":8.7419,"id":"26373","name":"RUDBØL KOG","active":false},{"lat":54.9266,"lon":8.8447,"id":"26375","name":"TØNDER FLYVEPLADS","active":false},{"lat":54.9386,"lon":8.8695,"id":"26380","name":"TØNDER Ø","active":false},{"lat":54.9387,"lon":8.8694,"id":"26380","name":"TØNDER Ø","active":false},{"lat":54.9432,"lon":8.8631,"id":"26380","name":"TØNDER","active":false},{"lat":54.9246,"lon":8.8445,"id":"26380","name":"TØNDER","active":false},{"lat":54.924,"lon":8.8445,"id":"26380","name":"TØNDER","active":false},{"lat":54.9157,"lon":8.9675,"id":"26383","name":"GRØNGÅRD","active":false},{"lat":54.8826,"lon":9.065,"id":"26390","name":"RENS","active":false},{"lat":54.8855,"lon":9.0759,"id":"26390","name":"RENS","active":false},{"lat":54.8859,"lon":9.0759,"id":"26390","name":"RENS","active":false},{"lat":54.8976,"lon":9.0918,"id":"26390","name":"RENS","active":false},{"lat":54.9007,"lon":9.1293,"id":"26400","name":"STORE JYNDEVAD","active":false},{"lat":54.8961,"lon":9.1222,"id":"26400","name":"STORE JYNDEVAD","active":false},{"lat":54.9004,"lon":9.1263,"id":"26400","name":"STORE JYNDEVAD","active":false},{"lat":54.9007,"lon":9.1277,"id":"26400","name":"STORE JYNDEVAD","active":false},{"lat":54.9008,"lon":9.1281,"id":"26400","name":"STORE JYNDEVAD","active":true},{"lat":54.8986,"lon":9.1224,"id":"26402","name":"STORE JYNDEVAD","active":false},{"lat":54.9415,"lon":9.4113,"id":"26407","name":"KLIPLEV","active":false},{"lat":54.9397,"lon":9.4048,"id":"26407","name":"KLIPLEV","active":false},{"lat":54.9378,"lon":9.4092,"id":"26407","name":"KLIPLEV","active":false},{"lat":54.9401,"lon":9.2539,"id":"26409","name":"TINGLEV","active":false},{"lat":54.9036,"lon":9.2601,"id":"26410","name":"BRODERUP","active":false},{"lat":54.9047,"lon":9.2712,"id":"26410","name":"BAJSTRUP","active":false},{"lat":54.9054,"lon":9.2707,"id":"26410","name":"BAJSTRUP","active":false},{"lat":54.9053,"lon":9.253,"id":"26410","name":"GÅRDEBY","active":false},{"lat":54.9061,"lon":9.2517,"id":"26410","name":"GÅRDEBY","active":false},{"lat":54.9059,"lon":9.2517,"id":"26410","name":"GÅRDEBY","active":false},{"lat":54.8872,"lon":9.2658,"id":"26410","name":"RØDEBÆK","active":false},{"lat":54.8947,"lon":9.2693,"id":"26410","name":"BRODERUP MARK","active":false},{"lat":54.842,"lon":9.4033,"id":"26420","name":"KRUSÅ","active":false},{"lat":54.8417,"lon":9.4013,"id":"26420","name":"KRUSÅ","active":false},{"lat":54.8494,"lon":9.3945,"id":"26420","name":"KRUSÅ","active":false},{"lat":54.8359,"lon":9.365,"id":"26420","name":"BOV","active":false},{"lat":54.8358,"lon":9.3647,"id":"26420","name":"BOV","active":false},{"lat":54.8743,"lon":9.521,"id":"26425","name":"RØNSHOVED","active":false},{"lat":54.8746,"lon":9.5213,"id":"26425","name":"RØNSHOVED","active":false},{"lat":54.8623,"lon":9.6557,"id":"26430","name":"BROAGER MIDTSKOV","active":false},{"lat":54.8625,"lon":9.6556,"id":"26430","name":"BROAGER MIDTSKOV","active":false},{"lat":54.8625,"lon":9.6554,"id":"26430","name":"BROAGER MIDTSKOV","active":false},{"lat":54.863,"lon":9.6564,"id":"26430","name":"BROAGER MIDTSKOV","active":false},{"lat":54.8567,"lon":9.6658,"id":"26430","name":"BROAGER BUSHOLM","active":false},{"lat":54.9399,"lon":9.6014,"id":"26440","name":"GRÅSTEN","active":false},{"lat":54.9399,"lon":9.6011,"id":"26440","name":"GRÅSTEN","active":false},{"lat":54.9402,"lon":9.6017,"id":"26440","name":"GRÅSTEN","active":false},{"lat":54.9395,"lon":9.6013,"id":"26440","name":"GRÅSTEN","active":false},{"lat":54.948,"lon":9.6424,"id":"26440","name":"AVNBØL","active":false},{"lat":54.9443,"lon":9.6005,"id":"26440","name":"FISKBÆK","active":false},{"lat":54.9444,"lon":9.6011,"id":"26440","name":"FISKBÆK","active":false},{"lat":54.9699,"lon":9.5149,"id":"26445","name":"TUMBØL","active":false},{"lat":54.9629,"lon":9.5646,"id":"26445","name":"FELSTED","active":false},{"lat":55.0272,"lon":9.5373,"id":"26447","name":"NY SKOVBØL","active":false},{"lat":55.0273,"lon":9.5374,"id":"26447","name":"NY SKOVBØL","active":false},{"lat":55.0646,"lon":9.6811,"id":"26450","name":"Nørreløkke","active":false},{"lat":55.0345,"lon":9.831,"id":"26455","name":"HIMMARK","active":false},{"lat":54.9998,"lon":9.9575,"id":"26460","name":"HELLEVED","active":false},{"lat":54.9999,"lon":9.9577,"id":"26460","name":"HELLEVED","active":false},{"lat":54.9913,"lon":9.9634,"id":"26460","name":"HELLEVED","active":false},{"lat":54.9948,"lon":9.9564,"id":"26460","name":"FREDERIKSGÅRD","active":false},{"lat":54.9932,"lon":9.9594,"id":"26460","name":"FREDERIKSGÅRD","active":false},{"lat":54.9932,"lon":9.9593,"id":"26460","name":"FREDERIKSGÅRD","active":false},{"lat":54.9947,"lon":9.9565,"id":"26460","name":"FREDERIKSGÅRD","active":false},{"lat":54.9982,"lon":9.8937,"id":"26463","name":"ELSTRUP","active":false},{"lat":54.9515,"lon":9.7719,"id":"26470","name":"RØNHAVE","active":false},{"lat":54.9526,"lon":9.7687,"id":"26470","name":"RØNHAVE","active":false},{"lat":54.9526,"lon":9.7685,"id":"26470","name":"RØNHAVE","active":false},{"lat":54.9526,"lon":9.7687,"id":"26471","name":"RØNHAVE II","active":false},{"lat":54.9363,"lon":9.8032,"id":"26472","name":"KÆR","active":false},{"lat":54.9035,"lon":10.0528,"id":"26485","name":"SARUPHAV","active":false},{"lat":54.8817,"lon":9.9963,"id":"26489","name":"SKOVBY","active":false},{"lat":57.3118,"lon":11.1591,"id":"27006","name":"GAMMEL ØSTERBY","active":false},{"lat":57.3086,"lon":11.1541,"id":"27006","name":"GAMMEL ØSTERBY","active":false},{"lat":57.3031,"lon":11.1218,"id":"27006","name":"GAMMEL ØSTERBY","active":false},{"lat":57.3071,"lon":11.1445,"id":"27006","name":"GAMMEL ØSTERBY","active":false},{"lat":57.2746,"lon":11.0292,"id":"27008","name":"Byrum","active":true},{"lat":57.2635,"lon":10.9239,"id":"27010","name":"VESTERØ","active":false},{"lat":57.2662,"lon":10.9244,"id":"27010","name":"VESTERØ","active":false},{"lat":57.2673,"lon":10.9308,"id":"27010","name":"VESTERØ","active":false},{"lat":57.2672,"lon":10.9253,"id":"27010","name":"VESTERØ","active":false},{"lat":57.2951,"lon":10.936,"id":"27010","name":"VESTERØ HAVN","active":false},{"lat":57.288,"lon":10.927,"id":"27010","name":"VESTERØ HAVN","active":false},{"lat":56.7064,"lon":11.543,"id":"27020","name":"ANHOLT","active":false},{"lat":56.736,"lon":11.6511,"id":"27020","name":"ANHOLT FYR","active":false},{"lat":56.7034,"lon":11.547,"id":"27020","name":"ANHOLT BY","active":false},{"lat":56.7011,"lon":11.5436,"id":"27020","name":"ANHOLT BY","active":false},{"lat":56.704,"lon":11.5468,"id":"27020","name":"ANHOLT","active":false},{"lat":56.197,"lon":11.7095,"id":"27030","name":"HESSELØ FYR","active":false},{"lat":56.1948,"lon":11.7106,"id":"27030","name":"HESSELØ","active":false},{"lat":56.1943,"lon":11.7106,"id":"27030","name":"HESSELØ","active":false},{"lat":56.1943,"lon":11.7111,"id":"27030","name":"HESSELØ","active":false},{"lat":55.9491,"lon":10.4457,"id":"27040","name":"TUNØ","active":false},{"lat":55.9528,"lon":10.4341,"id":"27040","name":"TUNØ","active":false},{"lat":55.9487,"lon":10.4345,"id":"27040","name":"TUNØ","active":false},{"lat":55.9487,"lon":10.4426,"id":"27040","name":"TUNØ","active":false},{"lat":55.9488,"lon":10.4429,"id":"27040","name":"TUNØ","active":false},{"lat":55.9488,"lon":10.4427,"id":"27040","name":"TUNØ","active":false},{"lat":55.9489,"lon":10.4425,"id":"27040","name":"TUNØ","active":false},{"lat":55.9926,"lon":10.5589,"id":"27050","name":"ISSEHOVED","active":false},{"lat":55.979,"lon":10.5569,"id":"27050","name":"ISSEHOVED","active":false},{"lat":55.9788,"lon":10.5575,"id":"27050","name":"ISSEHOVED","active":false},{"lat":55.9589,"lon":10.5558,"id":"27055","name":"NORDBY SAMSØ","active":false},{"lat":55.9635,"lon":10.5562,"id":"27055","name":"NORDBY SAMSØ","active":false},{"lat":55.9644,"lon":10.5502,"id":"27055","name":"NORDBY SAMSØ","active":false},{"lat":55.956,"lon":10.557,"id":"27055","name":"NORDBY SAMSØ","active":false},{"lat":55.9118,"lon":10.642,"id":"27070","name":"LANGØR","active":false},{"lat":55.9177,"lon":10.6359,"id":"27070","name":"LANGØR","active":false},{"lat":55.9192,"lon":10.6192,"id":"27070","name":"LANGØR","active":false},{"lat":55.9191,"lon":10.628,"id":"27070","name":"LANGØR","active":false},{"lat":55.9188,"lon":10.6189,"id":"27070","name":"LANGØR","active":false},{"lat":55.9059,"lon":10.6042,"id":"27070","name":"KANHAVE","active":false},{"lat":55.8324,"lon":10.5965,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8334,"lon":10.5908,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8334,"lon":10.5894,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8331,"lon":10.5894,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8336,"lon":10.591,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8469,"lon":10.596,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8475,"lon":10.5967,"id":"27080","name":"TRANEBJERG","active":false},{"lat":55.8322,"lon":10.6185,"id":"27082","name":"Tranebjerg Øst","active":true},{"lat":55.7795,"lon":10.596,"id":"27090","name":"ØRNSLUND","active":false},{"lat":55.7823,"lon":10.5876,"id":"27090","name":"ØRNSLUND","active":false},{"lat":55.7842,"lon":10.585,"id":"27090","name":"BRATTINGSBORG","active":false},{"lat":55.7835,"lon":10.5851,"id":"27090","name":"BRATTINGSBORG","active":false},{"lat":55.7977,"lon":10.5567,"id":"27094","name":"KOLBY","active":false},{"lat":55.7701,"lon":10.5508,"id":"27100","name":"VESBORG FYR","active":false},{"lat":55.7702,"lon":10.5506,"id":"27100","name":"VESBORG FYR","active":false},{"lat":55.7571,"lon":10.2819,"id":"27120","name":"ENDELAVE","active":false},{"lat":55.758,"lon":10.2692,"id":"27120","name":"ENDELAVE","active":false},{"lat":55.7548,"lon":10.3063,"id":"27120","name":"ENDELAVE","active":false},{"lat":55.5657,"lon":10.094,"id":"28010","name":"BOGENSE","active":false},{"lat":55.5672,"lon":10.0932,"id":"28010","name":"BOGENSE","active":false},{"lat":55.5666,"lon":10.0943,"id":"28010","name":"BOGENSE","active":false},{"lat":55.5662,"lon":10.0938,"id":"28010","name":"BOGENSE","active":false},{"lat":55.5562,"lon":10.0883,"id":"28010","name":"BOGENSE","active":false},{"lat":55.5445,"lon":10.0506,"id":"28010","name":"BOGENSE","active":false},{"lat":55.5538,"lon":10.0822,"id":"28010","name":"BOGENSE","active":false},{"lat":55.5518,"lon":10.0724,"id":"28010","name":"BOGENSE","active":false},{"lat":55.5477,"lon":10.0745,"id":"28010","name":"BOGENSE","active":false},{"lat":55.6028,"lon":10.3494,"id":"28030","name":"EINSIDELSBORG","active":false},{"lat":55.6028,"lon":10.3494,"id":"28030","name":"EGEBJERGGÅRD","active":false},{"lat":55.6006,"lon":10.3476,"id":"28030","name":"EGEBJERGGÅRD","active":false},{"lat":55.601,"lon":10.3471,"id":"28030","name":"EGEBJERGGÅRD","active":false},{"lat":55.5942,"lon":10.3569,"id":"28030","name":"AGERNÆS","active":false},{"lat":55.5942,"lon":10.3571,"id":"28030","name":"AGERNÆS","active":false},{"lat":55.5677,"lon":10.3412,"id":"28032","name":"Roerslev","active":false},{"lat":55.5674,"lon":10.341,"id":"28032","name":"Roerslev","active":false},{"lat":55.5971,"lon":10.6274,"id":"28040","name":"NORDSKOV","active":false},{"lat":55.5972,"lon":10.6271,"id":"28040","name":"NORDSKOV","active":false},{"lat":55.5417,"lon":10.6615,"id":"28050","name":"MARTOFTE","active":false},{"lat":55.5554,"lon":10.6552,"id":"28050","name":"MARTOFTE","active":false},{"lat":55.5423,"lon":10.6593,"id":"28050","name":"MARTOFTE","active":false},{"lat":55.5417,"lon":10.6613,"id":"28050","name":"MARTOFTE","active":false},{"lat":55.5468,"lon":10.6583,"id":"28050","name":"MARTOFTE","active":false},{"lat":55.5441,"lon":10.659,"id":"28050","name":"MARTOFTE","active":false},{"lat":55.5468,"lon":10.6592,"id":"28050","name":"MARTOFTE","active":false},{"lat":55.5338,"lon":10.6477,"id":"28050","name":"SCHEELENBORG","active":false},{"lat":55.537,"lon":10.4822,"id":"28070","name":"HOFMANSGAVE","active":false},{"lat":55.5375,"lon":10.4817,"id":"28070","name":"HOFMANSGAVE","active":false},{"lat":55.5398,"lon":10.403,"id":"28080","name":"EGENSE","active":false},{"lat":55.5234,"lon":10.4196,"id":"28080","name":"ØRRITSLEVGÅRD","active":false},{"lat":55.5153,"lon":10.4341,"id":"28080","name":"OTTERUP","active":false},{"lat":55.5299,"lon":10.2439,"id":"28095","name":"ROSTRUP","active":false},{"lat":55.5294,"lon":10.2504,"id":"28095","name":"ROSTRUP","active":false},{"lat":55.5437,"lon":10.2368,"id":"28095","name":"ENGELDRUP","active":false},{"lat":55.4927,"lon":9.8948,"id":"28110","name":"Båring","active":true},{"lat":55.4495,"lon":9.7587,"id":"28120","name":"FØNSSKOV","active":false},{"lat":55.4673,"lon":9.7179,"id":"28120","name":"FØNSSKOV ODDE","active":false},{"lat":55.426,"lon":9.8297,"id":"28130","name":"FØNS","active":false},{"lat":55.4263,"lon":9.8366,"id":"28130","name":"FØNS","active":false},{"lat":55.4258,"lon":9.8352,"id":"28130","name":"FØNS","active":false},{"lat":55.4257,"lon":9.8353,"id":"28130","name":"FØNS","active":false},{"lat":55.4258,"lon":9.8353,"id":"28130","name":"FØNS","active":false},{"lat":55.4265,"lon":9.8311,"id":"28130","name":"FØNS","active":false},{"lat":55.3846,"lon":9.8504,"id":"28133","name":"ESKØR","active":false},{"lat":55.4002,"lon":9.8652,"id":"28133","name":"TYBRIND","active":false},{"lat":55.4119,"lon":10.0611,"id":"28150","name":"GRIBSVAD","active":false},{"lat":55.4175,"lon":10.0556,"id":"28150","name":"ETTERUP","active":false},{"lat":55.42,"lon":10.0627,"id":"28150","name":"ETTERUP","active":false},{"lat":55.4198,"lon":10.0656,"id":"28150","name":"ETTERUP","active":false},{"lat":55.4118,"lon":10.0597,"id":"28150","name":"GRIBSVAD","active":false},{"lat":55.4117,"lon":10.0608,"id":"28150","name":"GRIBSVAD","active":false},{"lat":55.4117,"lon":10.061,"id":"28150","name":"GRIBSVAD","active":false},{"lat":55.4177,"lon":10.05,"id":"28150","name":"GRØNNEMOSE","active":false},{"lat":55.4282,"lon":10.151,"id":"28160","name":"VÆDE","active":false},{"lat":55.4298,"lon":10.1498,"id":"28160","name":"VÆDE","active":false},{"lat":55.4311,"lon":10.1498,"id":"28160","name":"VÆDE","active":false},{"lat":55.4447,"lon":10.1395,"id":"28160","name":"SASSEROD","active":false},{"lat":55.4639,"lon":10.1529,"id":"28161","name":"VEFLINGE","active":false},{"lat":55.3655,"lon":10.3961,"id":"28170","name":"DALUM","active":false},{"lat":55.3653,"lon":10.396,"id":"28170","name":"DALUM","active":false},{"lat":55.3653,"lon":10.3956,"id":"28170","name":"DALUM","active":false},{"lat":55.4392,"lon":10.3063,"id":"28188","name":"Næsbyhoved-Broby","active":false},{"lat":55.4273,"lon":10.2551,"id":"28188","name":"Korup","active":true},{"lat":55.4281,"lon":10.5034,"id":"28190","name":"AGEDRUP","active":false},{"lat":55.4341,"lon":10.4902,"id":"28190","name":"AGEDRUP","active":false},{"lat":55.4342,"lon":10.4908,"id":"28190","name":"AGEDRUP","active":false},{"lat":55.4341,"lon":10.491,"id":"28190","name":"AGEDRUP","active":false},{"lat":55.4351,"lon":10.5096,"id":"28190","name":"AGEDRUP","active":false},{"lat":55.4258,"lon":10.5052,"id":"28190","name":"AGEDRUP","active":false},{"lat":55.4412,"lon":10.6705,"id":"28200","name":"LUNDSGÅRD","active":false},{"lat":55.4363,"lon":10.6874,"id":"28200","name":"LUNDSGÅRD","active":false},{"lat":55.4396,"lon":10.675,"id":"28200","name":"LUNDSGÅRD","active":false},{"lat":55.4428,"lon":10.6642,"id":"28200","name":"LUNDSGÅRD","active":false},{"lat":55.4031,"lon":10.7239,"id":"28210","name":"NY VISBYGÅRD","active":false},{"lat":55.4051,"lon":10.7239,"id":"28210","name":"VISBYHUS","active":false},{"lat":55.4028,"lon":10.7284,"id":"28210","name":"ANDKÆR","active":false},{"lat":55.4024,"lon":10.73,"id":"28210","name":"ANDKÆR","active":false},{"lat":55.3944,"lon":10.7276,"id":"28210","name":"BOVENSE","active":false},{"lat":55.3622,"lon":10.609,"id":"28218","name":"GAMMEL LANGESKOV","active":false},{"lat":55.359,"lon":10.6287,"id":"28218","name":"GAMMEL LANGESKOV","active":false},{"lat":55.3632,"lon":10.6407,"id":"28220","name":"ULLERSLEV","active":false},{"lat":55.364,"lon":10.6445,"id":"28220","name":"ULLERSLEV","active":false},{"lat":55.3651,"lon":10.6652,"id":"28220","name":"ULLERSLEV","active":false},{"lat":55.3659,"lon":10.6669,"id":"28220","name":"ULLERSLEV","active":false},{"lat":55.2914,"lon":10.8488,"id":"28230","name":"KNUDSHOVED","active":false},{"lat":55.2913,"lon":10.8489,"id":"28230","name":"KNUDSHOVED","active":false},{"lat":55.2869,"lon":10.8256,"id":"28230","name":"SLIPSHAVN","active":false},{"lat":55.3042,"lon":10.7279,"id":"28240","name":"Rosilde","active":false},{"lat":55.3474,"lon":10.7618,"id":"28240","name":"Rosilde","active":false},{"lat":55.3474,"lon":10.7618,"id":"28240","name":"Juelsberg","active":false},{"lat":55.3474,"lon":10.7618,"id":"28240","name":"Regstrup","active":true},{"lat":55.2746,"lon":10.6082,"id":"28260","name":"MÅRE","active":false},{"lat":55.2733,"lon":10.6167,"id":"28260","name":"MÅRE","active":false},{"lat":55.2727,"lon":10.616,"id":"28260","name":"MÅRE","active":false},{"lat":55.2801,"lon":10.6123,"id":"28260","name":"HERRESTED","active":false},{"lat":55.2799,"lon":10.6125,"id":"28260","name":"HERRESTED","active":false},{"lat":55.2728,"lon":10.6177,"id":"28260","name":"MÅRE","active":false},{"lat":55.2728,"lon":10.6178,"id":"28260","name":"MÅRE","active":false},{"lat":55.2297,"lon":10.544,"id":"28271","name":"RYSLINGE I","active":false},{"lat":55.3028,"lon":10.5181,"id":"28275","name":"ORE/ÅRSLEV","active":false},{"lat":55.3067,"lon":10.4799,"id":"28275","name":"SØNDER NÆRÅ/ÅRSLEV","active":false},{"lat":55.308,"lon":10.495,"id":"28275","name":"SØNDER NÆRÅ","active":false},{"lat":55.3088,"lon":10.4398,"id":"28280","name":"Årslev","active":false},{"lat":55.3257,"lon":10.438,"id":"28280","name":"Højby","active":false},{"lat":55.2156,"lon":10.4482,"id":"28290","name":"BOLTINGGÅRD","active":false},{"lat":55.2101,"lon":10.4081,"id":"28290","name":"ESPE","active":false},{"lat":55.199,"lon":10.4756,"id":"28295","name":"Rudme","active":true},{"lat":55.2478,"lon":10.3726,"id":"28300","name":"HEDEN","active":false},{"lat":55.2488,"lon":10.3693,"id":"28300","name":"HEDEN","active":false},{"lat":55.2489,"lon":10.3698,"id":"28300","name":"HEDEN","active":false},{"lat":55.1461,"lon":10.3262,"id":"28305","name":"Korinth","active":true},{"lat":55.2204,"lon":10.2597,"id":"28310","name":"BROBYVÆRK","active":false},{"lat":55.2544,"lon":10.2388,"id":"28310","name":"NØRRE BROBY","active":false},{"lat":55.2484,"lon":10.2295,"id":"28310","name":"NØRRE BROBY","active":false},{"lat":55.3389,"lon":10.3178,"id":"28320","name":"BELLINGE","active":false},{"lat":55.339,"lon":10.3172,"id":"28320","name":"BELLINGE","active":false},{"lat":55.2902,"lon":10.1991,"id":"28325","name":"VERNINGE","active":false},{"lat":55.287,"lon":10.1796,"id":"28325","name":"VERNINGE","active":false},{"lat":55.2937,"lon":10.2174,"id":"28325","name":"VERNINGE","active":false},{"lat":55.3347,"lon":10.2454,"id":"28335","name":"GUNDESTRUP","active":false},{"lat":55.3343,"lon":10.2451,"id":"28335","name":"GUNDESTRUP","active":false},{"lat":55.3388,"lon":10.1197,"id":"28340","name":"FRØBJERG BAVNEHØJ","active":false},{"lat":55.3357,"lon":10.0939,"id":"28340","name":"FRØBJERG","active":false},{"lat":55.3353,"lon":10.0939,"id":"28340","name":"FRØBJERG","active":false},{"lat":55.3358,"lon":10.0939,"id":"28340","name":"FRØBJERG","active":false},{"lat":55.3411,"lon":10.128,"id":"28340","name":"FRØBJERG BANKER","active":false},{"lat":55.331,"lon":10.1137,"id":"28340","name":"FRØBJERG","active":false},{"lat":55.3309,"lon":10.1137,"id":"28340","name":"FRØBJERG","active":false},{"lat":55.3324,"lon":10.0532,"id":"28342","name":"ØRSTED","active":false},{"lat":55.3267,"lon":10.0617,"id":"28342","name":"ØRSTED","active":false},{"lat":55.328,"lon":10.0348,"id":"28342","name":"ØRSTED","active":false},{"lat":55.3147,"lon":9.9709,"id":"28345","name":"BARLØSE","active":false},{"lat":55.2455,"lon":10.066,"id":"28350","name":"FLEMLØSE","active":false},{"lat":55.246,"lon":10.0674,"id":"28350","name":"FLEMLØSE","active":false},{"lat":55.2521,"lon":10.0649,"id":"28350","name":"FLEMLØSE","active":false},{"lat":55.2527,"lon":10.0649,"id":"28350","name":"FLEMLØSE","active":false},{"lat":55.2521,"lon":10.065,"id":"28350","name":"FLEMLØSE","active":false},{"lat":55.2597,"lon":10.0721,"id":"28350","name":"FLEMLØSE","active":false},{"lat":55.3079,"lon":9.9112,"id":"28358","name":"ABORG MARK","active":false},{"lat":55.3078,"lon":9.9113,"id":"28358","name":"ABORG MARK","active":false},{"lat":55.2725,"lon":9.9151,"id":"28359","name":"ASSENS","active":false},{"lat":55.272,"lon":9.8957,"id":"28360","name":"ASSENS","active":false},{"lat":55.2957,"lon":9.7986,"id":"28370","name":"BÅGØ FYR","active":false},{"lat":55.2976,"lon":9.7994,"id":"28370","name":"BÅGØ FYR","active":false},{"lat":55.3141,"lon":9.8065,"id":"28370","name":"BÅGØ","active":false},{"lat":55.3017,"lon":9.8093,"id":"28370","name":"BÅGØ","active":false},{"lat":55.3023,"lon":9.8088,"id":"28370","name":"BÅGØ","active":false},{"lat":55.0977,"lon":10.1024,"id":"28385","name":"Bøjden","active":true},{"lat":55.1727,"lon":10.2006,"id":"28390","name":"HÅSTRUP","active":false},{"lat":55.1738,"lon":10.197,"id":"28390","name":"HÅSTRUP","active":false},{"lat":55.1738,"lon":10.1969,"id":"28390","name":"HÅSTRUP","active":false},{"lat":55.1451,"lon":10.3455,"id":"28400","name":"KORINTH","active":false},{"lat":55.1443,"lon":10.3446,"id":"28400","name":"KORINTH","active":false},{"lat":55.1454,"lon":10.3449,"id":"28400","name":"KORINTH","active":false},{"lat":55.1452,"lon":10.3449,"id":"28400","name":"KORINTH","active":false},{"lat":55.1453,"lon":10.3463,"id":"28400","name":"KORINTH","active":false},{"lat":55.149,"lon":10.3303,"id":"28400","name":"KORINTH","active":false},{"lat":55.1479,"lon":10.3364,"id":"28400","name":"KORINTH","active":false},{"lat":55.0928,"lon":10.3493,"id":"28405","name":"PEJRUP","active":false},{"lat":55.0945,"lon":10.3489,"id":"28405","name":"PEJRUP","active":false},{"lat":55.0981,"lon":10.3551,"id":"28405","name":"PEJRUP","active":false},{"lat":55.0731,"lon":10.4301,"id":"28406","name":"ULBØLLE","active":false},{"lat":55.0806,"lon":10.4396,"id":"28406","name":"VESTER SKERNINGE","active":false},{"lat":55.0803,"lon":10.4391,"id":"28406","name":"VESTER SKERNINGE","active":false},{"lat":55.073,"lon":10.4285,"id":"28406","name":"ULBØLLE","active":false},{"lat":55.0741,"lon":10.421,"id":"28406","name":"ULBØLLE","active":false},{"lat":55.0718,"lon":10.4242,"id":"28406","name":"ULBØLLE","active":false},{"lat":55.1737,"lon":10.4881,"id":"28420","name":"EGESKOV","active":false},{"lat":55.1578,"lon":10.4892,"id":"28420","name":"HUNDTOFTE MARK","active":false},{"lat":55.1577,"lon":10.4892,"id":"28420","name":"HUNDTOFTE MARK","active":false},{"lat":55.2191,"lon":10.7317,"id":"28428","name":"ØKSENDRUP","active":false},{"lat":55.2042,"lon":10.7198,"id":"28429","name":"GLORUP","active":false},{"lat":55.2042,"lon":10.72,"id":"28429","name":"GLORUP","active":false},{"lat":55.1914,"lon":10.701,"id":"28430","name":"RYGÅRD","active":false},{"lat":55.1947,"lon":10.7293,"id":"28430","name":"RYGÅRD","active":false},{"lat":55.1948,"lon":10.7288,"id":"28430","name":"RYGÅRD","active":false},{"lat":55.2035,"lon":10.8116,"id":"28435","name":"REVSØRE","active":false},{"lat":55.2045,"lon":10.8075,"id":"28435","name":"REVSØRE","active":false},{"lat":55.1954,"lon":10.7975,"id":"28435","name":"BØSØRE","active":false},{"lat":55.1299,"lon":10.7507,"id":"28438","name":"BOELSMOSE","active":false},{"lat":55.1247,"lon":10.7452,"id":"28438","name":"BOELSMOSE","active":false},{"lat":55.1541,"lon":10.6753,"id":"28440","name":"GUDBJERG","active":false},{"lat":55.1553,"lon":10.6849,"id":"28440","name":"GUDBJERG","active":false},{"lat":55.1553,"lon":10.6849,"id":"28440","name":"GUDME","active":false},{"lat":55.1511,"lon":10.7044,"id":"28440","name":"GUDME","active":false},{"lat":55.0677,"lon":10.7345,"id":"28452","name":"ÅBYSKOV","active":false},{"lat":55.0652,"lon":10.618,"id":"28460","name":"SVENDBORG","active":false},{"lat":55.0629,"lon":10.6046,"id":"28460","name":"SVENDBORG","active":false},{"lat":55.0735,"lon":10.617,"id":"28460","name":"SVENDBORG","active":false},{"lat":55.0737,"lon":10.6169,"id":"28460","name":"SVENDBORG","active":false},{"lat":55.0652,"lon":10.5812,"id":"28460","name":"SVENDBORG","active":false},{"lat":55.0681,"lon":10.5833,"id":"28460","name":"SVENDBORG","active":false},{"lat":55.0418,"lon":10.1538,"id":"28480","name":"LYØ","active":false},{"lat":55.0425,"lon":10.1532,"id":"28480","name":"LYØ","active":false},{"lat":55.0378,"lon":10.1446,"id":"28480","name":"LYØ","active":false},{"lat":55.022,"lon":10.2637,"id":"28485","name":"AVERNAKØ","active":false},{"lat":55.0102,"lon":10.3272,"id":"28485","name":"AVERNAKØ","active":false},{"lat":54.9691,"lon":10.2072,"id":"28490","name":"SKJOLDNÆS FYR","active":false},{"lat":54.9695,"lon":10.2069,"id":"28490","name":"SKJOLDNÆS FYR","active":false},{"lat":54.9301,"lon":10.2772,"id":"28495","name":"STENAGRE","active":false},{"lat":54.9304,"lon":10.2856,"id":"28495","name":"RØNDAL","active":false},{"lat":54.8698,"lon":10.3375,"id":"28500","name":"VODRUP","active":false},{"lat":54.8681,"lon":10.346,"id":"28500","name":"VODRUP","active":false},{"lat":54.8749,"lon":10.351,"id":"28500","name":"VINDEBALLE","active":false},{"lat":54.8527,"lon":10.5162,"id":"28510","name":"MARSTAL","active":false},{"lat":54.8514,"lon":10.519,"id":"28510","name":"MARSTAL","active":false},{"lat":54.8556,"lon":10.5167,"id":"28510","name":"MARSTAL","active":false},{"lat":54.8508,"lon":10.5206,"id":"28510","name":"MARSTAL","active":false},{"lat":54.8589,"lon":10.5137,"id":"28510","name":"MARSTAL","active":false},{"lat":54.8654,"lon":10.5061,"id":"28510","name":"MARSTAL","active":false},{"lat":54.8655,"lon":10.5059,"id":"28510","name":"MARSTAL","active":false},{"lat":54.8461,"lon":10.5037,"id":"28510","name":"MARSTAL","active":false},{"lat":54.8549,"lon":10.5098,"id":"28510","name":"MARSTAL","active":false},{"lat":54.9703,"lon":10.42,"id":"28520","name":"DREJØ","active":false},{"lat":54.972,"lon":10.4129,"id":"28520","name":"DREJØ","active":false},{"lat":54.9715,"lon":10.4147,"id":"28520","name":"DREJØ","active":false},{"lat":54.9691,"lon":10.4207,"id":"28520","name":"DREJØ","active":false},{"lat":54.9877,"lon":10.6062,"id":"28535","name":"LUNDBY","active":false},{"lat":54.9966,"lon":10.601,"id":"28535","name":"LANDET","active":false},{"lat":54.9966,"lon":10.6006,"id":"28535","name":"LANDET","active":false},{"lat":54.9915,"lon":10.6081,"id":"28535","name":"LUNDBY","active":false},{"lat":54.9544,"lon":10.6892,"id":"28542","name":"SIØ","active":false},{"lat":54.7567,"lon":10.7094,"id":"28552","name":"Søndenbro","active":true},{"lat":54.7825,"lon":10.6852,"id":"28560","name":"NORDENBRO","active":false},{"lat":54.7861,"lon":10.7104,"id":"28560","name":"NORDENBRO","active":false},{"lat":54.7894,"lon":10.7482,"id":"28560","name":"FREDMOSE","active":false},{"lat":54.8272,"lon":10.7007,"id":"28565","name":"HUMBLE","active":false},{"lat":54.8545,"lon":10.6991,"id":"28570","name":"HAVBØLLE","active":false},{"lat":54.8558,"lon":10.7096,"id":"28570","name":"HAVBØLLE","active":false},{"lat":54.8562,"lon":10.7062,"id":"28570","name":"HAVBØLLE","active":false},{"lat":54.8411,"lon":10.7042,"id":"28570","name":"KÆDEBY","active":false},{"lat":54.8952,"lon":10.7732,"id":"28580","name":"SKOVSBO","active":false},{"lat":54.9218,"lon":10.7914,"id":"28580","name":"LONGELSE","active":false},{"lat":54.9293,"lon":10.7992,"id":"28580","name":"KROGSBJERG","active":false},{"lat":54.8952,"lon":10.7731,"id":"28580","name":"SKOVSBO","active":false},{"lat":54.9462,"lon":10.7234,"id":"28590","name":"Rudkøbing","active":true},{"lat":55.0445,"lon":10.6073,"id":"28592","name":"Vindeby","active":false},{"lat":55.0505,"lon":10.6204,"id":"28592","name":"Vindeby","active":true},{"lat":55.0003,"lon":10.8535,"id":"28600","name":"TRANEKÆR","active":false},{"lat":54.9816,"lon":10.8244,"id":"28600","name":"FRELLESVIG HUSE","active":false},{"lat":55.0021,"lon":10.8552,"id":"28600","name":"TRANEKÆR","active":false},{"lat":55.015,"lon":10.8527,"id":"28600","name":"KORSEBØLLE","active":false},{"lat":54.9976,"lon":10.8473,"id":"28600","name":"TRANEKÆR","active":false},{"lat":55.1148,"lon":10.9107,"id":"28620","name":"STENSGÅRD MØLLE","active":false},{"lat":55.1144,"lon":10.9062,"id":"28620","name":"LOHALS SYD","active":false},{"lat":55.1155,"lon":10.9087,"id":"28620","name":"LOHALS SYD","active":false},{"lat":55.1267,"lon":10.9213,"id":"28630","name":"LOHALS","active":false},{"lat":55.1306,"lon":10.9419,"id":"28640","name":"BASTEMOSE","active":false},{"lat":55.1322,"lon":10.9417,"id":"28640","name":"BASTEMOSE","active":false},{"lat":55.1245,"lon":10.9399,"id":"28640","name":"ØSTERHUSE","active":false},{"lat":55.1244,"lon":10.9402,"id":"28640","name":"ØSTERHUSE","active":false},{"lat":55.9357,"lon":11.7464,"id":"29005","name":"RØRVIG","active":false},{"lat":56.0081,"lon":11.2783,"id":"29010","name":"GNIBEN","active":false},{"lat":55.9981,"lon":11.2865,"id":"29010","name":"GNIBEN","active":false},{"lat":55.9857,"lon":11.3011,"id":"29010","name":"GNIBEN","active":false},{"lat":55.9583,"lon":11.4087,"id":"29013","name":"OVERBY","active":false},{"lat":55.9603,"lon":11.4349,"id":"29013","name":"OVERBY LYNG","active":false},{"lat":55.9418,"lon":11.5378,"id":"29015","name":"HOLMSTRUP","active":false},{"lat":55.9426,"lon":11.5506,"id":"29015","name":"SONNERUP","active":false},{"lat":55.9424,"lon":11.5496,"id":"29015","name":"SONNERUP","active":false},{"lat":55.9291,"lon":11.6002,"id":"29017","name":"NYRUP VANDVÆRK","active":false},{"lat":55.9268,"lon":11.5918,"id":"29017","name":"NYRUP","active":false},{"lat":55.8686,"lon":11.6064,"id":"29020","name":"Kollekolle","active":true},{"lat":55.7674,"lon":11.8173,"id":"29030","name":"ORØ","active":false},{"lat":55.7681,"lon":11.829,"id":"29030","name":"ORØ","active":false},{"lat":55.7683,"lon":11.8289,"id":"29030","name":"ORØ","active":false},{"lat":55.7931,"lon":11.8388,"id":"29030","name":"ORØ","active":false},{"lat":55.7692,"lon":11.8001,"id":"29030","name":"ORØ","active":false},{"lat":55.7668,"lon":11.8082,"id":"29030","name":"ORØ","active":false},{"lat":55.7157,"lon":11.7351,"id":"29040","name":"HOLBÆK","active":false},{"lat":55.7153,"lon":11.733,"id":"29040","name":"HOLBÆK","active":false},{"lat":55.7167,"lon":11.7352,"id":"29040","name":"HOLBÆK","active":false},{"lat":55.6965,"lon":11.718,"id":"29040","name":"HOLBÆK VANDVÆRK","active":false},{"lat":55.6967,"lon":11.7177,"id":"29040","name":"HOLBÆK VANDVÆRK","active":false},{"lat":55.6966,"lon":11.7178,"id":"29040","name":"HOLBÆK VANDVÆRK","active":false},{"lat":55.6968,"lon":11.718,"id":"29040","name":"HOLBÆK VANDVÆRK","active":false},{"lat":55.6216,"lon":11.7381,"id":"29045","name":"GAMMEL TØLLØSE","active":false},{"lat":55.6217,"lon":11.7376,"id":"29045","name":"GAMMEL TØLLØSE","active":false},{"lat":55.6217,"lon":11.7374,"id":"29045","name":"GAMMEL TØLLØSE","active":false},{"lat":55.6218,"lon":11.7375,"id":"29045","name":"GAMMEL TØLLØSE","active":false},{"lat":55.6733,"lon":11.4802,"id":"29062","name":"STIGS BJERGBY","active":false},{"lat":55.6727,"lon":11.4812,"id":"29062","name":"STIGS BJERGBY","active":false},{"lat":55.6596,"lon":11.5064,"id":"29062","name":"MØRKØV","active":false},{"lat":55.6625,"lon":11.4027,"id":"29063","name":"JYDERUP","active":false},{"lat":55.6857,"lon":11.4472,"id":"29065","name":"RØRTE HUSE","active":false},{"lat":55.7172,"lon":11.4065,"id":"29068","name":"SNERTINGE","active":false},{"lat":55.7236,"lon":11.4673,"id":"29070","name":"SVINNINGE","active":false},{"lat":55.7199,"lon":11.4556,"id":"29070","name":"SVINNINGE","active":false},{"lat":55.7195,"lon":11.4552,"id":"29070","name":"SVINNINGE","active":false},{"lat":55.7704,"lon":11.6332,"id":"29075","name":"AVDEBO PUMPESTATION","active":false},{"lat":55.7717,"lon":11.6295,"id":"29075","name":"AVDEBO PUMPESTATION","active":false},{"lat":55.7717,"lon":11.6299,"id":"29075","name":"AVDEBO PUMPESTATION","active":false},{"lat":55.7716,"lon":11.63,"id":"29075","name":"AVDEBO PUMPESTATION","active":false},{"lat":55.7775,"lon":11.6101,"id":"29075","name":"LAMMEFJORDSDÆMNINGEN","active":false},{"lat":55.8041,"lon":11.4433,"id":"29080","name":"FÅREVEJLE","active":false},{"lat":55.7993,"lon":11.4326,"id":"29080","name":"FÅREVEJLE","active":false},{"lat":55.7989,"lon":11.4633,"id":"29080","name":"INGERBY","active":false},{"lat":55.785,"lon":11.4652,"id":"29080","name":"FÅREVEJLE STATIONSBY","active":false},{"lat":55.741,"lon":11.3154,"id":"29082","name":"FØLLENSLEV GRÆSMARK","active":false},{"lat":55.7411,"lon":11.3148,"id":"29082","name":"FØLLENSLEV GRÆSMARK","active":false},{"lat":55.741,"lon":11.3146,"id":"29082","name":"FØLLENSLEV GRÆSMARK","active":false},{"lat":55.741,"lon":11.3145,"id":"29082","name":"FØLLENSLEV GRÆSMARK","active":false},{"lat":55.7521,"lon":11.3309,"id":"29082","name":"HAVNSØ","active":false},{"lat":55.8814,"lon":11.1372,"id":"29090","name":"SEJERBY","active":false},{"lat":55.8824,"lon":11.1441,"id":"29090","name":"SEJERBYGÅRD","active":false},{"lat":55.8826,"lon":11.1427,"id":"29090","name":"SEJERBY","active":false},{"lat":55.8812,"lon":11.1454,"id":"29090","name":"SEJERBY","active":false},{"lat":55.8702,"lon":11.163,"id":"29090","name":"TADEBÆK","active":false},{"lat":55.8793,"lon":11.1708,"id":"29090","name":"KONGSTRUP","active":false},{"lat":55.8856,"lon":11.1443,"id":"29090","name":"SEJERBY","active":false},{"lat":55.875,"lon":11.9567,"id":"29125","name":"Jægerspris","active":false},{"lat":55.8498,"lon":12.0009,"id":"29125","name":"Jægerspris","active":true},{"lat":55.7314,"lon":11.1124,"id":"29135","name":"SALTBÆK","active":false},{"lat":55.7213,"lon":11.1165,"id":"29135","name":"ILLERUP","active":false},{"lat":55.7179,"lon":11.1045,"id":"29135","name":"BROKKEBJERG","active":false},{"lat":55.7101,"lon":11.086,"id":"29136","name":"TRANEMOSE","active":false},{"lat":55.6646,"lon":10.9555,"id":"29150","name":"ASNÆSGÅRD","active":false},{"lat":55.67,"lon":10.9579,"id":"29150","name":"HAVNEMARK","active":false},{"lat":55.6703,"lon":10.9587,"id":"29150","name":"HAVNEMARK","active":false},{"lat":55.6631,"lon":10.9564,"id":"29150","name":"ASNÆSGÅRD","active":false},{"lat":55.663,"lon":10.9558,"id":"29150","name":"ASNÆSGÅRD","active":false},{"lat":55.6707,"lon":10.9588,"id":"29150","name":"HAVNEMARK","active":false},{"lat":55.6614,"lon":10.9997,"id":"29161","name":"ASNÆS MINESLUND","active":false},{"lat":55.6616,"lon":10.9993,"id":"29161","name":"ASNÆS MINESLUND","active":false},{"lat":55.6468,"lon":11.1609,"id":"29162","name":"RØRBY","active":false},{"lat":55.6533,"lon":11.1701,"id":"29162","name":"RØRBY","active":false},{"lat":55.6406,"lon":11.189,"id":"29162","name":"FRANKERUP","active":false},{"lat":55.6606,"lon":11.3376,"id":"29168","name":"BJERGSTED BAKKER","active":false},{"lat":55.6682,"lon":11.3456,"id":"29168","name":"BJERGSTED","active":false},{"lat":55.6441,"lon":11.3239,"id":"29170","name":"AVNSØGÅRD","active":false},{"lat":55.6346,"lon":11.2791,"id":"29170","name":"SALTOFTE","active":false},{"lat":55.6286,"lon":11.2808,"id":"29170","name":"SALTOFTE","active":false},{"lat":55.62,"lon":11.2685,"id":"29170","name":"KELLEKLINTE","active":false},{"lat":55.6366,"lon":11.2985,"id":"29170","name":"GAMMEL SVEBØLLE","active":false},{"lat":55.6409,"lon":11.3111,"id":"29170","name":"GAMMEL SVEBØLLE","active":false},{"lat":55.5948,"lon":11.317,"id":"29180","name":"HALLEBYGÅRD","active":false},{"lat":55.5948,"lon":11.3159,"id":"29180","name":"HALLEBYGÅRD","active":false},{"lat":55.5969,"lon":11.3173,"id":"29180","name":"HALLEBYGÅRD","active":false},{"lat":55.5889,"lon":11.3254,"id":"29180","name":"SELCHAUSDAL","active":false},{"lat":55.5272,"lon":11.4902,"id":"29185","name":"VENTEMØLLEGÅRD","active":false},{"lat":55.5311,"lon":11.5501,"id":"29185","name":"VEDDE","active":false},{"lat":55.5313,"lon":11.5514,"id":"29185","name":"VEDDE","active":false},{"lat":55.5187,"lon":11.5242,"id":"29185","name":"MUNKE BJERGBY","active":false},{"lat":55.569,"lon":11.4898,"id":"29187","name":"NILØSE HOLME","active":false},{"lat":55.5578,"lon":11.448,"id":"29188","name":"BIRKEGÅRDENS HAVER","active":false},{"lat":55.639,"lon":11.4935,"id":"29194","name":"Mørkøv Syd","active":true},{"lat":55.6157,"lon":11.5947,"id":"29199","name":"UNDLØSE","active":false},{"lat":55.4911,"lon":11.6951,"id":"29205","name":"GYRSTINGE","active":false},{"lat":55.5633,"lon":11.709,"id":"29209","name":"TÅSTRUP HUSE","active":false},{"lat":55.5136,"lon":11.7635,"id":"29210","name":"ALLINDELILLE","active":false},{"lat":55.5216,"lon":11.8328,"id":"29210","name":"VALSØLILLE","active":false},{"lat":55.5273,"lon":11.767,"id":"29210","name":"ALLINDELILLE","active":false},{"lat":55.5349,"lon":11.8512,"id":"29215","name":"SKJOLDENÆSHOLM","active":false},{"lat":55.5526,"lon":11.8279,"id":"29215","name":"HOPPEOLD","active":false},{"lat":55.5193,"lon":11.8786,"id":"29217","name":"JYSTRUP","active":false},{"lat":55.478,"lon":11.8359,"id":"29220","name":"STAVEDSBRO","active":false},{"lat":55.4779,"lon":11.8356,"id":"29220","name":"STAVEDSBRO","active":false},{"lat":55.4669,"lon":11.7514,"id":"29230","name":"LILLE SVENSTRUP","active":false},{"lat":55.4674,"lon":11.7513,"id":"29230","name":"LILLE SVENSTRUP","active":false},{"lat":55.4069,"lon":11.862,"id":"29243","name":"Mulstrup","active":false},{"lat":55.4026,"lon":11.8648,"id":"29243","name":"Mulstrup","active":true},{"lat":55.3059,"lon":12.0043,"id":"29250","name":"BREGENTVED","active":false},{"lat":55.3063,"lon":12.0036,"id":"29250","name":"BREGENTVED","active":false},{"lat":55.3061,"lon":12.0042,"id":"29250","name":"BREGENTVED","active":false},{"lat":55.3061,"lon":12.0043,"id":"29250","name":"BREGENTVED","active":false},{"lat":55.2999,"lon":11.8775,"id":"29258","name":"SKUDERLØSE","active":false},{"lat":55.3181,"lon":11.865,"id":"29258","name":"SVALEBÆK","active":false},{"lat":55.3175,"lon":11.8662,"id":"29258","name":"SVALEBÆK","active":false},{"lat":55.3292,"lon":11.9657,"id":"29260","name":"HASLEV","active":false},{"lat":55.3185,"lon":11.9692,"id":"29260","name":"HASLEV","active":false},{"lat":55.3222,"lon":11.9769,"id":"29260","name":"HASLEV","active":false},{"lat":55.4053,"lon":11.6705,"id":"29270","name":"ALSTEDGÅRD","active":false},{"lat":55.4058,"lon":11.6697,"id":"29270","name":"ALSTEDGÅRD","active":false},{"lat":55.4059,"lon":11.6693,"id":"29270","name":"ALSTEDGÅRD","active":false},{"lat":55.4026,"lon":11.6722,"id":"29271","name":"ALSTEDGÅRD II","active":false},{"lat":55.4023,"lon":11.611,"id":"29275","name":"BROBY GRÆSLOD","active":false},{"lat":55.4022,"lon":11.611,"id":"29275","name":"BROBY GRÆSLOD","active":false},{"lat":55.4229,"lon":11.5677,"id":"29290","name":"SORØ BY","active":false},{"lat":55.435,"lon":11.5587,"id":"29290","name":"SORØ BY","active":false},{"lat":55.4362,"lon":11.5564,"id":"29290","name":"SORØ BY","active":false},{"lat":55.4425,"lon":11.5695,"id":"29290","name":"SORØ","active":false},{"lat":55.4426,"lon":11.5695,"id":"29290","name":"SORØ","active":false},{"lat":55.4556,"lon":11.5602,"id":"29290","name":"SORØ","active":false},{"lat":55.4415,"lon":11.3886,"id":"29300","name":"GUDUM","active":false},{"lat":55.4425,"lon":11.3779,"id":"29300","name":"GUDUM","active":false},{"lat":55.4411,"lon":11.388,"id":"29300","name":"GUDUM","active":false},{"lat":55.4397,"lon":11.3884,"id":"29300","name":"GUDUM","active":false},{"lat":55.4405,"lon":11.3879,"id":"29300","name":"GUDUM","active":false},{"lat":55.4501,"lon":11.3079,"id":"29310","name":"HAVREBJERG","active":false},{"lat":55.452,"lon":11.3037,"id":"29310","name":"HAVREBJERG","active":false},{"lat":55.4551,"lon":11.3031,"id":"29310","name":"HAVREBJERG","active":false},{"lat":55.5133,"lon":11.3378,"id":"29320","name":"TJØRNELUNDE","active":false},{"lat":55.5125,"lon":11.3361,"id":"29320","name":"TJØRNELUNDE","active":false},{"lat":55.5117,"lon":11.3381,"id":"29320","name":"TJØRNELUNDE","active":false},{"lat":55.5119,"lon":11.3371,"id":"29320","name":"TJØRNELUNDE","active":false},{"lat":55.5205,"lon":11.3609,"id":"29320","name":"TJØRNELUNDE MARK","active":false},{"lat":55.5207,"lon":11.3609,"id":"29320","name":"TJØRNELUNDE MARK","active":false},{"lat":55.5423,"lon":11.3966,"id":"29320","name":"RUDS VEDBY","active":false},{"lat":55.5096,"lon":11.355,"id":"29320","name":"TJØRNELUNDE","active":false},{"lat":55.5271,"lon":11.2379,"id":"29330","name":"Rye","active":false},{"lat":55.5184,"lon":11.2341,"id":"29330","name":"Rye","active":true},{"lat":55.4062,"lon":11.552,"id":"29332","name":"Lynge","active":true},{"lat":55.5207,"lon":11.0935,"id":"29335","name":"REERSØ RADIO","active":false},{"lat":55.5214,"lon":11.0996,"id":"29335","name":"REERSØ","active":false},{"lat":55.4644,"lon":11.2101,"id":"29340","name":"DRØSSELBJERG","active":false},{"lat":55.4642,"lon":11.2112,"id":"29340","name":"DRØSSELBJERG","active":false},{"lat":55.4564,"lon":11.2329,"id":"29350","name":"BILDSØ","active":false},{"lat":55.4368,"lon":11.2487,"id":"29350","name":"KIRKE STILLINGE","active":false},{"lat":55.4361,"lon":11.2403,"id":"29350","name":"KIRKE STILLINGE","active":false},{"lat":55.4372,"lon":11.2548,"id":"29350","name":"KIRKE STILLINGE","active":false},{"lat":55.43,"lon":11.2419,"id":"29350","name":"KIRKE STILLINGE","active":false},{"lat":55.4555,"lon":11.2493,"id":"29350","name":"BILDSØ","active":false},{"lat":55.4556,"lon":11.2493,"id":"29350","name":"BILDSØ","active":false},{"lat":55.3985,"lon":11.3465,"id":"29355","name":"SLAGELSE","active":false},{"lat":55.4135,"lon":11.3406,"id":"29355","name":"SLAGELSE VANDVÆRK","active":false},{"lat":55.4138,"lon":11.3408,"id":"29355","name":"SLAGELSE VANDVÆRK","active":false},{"lat":55.4139,"lon":11.3407,"id":"29355","name":"SLAGELSE VANDVÆRK","active":false},{"lat":55.3905,"lon":11.3604,"id":"29360","name":"ANTVORSKOV","active":false},{"lat":55.3907,"lon":11.3611,"id":"29360","name":"ANTVORSKOV","active":false},{"lat":55.3908,"lon":11.3605,"id":"29360","name":"ANTVORSKOV","active":false},{"lat":55.3603,"lon":11.2581,"id":"29380","name":"VEMMELEV","active":false},{"lat":55.3594,"lon":11.2574,"id":"29380","name":"VEMMELEV","active":false},{"lat":55.3553,"lon":11.2474,"id":"29380","name":"VEMMELEV","active":false},{"lat":55.3568,"lon":11.2512,"id":"29380","name":"VEMMELEV","active":false},{"lat":55.3621,"lon":11.2583,"id":"29380","name":"VEMMELEV","active":false},{"lat":55.347,"lon":11.1388,"id":"29400","name":"KORSØR VANDVÆRK","active":false},{"lat":55.3284,"lon":11.1437,"id":"29400","name":"KORSØR GASVÆRK","active":false},{"lat":55.3323,"lon":11.1424,"id":"29400","name":"KORSØR GASVÆRK","active":false},{"lat":55.3228,"lon":11.1479,"id":"29400","name":"KORSØR","active":false},{"lat":55.3229,"lon":11.148,"id":"29400","name":"KORSØR","active":false},{"lat":55.3541,"lon":11.115,"id":"29410","name":"KRUUSESMINDE","active":false},{"lat":55.3564,"lon":11.1155,"id":"29410","name":"KRUUSESMINDE","active":false},{"lat":55.2465,"lon":11.3284,"id":"29440","name":"Tystofte","active":true},{"lat":55.2448,"lon":11.3372,"id":"29441","name":"TYSTOFTE HUSE","active":false},{"lat":55.2376,"lon":11.3157,"id":"29441","name":"MAGLEBY","active":false},{"lat":55.3191,"lon":11.3921,"id":"29450","name":"FLAKKEBJERG","active":false},{"lat":55.326,"lon":11.3888,"id":"29450","name":"FLAKKEBJERG","active":false},{"lat":55.3256,"lon":11.3886,"id":"29450","name":"FLAKKEBJERG","active":false},{"lat":55.3082,"lon":11.3959,"id":"29450","name":"FLAKKEBJERG","active":false},{"lat":55.3147,"lon":11.3923,"id":"29450","name":"FLAKKEBJERG","active":false},{"lat":55.3402,"lon":11.4606,"id":"29455","name":"GYLDENHOLM GODS","active":false},{"lat":55.3398,"lon":11.4607,"id":"29455","name":"GYLDENHOLM GODS","active":false},{"lat":55.2667,"lon":11.4135,"id":"29465","name":"SØNDER BJERGE","active":false},{"lat":55.2512,"lon":11.4194,"id":"29465","name":"SØNDER BJERGE","active":false},{"lat":55.2223,"lon":11.5302,"id":"29467","name":"SKAFTERUP","active":false},{"lat":55.2419,"lon":11.5255,"id":"29467","name":"TORNEMARK","active":false},{"lat":55.2389,"lon":11.5589,"id":"29467","name":"TORNEMARK","active":false},{"lat":55.2506,"lon":11.5376,"id":"29467","name":"KVISLEMARK","active":false},{"lat":55.3382,"lon":11.5269,"id":"29470","name":"NÆBLERØDGÅRD","active":false},{"lat":55.3384,"lon":11.5269,"id":"29470","name":"NÆBLERØDGÅRD","active":false},{"lat":55.287,"lon":11.5566,"id":"29480","name":"HINDHOLM","active":false},{"lat":55.2847,"lon":11.566,"id":"29480","name":"HOLSTEINSMINDE","active":false},{"lat":55.2841,"lon":11.5672,"id":"29480","name":"HJORTHOLM","active":false},{"lat":56.1193,"lon":12.3428,"id":"30010","name":"NAKKEHOVED FYR","active":false},{"lat":56.1189,"lon":12.3443,"id":"30010","name":"NAKKEHOVED FYR","active":false},{"lat":56.1193,"lon":12.3422,"id":"30010","name":"NAKKEHOVED FYR","active":false},{"lat":56.0919,"lon":12.4637,"id":"30019","name":"HORNBÆK RENSEANLÆG","active":false},{"lat":56.0923,"lon":12.4641,"id":"30019","name":"HORNBÆK RENSEANLÆG","active":false},{"lat":56.0769,"lon":12.483,"id":"30021","name":"SAUNTE","active":false},{"lat":56.0568,"lon":12.538,"id":"30026","name":"Hellebæk","active":true},{"lat":56.0352,"lon":12.6157,"id":"30030","name":"HELSINGØR","active":false},{"lat":56.0341,"lon":12.6152,"id":"30030","name":"HELSINGØR","active":false},{"lat":56.039,"lon":12.6239,"id":"30030","name":"KRONBORG FYR","active":false},{"lat":56.0353,"lon":12.6163,"id":"30030","name":"HELSINGØR","active":false},{"lat":56.0084,"lon":12.5712,"id":"30035","name":"SNEKKERSTEN","active":false},{"lat":55.9608,"lon":12.4663,"id":"30050","name":"LANGSTRUP","active":false},{"lat":55.9605,"lon":12.4662,"id":"30050","name":"LANGSTRUP","active":false},{"lat":55.9593,"lon":12.4927,"id":"30050","name":"LANGSTRUP","active":false},{"lat":55.9591,"lon":12.4922,"id":"30050","name":"LANGSTRUP","active":false},{"lat":55.9592,"lon":12.4922,"id":"30050","name":"LANGSTRUP","active":false},{"lat":55.951,"lon":12.5062,"id":"30050","name":"DAGELØKKE","active":false},{"lat":56.0353,"lon":12.4575,"id":"30055","name":"TIKØB","active":false},{"lat":56.0268,"lon":12.4527,"id":"30055","name":"TIKØB","active":false},{"lat":56.0218,"lon":12.4511,"id":"30055","name":"TIKØB","active":false},{"lat":56.0187,"lon":12.3108,"id":"30070","name":"GRIBSKOV","active":false},{"lat":56.0428,"lon":12.2918,"id":"30075","name":"Græsted","active":false},{"lat":56.085,"lon":12.2279,"id":"30078","name":"HØJELT","active":false},{"lat":55.9927,"lon":12.185,"id":"30081","name":"ANNISSE N","active":false},{"lat":55.986,"lon":12.2035,"id":"30081","name":"ANNISSE OVERDREV","active":false},{"lat":55.9913,"lon":12.188,"id":"30081","name":"ANNISSE NORD","active":false},{"lat":56.0358,"lon":12.1642,"id":"30082","name":"LAUGØ","active":false},{"lat":56.0563,"lon":12.0685,"id":"30087","name":"TISVILDELEJE","active":false},{"lat":56.0338,"lon":12.1048,"id":"30089","name":"TIBIRKE","active":false},{"lat":56.0336,"lon":12.1048,"id":"30089","name":"TIBIRKE","active":false},{"lat":56.0451,"lon":12.1263,"id":"30089","name":"TIBIRKE","active":false},{"lat":56.0402,"lon":12.1086,"id":"30089","name":"TIBIRKE","active":false},{"lat":55.9706,"lon":12.0313,"id":"30105","name":"FREDERIKSVÆRK","active":false},{"lat":55.9768,"lon":11.8787,"id":"30108","name":"KIKHAVN","active":false},{"lat":55.9818,"lon":11.8765,"id":"30108","name":"KIKHAVN","active":false},{"lat":55.9756,"lon":11.8559,"id":"30110","name":"SPODSBJERG FYR","active":false},{"lat":55.9756,"lon":11.8557,"id":"30110","name":"SPODSBJERG FYR","active":false},{"lat":55.9761,"lon":11.8559,"id":"30110","name":"SPODSBJERG FYR","active":false},{"lat":55.967,"lon":11.8627,"id":"30111","name":"HUNDESTED","active":false},{"lat":55.9629,"lon":11.855,"id":"30111","name":"HUNDESTED","active":false},{"lat":55.9635,"lon":11.8709,"id":"30111","name":"HUNDESTED","active":false},{"lat":55.9268,"lon":11.9133,"id":"30115","name":"KULHUSE","active":false},{"lat":55.9259,"lon":11.9212,"id":"30115","name":"KULHUSE","active":false},{"lat":55.9672,"lon":12.4658,"id":"30116","name":"Søholm","active":true},{"lat":55.7938,"lon":11.9154,"id":"30122","name":"KYNDBY","active":false},{"lat":55.7839,"lon":11.9413,"id":"30123","name":"SVANHOLM","active":false},{"lat":55.7822,"lon":11.9409,"id":"30123","name":"SVANHOLM","active":false},{"lat":55.847,"lon":12.0465,"id":"30130","name":"FREDERIKSSUND","active":false},{"lat":55.8447,"lon":12.0489,"id":"30130","name":"FREDERIKSSUND","active":false},{"lat":55.8573,"lon":12.1805,"id":"30140","name":"SLANGERUP","active":false},{"lat":55.872,"lon":12.1922,"id":"30140","name":"GØRLØSE","active":false},{"lat":55.8722,"lon":12.1924,"id":"30140","name":"GØRLØSE","active":false},{"lat":55.9327,"lon":12.0456,"id":"30146","name":"KREGME","active":false},{"lat":55.9306,"lon":12.1214,"id":"30148","name":"STORE LYNGBY","active":false},{"lat":55.9306,"lon":12.122,"id":"30148","name":"STORE LYNGBY","active":false},{"lat":55.9348,"lon":12.1643,"id":"30150","name":"MELØSE","active":false},{"lat":55.9371,"lon":12.1527,"id":"30150","name":"MELØSE","active":false},{"lat":55.9374,"lon":12.1524,"id":"30150","name":"MELØSE","active":false},{"lat":55.8504,"lon":12.3157,"id":"30164","name":"LYNGE OVERDREV","active":false},{"lat":55.8727,"lon":12.3005,"id":"30165","name":"KOLLERØD","active":false},{"lat":55.9401,"lon":12.3048,"id":"30170","name":"LILLE DYREHAVEGÅRD","active":false},{"lat":55.9401,"lon":12.3047,"id":"30170","name":"LILLE DYREHAVEGÅRD","active":false},{"lat":55.9317,"lon":12.3203,"id":"30180","name":"HILLERØD DYREHAVEVEJ","active":false},{"lat":55.9269,"lon":12.3328,"id":"30180","name":"HILLERØD SØ","active":false},{"lat":55.8737,"lon":12.4751,"id":"30186","name":"SJÆLSØ VANDVÆRK","active":false},{"lat":55.8796,"lon":12.4115,"id":"30187","name":"Kettinge","active":false},{"lat":55.8758,"lon":12.418,"id":"30188","name":"SJÆLSMARK","active":false},{"lat":55.8764,"lon":12.4121,"id":"30188","name":"SJÆLSMARK","active":false},{"lat":55.8437,"lon":12.4534,"id":"30190","name":"RUDE SKOV","active":false},{"lat":55.8436,"lon":12.4534,"id":"30190","name":"RUDE SKOV","active":false},{"lat":55.8126,"lon":12.5422,"id":"30205","name":"NÆRUM","active":false},{"lat":55.716,"lon":12.5615,"id":"30214","name":"DMI","active":false},{"lat":55.7161,"lon":12.5622,"id":"30215","name":"Meteorologisk Institut","active":false},{"lat":55.7103,"lon":12.5641,"id":"30215","name":"Meteorologisk Institut","active":true},{"lat":55.7663,"lon":12.5263,"id":"30216","name":"JÆGERSBORG","active":false},{"lat":55.7884,"lon":12.4811,"id":"30220","name":"VIRUM","active":false},{"lat":55.7796,"lon":12.492,"id":"30220","name":"VIRUM","active":false},{"lat":55.772,"lon":12.4247,"id":"30230","name":"STORE HARESKOV","active":false},{"lat":55.7719,"lon":12.4247,"id":"30230","name":"STORE HARESKOV","active":false},{"lat":55.7719,"lon":12.4249,"id":"30230","name":"STORE HARESKOV","active":false},{"lat":55.7728,"lon":12.3684,"id":"30240","name":"SØNDERSØ VANDVÆRK","active":false},{"lat":55.7686,"lon":12.3559,"id":"30240","name":"SØNDERSØ VANDVÆRK","active":false},{"lat":55.7698,"lon":12.3563,"id":"30240","name":"SØNDERSØ VANDVÆRK","active":false},{"lat":55.7775,"lon":12.3051,"id":"30250","name":"BOGØGÅRD VANDVÆRK","active":false},{"lat":55.7502,"lon":12.2795,"id":"30270","name":"KILDEDAL VANDVÆRK","active":false},{"lat":55.7663,"lon":12.1639,"id":"30275","name":"STENLØSE","active":false},{"lat":55.76,"lon":12.1585,"id":"30275","name":"STENLØSE","active":false},{"lat":55.76,"lon":12.1586,"id":"30275","name":"STENLØSE","active":false},{"lat":55.7599,"lon":12.1746,"id":"30275","name":"STENLØSE","active":false},{"lat":55.6663,"lon":12.1397,"id":"30290","name":"MARBJERG VANDVÆRK","active":false},{"lat":55.6672,"lon":12.1394,"id":"30290","name":"MARBJERG VANDVÆRK","active":false},{"lat":55.6667,"lon":12.14,"id":"30290","name":"MARBJERG VANDVÆRK","active":false},{"lat":55.6666,"lon":12.1396,"id":"30290","name":"MARBJERG VANDVÆRK","active":false},{"lat":55.7048,"lon":12.261,"id":"30300","name":"NYBØLLE VANDVÆRK","active":false},{"lat":55.7049,"lon":12.2601,"id":"30300","name":"NYBØLLE VANDVÆRK","active":false},{"lat":55.7052,"lon":12.258,"id":"30300","name":"NYBØLLE VANDVÆRK","active":false},{"lat":55.7049,"lon":12.2611,"id":"30300","name":"NYBØLLE VANDVÆRK","active":false},{"lat":55.6819,"lon":12.3333,"id":"30308","name":"HERSTEDVESTER","active":false},{"lat":55.6841,"lon":12.3509,"id":"30308","name":"HERSTEDØSTER","active":false},{"lat":55.684,"lon":12.3513,"id":"30308","name":"HERSTEDØSTER","active":false},{"lat":55.684,"lon":12.3514,"id":"30308","name":"HERSTEDØSTER","active":false},{"lat":55.7045,"lon":12.4551,"id":"30310","name":"ISLEVBRO VANDVÆRK","active":false},{"lat":55.7034,"lon":12.4563,"id":"30310","name":"ISLEVBRO VANDVÆRK","active":false},{"lat":55.7364,"lon":12.4973,"id":"30320","name":"TINGHØJ VANDVÆRK","active":false},{"lat":55.7373,"lon":12.4968,"id":"30320","name":"TINGHØJ VANDVÆRK","active":false},{"lat":55.5907,"lon":12.6669,"id":"30360","name":"DRAGØR","active":false},{"lat":55.5948,"lon":12.6668,"id":"30360","name":"DRAGØR","active":false},{"lat":55.5949,"lon":12.6678,"id":"30360","name":"DRAGØR","active":false},{"lat":55.6877,"lon":12.5742,"id":"30370","name":"BOTANISK HAVE","active":false},{"lat":55.6814,"lon":12.5403,"id":"30380","name":"LANDBOHØJSKOLEN","active":false},{"lat":55.6161,"lon":12.4393,"id":"30382","name":"BRØNDBY STRAND","active":false},{"lat":55.6167,"lon":12.4363,"id":"30382","name":"BRØNDBY STRAND","active":false},{"lat":55.639,"lon":12.4341,"id":"30383","name":"AVEDØRE","active":false},{"lat":55.631,"lon":12.444,"id":"30383","name":"AVEDØRELEJREN","active":false},{"lat":55.6566,"lon":12.358,"id":"30385","name":"ALBERTSLUND","active":false},{"lat":55.6567,"lon":12.3579,"id":"30385","name":"ALBERTSLUND","active":false},{"lat":55.6211,"lon":12.2227,"id":"30390","name":"BARFREDSHØJ","active":false},{"lat":55.6229,"lon":12.2714,"id":"30390","name":"THORSBRO VANDVÆRK","active":false},{"lat":55.6225,"lon":12.2725,"id":"30390","name":"THORSBRO VANDVÆRK II","active":false},{"lat":55.623,"lon":12.2726,"id":"30390","name":"THORSBRO VANDVÆRK II","active":false},{"lat":55.6234,"lon":12.0926,"id":"30410","name":"ROSKILDE","active":false},{"lat":55.6221,"lon":12.0865,"id":"30410","name":"ROSKILDE S","active":false},{"lat":55.6191,"lon":12.0978,"id":"30410","name":"ROSKILDE S","active":false},{"lat":55.6151,"lon":12.0446,"id":"30410","name":"ROSKILDE S","active":false},{"lat":55.6153,"lon":12.0422,"id":"30410","name":"ROSKILDE S","active":false},{"lat":55.6225,"lon":12.0902,"id":"30410","name":"ROSKILDE S","active":false},{"lat":55.6224,"lon":12.0916,"id":"30410","name":"ROSKILDE S","active":false},{"lat":55.6343,"lon":12.0747,"id":"30414","name":"Roskilde","active":false},{"lat":55.6429,"lon":12.0424,"id":"30414","name":"Roskilde","active":true},{"lat":55.6216,"lon":12.0455,"id":"30421","name":"LEDREBORG ALLE II","active":false},{"lat":55.6121,"lon":11.9745,"id":"30430","name":"LEJRE VANDVÆRK","active":false},{"lat":55.612,"lon":11.9734,"id":"30430","name":"LEJRE VANDVÆRK","active":false},{"lat":55.6117,"lon":11.9735,"id":"30430","name":"LEJRE VANDVÆRK","active":false},{"lat":55.5964,"lon":11.982,"id":"30430","name":"LEJRE","active":false},{"lat":55.6797,"lon":11.8819,"id":"30435","name":"JENSLEV","active":false},{"lat":55.6744,"lon":11.8768,"id":"30435","name":"RYE","active":false},{"lat":55.5636,"lon":11.915,"id":"30440","name":"ORUP MARK","active":false},{"lat":55.5634,"lon":11.9144,"id":"30440","name":"ORUP MARK","active":false},{"lat":55.5613,"lon":12.0244,"id":"30450","name":"VIBY S.","active":false},{"lat":55.5605,"lon":12.0233,"id":"30450","name":"VIBY S.","active":false},{"lat":55.5606,"lon":12.0228,"id":"30450","name":"VIBY S.","active":false},{"lat":55.5559,"lon":12.0157,"id":"30450","name":"VIBY S.","active":false},{"lat":55.5559,"lon":12.0159,"id":"30450","name":"VIBY S.","active":false},{"lat":55.5401,"lon":12.2022,"id":"30455","name":"SOLRØD","active":false},{"lat":55.4625,"lon":12.0059,"id":"30470","name":"REGNEMARK VANDVÆRK","active":false},{"lat":55.4619,"lon":12.0058,"id":"30470","name":"REGNEMARK VANDVÆRK","active":false},{"lat":55.4627,"lon":12.0055,"id":"30470","name":"REGNEMARK VANDVÆRK","active":false},{"lat":55.4554,"lon":12.1891,"id":"30480","name":"KØGE HAVN","active":false},{"lat":55.4556,"lon":12.1891,"id":"30480","name":"KØGE HAVN","active":false},{"lat":55.4567,"lon":12.1935,"id":"30480","name":"KØGE HAVN","active":false},{"lat":55.3738,"lon":12.0754,"id":"30483","name":"ALGESTRUP","active":false},{"lat":55.3788,"lon":12.0747,"id":"30483","name":"ALGESTRUP","active":false},{"lat":55.4013,"lon":12.2565,"id":"30490","name":"STRØBY EGEDE","active":false},{"lat":55.3982,"lon":12.2637,"id":"30490","name":"STRØBY EGEDE","active":false},{"lat":55.4047,"lon":12.267,"id":"30490","name":"STRØBY EGEDE","active":false},{"lat":55.3995,"lon":12.291,"id":"30490","name":"STRØBY LADEPLADS","active":false},{"lat":55.3967,"lon":12.2897,"id":"30490","name":"STRØBY LADEPLADS","active":false},{"lat":55.3534,"lon":12.2794,"id":"30500","name":"VARPELEV","active":false},{"lat":55.365,"lon":12.1897,"id":"30510","name":"ENDESLEV","active":false},{"lat":55.3646,"lon":12.1861,"id":"30510","name":"ENDESLEV","active":false},{"lat":55.3644,"lon":12.1864,"id":"30510","name":"ENDESLEV","active":false},{"lat":55.3643,"lon":12.1862,"id":"30510","name":"ENDESLEV","active":false},{"lat":55.3545,"lon":12.3798,"id":"31010","name":"GJORSLEV","active":false},{"lat":55.3546,"lon":12.3799,"id":"31010","name":"GJORSLEV","active":false},{"lat":55.3276,"lon":12.3336,"id":"31020","name":"SEGNHUS","active":false},{"lat":55.3276,"lon":12.333,"id":"31020","name":"SEGNHUS","active":false},{"lat":55.3384,"lon":12.4299,"id":"31025","name":"VILHELMSHÅB","active":false},{"lat":55.3109,"lon":12.3899,"id":"31030","name":"STORE HEDDINGE","active":false},{"lat":55.3097,"lon":12.3943,"id":"31030","name":"STORE HEDDINGE","active":false},{"lat":55.2984,"lon":12.4174,"id":"31035","name":"BOELSHØJGÅRD","active":false},{"lat":55.2985,"lon":12.4148,"id":"31035","name":"BOELSHØJGÅRD","active":false},{"lat":55.2985,"lon":12.4151,"id":"31035","name":"BOELSHØJGÅRD","active":false},{"lat":55.2932,"lon":12.4223,"id":"31040","name":"Møllebjerggård","active":true},{"lat":55.2904,"lon":12.4535,"id":"31050","name":"STEVNS FYR","active":false},{"lat":55.2904,"lon":12.4533,"id":"31050","name":"STEVNS FYR","active":false},{"lat":55.2906,"lon":12.4532,"id":"31050","name":"STEVNS FYR","active":false},{"lat":55.2907,"lon":12.4541,"id":"31050","name":"STEVNS FYR","active":false},{"lat":55.2912,"lon":12.3523,"id":"31060","name":"THINGHØJ","active":false},{"lat":55.2913,"lon":12.3527,"id":"31060","name":"THINGHØJ","active":false},{"lat":55.275,"lon":12.2844,"id":"31070","name":"LYDERSLEV","active":false},{"lat":55.2753,"lon":12.2844,"id":"31070","name":"LYDERSLEV","active":false},{"lat":55.312,"lon":12.2411,"id":"31080","name":"BARUP","active":false},{"lat":55.3283,"lon":12.2448,"id":"31080","name":"HELLESTED","active":false},{"lat":55.2772,"lon":12.2331,"id":"31085","name":"STORE SPJELLERUP","active":false},{"lat":55.2686,"lon":12.1898,"id":"31095","name":"VIVEDE OVERDREV","active":false},{"lat":55.2741,"lon":12.1981,"id":"31095","name":"TÅGERUP","active":false},{"lat":55.314,"lon":12.1665,"id":"31100","name":"PEBRINGE","active":false},{"lat":55.3092,"lon":12.188,"id":"31100","name":"KARISE","active":false},{"lat":55.3269,"lon":12.1304,"id":"31103","name":"KÆDERUP","active":false},{"lat":55.3642,"lon":12.0485,"id":"31110","name":"TUREBY","active":false},{"lat":55.3642,"lon":12.0482,"id":"31110","name":"TUREBY","active":false},{"lat":55.3642,"lon":12.0488,"id":"31110","name":"TUREBY","active":false},{"lat":55.3644,"lon":12.0487,"id":"31110","name":"TUREBY","active":false},{"lat":55.3006,"lon":12.0789,"id":"31120","name":"SNEDKÆRGÅRD","active":false},{"lat":55.2998,"lon":12.0999,"id":"31120","name":"ÅS","active":false},{"lat":55.2978,"lon":12.0988,"id":"31120","name":"ÅS","active":false},{"lat":55.2985,"lon":12.0851,"id":"31120","name":"ÅS","active":false},{"lat":55.3747,"lon":11.7153,"id":"31141","name":"TYVELSE","active":false},{"lat":55.3746,"lon":11.715,"id":"31141","name":"TYVELSE","active":false},{"lat":55.2897,"lon":11.6465,"id":"31149","name":"KYSE OVERDREV","active":false},{"lat":55.2813,"lon":11.7333,"id":"31160","name":"RISLEV","active":false},{"lat":55.2754,"lon":11.7444,"id":"31160","name":"RISLEV","active":false},{"lat":55.2685,"lon":11.7415,"id":"31160","name":"RISLEV","active":false},{"lat":55.2813,"lon":11.7314,"id":"31160","name":"RISLEV","active":false},{"lat":55.2776,"lon":11.7538,"id":"31160","name":"RISLEV","active":false},{"lat":55.2775,"lon":11.7538,"id":"31160","name":"RISLEV","active":false},{"lat":55.2158,"lon":11.8688,"id":"31164","name":"BRANDELEV","active":false},{"lat":55.2025,"lon":11.8441,"id":"31164","name":"NÆSTELSØ","active":false},{"lat":55.2743,"lon":11.8372,"id":"31165","name":"HOLMEGÅRD","active":false},{"lat":55.275,"lon":11.8371,"id":"31165","name":"HOLMEGÅRD","active":false},{"lat":55.1775,"lon":11.646,"id":"31170","name":"KARREBÆKSMINDE","active":false},{"lat":55.1776,"lon":11.646,"id":"31170","name":"KARREBÆKSMINDE","active":false},{"lat":55.1777,"lon":11.6459,"id":"31170","name":"KARREBÆKSMINDE","active":false},{"lat":55.1906,"lon":11.6543,"id":"31170","name":"KARREBÆKSMINDE","active":false},{"lat":55.1942,"lon":11.6335,"id":"31170","name":"KARREBÆK","active":false},{"lat":55.0984,"lon":11.8285,"id":"31185","name":"Køng","active":true},{"lat":55.1058,"lon":11.8668,"id":"31190","name":"LUNDBY","active":false},{"lat":55.1102,"lon":11.87,"id":"31190","name":"LUNDBY","active":false},{"lat":55.1098,"lon":11.8709,"id":"31190","name":"LUNDBY","active":false},{"lat":55.1082,"lon":11.8694,"id":"31190","name":"LUNDBY","active":false},{"lat":55.0765,"lon":11.9461,"id":"31190","name":"UDBY","active":false},{"lat":55.0768,"lon":11.9475,"id":"31190","name":"UDBY","active":false},{"lat":55.0731,"lon":11.9518,"id":"31190","name":"UDBY","active":false},{"lat":55.0676,"lon":11.968,"id":"31190","name":"SKALLERUP","active":false},{"lat":55.0777,"lon":11.9477,"id":"31190","name":"UDBY","active":false},{"lat":55.0662,"lon":11.9376,"id":"31190","name":"SKALLERUP","active":false},{"lat":55.2074,"lon":12.0979,"id":"31199","name":"Orup","active":true},{"lat":55.1855,"lon":12.0688,"id":"31200","name":"VINDBYHOLT","active":false},{"lat":55.1836,"lon":12.0669,"id":"31200","name":"VINDBYHOLT","active":false},{"lat":55.1939,"lon":12.0737,"id":"31200","name":"VINDBYHOLT","active":false},{"lat":55.1949,"lon":12.0744,"id":"31200","name":"VINDBYHOLT","active":false},{"lat":55.1864,"lon":12.0697,"id":"31200","name":"VINDBYHOLT","active":false},{"lat":55.1326,"lon":12.0077,"id":"31210","name":"FAKSINGE SANATORIUM","active":false},{"lat":55.1326,"lon":12.0077,"id":"31210","name":"EVENSØLUND","active":false},{"lat":55.1353,"lon":12.0096,"id":"31210","name":"EVENSØLUND","active":false},{"lat":55.1039,"lon":12.1741,"id":"31215","name":"BØNSVIG STRAND","active":false},{"lat":55.0565,"lon":12.0958,"id":"31218","name":"TÅGEBY","active":false},{"lat":55.0566,"lon":12.0958,"id":"31218","name":"TÅGEBY","active":false},{"lat":55.0384,"lon":11.9547,"id":"31225","name":"ØRSLEV","active":false},{"lat":55.0595,"lon":11.9686,"id":"31225","name":"ØRSLEV","active":false},{"lat":55.0131,"lon":11.8979,"id":"31230","name":"VORDINGBORG","active":false},{"lat":55.0123,"lon":11.8983,"id":"31230","name":"VORDINGBORG","active":false},{"lat":54.9996,"lon":11.9019,"id":"31230","name":"VORDINGBORG","active":false},{"lat":55.0012,"lon":11.8917,"id":"31230","name":"VORDINGBORG","active":false},{"lat":55.0101,"lon":11.8707,"id":"31230","name":"ORE","active":false},{"lat":54.9713,"lon":12.0762,"id":"31240","name":"PETERSVÆRFT","active":false},{"lat":54.9707,"lon":12.0744,"id":"31240","name":"PETERSVÆRFT","active":false},{"lat":54.9708,"lon":12.0768,"id":"31240","name":"PETERSVÆRFT","active":false},{"lat":54.9708,"lon":12.0761,"id":"31240","name":"PETERSVÆRFT","active":false},{"lat":54.9713,"lon":12.0764,"id":"31240","name":"PETERSVÆRFT","active":false},{"lat":54.9963,"lon":12.444,"id":"31259","name":"Borre","active":false},{"lat":54.9595,"lon":12.245,"id":"31259","name":"Neble","active":true},{"lat":54.9947,"lon":12.4541,"id":"31260","name":"HOLME","active":false},{"lat":54.9941,"lon":12.4545,"id":"31260","name":"HOLME","active":false},{"lat":54.9938,"lon":12.4536,"id":"31260","name":"HOLME","active":false},{"lat":54.9879,"lon":12.4688,"id":"31260","name":"NY BORRE","active":false},{"lat":55.0122,"lon":12.4577,"id":"31260","name":"BORRE SØMOSE","active":false},{"lat":54.9922,"lon":12.4538,"id":"31260","name":"NY BORRE","active":false},{"lat":55.0419,"lon":12.1976,"id":"31265","name":"NYORD","active":false},{"lat":55.0424,"lon":12.1975,"id":"31265","name":"NYORD","active":false},{"lat":54.981,"lon":12.2788,"id":"31270","name":"STEGE","active":false},{"lat":54.9813,"lon":12.2779,"id":"31270","name":"STEGE","active":false},{"lat":54.9832,"lon":12.277,"id":"31270","name":"STEGE","active":false},{"lat":55.0038,"lon":12.2938,"id":"31270","name":"STEGE N","active":false},{"lat":54.974,"lon":12.2735,"id":"31270","name":"STEGE","active":false},{"lat":54.9942,"lon":12.3028,"id":"31270","name":"STEGE ØST","active":false},{"lat":54.9122,"lon":12.1616,"id":"31285","name":"DAME","active":false},{"lat":54.9227,"lon":12.1497,"id":"31285","name":"STORE DAMME","active":false},{"lat":54.8694,"lon":12.1154,"id":"31290","name":"NÆSGÅRD","active":false},{"lat":54.8667,"lon":12.1151,"id":"31290","name":"NÆSGÅRD","active":false},{"lat":54.916,"lon":11.9744,"id":"31305","name":"SORTSØ","active":false},{"lat":54.9166,"lon":11.9773,"id":"31305","name":"SORTSØ","active":false},{"lat":54.9606,"lon":11.8368,"id":"31310","name":"ORENÆS","active":false},{"lat":54.9583,"lon":11.8379,"id":"31310","name":"ORENÆS","active":false},{"lat":54.9612,"lon":11.834,"id":"31310","name":"ORENÆS","active":false},{"lat":54.9482,"lon":11.8344,"id":"31310","name":"ORENÆS","active":false},{"lat":54.9474,"lon":11.862,"id":"31310","name":"OREHOVED","active":false},{"lat":54.9476,"lon":11.8617,"id":"31310","name":"OREHOVED","active":false},{"lat":54.928,"lon":11.7796,"id":"31313","name":"VÅLSE","active":false},{"lat":54.9798,"lon":11.5335,"id":"31329","name":"NØRREBY","active":false},{"lat":54.9799,"lon":11.5335,"id":"31329","name":"NØRREBY","active":false},{"lat":54.8966,"lon":11.4813,"id":"31340","name":"ASKØ","active":false},{"lat":54.8965,"lon":11.4902,"id":"31340","name":"ASKØ","active":false},{"lat":54.8973,"lon":11.4946,"id":"31340","name":"ASKØ","active":false},{"lat":54.8073,"lon":11.3405,"id":"31350","name":"Tjennemarke","active":false},{"lat":54.8462,"lon":11.226,"id":"31360","name":"JUELLINGE","active":false},{"lat":54.8617,"lon":11.2657,"id":"31360","name":"VESTERBORG","active":false},{"lat":54.856,"lon":11.2728,"id":"31360","name":"VESTERBORG","active":false},{"lat":54.881,"lon":11.3115,"id":"31362","name":"STORE LINDET","active":false},{"lat":54.9165,"lon":11.3454,"id":"31363","name":"KRAGENÆS","active":false},{"lat":54.8733,"lon":11.2331,"id":"31365","name":"NORDLUNDE","active":false},{"lat":54.873,"lon":11.2334,"id":"31365","name":"NORDLUNDE","active":false},{"lat":54.9078,"lon":11.2134,"id":"31370","name":"HORSLUNDE","active":false},{"lat":54.9109,"lon":11.216,"id":"31370","name":"HORSLUNDE","active":false},{"lat":54.9109,"lon":11.2159,"id":"31370","name":"HORSLUNDE","active":false},{"lat":54.9073,"lon":11.2142,"id":"31370","name":"HORSLUNDE","active":false},{"lat":54.9288,"lon":11.0611,"id":"31378","name":"TORSLUNDE STRAND","active":false},{"lat":54.904,"lon":11.042,"id":"31380","name":"FREDERIKSDAL","active":false},{"lat":54.9042,"lon":11.0419,"id":"31380","name":"FREDERIKSDAL","active":false},{"lat":54.9038,"lon":11.0418,"id":"31380","name":"FREDERIKSDAL","active":false},{"lat":54.899,"lon":11.1452,"id":"31390","name":"LILLE KØBELEVGÅRD","active":false},{"lat":54.8866,"lon":11.1244,"id":"31390","name":"MARIEBJERG","active":false},{"lat":54.8795,"lon":11.1725,"id":"31390","name":"LØJTOFTE","active":false},{"lat":54.8787,"lon":11.1744,"id":"31390","name":"LØJTOFTE","active":false},{"lat":54.8821,"lon":11.1741,"id":"31390","name":"LØJTOFTE","active":false},{"lat":54.826,"lon":11.1541,"id":"31400","name":"Nakskov","active":true},{"lat":54.8137,"lon":11.1607,"id":"31404","name":"TORPE/NAKSKOV S","active":false},{"lat":54.8143,"lon":11.1597,"id":"31404","name":"TORPE/NAKSKOV S","active":false},{"lat":54.8139,"lon":11.0114,"id":"31408","name":"LANGØ","active":false},{"lat":54.769,"lon":11.0307,"id":"31415","name":"GOTTESGABE","active":false},{"lat":54.7823,"lon":11.0607,"id":"31415","name":"SJUNKEBY","active":false},{"lat":54.7751,"lon":11.2151,"id":"31420","name":"GRÆSHAVE","active":false},{"lat":54.7725,"lon":11.2156,"id":"31420","name":"GRÆSHAVE","active":false},{"lat":54.7722,"lon":11.2145,"id":"31420","name":"GRÆSHAVE","active":false},{"lat":54.777,"lon":11.2198,"id":"31420","name":"GRÆSHAVE","active":false},{"lat":54.777,"lon":11.2197,"id":"31420","name":"GRÆSHAVE","active":false},{"lat":54.7482,"lon":11.318,"id":"31428","name":"VEJLEBY","active":false},{"lat":54.7525,"lon":11.3189,"id":"31428","name":"VEJLEBY","active":false},{"lat":54.7562,"lon":11.3555,"id":"31430","name":"KRISTIANSSÆDE","active":false},{"lat":54.7523,"lon":11.3709,"id":"31430","name":"VESTER SKØRRINGE","active":false},{"lat":54.7742,"lon":11.5006,"id":"31440","name":"MARIBO","active":false},{"lat":54.7753,"lon":11.4868,"id":"31440","name":"MARIBO","active":false},{"lat":54.7763,"lon":11.4992,"id":"31440","name":"MARIBO ELVÆRK","active":false},{"lat":54.7763,"lon":11.4992,"id":"31440","name":"MARIBO VANDVÆRK","active":false},{"lat":54.7768,"lon":11.498,"id":"31440","name":"MARIBO VANDVÆRK","active":false},{"lat":54.7981,"lon":11.6485,"id":"31450","name":"SAKSKØBING SUKKERFABRIK","active":false},{"lat":54.798,"lon":11.6493,"id":"31450","name":"SAKSKØBING SUKKERFABRIK","active":false},{"lat":54.8308,"lon":11.5956,"id":"31460","name":"OREBYGÅRD","active":false},{"lat":54.8405,"lon":11.6514,"id":"31460","name":"KALLØ","active":false},{"lat":54.8405,"lon":11.6516,"id":"31460","name":"KALLØ","active":false},{"lat":54.8824,"lon":11.7911,"id":"31470","name":"STEFFENSMINDE","active":false},{"lat":54.8963,"lon":11.8025,"id":"31470","name":"ØSTER KIPPINGE","active":false},{"lat":54.8996,"lon":11.8002,"id":"31470","name":"ØSTER KIPPINGE","active":false},{"lat":54.8867,"lon":11.7482,"id":"31470","name":"ALSTRUP STRAND","active":false},{"lat":54.8857,"lon":11.7472,"id":"31470","name":"ALSTRUP STRAND","active":false},{"lat":54.8869,"lon":11.749,"id":"31470","name":"ALSTRUP STRAND","active":false},{"lat":54.8869,"lon":11.779,"id":"31470","name":"ALSTRUP","active":false},{"lat":54.847,"lon":11.8696,"id":"31480","name":"BODERUPGÅRD","active":false},{"lat":54.8503,"lon":11.8527,"id":"31480","name":"ØNSLEV","active":false},{"lat":54.85,"lon":11.8532,"id":"31480","name":"ØNSLEV","active":false},{"lat":54.8511,"lon":11.8442,"id":"31480","name":"ØNSLEV","active":false},{"lat":54.8492,"lon":11.8344,"id":"31480","name":"ØNSLEV","active":false},{"lat":54.8496,"lon":11.8481,"id":"31480","name":"ØNSLEV","active":false},{"lat":54.8505,"lon":11.8471,"id":"31480","name":"ØNSLEV","active":false},{"lat":54.8396,"lon":11.9286,"id":"31485","name":"OVSTRUP SKOV","active":false},{"lat":54.8506,"lon":11.9635,"id":"31487","name":"SKØRRINGE","active":false},{"lat":54.8506,"lon":11.9635,"id":"31487","name":"SKJØRRINGE GODS","active":false},{"lat":54.8253,"lon":12.0757,"id":"31492","name":"HORBELEV","active":false},{"lat":54.815,"lon":12.0525,"id":"31492","name":"HORBELEV","active":false},{"lat":54.7906,"lon":11.9451,"id":"31495","name":"NØRRE ØRSLEV","active":false},{"lat":54.7921,"lon":11.9432,"id":"31495","name":"NØRRE ØRSLEV","active":false},{"lat":54.8032,"lon":11.9601,"id":"31495","name":"LISTRUP","active":false},{"lat":54.8095,"lon":11.9699,"id":"31495","name":"LISTRUP","active":false},{"lat":54.758,"lon":12.0302,"id":"31500","name":"SØNDER ALSLEV","active":false},{"lat":54.7384,"lon":12.0238,"id":"31500","name":"ULSLEV","active":false},{"lat":54.7382,"lon":12.0235,"id":"31500","name":"ULSLEV","active":false},{"lat":54.7301,"lon":12.0069,"id":"31500","name":"ULSLEV","active":false},{"lat":54.7303,"lon":12.0076,"id":"31500","name":"ULSLEV","active":false},{"lat":54.7393,"lon":12.0121,"id":"31500","name":"ULSLEV","active":false},{"lat":54.7394,"lon":12.0123,"id":"31500","name":"ULSLEV","active":false},{"lat":54.7926,"lon":11.9101,"id":"31509","name":"Systofte Skovby Nord","active":false},{"lat":54.779,"lon":11.9315,"id":"31509","name":"Systofte Skovby Nord","active":false},{"lat":54.779,"lon":11.9315,"id":"31509","name":"Bjørup","active":true},{"lat":54.7761,"lon":11.8944,"id":"31510","name":"NYKØBING F. VANDVÆRK","active":false},{"lat":54.776,"lon":11.8947,"id":"31510","name":"NYKØBING F. VANDVÆRK","active":false},{"lat":54.7587,"lon":11.8939,"id":"31510","name":"NYKØBING F.","active":false},{"lat":54.7589,"lon":11.8938,"id":"31510","name":"NYKØBING F.","active":false},{"lat":54.7594,"lon":11.8948,"id":"31510","name":"NYKØBING F.","active":false},{"lat":54.7794,"lon":11.8614,"id":"31520","name":"NYKØBING F.","active":false},{"lat":54.7801,"lon":11.8649,"id":"31520","name":"NYKØBING F.","active":false},{"lat":54.7624,"lon":11.8755,"id":"31520","name":"NYKØBING F. SUKKERFABRIK","active":false},{"lat":54.7607,"lon":11.8724,"id":"31520","name":"NYKØBING F. SUKKERFABRIK","active":false},{"lat":54.7586,"lon":11.8715,"id":"31520","name":"NYKØBING F. SUKKERFABRIK","active":false},{"lat":54.7578,"lon":11.828,"id":"31522","name":"ØSTER TOREBY","active":false},{"lat":54.7579,"lon":11.828,"id":"31522","name":"ØSTER TOREBY","active":false},{"lat":54.7582,"lon":11.8271,"id":"31522","name":"ØSTER TOREBY","active":false},{"lat":54.7582,"lon":11.7396,"id":"31525","name":"FLINTINGE","active":false},{"lat":54.764,"lon":11.6495,"id":"31526","name":"Sakskøbing","active":false},{"lat":54.7942,"lon":11.6365,"id":"31526","name":"Sakskøbing","active":true},{"lat":54.7207,"lon":11.7959,"id":"31530","name":"FUGLSANG","active":false},{"lat":54.7205,"lon":11.7949,"id":"31530","name":"FUGLSANG","active":false},{"lat":54.7069,"lon":11.7767,"id":"31530","name":"FREJLEV","active":false},{"lat":54.6935,"lon":11.6663,"id":"31540","name":"HERRITSLEV","active":false},{"lat":54.7349,"lon":11.62,"id":"31540","name":"HEJREDE","active":false},{"lat":54.7372,"lon":11.6126,"id":"31540","name":"HEJREDE","active":false},{"lat":54.7369,"lon":11.6127,"id":"31540","name":"HEJREDE","active":false},{"lat":54.7433,"lon":11.6249,"id":"31540","name":"ETTEHAVE RODE","active":false},{"lat":54.7224,"lon":11.5973,"id":"31542","name":"GODSTED","active":false},{"lat":54.711,"lon":11.2483,"id":"31560","name":"KRAMNITSE","active":false},{"lat":54.7112,"lon":11.25,"id":"31560","name":"KRAMNITSE","active":false},{"lat":54.7112,"lon":11.2505,"id":"31560","name":"KRAMNITSE","active":false},{"lat":54.7111,"lon":11.2492,"id":"31560","name":"KRAMNITSE","active":false},{"lat":54.711,"lon":11.2492,"id":"31560","name":"KRAMNITSE","active":false},{"lat":54.6573,"lon":11.3515,"id":"31570","name":"Rødbyhavn","active":true},{"lat":54.6965,"lon":11.4491,"id":"31593","name":"HØJBYGÅRD","active":false},{"lat":54.6976,"lon":11.4465,"id":"31593","name":"MARIBO FLYVEPLADS","active":false},{"lat":54.6976,"lon":11.4465,"id":"31593","name":"LOLLAND FALSTER AIRPORT","active":false},{"lat":54.6268,"lon":11.4627,"id":"31595","name":"LYTTESHOLM","active":false},{"lat":54.6178,"lon":11.4714,"id":"31595","name":"BILLITSE MØLLE","active":false},{"lat":54.6445,"lon":11.5163,"id":"31602","name":"LUNDEHØJE","active":false},{"lat":54.6531,"lon":11.7355,"id":"31610","name":"NYSTED","active":false},{"lat":54.6655,"lon":11.7489,"id":"31610","name":"NYSTED","active":false},{"lat":54.6617,"lon":11.7351,"id":"31610","name":"NYSTED","active":false},{"lat":54.6607,"lon":11.8725,"id":"31613","name":"STAVREBY","active":false},{"lat":54.6238,"lon":11.91,"id":"31614","name":"SKELBY","active":false},{"lat":54.6236,"lon":11.9093,"id":"31614","name":"SKELBY","active":false},{"lat":54.6324,"lon":11.905,"id":"31614","name":"SKELBY","active":false},{"lat":54.5684,"lon":11.9512,"id":"31617","name":"FRISENFELT","active":false},{"lat":54.5722,"lon":11.9245,"id":"31617","name":"GEDSER HAVN","active":false},{"lat":54.5639,"lon":11.964,"id":"31620","name":"GEDSER FYR","active":false},{"lat":54.5638,"lon":11.9637,"id":"31620","name":"GEDSER FYR","active":false},{"lat":54.5634,"lon":11.9641,"id":"31622","name":"GEDSER FYR","active":false},{"lat":54.5688,"lon":11.9431,"id":"31622","name":"Gedser","active":true},{"lat":54.5601,"lon":11.9709,"id":"31625","name":"GEDSER ODDE","active":false},{"lat":54.5602,"lon":11.9709,"id":"31625","name":"GEDSER ODDE","active":false},{"lat":55.3215,"lon":15.1875,"id":"32010","name":"CHRISTIANSØ FYR","active":false},{"lat":55.3216,"lon":15.1874,"id":"32010","name":"CHRISTIANSØ FYR","active":false},{"lat":55.3206,"lon":15.187,"id":"32010","name":"CHRISTIANSØ FYR","active":false},{"lat":55.3217,"lon":15.1876,"id":"32010","name":"CHRISTIANSØ FYR","active":false},{"lat":55.1889,"lon":14.7108,"id":"32035","name":"HASLE","active":false},{"lat":55.223,"lon":14.7794,"id":"32045","name":"OLSKER","active":false},{"lat":55.2476,"lon":14.7848,"id":"32045","name":"OLSKER","active":false},{"lat":55.2454,"lon":14.7972,"id":"32045","name":"OLSKER","active":false},{"lat":55.1909,"lon":14.8846,"id":"32055","name":"RØ PLANTAGE","active":false},{"lat":55.1911,"lon":14.8846,"id":"32055","name":"RØ PLANTAGE","active":false},{"lat":55.2118,"lon":14.8911,"id":"32060","name":"RØ BY","active":false},{"lat":55.2347,"lon":14.8759,"id":"32060","name":"BÅDSTED","active":false},{"lat":55.1954,"lon":14.9372,"id":"32070","name":"LEHNSGÅRD","active":false},{"lat":55.2071,"lon":14.9692,"id":"32070","name":"GUDHJEM","active":false},{"lat":55.2042,"lon":14.965,"id":"32070","name":"GUDHJEM","active":false},{"lat":55.2047,"lon":14.9629,"id":"32070","name":"GUDHJEM","active":false},{"lat":55.206,"lon":14.9509,"id":"32070","name":"GUDHJEM","active":false},{"lat":55.2061,"lon":14.9518,"id":"32070","name":"GUDHJEM","active":false},{"lat":55.1763,"lon":14.81,"id":"32080","name":"KLEMENSKER","active":false},{"lat":55.1767,"lon":14.8114,"id":"32080","name":"KLEMENSKER","active":false},{"lat":55.1767,"lon":14.8115,"id":"32080","name":"KLEMENSKER","active":false},{"lat":55.1728,"lon":14.8109,"id":"32080","name":"KLEMENSKER","active":false},{"lat":55.1725,"lon":14.8573,"id":"32082","name":"KLEMENSKER Ø","active":false},{"lat":55.1125,"lon":14.7025,"id":"32095","name":"RØNNE","active":false},{"lat":55.1185,"lon":14.706,"id":"32095","name":"RØNNE N","active":false},{"lat":55.1346,"lon":14.723,"id":"32095","name":"BLYKOBBE","active":false},{"lat":55.1452,"lon":14.7188,"id":"32095","name":"SAHARA","active":false},{"lat":55.1181,"lon":14.7037,"id":"32095","name":"RØNNE N","active":false},{"lat":55.0931,"lon":14.8195,"id":"32105","name":"IMMINGGÅRD","active":false},{"lat":55.1164,"lon":14.8053,"id":"32110","name":"VESTERMARIE","active":false},{"lat":55.1091,"lon":14.8246,"id":"32110","name":"VESTERMARIE","active":false},{"lat":55.1073,"lon":14.8224,"id":"32110","name":"VESTERMARIE","active":false},{"lat":55.1059,"lon":14.8261,"id":"32110","name":"VESTERMARIE","active":false},{"lat":55.1069,"lon":14.8205,"id":"32110","name":"Vestermarie","active":false},{"lat":55.1447,"lon":14.9258,"id":"32156","name":"ØSTERLARS SV","active":false},{"lat":55.1273,"lon":14.9335,"id":"32160","name":"BASTEMOSEHUS","active":false},{"lat":55.1272,"lon":14.9338,"id":"32160","name":"BASTEMOSEHUS","active":false},{"lat":55.1635,"lon":14.97,"id":"32175","name":"Østerlars","active":true},{"lat":55.1365,"lon":14.9978,"id":"32180","name":"ØSTERMARIE","active":false},{"lat":55.1411,"lon":15.0143,"id":"32180","name":"ØSTERMARIE","active":false},{"lat":55.1434,"lon":15.0149,"id":"32180","name":"ØSTERMARIE","active":false},{"lat":55.1479,"lon":15.0211,"id":"32180","name":"ØSTERMARIE","active":false},{"lat":55.1279,"lon":15.0255,"id":"32182","name":"ØSTERMARIE","active":false},{"lat":55.1345,"lon":15.1115,"id":"32190","name":"BRÆNDESGÅRD","active":false},{"lat":55.1315,"lon":15.1521,"id":"32200","name":"SVANEKE FYR","active":false},{"lat":55.1362,"lon":15.1341,"id":"32200","name":"SVANEKE","active":false},{"lat":55.1409,"lon":15.1297,"id":"32200","name":"SVANEKE","active":false},{"lat":55.1317,"lon":15.1516,"id":"32200","name":"SVANEKE","active":false},{"lat":55.0628,"lon":15.0838,"id":"32210","name":"ELISEGÅRD","active":false},{"lat":55.0642,"lon":15.1039,"id":"32210","name":"SLAMREHUSE","active":false},{"lat":55.0908,"lon":15.0566,"id":"32220","name":"POVLSKER PLANTAGE","active":false},{"lat":55.0933,"lon":15.065,"id":"32220","name":"POVLSKER PLANTAGE","active":false},{"lat":55.0721,"lon":14.9195,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0689,"lon":14.9266,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.068,"lon":14.9267,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0681,"lon":14.9223,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0716,"lon":14.9183,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0699,"lon":14.9251,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0753,"lon":14.92,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0734,"lon":14.9214,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.075,"lon":14.906,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0713,"lon":14.9043,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0716,"lon":14.9045,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0742,"lon":14.9287,"id":"32240","name":"ÅKIRKEBY","active":false},{"lat":55.0248,"lon":14.9406,"id":"32260","name":"ESKILDSGÅRD","active":false},{"lat":55.0252,"lon":14.9399,"id":"32260","name":"ESKILDSGÅRD","active":false},{"lat":55.0254,"lon":14.9396,"id":"32260","name":"ESKILDSGÅRD","active":false},{"lat":55.025,"lon":14.9761,"id":"32270","name":"PEDERSKER","active":false},{"lat":55.0236,"lon":14.9798,"id":"32270","name":"PEDERSKER","active":false},{"lat":55.0242,"lon":14.9912,"id":"32270","name":"PEDERSKER","active":false},{"lat":55.0302,"lon":14.9909,"id":"32270","name":"PEDERSKER","active":false},{"lat":55.0273,"lon":14.992,"id":"32270","name":"PEDERSKER","active":false},{"lat":55.0325,"lon":14.9925,"id":"32270","name":"PEDERSKER","active":false},{"lat":55.0307,"lon":14.993,"id":"32270","name":"PEDERSKER","active":false},{"lat":55.028,"lon":14.9819,"id":"32280","name":"PEDERSKER CENTRSKOLE","active":false},{"lat":55.0295,"lon":14.9855,"id":"32280","name":"PEDERSKER CENTRSKOLE","active":false},{"lat":55.0097,"lon":15.0109,"id":"32280","name":"RISPEBJERG","active":false},{"lat":55.0095,"lon":15.0108,"id":"32280","name":"RISPEBJERG","active":false},{"lat":55.0089,"lon":15.0155,"id":"32280","name":"RISPEBJERG","active":false},{"lat":55.0107,"lon":15.0394,"id":"32280","name":"POULSKER","active":false},{"lat":55.0053,"lon":15.0705,"id":"32299","name":"DUEODDE","active":false}]};
// DMI's parameter-by-station availability table, checked 29.12.2026:
// https://www.dmi.dk/friedata/dokumentation/data/met-obs-data-stations-historical-availability
// Station IDs with wind_speed, wind_speed_past1h, wind_gust_always_past1h
// or wind_max_per10min_past1h. This is station-level, not a guarantee of
// wind coverage at every historic position or time. No oceanObs wind source
// is used by Grace. Keep the documented snapshot available offline.
const portWindStationIds=new Set('04202 04203 04205 04208 04211 04213 04214 04219 04220 04221 04224 04228 04231 04234 04241 04242 04250 04253 04254 04260 04266 04270 04271 04272 04273 04285 04301 04312 04313 04320 04330 04339 04341 04351 04360 04361 04373 04382 04390 04416 05005 05009 05015 05081 05269 06007 06008 06009 06011 06012 06013 06014 06018 06019 06021 06023 06029 06030 06031 06032 06033 06034 06038 06039 06041 06042 06043 06044 06048 06049 06052 06055 06056 06058 06060 06062 06063 06065 06066 06068 06069 06070 06071 06072 06073 06074 06079 06080 06081 06082 06088 06089 06093 06096 06102 06104 06108 06109 06110 06111 06116 06118 06119 06120 06123 06124 06126 06132 06134 06135 06136 06138 06139 06141 06142 06143 06147 06149 06150 06151 06153 06154 06156 06159 06160 06165 06168 06169 06170 06174 06179 06180 06181 06183 06184 06186 06187 06188 06190 06191 06193 06197 20012 20105 20155 20501 21075 21108 23155 24025 24427 25192 26471 26485 29271 30383 30421 31215 31378 32082 32299'.split(' '));
const portStationCatalog=new Map();
let portStationsVisible=false,portStationsPending=false,portStationsFailed=[],portStationGroups=new Map(),portStationPins=[],portStationSelected='',portPlaceFilter='';

$('port-stations-toggle').addEventListener('click',()=>{
 if(portStationsVisible){$('port-filter').value=portPlaceFilter;applyPortFilter();return;}
 portPlaceFilter=$('port-filter').value==='dmi'?'':$('port-filter').value;
 $('port-filter').value='dmi';applyPortFilter();
});
$('port-stations-retry').addEventListener('click',()=>void loadPortStations());
$('port-stations-history').addEventListener('change',()=>renderPortStationControls(true));
$('port-stations-wind').addEventListener('change',()=>renderPortStationControls(true));
let portStationListLimit=80;

let shownPorts=[];

$('port-return').addEventListener('click',()=>returnFromRegistry());
$('port-use-existing').addEventListener('click',()=>{const p=GracePorts.allRecords().find(p=>String(p.id)===portSelected&&!p.deleted);if(p)returnFromRegistry(p);});

$('port-new').addEventListener('click',()=>{if($('port-filter').value==='dmi'){$('port-filter').value='';applyPortFilter();}selectRegistryPort(null);stage4ShowPortEditor();});
const applyPortFilter=()=>{
 portStationListLimit=80;portRecordsLimit=40;
 if($('port-filter').value==='dmi'){
  if(!portStationsVisible){portStationsVisible=true;portStationSelected=null;renderPortStationControls(true);void loadPortStations();}
  else {fitStationMap();renderPorts();}
  return;
 }
 portPlaceFilter=$('port-filter').value;
 if(portStationsVisible){portStationsVisible=false;renderPortStationControls();}
 const list=portFiltered();fitPortMap(list);renderPorts(list);
};
$('port-search').addEventListener('input',()=>{applyPortFilter();if($('port-search').value.trim())stage4PortPane('list');});$('port-filter').addEventListener('change',applyPortFilter);$('port-region').addEventListener('change',applyPortFilter);$('port-type-filter').addEventListener('change',applyPortFilter);
$('restore-recent').addEventListener('click',async ()=>{hiddenRecentDestinations=[];await persist();renderPorts();renderRecents();});
$('port-cancel').addEventListener('click',()=>{selectRegistryPort(null);if(pendingPortField)returnFromRegistry();else{fitPortMap(portFiltered());renderPorts();}});
$('port-edit-form').addEventListener('input',markPortEdited);$('port-edit-type').addEventListener('change',markPortEdited);
$('port-edit-form').addEventListener('submit',async e=>{
 e.preventDefault();portError('');
 try{
  const latText=$('port-edit-lat').value.trim(),lonText=$('port-edit-lon').value.trim(),name=$('port-edit-name').value.trim();
  if(!name)throw Error('Indtast et stednavn.');
  const coordinateInputs=$('port-dmm-fields').hidden?registryDecimalFields:registryCoordinateFields;
  const attempted=coordinateInputs.some(({input})=>input.value.trim());
  if(attempted&&(!latText||!lonText))throw Error('Udfyld begge koordinater, eller ryd koordinatfelterne.');
  if(!attempted&&portSelected&&!portSelected.startsWith('custom-'))throw Error('Udfyld begge koordinater for havnen i grundregistret.');
  const p={id:portSelected??('custom-'+id()),name,area:$('port-edit-area').value,aliases:$('port-edit-aliases').value.split(';').map(a=>a.trim()).filter(Boolean),lat:latText?Number(latText.replace(',','.')):null,lon:lonText?Number(lonText.replace(',','.')):null,deleted:false};
  const old=GracePorts.getChanges().find(c=>c.id===p.id),current=GracePorts.allRecords().find(c=>String(c.id)===p.id),picked=$('port-edit-type').value;if(old?.placeType!==undefined||picked!==(current?.placeType??'unknown'))p.placeType=picked;
  const saved=await commitPortChanges([...GracePorts.getChanges().filter(c=>c.id!==p.id),p],p.id);
  $('port-save').disabled=saved;
  if(saved){
   const status=$('port-saved');status.hidden=false;status.textContent=p.name+' er gemt.';
  }
 }catch(e){portError(e.message||'Havnen kunne ikke gemmes.');}
});
$('port-hide').addEventListener('click',async ()=>{
 const p=GracePorts.allRecords().find(p=>String(p.id)===portSelected);if(!p||!confirm('Skjul '+p.name+' fra stedregistret? Tidligere sejladser bevares.'))return;
 const c={id:String(p.id),name:p.name,area:p.area,aliases:p.aliases,lat:p.lat,lon:p.lon,deleted:true,...(GracePorts.getChanges().find(x=>x.id===String(p.id))?.placeType!==undefined?{placeType:p.placeType}:{})};
 try{await commitPortChanges([...GracePorts.getChanges().filter(x=>x.id!==c.id),c],c.id);}catch(e){portError(e.message);}
});
$('port-delete').addEventListener('click',async ()=>{
 const place=GracePorts.allRecords().find(record=>String(record.id)===portSelected);
 if(!canDeletePort(place)){portError('Stedet kan kun slettes, når det ikke bruges i en registrering.');return;}
 if(!confirm('Slet '+place.name+' fra Havne og steder?'))return;
 await commitPortChanges(GracePorts.getChanges().filter(change=>change.id!==place.id),null);
});
$('port-restore').addEventListener('click',async ()=>{
 const p=GracePorts.allRecords().find(p=>String(p.id)===portSelected);if(!p)return;
 if(!confirm(p.deleted&&String(p.id).startsWith('custom-')?'Vis '+p.name+' igen?':'Gendan de oprindelige oplysninger om '+p.name+'?'))return;
 try{
  let next=GracePorts.getChanges().filter(x=>x.id!==String(p.id));
  if(String(p.id).startsWith('custom-')){const old=GracePorts.getChanges().find(c=>c.id===String(p.id));if(!old?.deleted)return;next.push({...old,deleted:false});}
  await commitPortChanges(next,String(p.id));
 }catch(e){portError(e.message);}
});
$('port-zoom-in').addEventListener('click',()=>{const p=$('port-filter').value==='dmi'?portStationGroups.get(portStationSelected):GracePorts.allRecords().find(p=>String(p.id)===portSelected);if(Number.isFinite(p?.lat)){portView.lat=p.lat;portView.lon=p.lon;}portView.zoom=Math.min(detailedPortMap?256:16,portView.zoom*1.6);drawPortMap();});
$('port-zoom-out').addEventListener('click',()=>{portView.zoom=Math.max(1,portView.zoom/1.6);if(portView.zoom===1)portView={lat:55.8,lon:11.85,zoom:1};drawPortMap();});
$('port-map-reset').addEventListener('click',()=>{portView={lat:55.8,lon:11.85,zoom:1};drawPortMap();});
$('port-map-position').addEventListener('click',()=>refreshPortGps(true));
$('port-map-create-position').addEventListener('click',()=>{
 const fix=portGpsFresh();
 if(!fix){refreshPortGps(true);return;}
 let pos;try{pos=GraceLog.cleanHarbourPosition({lat:fix.lat,lon:fix.lon});}
 catch(e){toast(e.message,true);return;}
 if(!$('port-editor').hidden&&!$('port-save').disabled&&!confirm('Du har ikke-gemte ændringer til et sted. Vil du oprette et nyt sted i stedet?'))return;
 $('port-search').value='';$('port-region').value='';$('port-filter').value='';$('port-type-filter').value='';applyPortFilter();
 selectRegistryPort(null);setRegistryCoordinates(pos);markPortEdited();
 portView.lat=pos.lat;portView.lon=pos.lon;portGpsOfferCreate=false;
 $('port-map-status').textContent='GPS-position valgt. Indtast et stednavn og tryk Gem sted.';
 stage4ShowPortEditor();drawPortMap();
});
document.addEventListener('visibilitychange',()=>{if(view==='ports'){if(document.hidden)stopPortGps();else refreshPortGps();}});
window.addEventListener('pagehide',stopPortGps);
window.addEventListener('pageshow',event=>{if(event.persisted&&view==='ports')refreshPortGps();});
$('port-map-layer').addEventListener('click',()=>{
 detailedPortMap=!detailedPortMap;
 $('port-map-layer').setAttribute('aria-pressed',String(detailedPortMap));
 $('port-map-layer').textContent=detailedPortMap?'Vis offlinekort':'Detaljekort';
 $('port-map-attribution').hidden=!detailedPortMap;
 const place=GracePorts.allRecords().find(p=>String(p.id)===portSelected);
 if(detailedPortMap&&Number.isFinite(place?.lat))portView={lat:place.lat,lon:place.lon,zoom:Math.max(16,portView.zoom)};
 drawPortMap();
});
window.addEventListener('online',()=>{if(view==='ports'&&detailedPortMap)drawPortMap();});
window.addEventListener('offline',()=>{if(view==='ports'&&detailedPortMap)drawPortMap();});
$('port-map-pick').addEventListener('click',()=>{if($('port-filter').value==='dmi'){$('port-filter').value='';applyPortFilter();}portPicking=!portPicking;$('port-map-pick').setAttribute('aria-pressed',String(portPicking));$('port-map-status').textContent=portPicking?'Klik på kortet for at indsætte koordinater; tryk derefter \'Gem sted\'.':'Vælg et sted på listen eller klik på dens position. Oversigtskort – ikke til navigation.';});
const portCanvas=$('port-map'),portDialog=$('port-map-dialog'),portTouches=new Map();
let portGesture=null,portGestureUsed=false,portMapFrame=0;

$('port-map-expand').addEventListener('click',()=>{
 portDialog.append($('port-map-panel'));$('port-map-panel').append($('port-station-controls'));portDialog.showModal();queuePortMap();
});
$('port-map-close').addEventListener('click',()=>portDialog.close());
portDialog.addEventListener('close',()=>{
 $('port-map-home').append($('port-map-panel'));$('port-station-home').append($('port-station-controls'));portTouches.clear();portGesture=null;
 if(view==='ports'&&$('port-editor').hidden)$('port-map-expand').focus();queuePortMap();
});
window.addEventListener('resize',()=>{if(view==='ports')queuePortMap();});
if(typeof ResizeObserver==='function')new ResizeObserver(()=>{if(view==='ports'&&portCanvas.clientWidth)queuePortMap();}).observe(portCanvas);
new MutationObserver(()=>{if(view==='ports')queuePortMap();}).observe(document.documentElement,{attributes:true,attributeFilter:['data-display']});

portCanvas.addEventListener('pointerdown',event=>{
 if(event.pointerType!=='touch'){portGestureUsed=false;return;}
 if(!portTouches.size)portGestureUsed=false;
 portTouches.set(event.pointerId,portCanvasPoint(event.clientX,event.clientY));portCanvas.setPointerCapture(event.pointerId);
 portGesture=portTouchPair();if(portTouches.size>=2)portGestureUsed=true;
});
portCanvas.addEventListener('pointermove',event=>{
 if(!portTouches.has(event.pointerId))return;
 portTouches.set(event.pointerId,portCanvasPoint(event.clientX,event.clientY));
 const next=portTouchPair();
 if(portGesture&&next){
  portView=movePortView(portCanvas,portView,portGesture,next,detailedPortMap?256:16);
  queuePortMap();
 }
 portGesture=next;
});

for(const type of ['pointerup','pointercancel','lostpointercapture'])portCanvas.addEventListener(type,releasePortTouch);
portCanvas.addEventListener('click',e=>{
 if(portGestureUsed)return;
 const canvas=portCanvas,{x:px,y:py}=portCanvasPoint(e.clientX,e.clientY);
 if(portPicking){const proj=portProjection(canvas),pos={lat:Number(proj.lat(py).toFixed(5)),lon:Number(proj.lon(px).toFixed(5))};try{GraceLog.cleanHarbourPosition(pos);setRegistryCoordinates(pos);markPortEdited();portPicking=false;$('port-map-pick').setAttribute('aria-pressed','false');$('port-map-status').textContent='Position valgt. Kontrollér koordinaterne og tryk \'Gem sted\'.';portError('');stage4ShowPortEditor();queuePortMap();}catch(e){if(portDialog.open)portDialog.close();portError(e.message);}return;}
 let near=null,station=null,dist=13;
 for(const a of portPins){const d=Math.hypot(a.x-px,a.y-py);if(d<dist){near=a.p;dist=d;}}
 for(const pin of portStationPins){
  const d=Math.hypot(pin.x-px,pin.y-py);
  if(d<=dist&&d<=8*canvas.width/Math.max(1,canvas.clientWidth)){station=pin.key;dist=d;}
 }
 if(station)showPortStation(station);else if(near)selectRegistryPort(near);
});
for(const f of ['name','lat','lon'])$('port-edit-'+f).addEventListener('input',()=>drawPortMap());
$('safety-print').addEventListener('click',()=>{renderSafetyCrew();const fix=manualSafetyFix??freshDevicePosition(GPS_FRESH_MS);if(!fix||Date.now()-fix.timestamp>GPS_FRESH_MS)clearSafetyPosition('Ingen bekræftet aktuel position. Brug bådens GPS.');window.print();});

function renderLatestFuel(){
 const cal=configuredFuelCalibration(fuelLedger());
 $('fuel-calibration-rate').textContent=cal.rate.toLocaleString('da-DK',{minimumFractionDigits:2,maximumFractionDigits:2})+' l/t';
 const description=$('fuel-calibration-description');
 const skipped=cal.skipped?' · '+cal.skipped+' afvist'+(cal.skipped===1?' interval':'e intervaller'):'';
 description.textContent=cal.periods>1?'Vægtet gennemsnit: '+fixed1(cal.litres)+' l / '+fixed1(cal.hours)+' t ≈ '+fmt(cal.rate,2)+' l/t'+skipped:cal.periods===1?'':('Foreløbig sats: '+fmt(cal.rate,2)+' l/t. Afventer '+(cal.anchor?'næste fulde målepunkt.':'første fulde målepunkt.')+skipped);
 description.hidden=!description.textContent;
 $('fuel-audit-summary').textContent='Kontrol af '+entries.length+' '+(entries.length===1?'sejlads':'sejladser');
 const list=$('fuel-audit-intervals');list.replaceChildren();
 for(const interval of cal.intervals){const row=el('div','fuel-audit-row'+(interval.valid?'':' warn'));row.append(el('strong','',dformat(interval.from)+' → '+dformat(interval.to)),el('span','',interval.valid?fixed1(interval.litres)+' l / '+fixed1(interval.hours)+' t ≈ '+fmt(interval.rate,2)+' l/t':interval.reason));list.append(row);}
 if(cal.anchor){const open=el('div','fuel-audit-row'+(cal.anchor.problem?' warn':''));open.append(el('strong','','Åbent interval · '+dtformat(cal.anchor.date)),el('span','',(Number.isFinite(cal.anchor.meter)?'Motortæller: '+fmt(cal.anchor.meter,4)+' t · Tanket: '+fixed1(cal.openLitres)+' l':'Motortæller mangler ved målepunktet.')+(cal.anchor.problem?' '+cal.anchor.problem:'')));list.append(open);}
 const warnings=GraceLog.tripQuality(entries),quality=$('fuel-audit-quality');quality.replaceChildren();
 if(warnings.length){for(const w of warnings){const e=entries.find(x=>x.id===w.id);if(!e)continue;const row=el('div','fuel-audit-row warn');row.append(el('strong','',dtformat(e.depart)+' · '+e.to),el('span','',w.reason));const b=el('button','button compact','Redigér sejlads');b.type='button';b.addEventListener('click',()=>openForm(e));row.append(b);quality.append(row);}}
 else quality.append(el('p','small','Ingen tids- eller motortællerkonflikter.'));
 const fullCandidate=GraceLog.chronological(entries).find(e=>!e.fuelStartFull&&!(e.fuelEndFull&&e.fuelFillTiming==='before')&&e.fuelStartMode==='manual'&&Number.isFinite(e.fuelStart)&&e.fuelStart===e.fuelCapacity);
 if(fullCandidate&&!cal.periods){const row=el('div','fuel-audit-row');row.append(el('span','','Muligt tidligere fuldt målepunkt: '+dtformat(fullCandidate.depart)+' · '+fullCandidate.to+'. Bekræft kun, hvis tanken faktisk var fuld.'));const b=el('button','button compact','Kontrollér første fulde tank');b.type='button';b.addEventListener('click',()=>openForm(fullCandidate));row.append(b);quality.append(row);}

 const c=GraceLog.fuelCarry(fuelLedger()),lastSaved=c.previous,latest=Number.isFinite(c.value)?lastSaved:c.lastKnown;
 $('latest-fuel-panel').hidden=!latest;
 if(!latest){$('latest-fuel-kind').textContent='Ingen beregnelig tankbeholdning';$('latest-fuel-date').textContent='';$('latest-fuel-context').hidden=true;$('latest-fuel-warning').hidden=true;return;}
 const reconstructed=Number.isFinite(c.value)&&c.through>0,remaining=reconstructed?c.value:latest.fuelRemaining;
 const percent=reconstructed?(Number.isFinite(latest.fuelCapacity)&&latest.fuelCapacity>0?remaining/latest.fuelCapacity*100:null):latest.fuelPercent;
 const meter=$('latest-fuel-meter');
 meter.hidden=!Number.isFinite(percent);
 if(!meter.hidden)meter.replaceChildren(instrumentMeter(percent,100,'100 %','Senest beregnede tankbeholdning i procent'));
 $('latest-fuel-date').textContent=dformat(latest.depart)+' · '+latest.to;
 const tankWarning=warnings.some(w=>w.id===latest.id&&w.kind!=='open'),stale=lastSaved?.id!==latest.id&&!reconstructed;
 $('latest-fuel-kind').textContent=unit1(remaining,'l')+' · '+(latest.fuelEndFull&&latest.fuelFillTiming!=='before'&&!reconstructed?'Registreret fuld tank':'Beregnet skøn');
 const hours=Number.isFinite(remaining)&&remaining>=0&&Number.isFinite(cal.rate)&&cal.rate>0?remaining/cal.rate:null;
 $('latest-fuel').textContent=(Number.isFinite(percent)?unit(percent,'%',0):'Ukendt %')+' · '+(Number.isFinite(hours)?fixed1(hours)+' timers motorsejlads tilbage':'ukendt resterende motortid');
 const context=$('latest-fuel-context');
 const messages=[reconstructed?'Beregnet gennem '+c.through+' '+(c.through===1?'sejlads':'sejladser'):'',!latest.arrive?'Turen er ikke afsluttet.':'',stale?(missingFuelReason(c.blocked??lastSaved??{})||'Nyere registrering uden beregnelig restmængde.') :'',tankWarning?'Kontrollér tids- eller motortællerkonflikt.':''].filter(Boolean);
 context.textContent=messages.join(' · ');context.hidden=!messages.length;
 const alert=$('latest-fuel-warning');alert.hidden=!(stale||tankWarning);alert.textContent=stale?' · Ikke opdateret':tankWarning?' · Kontrollér':'';
 $('latest-fuel').title=$('latest-fuel-date').textContent+' · '+$('latest-fuel-kind').textContent+(messages.length?' · '+messages.join(' · '):'');
}
function renderAll(){applyKpiSettings();refreshYears();renderLog();if($('trip-dialog').open||$('quick-wind-dialog').open||$('cockpit-entry-dialog').open&&cockpitEntryMode==='point')renderRecents();if(view==='sailing'){if(activeQuickTrip())renderCockpit();else navigate('log');}if(view==='safety')renderSafetyCrew();if(view==='analysis')renderWeatherAnalysis();if(view==='stats')renderStats();if(view==='notes')renderNotes();renderRoster();renderData();renderLatestFuel();if(storageOk){$('save-status').hidden=true;$('save-status').textContent='';}}
const sidebarToggle=$('sidebar-toggle'),sidebarMobile=window.matchMedia('(max-width:760px)');
const appShell=$('app-shell'),sidebarPreviewInput=$('sidebar-preview-seconds');
const sidebarPreviewKey='grace-companion-sidebar-preview-seconds',sidebarTransitionMs=650;
const sidebarIdleInput=$('sidebar-idle-seconds'),sidebarIdleKey='grace-companion-sidebar-idle-seconds';
let sidebarIdleSeconds=30,sidebarIdleTimer=0,lastSidebarActivity=Date.now();
function validSidebarIdleSeconds(n){return Number.isInteger(n)&&n>=0&&n<=3600;}
try{
 const stored=localStorage.getItem(sidebarIdleKey);
 if(stored!==null&&stored.trim()!==''&&validSidebarIdleSeconds(Number(stored)))sidebarIdleSeconds=Number(stored);
}catch{}
sidebarIdleInput.value=String(sidebarIdleSeconds);
function clearSidebarIdle(){window.clearTimeout(sidebarIdleTimer);sidebarIdleTimer=0;}
function canOpenIdleSidebar(){return sidebarIdleSeconds>0&&appShell.classList.contains('is-sidebar-collapsed')&&!document.hidden&&!document.querySelector('dialog[open]');}
function scheduleSidebarIdle(){
 clearSidebarIdle();
 if(!canOpenIdleSidebar())return;
 sidebarIdleTimer=window.setTimeout(()=>{
  sidebarIdleTimer=0;
  if(!canOpenIdleSidebar())return;
  if(Date.now()-lastSidebarActivity<sidebarIdleSeconds*1000){scheduleSidebarIdle();return;}
  setSidebarCollapsed(false);queueAnnualRange();
 },Math.max(0,sidebarIdleSeconds*1000-(Date.now()-lastSidebarActivity)));
}
function markSidebarActivity(){
 lastSidebarActivity=Date.now();
 if(!sidebarIdleTimer)scheduleSidebarIdle();
}
for(const event of ['pointerdown','pointermove','keydown','input','wheel','touchstart','touchmove','scroll','click']){
 document.addEventListener(event,markSidebarActivity,{capture:true,passive:true});
}
document.addEventListener('close',()=>{clearSidebarIdle();markSidebarActivity();},true);
document.addEventListener('visibilitychange',()=>{clearSidebarIdle();markSidebarActivity();});
let sidebarPreviewTimer=0,sidebarPreviewSeconds=Number(sidebarPreviewInput.value);
try{
 const stored=localStorage.getItem(sidebarPreviewKey);
 if(stored!==null){
  sidebarPreviewInput.value=stored;
  if(sidebarPreviewInput.value!==''&&sidebarPreviewInput.checkValidity())sidebarPreviewSeconds=sidebarPreviewInput.valueAsNumber;
 }
}catch{}
sidebarPreviewInput.value=String(sidebarPreviewSeconds);
function stopSidebarPreview(){
 window.clearTimeout(sidebarPreviewTimer);
 appShell.classList.remove('is-sidebar-preview-open','is-sidebar-previewing');
}
function previewCollapsedSidebar(){
 window.clearTimeout(sidebarPreviewTimer);
 appShell.classList.add('is-sidebar-previewing','is-sidebar-preview-open');
 sidebarPreviewTimer=window.setTimeout(()=>{
  appShell.classList.remove('is-sidebar-preview-open');
  sidebarPreviewTimer=window.setTimeout(stopSidebarPreview,sidebarTransitionMs);
 },sidebarTransitionMs+sidebarPreviewSeconds*1000);
}
sidebarMobile.addEventListener('change',stopSidebarPreview);
appShell.addEventListener('transitionend',event=>{
 if(event.target===appShell&&event.propertyName==='grid-template-columns')queueAnnualRange();
});
function setSidebarCollapsed(collapsed){
 if(!collapsed)stopSidebarPreview();
 appShell.classList.toggle('is-sidebar-collapsed',collapsed);
 sidebarToggle.setAttribute('aria-expanded',String(!collapsed));
 const label=collapsed?'Vis hovedmenuen':'Klap menuen sammen';
 sidebarToggle.setAttribute('aria-label',label);
 sidebarToggle.title=label;
 $('sidebar-toggle-symbol').textContent=collapsed?'»':'«';
 for(const button of $('app-navigation').querySelectorAll('[data-view]')){
  if(collapsed)button.title=button.querySelector('.nav-label').textContent.trim();
  else button.removeAttribute('title');
 }
 if(collapsed&&sidebarMobile.matches&&$('app-navigation').contains(document.activeElement)){
  sidebarToggle.focus({preventScroll:true});
 }
 clearSidebarIdle();
 if(collapsed)markSidebarActivity();
}
sidebarToggle.addEventListener('click',()=>{
 const collapse=sidebarToggle.getAttribute('aria-expanded')==='true';
 setSidebarCollapsed(collapse);
 if(!collapse&&sidebarMobile.matches)window.scrollTo({top:0,left:0,behavior:'instant'});
});
appShell.querySelector('aside').addEventListener('click',event=>{
 if(appShell.classList.contains('is-sidebar-collapsed')&&!event.target.closest('button,a,input,select,textarea,label,summary')){
  setSidebarCollapsed(false);queueAnnualRange();
 }
});
let mainActivityCollapseFrame=0;
appShell.querySelector('aside').addEventListener('pointerdown',()=>{if(mainActivityCollapseFrame){cancelAnimationFrame(mainActivityCollapseFrame);mainActivityCollapseFrame=0;}},{capture:true,passive:true});
function collapseSidebarOnMainActivity(event){
 // Do not resize a control while the user is dragging it or before a touch has become a click.
 if(event.type==='pointermove'&&(event.buttons||event.pointerType==='touch'))return;
 if(appShell.classList.contains('is-sidebar-collapsed')&&!appShell.classList.contains('is-sidebar-previewing'))return;
 if(mainActivityCollapseFrame)return;
 mainActivityCollapseFrame=requestAnimationFrame(()=>{
  mainActivityCollapseFrame=0;
  if(appShell.classList.contains('is-sidebar-previewing'))stopSidebarPreview();
  if(!appShell.classList.contains('is-sidebar-collapsed'))setSidebarCollapsed(true);
  queueAnnualRange();
 });
}
for(const type of ['pointermove','click','keydown','input','wheel','touchmove','scroll']){
 appShell.querySelector('main').addEventListener(type,collapseSidebarOnMainActivity,{capture:true,passive:true});
}
// The emergency buttons jump within the same app view, not to another page.
const safetyFragmentIds=new Set(['#safety-mayday','#safety-panpan','#safety-assist']);
function clearSafetyFragment(){
 if(safetyFragmentIds.has(location.hash))history.replaceState(history.state,'',location.pathname+location.search);
}
for(const link of document.querySelectorAll('.safety-choices a[href^="#"]')){
 link.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const fragment=link.getAttribute('href');
  if(!safetyFragmentIds.has(fragment))return;
  const target=$(fragment.slice(1));if(!target)return;
  event.preventDefault();clearSafetyFragment();target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'instant'});
 });
}
function navigate(next,{fromMenu=false,after=null}={}){
 if(view==='help'&&next!=='help'&&settingsDraftDirty()){promptSettingsNavigation(next,{fromMenu,after});return false;}
 const previousView=view;
 if(pendingPortField&&next!=='ports'){returnFromRegistry();return;}
 if(next==='sailing'&&!activeQuickTrip())next='log';if(next!=='ports'&&previousView==='ports')stopPortGps();if(next!=='safety')clearSafetyFragment();$('cockpit-more').open=false;view=next;for(const k of ['sailing','log','analysis','stats','notes','crew','data','ports','calendar','boat','trim','safety','help'])$('view-'+k).hidden=k!==next;
 document.querySelectorAll('nav [data-view]').forEach(n=>{if(n.dataset.view===next)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current');});
 if(next==='sailing')$('mobile-sailing-nav').setAttribute('aria-current','page');else $('mobile-sailing-nav').removeAttribute('aria-current');
 if(next==='help'&&previousView!=='help'){selectAboutSection('about-menu-settings');for(const group of document.querySelectorAll('#about-menu-settings details'))group.open=false;resetSettingsDraft();}if(next==='log')renderLog();if(next==='sailing'){renderCockpit();if(previousView!=='sailing')resumeCockpitWeather();}if(next==='analysis')renderWeatherAnalysis();if(next==='stats')renderStats();if(next==='notes')renderNotes();if(next==='crew')renderRoster();if(next==='data')renderData();if(next==='ports'){renderPorts();if(previousView!=='ports')refreshPortGps();}if(next==='calendar'){window.GraceSejlerkalender?.show();window.scrollTo?.({top:0,behavior:'auto'});}if(next==='boat'){renderBoatSpecs();renderMaintenance();}if(next==='safety'){renderSafetyCrew();locateSafety();}
 if(fromMenu||next==='trim')setSidebarCollapsed(true);
 if(fromMenu)window.scrollTo({top:0,left:0,behavior:'instant'});
 after?.();void autoNightTick({requestPosition:false});return true;
}
const form=$('trip-form');
const tripFoldIds=['trip-route-section','trip-waypoint-section','trip-motor-section','trip-fuel-section','trip-weather-section','trip-notes-section'];
function setTripSectionFold(section,folded){
 section.dataset.tripFolded=String(folded);
 section.querySelector('.trip-fold-heading')?.setAttribute('aria-expanded',String(!folded));
}
function setTripSectionFolding(enabled){
 const route=$('trip-route-section'),waypoints=$('trip-waypoint-section');
 form.dataset.foldSections=String(enabled);
 if(enabled){route.after(waypoints);waypoints.classList.add('form-section');}
 else{route.append(waypoints);waypoints.classList.remove('form-section');}
 for(const id of tripFoldIds){
  const section=$(id),heading=id==='trip-waypoint-section'?section.querySelector('.panel-top h4'):section.querySelector(':scope > h3');
  if(!heading)continue;
  const title=heading.querySelector('.trip-fold-heading .trip-fold-title')?.textContent||heading.textContent;
  if(enabled){
   const button=el('button','trip-fold-heading');button.type='button';button.append(el('span','trip-fold-title',title),bilingualElement('span','trip-edit-cue','Redigér','Edit'));
   button.addEventListener('click',()=>setTripSectionFold(section,section.dataset.tripFolded!=='true'));
   heading.replaceChildren(button);setTripSectionFold(section,true);
  }else{
   heading.textContent=title;delete section.dataset.tripFolded;
  }
 }
}
function revealFoldedTripSection(field){
 const section=field?.closest?.('[data-trip-folded]');
 if(form.dataset.foldSections==='true'&&section)setTripSectionFold(section,false);
 for(let parent=field?.parentElement;parent&&parent!==form;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
}
form.addEventListener('invalid',event=>revealFoldedTripSection(event.target),true);
const dmiStates={
 dep:{prefix:'dmi',reading:null,timer:null,controller:null,generation:0,key:'',positionPort:''},
 arr:{prefix:'dmi-arr',reading:null,timer:null,controller:null,generation:0,key:'',positionPort:''}
};
const dmiEl=(state,part)=>$(state.prefix+'-'+part);
for(const state of Object.values(dmiStates)){state.stationChoice='';state.stations=[];}
const historyState={choice:'',reading:null,key:'',controller:null,timer:null,generation:0,session:0,attempted:''};
const waveStates={dep:{key:'',reading:null,timer:null,controller:null,gen:0,status:'',attempted:false},arr:{key:'',reading:null,timer:null,controller:null,gen:0,status:'',attempted:false}};
const waveState=state=>state===dmiStates.dep?waveStates.dep:waveStates.arr;
const lookupBusy=s=>s.timer!==null||!!s.controller;
function tripWeatherProgress(){
 const jobs=[];
 const add=(name,state,expected,complete,wait=false)=>{
  const busy=lookupBusy(state)||wait;
  if(busy||expected)jobs.push({name,busy,complete:!busy&&complete});
 };
 for(const [key,label] of [['dep','afgang'],['arr','ankomst']]){
  const d=dmiStates[key],w=waveStates[key],valid=!!dmiPort(d)&&GraceLog.localDateValid(dmiDate(d));
  add('DMI '+label,d,valid&&dmiEl(d,'auto').checked,completeDmiEndpoint(d.reading));
  add('Bølger '+label,w,valid&&$('auto-sea').checked,!!w.reading);
 }
 const depart=$('depart').value,arrive=$('arrive').value,bounds=GraceLog.windHistoryBounds(depart,arrive),historyExpected=!!bounds&&GraceLog.danishUtc(arrive)<=Date.now()&&$('history-auto').checked;
 const historyWaiting=historyExpected&&!historyState.reading&&lookupBusy(dmiStates.dep);
 const fullHistory=!!bounds&&!!historyState.reading&&completeDmiHistory({depart,arrive,windHistory:historyState.reading,windHistoryAuto:true,windHistoryStation:historyState.choice},bounds);
 add('Vindgraf',historyState,historyExpected,fullHistory,historyWaiting);
 const pending=jobs.filter(j=>j.busy),missing=jobs.filter(j=>!j.busy&&!j.complete);
 return {jobs,pending,missing,finished:jobs.length-pending.length};
}
function renderTripWeatherProgress(){
 const panel=$('trip-weather-progress'),save=$('trip-save'),saveNow=$('trip-save-now');
 if(!$('trip-dialog').open||quickPhase){panel.hidden=true;saveNow.hidden=true;save.disabled=false;return;}
 const p=tripWeatherProgress(),active=p.pending.length>0;
 panel.hidden=!p.jobs.length;saveNow.hidden=!active;save.disabled=active;
 if(!p.jobs.length)return;
 panel.dataset.state=active?'loading':p.missing.length?'partial':'done';
 const bar=$('trip-weather-progress-bar');bar.max=p.jobs.length;bar.value=p.finished;
 const title=active?'Henter vejrdata · '+p.finished+' af '+p.jobs.length+' opslag afsluttet':p.missing.length?'Vejropslag afsluttet – nogle data mangler':'Vejrdata er klar til at blive gemt ✓';
 const status=$('trip-weather-progress-status');if(status.textContent!==title)status.textContent=title;
 $('trip-weather-progress-detail').textContent=active?'Afventer: '+p.pending.map(j=>j.name).join(', ')+'.':p.missing.length?'Mangler helt eller delvist: '+p.missing.map(j=>j.name).join(', ')+'. '+(editing?'Gemte målinger for samme havn, tidspunkt og station bevares.':'Du kan gemme de fundne data.'):'Alle valgte vejropslag er afsluttet. Du kan nu gemme.';
}
function stopWave(w){clearTimeout(w.timer);w.timer=null;w.controller?.abort();w.controller=null;w.gen++;}
function waveText(w){return w?fmt(w.height,2)+' m · '+GraceWave.classify(w.height)+' · '+w.source+' · modelpunkt '+fmt(w.distanceKm,1)+' km væk · '+GraceDmi.localTime(w.validAt):'Ingen brugbare bølgedata';}
function renderWaves(){
 const dep=waveStates.dep.reading,arr=waveStates.arr.reading;
 const info=[['Afgang',waveStates.dep],['Ankomst',waveStates.arr]].map(([label,w])=>label+': '+(w.reading?waveText(w.reading):w.status||'Afventer havn og tidspunkt.'));
 const data=[dep,arr].filter(Boolean),auto=$('auto-sea').checked;
 $('sea').parentElement.querySelector('.sea-choices')?.classList.toggle('automatic-selection',auto);
 if(auto){$('sea').value=data.length?GraceWave.classify(Math.max(...data.map(x=>x.height))):'';syncVisualPickers();}
 info.push(auto?(data.length?'Automatisk forslag ud fra '+(data.length===2?'begge endepunkter':'ét endepunkt')+'. Ikke en observation under turen.':'Ingen automatisk vurdering – vælg selv søforhold ved behov.'):'Manuelt valgt søforhold – overskrives ikke.');
 $('wave-summary').textContent=info.join('\n');renderTripWeatherProgress();
}
function scheduleWave(state,force=false){
 const w=waveState(state),key=dmiFormKey(state);stopWave(w);
 if(key!==w.key){w.key=key;w.reading=null;w.status='';w.attempted=false;}
 if((w.reading||w.attempted)&&!force){renderWaves();return;}
 if(quickPhase&&!force){w.status='Hentes efter turen.';renderWaves();return;}
 if(!dmiPosition(state)||!dmiPort(state)||!GraceLog.localDateValid(dmiDate(state))){w.status='Afventer havn og tidspunkt.';renderWaves();return;}
 if(!force&&!$('auto-sea').checked){w.status='Automatisk opslag er slået fra.';renderWaves();return;}
 w.status='Afventer opslag…';w.timer=setTimeout(()=>fetchWave(state),750);renderWaves();
}
async function fetchWave(state){
 const w=waveState(state);stopWave(w);const key=dmiFormKey(state),pos=dmiPosition(state),date=dmiDate(state),port=dmiPort(state),gen=w.gen;
 if(key!==w.key){w.key=key;w.reading=null;w.attempted=false;}
 if(!pos||!port||!GraceLog.localDateValid(date)){w.status='Afventer havn og tidspunkt.';renderWaves();return;}
 if(!navigator.onLine){w.status='Ingen internetforbindelse.';renderWaves();return;}
 const controller=new AbortController();w.controller=controller;w.status='Henter bølgedata…';renderWaves();const timeout=setTimeout(()=>controller.abort(),30000);
 try{const reading=await GraceWave.observe(pos,port,date,controller.signal);if(gen!==w.gen||key!==dmiFormKey(state)||!$('trip-dialog').open)return;w.reading=reading??w.reading;w.attempted=true;w.status=reading?'':(Date.now()-GraceDmi.danishTime(date)>7*86400000?'Ingen historiske EWAM-bølgedata fundet for havnen og tidspunktet. Appen forsøger kun opslag i DMI’s WAM-bølgemodel for tidspunkter højst 7 døgn tilbage.':'Ingen brugbare bølgemodeldata ved havnen eller tidspunktet.');}
 catch(e){if(gen!==w.gen||!$('trip-dialog').open)return;w.attempted=true;w.status='Bølgedata kunne ikke hentes. Prøv igen senere.';}
 finally{clearTimeout(timeout);if(gen===w.gen){w.controller=null;renderWaves();}}
}
function initWaves(e){
 for(const [state,reading] of [[dmiStates.dep,e?.departureWave],[dmiStates.arr,e?.arrivalWave]]){const w=waveState(state);stopWave(w);w.key=dmiFormKey(state);w.reading=reading??null;w.status='';w.attempted=!!reading;}
 renderWaves();
}

function dmiPort(state){
 if(state===dmiStates.dep)return $('from').value.trim();
 const mode=$('dmi-arr-mode').value;
 return (mode==='other'?$('dmi-arr-port').value:mode==='to'?$('to').value:$('from').value).trim();
}
function sharedArrival(){
 return $('dmi-arr-mode').value==='from'||GracePorts.same(dmiPort(dmiStates.dep),dmiPort(dmiStates.arr));
}
function dmiPosition(state=dmiStates.dep){
 if(state===dmiStates.arr&&sharedArrival())return dmiPosition(dmiStates.dep);
 const a=dmiEl(state,'lat').value.trim(),b=dmiEl(state,'lon').value.trim();if(!a||!b)return null;
 try{return GraceLog.cleanHarbourPosition({lat:Number(a.replace(',','.')),lon:Number(b.replace(',','.'))});}catch{return null;}
}
function dmiDate(state){return $(state===dmiStates.dep?'depart':'arrive').value;}
function dmiFormKey(state){return JSON.stringify([dmiPort(state),dmiDate(state),dmiPosition(state)]);}
function dmiLookupKey(state){return JSON.stringify([dmiFormKey(state),state.stationChoice]);}
function updateDmiCompactSummary(state){
 const port=dmiPort(state),summary=dmiEl(state,'harbour-summary');
 const mode=state===dmiStates.arr?$('dmi-arr-mode').value:'';
 const prefix=state===dmiStates.dep?'Afgangshavn':mode==='from'?'Afgangshavnen':mode==='to'?'Destination':'Ankomsthavn';
 summary.textContent=prefix+': '+(port||'Ikke valgt');
 dmiEl(state,'settings-mode').textContent=dmiEl(state,'auto').checked?'Automatisk':'Manuelt';
}
function dmiStatus(state,message,kind=''){
 const e=dmiEl(state,'status');
 e.textContent=message==='Målingerne gemmes sammen med turen.'||message==='Målingerne følger sejladsen.'?'DMI-data klar':message;
 e.dataset.kind=kind;updateDmiCompactSummary(state);renderTripWeatherProgress();
}
function dmiDirectionText(n){if(n===null||n===undefined)return '';if(n===0)return 'Vindstille (retningskode 0)';return ['N','NØ','Ø','SØ','S','SV','V','NV'][Math.round(n/45)%8]+' ('+n+'°)';}
function dmiSummary(w){
 if(w?.speed===null||w?.speed===undefined)return '–';
 const c=GraceLog.windClass(w.speed);
 return unit(w.speed,'m/s',1)+' · '+c.label+' ('+c.force+' Bft)'+(w.direction===null?'':' · '+dmiDirectionText(w.direction));
}
function dmiProvenance(w){return w?.stationId?'DMI · Observationer · '+w.stationName+' · Måletid: '+GraceDmi.localTime(w.observedAt)+(Number.isFinite(w.distanceKm)?' · '+fmt(w.distanceKm,1)+' km fra havnen':''):'–';}
// The raw observations and climate aggregates have different time windows.
function windTimeRange(start,end){
 if(!Number.isFinite(start)||!Number.isFinite(end))return '';
 const a=GraceDmi.localTime(start),b=GraceDmi.localTime(end);
 return a+' – '+b;
}
function dmiWindPeriod(w,kind){
 const m=kind==='mean'?w:kind==='peak'?w?.peakWind:w?.gust;
 if(!m)return '';
 const at=kind==='peak'?GraceLog.danishUtc(w.depart):Date.parse(m.observedAt);
 if(!Number.isFinite(at))return '';
 const minutes=kind==='mean'?10:60;
 return (kind==='peak'?'Opslag efter målinger med sluttid i: ':'Måleperiode: ')+windTimeRange(at-minutes*60000,at);
}
function dmiRows(w){
 const wx=GraceDmi.classifyWeather(w);
 return [
   [GraceLog.dmiWindLabels.current,w?.speed===null||w?.speed===undefined?null:w,dmiSummary(w),dmiWindPeriod(w,'mean')],
   [GraceLog.dmiWindLabels.peak,w?.peakWind,w?.peakWind?unit(w.peakWind.value,'m/s',1)+' · '+w.peakWind.sampleCount+'/6 målinger':'–',dmiWindPeriod(w,'peak')],
   [GraceLog.dmiWindLabels.gust,w?.gust,unit(w?.gust?.value,'m/s',1),dmiWindPeriod(w,'gust')],
   ['Lufttryk (havniveau)',w?.pressure,unit(w?.pressure?.value,'hPa',1)],
   ['Lufttemperatur',w?.temperature,unit(w?.temperature?.value,'°C',1)],
   ['Observeret vejr',wx?.measurement,wx?wx.label+' · '+wx.basis:'–']
 ];
}
function weatherIconFor(label){
 return ({'Sol / klart':'☀️','Let skyet':'🌤️','Delvist skyet':'⛅','Overskyet':'☁️','Regn':'🌧️','Byger':'🌦️','Tåge':'🌫️','Sne / slud':'🌨️','Torden':'⛈️','Skiftende':'🔄'})[label]||'—';
}
function dmiDisplayValue(w,label,m,value){
 if(label!=='Observeret vejr'||!m)return el('strong','',m?value:'Ingen måling');
 const wx=GraceDmi.classifyWeather(w);
 if(!wx)return el('strong','','Ingen måling');
 const result=el('strong','dmi-weather-value'),current=el('span','dmi-weather-current'),icon=el('span','dmi-weather-icon',weatherIconFor(wx.label));
 icon.setAttribute('aria-hidden','true');
 current.append(icon,el('span','dmi-weather-label',wx.label));
 result.append(current,el('span','dmi-weather-basis',wx.basis));
 return result;
}
// Only forecast model values; never write into observed trip weather or persistent records.
const forecastModel='dmi_harmonie_arome_europe',forecastSource='DMI HARMONIE AROME · via Open-Meteo';
const forecastParams={wind:'wind_speed_10m',gust:'wind_gusts_10m',direction:'wind_direction_10m',temperature:'temperature_2m',rain:'precipitation',weather:'weather_code',visibility:'visibility',pressure:'pressure_msl'};
const forecastClock=new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const forecastDay=new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',day:'2-digit',month:'2-digit'});
const alarmDateParts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Copenhagen',day:'numeric',month:'numeric'});
const alarmMonths={da:['jan','feb','mar','apr','maj','jun','jul','aug','sep','okt','nov','dec'],en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']};
function alarmDate(at,en=false){
 const parts=Object.fromEntries(alarmDateParts.formatToParts(at).map(p=>[p.type,p.value]));
 return Number(parts.day)+(en?' ':'. ')+alarmMonths[en?'en':'da'][Number(parts.month)-1];
}
function alarmAt(at,en=false){return alarmDate(at,en)+(en?' at ':' kl. ')+forecastClock.format(at);}
function alarmPeriod(from,to,en=false){return alarmAt(from,en)+'–'+(alarmDate(from)===alarmDate(to)?forecastClock.format(to):alarmAt(to,en));}
function alarmTextNode(host,da,en=da){
 // Date/time and number/unit tokens stay together, independent of language.
 // Separate translated spans preserve the app's reversible language switch.
 const re=/Aktuel GPS-position|Current GPS position|\d{1,2}\. (?:jan|feb|mar|apr|maj|jun|jul|aug|sep|okt|nov|dec)(?: kl\. \d{2}[.:]\d{2}(?:–\d{2}[.:]\d{2})?)?|\d{1,2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?: at \d{2}[.:]\d{2}(?:–\d{2}[.:]\d{2})?)?|\d{2}[.:]\d{2}(?:–\d{2}[.:]\d{2})?|\d+(?:[.,]\d+)* (?:m\/s|hPa(?: \/ 3 [th])?|m\b|sømil|NM)/g;
 const split=text=>{const parts=[];let cursor=0;for(const m of text.matchAll(re)){parts.push({text:text.slice(cursor,m.index),token:false},{text:m[0],token:true});cursor=m.index+m[0].length;}parts.push({text:text.slice(cursor),token:false});return parts;};
 const a=split(da),b=split(en);
 if(a.length!==b.length){const span=el('span','',da);span.dataset.en=en;host.append(span);return;}
 a.forEach((v,i)=>{if(!v.text&&!b[i].text)return;const span=el('span',v.token?'alarm-token':'',v.text);if(b[i].text!==v.text)span.dataset.en=b[i].text.trim();host.append(span);});
}
function alarmPlace(place,en=false){
 const name=place?routeDisplayName(place):'';
 return en&&name==='Aktuel GPS-position'?'Current GPS position':name;
}
function visibilityAlertText(status,en=false){
 const time=r=>alarmAt(r.at,en),lines=[];
 if(status.low)lines.push((en?'Low visibility from ':'Lav sigtbarhed fra ')+time(status.low));
 if(status.fog)lines.push((en?'Fog forecast ':'Tåge varslet ')+time(status.fog));
 if(status.minimum)lines.push((en?'Lowest expected visibility: ':'Laveste forventede sigtbarhed: ')+fmt(status.minimum.visibility,0)+' m ('+time(status.minimum)+')');
 else lines.push(en?'Visibility in metres unavailable':'Sigtbarhed i meter ikke oplyst');
 return lines.join(' · ');
}
function renderVisibilityAlert(host,rows,now=Date.now()){
 const status=GraceLog.visibilityAlertStatus(rows,getLogSettings(),now);
 host.hidden=!status.active;host.replaceChildren();
 if(!status.active)return;
 const content=el('div');alarmTextNode(content,visibilityAlertText(status),visibilityAlertText(status,true));host.append(el('strong','',status.fog?'Advarsel: tåge på vej':'Advarsel: lav sigtbarhed på vej'),content,el('div','small','Personlig grænse: under '+fmt(status.limit,0)+' m. DMI-vejrudsigt, ikke en måling ombord.'));
}
function forecastHasThunder(code){return code===95||code===96||code===99;}
function renderStormAlert(host,rows,now=Date.now()){
 const storms=GraceLog.thunderAlertStatus(rows,now).storms;
 host.hidden=!storms.length;host.replaceChildren();
 if(!storms.length)return;
 const times=en=>storms.map(row=>alarmAt(row.at,en)).join(', ');
 const link=el('a','','Se DMI’s varsler');
 link.href='https://www.dmi.dk/varsler';link.target='_blank';link.rel='noopener noreferrer';
 const content=el('span');alarmTextNode(content,'Risiko for lyn. Prognosen viser torden '+times(false)+'.','Risk of lightning. Thunderstorms forecast '+times(true)+'.');host.append(el('strong','','⚠ Torden i vejrudsigten'),content,link);
}
function historicWindComparison(rows,trips,actual=null){
 const forecastRowsWithTimes=rows.filter(row=>Number.isFinite(row.at));
 const eligible=forecastRowsWithTimes.length?[...new Map(forecastRowsWithTimes.slice().sort((a,b)=>a.at-b.at).map(row=>[row.at,row])).values()].slice(0,8):rows.slice(0,8);
 const forecast=eligible.map(row=>row.wind).filter(Number.isFinite);
 const peak=forecast.length?Math.round(Math.max(...forecast)*10)/10:null;
 const counts={lower:0,similar:0,higher:0,total:0};const history=[],historicalForecasts=[];
 for(const trip of trips){
  if(!trip.arrive)continue;
  const {total}=GraceLog.tripMeanWind(trip);
  const peaks=GraceLog.tripHistoryPoints(trip.windHistory).map(p=>p.peak).filter(Number.isFinite),count=peaks.length;
  const observed=count?Math.max(...peaks):null;
  if(total){const valid=GraceLog.comparableForecast(trip).rows.filter(r=>Number.isFinite(r.wind));if(valid.length>=Math.ceil(total/2))historicalForecasts.push({id:trip.id,value:Math.round(Math.max(...valid.map(r=>r.wind))*10)/10});}
  if(!total||count<Math.ceil(total/2)||!Number.isFinite(observed))continue;
  const rounded=Math.round(observed*10)/10;history.push({id:trip.id,value:rounded});
  if(peak!==null)counts[rounded<peak?'lower':rounded>peak?'higher':'similar']++;counts.total++;
 }
 const coverage=eligible.length&&Number.isFinite(eligible[0].at)?eligible.filter(row=>Number.isFinite(row.wind)&&row.at>=eligible[0].at&&row.at<eligible[0].at+8*3600000&&(row.at-eligible[0].at)%3600000===0).length:forecast.length;
 return peak===null&&!Number.isFinite(actual?.speed)&&!history.length&&!historicalForecasts.length?null:{peak,coverage,history,historicalForecasts,...counts};
}
function historicWindBins(records,length,step){
 const bins=Array.from({length},()=>[]);
 for(const record of records)bins[Math.min(length-1,Math.floor(record.value/step))].push(record);
 return bins;
}
function showHistoricWindTrips(records,kind,range,rangeEn=range){
 const dialog=$('start-wind-trips-dialog'),list=$('start-wind-trips-list');
 const measured=kind==='measured';
 const title=$('start-wind-trips-title'),subtitle=$('start-wind-trips-subtitle');
 title.textContent=measured?'DMI-målinger':'DMI-vejrudsigter';
 title.dataset.en=measured?'DMI observations':'DMI forecasts';
 subtitle.textContent=range+' · '+sejladsCount(records.length);
 subtitle.dataset.en=rangeEn+' · '+records.length+(records.length===1?' voyage':' voyages');
 list.replaceChildren();
 const sorted=records.map(record=>({record,trip:entries.find(e=>e.id===record.id)})).filter(item=>item.trip).sort((a,b)=>b.trip.depart.localeCompare(a.trip.depart));
 for(const {record,trip} of sorted){
  const button=el('button','button start-wind-trip-row');button.type='button';
  const info=el('span','start-wind-trip-info'),route=el('strong','',routeText(trip));route.setAttribute('data-user-text','');
  info.append(route,el('span','small',tripDateWithCrew(trip,trip.depart,dtformat)));
  button.append(info,el('strong','mono',unit1(record.value,'m/s')),el('span','start-wind-trip-chevron','›'));
  button.dataset.tripId=trip.id;
  button.addEventListener('click',()=>{
   const current=entries.find(e=>e.id===record.id);if(!current){button.disabled=true;return;}
   // Preserve the unsaved departure form; annual statistics take the user straight to Weather analysis.
   if($('trip-dialog').open)showTrip(current);
   else{dialog.close();showAnalysis(current);window.scrollTo({top:0,left:0,behavior:'instant'});}
  });
  list.append(button);
 }
 if(!sorted.length){const empty=el('p','small','Ingen sejladser at vise.');empty.dataset.en='No voyages to display.';list.append(empty);}
 dialog.showModal();
}
function attachHistoricWindHover(bar,records,kind,range,chart){
 GraceUX.attachChartPreview(bar,chart,()=>{
  const en=GracePreferences.get().language==='en',title=kind==='measured'?(en?'DMI observations':'DMI-målinger'):(en?'DMI forecasts':'DMI-vejrudsigt');
  const body=el('div','chart-preview-body');
  body.append(el('strong','',title),el('p','small',range+' · '+sejladsCount(records.length)));
  const sorted=records.map(r=>({r,trip:entries.find(t=>t.id===r.id)})).filter(x=>x.trip).sort((a,b)=>b.trip.depart.localeCompare(a.trip.depart));
  for(const {r,trip} of sorted)body.append(annualTripLink(trip,unit1(r.value,'m/s')));
  return body;
 },{plot:()=>chart.querySelector('.start-wind-plot')||chart});
}
function annualChartPreview(anchor,chart,title,lines,trips=[],metric=()=>'',plot=null){
 GraceUX.attachChartPreview(anchor,chart,()=>{
  const body=el('div','chart-preview-body');body.append(el('strong','',title));
  for(const line of lines.filter(Boolean))body.append(el('p','small',line));
  for(const trip of trips.slice(0,20))body.append(annualTripLink(trip,metric(trip)));
  if(trips.length>20)body.append(el('p','small',restoreText('Vis alle '+trips.length+' sejladser ved at vælge perioden.','Select the period to view all '+trips.length+' voyages.')));
  return body;
 },{plot:()=>plot||chart});
}
function startWindAlert(){
 const current=quickPhase==='start'&&forecastState.key&&forecastState.key===forecastKey()&&!forecastState.loading;
 return GraceLog.weatherAlarmAssessment({snapshot:current?forecastState.snapshot:null,actual:current?forecastState.currentWind:null,pressure:current?forecastState.pressure:null,settings:getLogSettings(),starting:true});
}
function weatherAlarmRow(check,previous=null,starting=false){
 const {key,kind,status,detail:p}=check,measured=key==='measured',reference=key==='departure',place=en=>alarmPlace(check.place,en);
 const source=(en=false)=>{
  if(kind==='wind'){
   if(measured)return en?'DMI observation · 10-min mean wind':GraceLog.dmiWindLabels.current;
   return (en?'DMI forecast · mean wind':GraceLog.dmiWindLabels.forecastMean)+(reference?(en?' · at departure':' · ved afgang'):'');
  }
  const base=key==='pressureMeasured'?(en?'DMI observation':'DMI-måling'):(en?'DMI forecast':'DMI-vejrudsigt');
  return base+' · '+(kind==='visibility'?(en?'visibility':'sigtbarhed'):kind==='thunder'?(en?'thunderstorms':'torden'):(en?'air pressure':'lufttryk'));
 };
 const value=(en=false)=>{
  const wasAbove=status==='unknown'&&previous?.above?(en?'Last exceeded · not cleared. ':'Senest overskredet · ikke afkræftet. '):'';
  const location=place(en)?' · '+place(en):'';
  if(kind==='wind'){
   if(status==='unknown'){
    const reason=measured?(starting?startMeanReason(forecastState.currentWind,forecastState.currentWindReason):'Ingen brugbar måling'):(check.coverage?(en?'Mean wind: incomplete forecast':'Middelvind: ufuldstændig prognose'):(en?'Mean wind: no usable forecast':'Middelvind: ingen brugbar prognose'));
    return wasAbove+(en&&measured?(starting?(GracePreferences.t(reason,'cockpit-weather-auto-status')===reason?'No usable 10-minute mean wind observation (within 40 km and the last 60 minutes).':GracePreferences.t(reason,'cockpit-weather-auto-status')):'No usable observation'):reason)+location;
   }
   return (measured?'':en?'Max. next 8 hours: ':'Maks. næste 8 timer: ')+unit1(check.value,'m/s')+' · '+alarmAt(check.at,en)+location;
  }
  if(kind==='visibility')return wasAbove+(status==='unknown'?(en?'Visibility/fog: incomplete or missing forecast':'Sigtbarhed/tåge: ufuldstændig eller manglende prognose'):visibilityAlertText(p,en))+location;
  if(kind==='thunder')return wasAbove+(p.active?(en?'Thunderstorms forecast ':'Torden varslet ')+p.storms.map(r=>alarmAt(r.at,en)).join(', '):p.complete?(en?'No thunderstorms forecast in the next 8 hours':'Ingen torden varslet de næste 8 timer'):(en?'Thunderstorm forecast is incomplete or missing':'Tordenprognose mangler helt eller delvist'))+location;
  if(status==='unknown')return wasAbove+(en?'Incomplete or missing air pressure data':'Ufuldstændige eller manglende lufttryksdata')+location;
  const title=p.active?(p.severe?(en?'Very rapid pressure drop: ':'Meget hurtigt trykfald: '):(en?'Rapid pressure drop: ':'Hurtigt trykfald: ')):(en?'Largest pressure drop: ':'Største trykfald: ');
  return title+fmt(Math.max(0,p.drop),1)+(en?' hPa / 3 h · ':' hPa / 3 t · ')+alarmPeriod(p.from.at,p.to.at,en)+' · '+fmt(p.from.pressure,1)+' → '+fmt(p.to.pressure,1)+' hPa'+location;
 };
 const limit=(en=false)=>kind==='wind'?unit1(check.limit,'m/s'):kind==='visibility'?(en?'below ':'under ')+fmt(check.limit,0)+' m':kind==='thunder'?(en?'Any forecast thunderstorm':'Enhver varslet torden'):(en?'≥ 3,6 hPa / 3 h':'≥ 3,6 hPa / 3 t');
 return {key,kind,source:source(),sourceEn:source(true),value:value(),valueEn:value(true),limit:limit(),limitEn:limit(true),status};
}
function weatherAlarmTitle(checks){
 const types=[...(checks.some(c=>c.kind==='wind')?['vind']:[]),...(checks.some(c=>c.kind==='visibility')?['sigtbarhed']:[]),...(checks.some(c=>c.kind==='thunder')?['torden']:[]),...(checks.some(c=>c.kind==='pressure')?['lufttryk']:[])];
 if(types.length>1)return ['Vejralarm: '+types.join(', '),'Weather alert: '+types.map(t=>({vind:'wind',sigtbarhed:'visibility',torden:'thunderstorms',lufttryk:'air pressure'})[t]).join(', ')];
 if(types[0]==='sigtbarhed')return checks.some(c=>c.fog)?['Advarsel: tåge på vej','Warning: fog forecast']:['Advarsel: lav sigtbarhed på vej','Warning: low visibility forecast'];
 if(types[0]==='torden')return ['Advarsel: torden på vej','Warning: thunderstorm forecast'];
 if(types[0]==='lufttryk')return ['Advarsel: hurtigt faldende lufttryk','Warning: rapidly falling air pressure'];
 if(checks.some(c=>c.key==='measured')&&checks.some(c=>c.key!=='measured'))return ['Vindgrænser overskredet i måling og vejrudsigt','Wind limits exceeded in observation and forecast'];
 return checks.some(c=>c.key==='measured')?['Vindgrænse overskredet i DMI-målingen','Wind limit exceeded in the DMI observation']:['Vindgrænse overskredet i vejrudsigten','Wind limit exceeded in the forecast'];
}
function startWindAlertTable(rows,weather=true){
 const table=el('table','start-wind-alert-table');table.setAttribute('aria-label','Kontrol af vejrgrænser');
 const header=el('thead'),heading=el('tr');
 for(const [da,en] of [['Kilde','Source'],['Vejrtype og værdi','Weather variable and value'],['Grænse','Limit']]){const th=el('th','',da);th.dataset.en=en;th.scope='col';heading.append(th);}
 header.append(heading);const body=el('tbody');let previousGroup=null;
 const group=kind=>kind==='lightning'?'thunder':kind;
 const order=['wind','visibility','thunder','pressure'];
 const rank=kind=>{const i=order.indexOf(group(kind));return i<0?order.length:i;};
 for(const row of [...rows].sort((a,b)=>rank(a.kind)-rank(b.kind))){
  const tr=el('tr'),source=el('th');source.scope='row';if(row.status)tr.dataset.windStatus=row.status;if(row.key)tr.dataset.alarmKey=row.key;
  if(row.kind){tr.dataset.weatherGroup=group(row.kind);if(previousGroup&&previousGroup!==group(row.kind))tr.classList.add('alarm-group-start');previousGroup=group(row.kind);}
  const value=el('td'),limit=el('td');alarmTextNode(source,row.source,row.sourceEn??row.source);alarmTextNode(value,row.value,row.valueEn??row.value);alarmTextNode(limit,row.limit,row.limitEn??row.limit);
  if(row.new){const badge=el('span','alarm-new',row.worse?'Forværret':'Ny');badge.dataset.en=row.worse?'Worsened':'New';source.append(badge);tr.dataset.newAlarm='true';}
  tr.append(source,value,limit);body.append(tr);
 }
 table.append(header,body);return table;
}
function startMeanReason(actual,message,now=Date.now()){
 if(Number.isFinite(actual?.speed)){const age=now-Date.parse(actual.observedAt);if(Number.isFinite(age)&&age>3600000)return 'Seneste 10-minutters måling er mere end 60 minutter gammel.';if(!Number.isFinite(age)||age<0)return 'Målingens tidspunkt er ikke gyldigt.';}
 return message||actual?.meanReason||'DMI-måling · 10-min middelvind er endnu ikke hentet.';
}
function setAlarmText(node,da,en){node.dataset.en=en;node.textContent=da;return node;}
function startAlarmLines(checks){const lines=checks.filter(c=>c.status==='exceeded').map(c=>{const row=weatherAlarmRow(c,null,true);return row.source+' · '+row.value+' · grænse '+row.limit;});if(startLightningStatus==='exceeded'&&Date.now()-startSafetyAt<=1800000)lines.push($('start-lightning').textContent);return lines;}
function startWarningVisible(){
 const heading=$('start-wind-alert').querySelector('.start-wind-alert-heading');if(!heading||$('start-wind-alert').hidden)return false;
 const clip=$('trip-dialog').querySelector('.modal-body').getBoundingClientRect(),r=heading.getBoundingClientRect();
 return r.top>=Math.max(clip.top,0)&&r.bottom<=Math.min(clip.bottom,innerHeight);
}
function manualMarineChecks(){
 const manual=el('div','start-weather-manual');
 const details=$('start-safety').querySelector('details').cloneNode(true);
 setAlarmText(details.querySelector('summary'),'Manuel kontrol – ikke kontrolleret af appen','Manual checks – not verified by the app');
 for(const node of details.querySelectorAll('[id]'))node.removeAttribute('id');
 manual.append(details);return manual;
}
function renderStartWindAlert(){
 const host=$('start-wind-alert'),keepOpen=host.querySelector('details.alarm-missing-panel')?.open??false,manualOpen=host.querySelector('.start-weather-manual details')?.open??false;host.replaceChildren();delete host.dataset.warningSignature;
 if(quickPhase!=='start'||!$('trip-dialog').open){host.hidden=true;return;}
 const lightningExplain=' Automatisk lynopslag ved din GPS-position nær afgangshavnen, ellers havnens koordinater. Registrerede lyn viser ikke tordenvejrets bevægelsesretning eller garanterer fravær af fare.';
 const lightning={source:'DMI-måling · registrerede lyn',sourceEn:'DMI observation · recorded lightning',value:(Date.now()-startSafetyAt>1800000&&startSafetyAt?'Tidligere opslag er forældet. ':'')+$('start-lightning').textContent+lightningExplain,limit:'20 sm · seneste 30 min',limitEn:'20 nm · last 30 min',status:Date.now()-startSafetyAt>1800000?'unknown':startLightningStatus,kind:'lightning',key:'lightning'};
 if(forecastState.loading){
  host.hidden=false;host.classList.toggle('wind-limit-exceeded',lightning.status==='exceeded');host.append(setAlarmText(el('strong'),'Henter vejrdata…','Retrieving weather data…'));if(lightning.status==='exceeded'){host.append(bilingualElement('strong','start-wind-alert-heading','Registrerede lyn','Recorded lightning'),startWindAlertTable([lightning]),manualMarineChecks());}return;
 }
 const checks=startWindAlert(),alarms=checks.filter(c=>c.status==='exceeded'),normal=checks.filter(c=>c.status==='clear'),unknown=checks.filter(c=>c.status==='unknown');

 const row=c=>weatherAlarmRow(c,null,true),withLightning=(items,status)=>[...items.map(row),...(lightning.status===status?[lightning]:[])];
 const alarmRows=withLightning(alarms,'exceeded'),clearRows=withLightning(normal,'clear'),missingRows=withLightning(unknown,'unknown');
 host.hidden=false;host.classList.toggle('wind-limit-exceeded',!!alarmRows.length);
 if(alarmRows.length){
  const [da,en]=alarms.length?weatherAlarmTitle(alarms):['Registrerede lyn','Recorded lightning'];
  host.append(setAlarmText(el('strong','start-wind-alert-heading'),alarmRows.length+' '+(alarmRows.length===1?'aktiv alarm':'aktive alarmer')+' · '+da,alarmRows.length+' '+(alarmRows.length===1?'active alert':'active alerts')+' · '+en));
  host.append(startWindAlertTable(alarmRows));host.dataset.warningSignature=JSON.stringify(startAlarmLines(checks));
 }
 if(clearRows.length){const green=el('div','start-weather-clear');green.append(bilingualElement('strong','','Vejrdata inden for dine grænser','Weather data within your limits'),startWindAlertTable(clearRows));host.append(green);}
 if(missingRows.length){
  const unavailable=el('details','alarm-missing-panel');unavailable.open=keepOpen;
  unavailable.append(setAlarmText(el('summary'),missingRows.length+' med manglende vejrdata',missingRows.length+' with missing weather data'),startWindAlertTable(missingRows));
  host.append(unavailable);
 }
 const marine=manualMarineChecks();marine.querySelector('details').open=manualOpen;host.append(marine);
 if(alarmRows.length)host.append(setAlarmText(el('p','small'),'Start sejlads kvitterer for de viste overskridelser.','Start voyage acknowledges the displayed alerts.'));
 host.append(setAlarmText(el('p','small'),'Dine personlige grænser · ikke en vurdering af, om sejladsen er sikker.','Your personal weather limits · not an assessment of whether sailing is safe.'));
}
function startWindTimestamp(host,at,hourly=false){
 if(!Number.isFinite(at))return;
 const line=el('span','start-weather-timestamp');
 const add=(da,en)=>line.append(bilingualElement('span','alarm-token',da,en));
 if(!hourly)add('Målt '+alarmAt(at),'Measured '+alarmAt(at,true));
 else{
  const from=at-3600000;
  if(alarmDate(from)===alarmDate(at))add(alarmAt(from)+' – '+forecastClock.format(at),alarmAt(from,true)+' – '+forecastClock.format(at));
  else{add(alarmAt(from)+' –',alarmAt(from,true)+' –');line.append(document.createTextNode(' '),el('wbr'));add(alarmAt(at),alarmAt(at,true));}
 }
 host.append(line);
}
let startHistoryYear=null,startWindVerdictDismissed='',startWindCenterObserver=null;
function startWindYear(){return Number(nowLocal().slice(0,4));}
function startWindVerdict(comparison){
 const overview=document.querySelector('.start-wind-overview');let panel=$('start-wind-verdict');
 if(!panel){panel=el('div','start-wind-verdict');panel.id='start-wind-verdict';const text=el('div','start-wind-verdict-text');text.setAttribute('role','status');const dismiss=bilingualElement('button','button compact','Luk','Close');dismiss.type='button';dismiss.addEventListener('click',()=>{startWindVerdictDismissed=panel.dataset.signature;panel.hidden=true;});panel.append(text,dismiss);overview.append(panel);}
 const signature=JSON.stringify([startHistoryYear,comparison?.peak??null,comparison?.coverage??0,comparison?.lower??0,comparison?.similar??0,comparison?.higher??0,comparison?.history?.map(h=>h.value)??[]]);
 panel.hidden=quickPhase!=='start'||forecastState.loading||getLogSettings().showWindHistoryVerdict===false||signature===startWindVerdictDismissed;
 if(panel.dataset.signature===signature)return;panel.dataset.signature=signature;
 const [da,en]=GraceUX.historicWindMessage(comparison),text=panel.firstElementChild;
 const values=comparison?.history?.map(h=>h.value)??[],range=values.length?unit1(Math.min(...values),'m/s')+' – '+unit1(Math.max(...values),'m/s'):null;
 const peak=Number.isFinite(comparison?.peak)?unit1(comparison.peak,'m/s'):null;
 text.replaceChildren(bilingualElement('strong','',da,en));
 if(peak&&range){
  const row=(da,en,value,color)=>{
   const line=el('div','start-verdict-value small'),number=el('strong','alarm-token',value);
   number.style.color=color;line.append(bilingualElement('span','',da,en),number);text.append(line);
  };
  row('Prognosens maks. middelvind','Forecast maximum mean wind',peak,termColor('forecast'));
  row('Tidligere målt 10-min middelvind (maks.)','Previous observed 10-min mean wind (max.)',range,termColor('measured'));
  text.append(bilingualElement('span','small',sejladsCount(values.length)+' · '+startHistoryYear,values.length+' voyages · '+startHistoryYear));
 }
}
function centerStartWindChart(chart){
 if(!matchMedia('(max-width:760px)').matches||!chart.clientWidth)return;
 const markers=[...chart.querySelectorAll('.start-wind-x-marker')];if(!markers.length)return;
 const rect=chart.getBoundingClientRect(),center=markers.reduce((sum,m)=>sum+m.getBoundingClientRect().left+m.getBoundingClientRect().width/2,0)/markers.length;
 chart.scrollLeft=Math.max(0,Math.min(chart.scrollWidth-chart.clientWidth,chart.scrollLeft+center-rect.left-chart.clientWidth/2));
}
function renderCurrentWind(actual,message=''){
 forecastState.currentWindReason=message||actual?.meanReason||'';
 renderStartWindAlert();
 const host=$('start-current-wind'),gustHost=$('start-current-gust');host.hidden=!actual&&!message;host.replaceChildren();gustHost.hidden=true;gustHost.replaceChildren();
 if(!actual){if(message)host.append(bilingualElement('strong','',GraceLog.dmiWindLabels.current,'DMI observation · 10-min mean wind'),el('p','small',message));return;}
 host.append(bilingualElement('strong','',GraceLog.dmiWindLabels.current,'DMI observation · 10-min mean wind'));
 const hasMean=Number.isFinite(actual.speed);
 function stationPlace(reading){
  const name=reading.stationName||'DMI-station',distance=Number.isFinite(reading.distanceKm)?' · '+fmt(reading.distanceKm,1)+' km':'';
  const line=el('p','small start-weather-place',name+distance+(distance?' væk':''));
  line.dataset.en=name+distance+(distance?' away':'');line.title='Afstand fra den valgte afgangshavn til målestationen';return line;
 }
 if(hasMean){
  const headline=el('div','current-wind-value');headline.append(el('strong','',unit1(actual.speed,'m/s')));if(Number.isFinite(actual.direction)&&actual.speed>0)headline.append(bilingualElement('span','','· Vind fra','· Wind from'),forecastDirection(actual.direction,actual.speed,false));
  const detail=el('p','small');
  startWindTimestamp(detail,Date.parse(actual.observedAt));
  host.append(stationPlace(actual),headline,detail);
 }else host.append(el('p','small',startMeanReason(actual,forecastState.currentWindReason)));
 if(actual.gust){
  const g=actual.gust,gustValue=el('div','current-wind-value current-gust-value'),detail=el('p','small');
  startWindTimestamp(detail,Date.parse(g.observedAt),true);gustHost.title='Højeste 3-sekunders værdi i timen';
  gustValue.append(el('strong','',unit1(g.value,'m/s')));
  gustHost.hidden=false;
  gustHost.append(bilingualElement('strong','current-gust-title',GraceLog.dmiWindLabels.gust,'DMI observation · gust (hourly max.)'));
  gustHost.append(stationPlace(g));
  gustHost.append(gustValue,detail);
 }

}
function renderHistoricWindComparison(rows,annualHost=null,trips=entries){
 if(!annualHost)renderStartWindAlert();
 const actual=annualHost||!Number.isFinite(forecastState.currentWind?.speed)?null:forecastState.currentWind;
 const host=annualHost??$('start-wind-history'),forecast=annualHost?null:$('start-forecast-wind');
 if(!annualHost){startWindCenterObserver?.disconnect();const yearNow=startWindYear(),years=[...new Set([yearNow,...trips.filter(t=>t.arrive&&Number(t.depart.slice(0,4))<yearNow).map(t=>Number(t.depart.slice(0,4)))])].sort((a,b)=>b-a);if(!years.includes(startHistoryYear))startHistoryYear=yearNow;trips=trips.filter(t=>t.depart.slice(0,4)===String(startHistoryYear));host.replaceChildren();host.hidden=quickPhase!=='start';const toolbar=el('div','start-wind-history-toolbar');toolbar.append(bilingualElement('strong','','Tidligere sejladser','Previous voyages'));if(years.length>1){const picker=stage3PeriodPicker('År','Year',years.map(y=>[y,String(y),String(y)]),value=>{startHistoryYear=Number(value);renderHistoricWindComparison(rows);host.querySelector('.start-wind-history-toolbar select')?.focus({preventScroll:true});});picker.select.value=String(startHistoryYear);toolbar.append(picker.control);}else toolbar.append(el('span','small',String(startHistoryYear)));host.append(toolbar);}
 else{host.hidden=false;host.replaceChildren();}
 const comparison=historicWindComparison(rows,trips,actual);
 if(forecast){forecast.hidden=true;forecast.replaceChildren();startWindVerdict(comparison);}
 if(!comparison){host.append(bilingualElement('p','small','Ingen sejladser med dækkende DMI-vindmålinger eller vejrudsigter i perioden.','No voyages with sufficient DMI wind observations or forecasts in the period.'));return;}
 const {peak,coverage,lower,similar,higher,total,history,historicalForecasts}=comparison;
 if(forecast&&peak!==null){
  forecast.hidden=false;
  const port=routeDisplayName(dmiPort(dmiStates.dep)),place=bilingualElement('p','small start-weather-place',port||'Afgangshavn',port||'Departure port');
  const period=bilingualElement('p','small start-weather-timestamp',coverage<8?'Næste 8 timer · '+coverage+' af 8 timer med vinddata':'Næste 8 timer',coverage<8?'Next 8 hours · '+coverage+' of 8 hours with wind data':'Next 8 hours');
  forecast.append(bilingualElement('strong','',GraceLog.dmiWindLabels.forecastMean+' · maks.','DMI forecast · mean wind · max.'),place,el('div','forecast-wind-value',unit1(peak,'m/s')),period);
 }
 if(!total&&!historicalForecasts.length){host.append(el('p','','Ingen tidligere sejladser med dækkende DMI-vindmålinger eller vejrudsigter.'));return;}
 const highest=Math.max(peak??0,actual?.speed??0,...history.map(r=>r.value),...historicalForecasts.map(r=>r.value)),step=Math.max(1,Math.ceil((highest+0.001)/12)),max=Math.max(4*step,(Math.floor(highest/step)+1)*step);
 const measuredBins=historicWindBins(history,max/step,step),forecastBins=historicWindBins(historicalForecasts,max/step,step);
 const frequencies=measuredBins.map(bin=>bin.length),forecastFrequencies=forecastBins.map(bin=>bin.length);
 const chart=el('figure','start-wind-distribution'),axisTitle=el('div','start-wind-axis-title'),axes=el('div','start-wind-axis-grid'),vertical=el('div','start-wind-y-axis'),plot=el('div','start-wind-plot'),scale=el('div','start-wind-scale'),markerBand=el('div','start-wind-marker-band');
 chart.setAttribute('aria-label',total+' tidligere sejladser, fordelt efter højeste værdi af DMI-måling · 10-min middelvind (maks.). '+historicalForecasts.length+' sejladser med historisk DMI-vejrudsigt. '+(peak!==null?'Prognose: '+unit1(peak,'m/s')+'. ':'')+(actual?'Aktuel måling: '+unit1(actual.speed,'m/s')+'.':''));
 const numberKey=el('span','start-wind-value-key','Tal i søjlerne: vind (m/s)');numberKey.dataset.en='Bar labels: wind (m/s)';
 axisTitle.append(el('span','','Antal sejladser'),numberKey);
 axes.style.setProperty('--wind-bins',frequencies.length);
 const largest=Math.max(1,...frequencies,...forecastFrequencies),rawStep=largest/5,mag=Math.pow(10,Math.floor(Math.log10(Math.max(1,rawStep))));
 const yStep=largest<=5?1:([1,2,5,10].find(n=>n*mag>=rawStep)||10)*mag,yMax=Math.ceil(largest/yStep)*yStep;
 // Show actual wind values, one per voyage, without changing the frequency scale.
 const plotHeight=Math.min(196,Math.max(108,yMax*15)),rowHeight=plotHeight/yMax;
 const labelsFor=records=>{
  const values=records.map(r=>r.value).sort((a,b)=>b-a).map(fixed1);
  // A dense bin remains a frequency bar; expose all exact readings in the existing drill-down.
  const compact=values.length>3&&(rowHeight<15||values.length>12);
  return {values,labels:compact?[values[0]===values.at(-1)?values[0]:values.at(-1)+'–'+values[0]]:values,compact};
 };
 const allLabels=[...measuredBins,...forecastBins].map(labelsFor);
 const maxChars=Math.max(3,...allLabels.flatMap(b=>b.labels.map(v=>v.length)));
 if(allLabels.some(b=>b.compact)){numberKey.textContent='Tal: vind (m/s) · tætte søjler: spænd';numberKey.dataset.en='Labels: wind (m/s) · dense bars: range';}
 axes.style.setProperty('--wind-plot-height',plotHeight+'px');
 // Allow the chart itself to scroll on small screens rather than overlap the m/s labels.
 axes.style.setProperty('--wind-min-plot-width',frequencies.length*Math.max(46,2*(maxChars*6+4)+5)+'px');if(!annualHost)axes.style.setProperty('--wind-touch-plot-width',frequencies.length*Math.max(94,2*(maxChars*6+4)+5)+'px');
 for(let value=0;value<=yMax;value+=yStep){
  const pos=(value/yMax*100)+'%',label=el('span','',fmt(value,0));
  label.style.bottom=pos;vertical.append(label);
  if(value){const line=el('span','start-wind-gridline');line.style.bottom=pos;line.setAttribute('aria-hidden','true');plot.append(line);}
 }
 const selectableBins=[],proposalGroups=[],proposalSelection={measured:null,forecast:null},proposalControls=[];let updateProposal=()=>{};
 frequencies.forEach((count,index)=>{
  const group=el('div','start-wind-bin-group'),proposalGroup=el('div','wind-proposal-group');
  const range=fmt(index*step,0)+'–<'+fmt((index+1)*step,0)+' m/s';
  for(const [records,kind,cls,da,en] of [[measuredBins[index],'measured','start-wind-bin',GraceLog.dmiWindLabels.peak+' · højeste','DMI observation · 10-min mean wind (max.) · highest'],[forecastBins[index],'forecast','start-wind-bin historical-forecast',GraceLog.dmiWindLabels.forecastMean+' · højeste i sejladsen','DMI forecast · mean wind · highest during voyage']]){
   const bar=el(records.length?'button':'span',cls);
   bar.style.height=(records.length/yMax*100)+'%';bar.style.setProperty('--wind-bar-height',bar.style.height);
   const english=document.documentElement.lang==='en';
   bar.title=range+' · '+(english?records.length+(records.length===1?' voyage':' voyages')+' · '+en:sejladsCount(records.length)+' · '+da);
   if(records.length){
    bar.type='button';bar.setAttribute('aria-label',bar.title);bar.setAttribute('aria-haspopup','dialog');
    const {values,labels,compact}=labelsFor(records),label=el('span','start-wind-bin-value');label.setAttribute('aria-hidden','true');
    for(const value of labels)label.append(el('span','',value));
    const visibleValues=labels.join(' / ')+' m/s',valueDescription=compact?(english?' · range: ':' · spænd: ')+visibleValues:' · '+visibleValues;
    bar.title+=valueDescription;bar.setAttribute('aria-label',bar.title);
    if(labels.length*14+4>records.length*rowHeight)bar.classList.add('short-bin');
    bar.append(label);bar.addEventListener('click',()=>showHistoricWindTrips(records,kind,range));attachHistoricWindHover(bar,records,kind,range,chart);
    if(annualHost){const value=Math.max(...records.map(r=>r.value)),radio=el('button','wind-proposal-check '+kind);radio.type='button';radio.append(el('span','wind-proposal-mark','✓'));radio.setAttribute('aria-label',(kind==='measured'?'Vælg måling ':'Vælg vejrudsigt ')+range+' · '+unit1(value,'m/s'));radio.setAttribute('aria-pressed','false');radio.title=radio.getAttribute('aria-label');const item={value,bar,radio,kind,range};proposalControls.push(item);proposalSelection[kind]=item;radio.addEventListener('click',()=>{proposalSelection[kind]=item;updateProposal();});proposalGroup.append(radio);}
    selectableBins.push({records,kind,range,da:range+' · '+sejladsCount(records.length)+' · '+da+(compact?' · spænd: ':' · ')+visibleValues,en:range+' · '+records.length+(records.length===1?' voyage':' voyages')+' · '+en+(compact?' · range: ':' · ')+visibleValues});
   }
   else{bar.setAttribute('aria-hidden','true');if(annualHost)proposalGroup.append(el('span','wind-proposal-empty'));}
   group.append(bar);
  }
  plot.append(group);if(annualHost)proposalGroups.push(proposalGroup);
 });
 const addMarker=(value,kind,label)=>{
  const pin=el('span','start-wind-x-marker '+kind);
  pin.style.left=(value/max*100)+'%';pin.title=label+' · '+unit1(value,'m/s');pin.setAttribute('aria-label',pin.title);
  markerBand.append(pin);
 };
 if(peak!==null)addMarker(peak,'forecast',term('forecastPeakMean'));
 if(actual)addMarker(actual.speed,'measured',GraceLog.dmiWindLabels.current);
 markerBand.hidden=peak===null&&!actual;
 for(let index=0;index<=frequencies.length;index++){
  const minor=frequencies.length>6&&index!==0&&index!==frequencies.length&&(index%2===1||index===frequencies.length-1);
  const tick=el('span',minor?'tick-minor':'',fmt(index*step,0));
  tick.style.left=(index/frequencies.length*100)+'%';scale.append(tick);
 }
 axes.append(vertical,plot,scale,markerBand,el('div','start-wind-x-title',annualHost?'Middelvind (m/s)':'Middelvind (m/s) · aktuelle vindmarkører'));if(annualHost){
  const rail=el('div','wind-proposal-rail'),scroll=el('div','wind-proposal-plot-scroll');
  rail.append(...proposalGroups);axes.classList.add('has-wind-proposal');
  axes.style.setProperty('--wind-proposal-min-width',Math.max(frequencies.length*94,frequencies.length*Math.max(46,2*(maxChars*6+4)+5))+'px');
  axes.append(rail);scroll.append(axes);chart.classList.add('annual-historic-wind');chart.append(axisTitle,scroll);
 }else chart.append(axisTitle,axes);
 if(annualHost){const binPicker=stage3PeriodPicker('Vælg vindsøjle','Select wind bar',[['','Vælg vindinterval og kilde','Choose wind interval and source'],...selectableBins.map((bin,i)=>[i,bin.da,bin.en])],value=>{
  if(value==='')return;const bin=selectableBins[Number(value)];binPicker.select.value='';if(bin)showHistoricWindTrips(bin.records,bin.kind,bin.range);
 });
 binPicker.control.classList.add('stage8-wind-picker');chart.append(binPicker.control);}host.append(chart);if(!annualHost){startWindCenterObserver=new ResizeObserver(()=>centerStartWindChart(chart));startWindCenterObserver.observe(chart);requestAnimationFrame(()=>centerStartWindChart(chart));}
 const legends=el('div','start-wind-comparison-key');
 const past=el('div','wind-key-group'),current=el('div','wind-key-group');
 const item=(cls,da,en)=>{const span=el('span',cls,da);span.dataset.en=en;return span;};
 const voyageLabel=(n,en=false)=>en?n+' '+(annualHost?(n===1?'voyage in period':'voyages in period'):(n===1?'previous voyage':'previous voyages')):n+' '+(annualHost?(n===1?'sejlads i perioden':'sejladser i perioden'):(n===1?'tidligere sejlads':'tidligere sejladser'));
 past.append(item('',GraceLog.dmiWindLabels.peak+' · højeste'+(annualHost?' · '+voyageLabel(total):''),'DMI observation · 10-min mean wind (max.) · highest'+(annualHost?' · '+voyageLabel(total,true):'')),item('historic-forecast-key',GraceLog.dmiWindLabels.forecastMean+' · højeste i sejladsen'+(annualHost?' · '+voyageLabel(historicalForecasts.length):''),'DMI forecast · mean wind · highest during voyage'+(annualHost?' · '+voyageLabel(historicalForecasts.length,true):'')));
 if(actual)current.append(item('measured-key',GraceLog.dmiWindLabels.current+' · '+unit1(actual.speed,'m/s'),'DMI observation · 10-min mean wind · '+unit1(actual.speed,'m/s')));
 if(peak!==null)current.append(item('forecast-key',term('forecastPeakMean')+' · '+unit1(peak,'m/s'),'DMI forecast · mean wind · max. next 8 hours · '+unit1(peak,'m/s')));
 legends.append(past);if(!annualHost)legends.append(current);
 host.append(legends);
 if(annualHost){
  const transfer=el('div','wind-limit-transfer'),selection=el('div','wind-limit-selection'),button=bilingualElement('button','button compact','Brug valgte værdier som forslag','Use selected values as proposals');button.type='button';
  const instruction=bilingualElement('span','small wind-proposal-desktop-help','Vælg en søjle i hver farve med fluebenet under grafen.','Select one bar of each colour using the check mark beneath the chart.');
  const mobileChoices=el('div','wind-proposal-mobile'),mobilePickers={};
  for(const kind of ['measured','forecast']){
   const items=proposalControls.filter(item=>item.kind===kind),measured=kind==='measured';
   const picker=stage3PeriodPicker(measured?'Måling':'Vejrudsigt',measured?'Observation':'Forecast',items.length?items.map((item,i)=>[i,unit1(item.value,'m/s'),unit1(item.value,'m/s')]):[['','Ingen data','No data']],value=>{
    if(items[Number(value)]){proposalSelection[kind]=items[Number(value)];updateProposal();}
   });
   picker.control.classList.add('wind-choice-'+kind);picker.select.disabled=!items.length;
   mobileChoices.append(picker.control);mobilePickers[kind]={...picker,items};
  }
  updateProposal=()=>{
   for(const item of proposalControls){const checked=proposalSelection[item.kind]===item;item.radio.setAttribute('aria-pressed',String(checked));item.bar.toggleAttribute('data-proposed-limit',checked);}
   for(const [kind,picker] of Object.entries(mobilePickers))picker.select.value=proposalSelection[kind]?String(picker.items.indexOf(proposalSelection[kind])):'';
   selection.replaceChildren(...['measured','forecast'].map(kind=>{const item=proposalSelection[kind],measured=kind==='measured',value=item?unit1(item.value,'m/s'):null;return bilingualElement('span','wind-choice-'+kind,(measured?'Måling: ':'Vejrudsigt: ')+(value??'Ingen data'),(measured?'Observation: ':'Forecast: ')+(value??'No data'));}));
   button.disabled=!proposalSelection.measured||!proposalSelection.forecast;
  };
  transfer.append(instruction,selection,mobileChoices,button);updateProposal();
  button.addEventListener('click',()=>navigate('help',{after:()=>{
   const actualField=$('settings-wind-alert-measured'),forecastField=$('settings-wind-alert-forecast');
   actualField.value=String(proposalSelection.measured.value);forecastField.value=String(proposalSelection.forecast.value);revealSettingsField(actualField);updateSettingsDraftStatus('Forslag fra de valgte historiske søjler. Kontrollér begge grænser, og vælg Gem indstillinger.');actualField.focus({preventScroll:true});actualField.scrollIntoView({block:'center'});
  }}));host.append(transfer);
 }
 const info=el('details','info-box');info.dataset.uxNoHeading='true';
 info.append(el('summary','','Datagrundlag'),el('p','small','Søjlerne viser antal tidligere sejladser i hvert vindinterval: højeste værdi af DMI-måling · 10-min middelvind (maks.) og højeste gemte DMI-prognoseværdi for hele klokketimer under sejladsen. Prognosesøjler kræver prognosedata i mindst halvdelen af de hele klokketimer; manglende prognoser udelades. De to datasæt kan derfor have forskellige antal sejladser. '+total+' af '+trips.filter(trip=>trip.arrive).length+' afsluttede sejladser har DMI-måling · 10-min middelvind (maks.) for mindst halvdelen af turens hele klokketimer. '+(total<5?'Få ture giver et spinkelt grundlag. ':'')+(annualHost?'':'Markørerne under vindaksen viser de to vindværdier i m/s, ikke antal sejladser. Den stiplede markør er højeste forventede middelvind de næste 8 timer; den fulde markør er seneste værdi af DMI-måling · 10-min middelvind ved stationen (ikke nødvendigvis vinden i havnen). Sammenligningen vedrører kun middelvind, ikke en sikkerhedsvurdering. Vurder også vindstød, sø og forhold langs ruten.')));
 const drilldownHelp=el('p','small','Hold musen over en søjle for at se sejladserne på en computer, eller tryk på søjlen på en berøringsskærm. På begge måder kan du åbne sejladserne.');drilldownHelp.dataset.en='Hover over a bar on a computer, or tap a bar on a touch screen. Select a voyage to open it.';info.append(drilldownHelp);
 host.append(info);
}
function forecastWeather(code){
 if(code===0)return ['Klart','○'];
 if(code===1)return ['Let skyet','🌤️'];
 if(code===2)return ['Delvist skyet','⛅'];
 if(code===3)return ['Overskyet','☁️'];
 if([45,48].includes(code))return ['Tåge','🌫️'];
 if([51,53,55,56,57,61,63,65,66,67].includes(code))return ['Regn','🌧️'];
 if([71,73,75,77,85,86].includes(code))return ['Sne / slud','🌨️'];
 if([80,81,82].includes(code))return ['Byger','🌦️'];
 if(forecastHasThunder(code))return ['Torden','⛈️'];
 return ['Ingen vejrkode','–'];
}
function forecastRows(json,now=Date.now(),count=8){
 const h=json?.hourly;if(!Array.isArray(h?.time))return [];
 // Use Unix seconds and Danish time presentation, including summer-time transitions.
 // The next whole hour is the first forecast valid time. Missing values are never zero-filled.
 const first=Math.floor(now/3600000)*3600000+3600000;
 const index=new Map(h.time.map((t,i)=>[Number.isFinite(t)?t*1000:typeof t==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(t)?Date.parse(t+'Z'):NaN,i]));
 const ranges={wind:[0,100],gust:[0,150],direction:[0,360],temperature:[-90,65],rain:[0,500],weather:[0,99],visibility:[0,1000000],pressure:[800,1100]};
 const expectedUnits={wind:'m/s',gust:'m/s',direction:'°',temperature:'°C',rain:'mm',weather:'wmo code',visibility:'m',pressure:'hPa'};
 return Array.from({length:count},(_,n)=>{
  const at=first+n*3600000,i=index.get(at),row={at};
  for(const [k,param] of Object.entries(forecastParams)){
   const v=h[param]?.[i],[lo,hi]=ranges[k];
   row[k]=json.hourly_units?.[param]===expectedUnits[k]&&Number.isFinite(v)&&v>=lo&&v<=hi?v:null;
  }return row;
 });
}
function stopDepartureForecast(){
 forecastState.generation++;clearTimeout(forecastState.timer);forecastState.timer=null;
 forecastState.controller?.abort();forecastState.controller=null;forecastState.currentWind=null;forecastState.currentWindReason='';forecastState.pressure=null;forecastState.snapshot=null;forecastState.loading=false;
}
function clearDepartureForecast(message){
 forecastState.snapshot=null;
 $('start-storm-alert').hidden=true;$('start-visibility-alert').hidden=true;
 try{renderHistoricWindComparison([]);}catch(error){console.warn('Vindfordeling kunne ikke vises',error);}
 $('forecast-table').replaceChildren();$('forecast-scroll').hidden=true;$('start-about-forecast').hidden=true;$('start-about-forecast').open=false;$('forecast-status').textContent=message;
 $('forecast-source').textContent=forecastSource;$('forecast-refresh').disabled=false;
}
function forecastKey(){const p=dmiPosition(dmiStates.dep);return p&&dmiPort(dmiStates.dep)?JSON.stringify([dmiPort(dmiStates.dep),p.lat,p.lon]):'';}
function scheduleDepartureForecast(force=false){
 if(quickPhase!=='start'||!$('trip-dialog').open){$('start-safety').hidden=true;return;}
 const port=dmiPort(dmiStates.dep),key=forecastKey();scheduleStartSafety(dmiPosition(dmiStates.dep),port,force);
 $('forecast-port').textContent=port||'Vælg afgangshavn';const pw=dmiPosition(dmiStates.dep);$('predictwind-context').textContent=pw?'· '+port+' ('+portCoordinatesText(pw)+') · vælg position og periode i PredictWind.':'';
 if(!key){stopDepartureForecast();forecastState.key='';forecastState.loadedAt=0;clearDepartureForecast('Vælg en afgangshavn med kendte koordinater.');renderCurrentWind(null,'Vælg en afgangshavn med kendte koordinater.');return;}
 if(!force&&key===forecastState.key&&(forecastState.timer!==null||forecastState.controller||forecastState.loadedAt&&Date.now()-forecastState.loadedAt<10*60000))return;
 stopDepartureForecast();forecastState.key=key;forecastState.loadedAt=0;
 if(navigator.onLine===false){clearDepartureForecast('Ingen internetforbindelse. Du kan stadig starte sejladsen.');renderCurrentWind(null,'Ingen internetforbindelse. Målinger kan ikke hentes.');return;}
 forecastState.loading=true;clearDepartureForecast('Henter vejrudsigt for '+port+'…');renderCurrentWind(null,'Henter seneste stationsmåling…');$('forecast-refresh').disabled=true;
 forecastState.timer=setTimeout(()=>{forecastState.timer=null;return fetchDepartureForecast(key);},force?0:350);
}
function forecastDirection(deg,speed,showName=true){
 if(!Number.isFinite(deg)||speed===0)return el('span','',speed===0?'Stille':'–');
 const name=['N','NØ','Ø','SØ','S','SV','V','NV'][Math.round(deg/45)%8],wrap=el('span','forecast-dir'),arrow=el('span','forecast-arrow','↑');
 arrow.style.transform='rotate('+((deg+180)%360)+'deg)';arrow.setAttribute('aria-hidden','true');
 wrap.title='Vind fra '+name+' ('+deg+'°)';wrap.setAttribute('aria-label',wrap.title);wrap.append(arrow);if(showName)wrap.append(el('span','',name));return wrap;
}
function fillForecastTable(t,rows,trip=null){
 const thead=el('thead'),head=el('tr'),corner=el('th','','Dansk tid');corner.setAttribute('scope','col');head.append(corner);
 function mark(cell,r,header=false){
  if(!trip)return;
  const start=r.at-3600000,departure=GraceLog.danishUtc(trip.depart),arrival=GraceLog.danishUtc(trip.arrive);
  const fraction=t=>Math.max(0,Math.min(100,(t-start)/3600000*100));
  const before=departure===null?0:fraction(departure),after=arrival===null?100:fraction(arrival);
  if(before>0||after<100){
   cell.className+=' forecast-outside';
   cell.style.setProperty?.('--before-trip',before+'%');cell.style.setProperty?.('--after-trip',after+'%');
  }
  if(header)for(const [name,time] of [['Afgang',departure],['Ankomst',arrival]]){
   if(time===null||time<start||time>=r.at&&!(r===rows.at(-1)&&time===r.at))continue;
   cell.append(el('span','forecast-trip-tag',name+' '+forecastClock.format(time)));
  }
 }
 for(const row of rows){const th=el('th');th.setAttribute('scope','col');if(forecastHasThunder(row.weather))th.dataset.storm='';th.append(el('span','forecast-date',forecastDay.format(row.at)),el('span','',forecastClock.format(row.at)));mark(th,row,true);head.append(th);}
 thead.append(head);const tbody=el('tbody');
 const maxGust=Math.max(-Infinity,...rows.map(r=>r.gust).filter(Number.isFinite));
 for(const [key,label] of [['weather','Vejr'],['visibility','Sigtbarhed (m)'],['direction','Vind fra'],['wind',GraceLog.dmiWindLabels.forecastMean+' (m/s)'],['gust',GraceLog.dmiWindLabels.forecastGust+' (m/s)'],['rain','Nedbør (mm)'],['temperature',trip?'Prognose · lufttemperatur (°C)':'Temp. (°C)'],['pressure','Lufttryk (hPa)']]){
  const tr=el('tr'),th=el('th','',label);th.setAttribute('scope','row');tr.append(th);
  for(const r of rows){
   const td=el('td',key==='wind'?'forecast-wind':key==='gust'?'forecast-gust':'');
   if(key==='weather'){const [label,icon]=forecastWeather(r.weather);const n=el('span','forecast-icon',icon);n.title=label;n.setAttribute('role','img');n.setAttribute('aria-label',label);td.append(n);if(forecastHasThunder(r.weather)){td.dataset.storm='';td.append(el('span','',' Torden'));}if(GraceLog.forecastHasFog(r.weather)){td.dataset.visibilityWarning='';td.append(el('span','',' Tåge'));}}
   else if(key==='direction')td.append(forecastDirection(r.direction,r.wind));
   else if(key==='visibility'){td.textContent=fmt(r.visibility,0);if(!Number.isFinite(r.visibility))td.title='Sigtbarhed ikke tilgængelig i denne vejrudsigt';else if(r.visibility<(getLogSettings().visibilityAlertMeters??GraceLog.visibilityAlertDefault)){td.dataset.visibilityWarning='';td.title='Under din personlige sigtbarhedsgrænse';}}
   else{td.textContent=fmt(r[key],key==='temperature'?0:1);if(key==='gust'&&r[key]!==null&&r[key]===maxGust){td.className+=' forecast-max';td.title=GraceLog.dmiWindLabels.forecastGust+' · højeste i perioden';}}
   mark(td,r);tr.append(td);
  }tbody.append(tr);
 }
 t.replaceChildren(thead,tbody);
}
function renderDepartureForecast(rows,result,pos,received){
 fillForecastTable($('forecast-table'),rows);$('forecast-scroll').hidden=false;$('start-about-forecast').hidden=!rows.some(row=>Object.entries(row).some(([k,v])=>k!=='at'&&Number.isFinite(v)));
 $('start-storm-alert').hidden=true;$('start-visibility-alert').hidden=true;
 if(document.activeElement===$('from'))revealTripField($('from'));
 const known=rows.filter(r=>Number.isFinite(r.wind)&&Number.isFinite(r.gust)).length;
 $('forecast-status').textContent=known===8?'':known+' af 8 timer med både vind og vindstød. Manglende værdier vises med –.';
 const visibility=GraceLog.visibilityAlertStatus(rows,getLogSettings(),received);if(visibility.coverage<8)$('forecast-status').textContent+=($('forecast-status').textContent?' ':'')+'Sigtbarhed tilgængelig i '+visibility.coverage+' af 8 prognosetimer.';
 const modelDistance=Number.isFinite(result.latitude)&&Number.isFinite(result.longitude)?GraceDmi.km(pos,{lat:result.latitude,lon:result.longitude}):null;
 try{renderHistoricWindComparison(rows);}catch(error){console.warn('Vindfordeling kunne ikke vises',error);$('forecast-status').textContent='Vejrudsigten er hentet, men sammenligningsgrafen kunne ikke vises.';}
 const sourceLink=el('a','','Open-Meteo');sourceLink.href='https://open-meteo.com/en/docs/dmi-api';sourceLink.target='_blank';sourceLink.rel='noopener noreferrer';
 $('forecast-source').replaceChildren(document.createTextNode('DMI HARMONIE AROME · via '),sourceLink,document.createTextNode((modelDistance!==null?' · Modelpunkt '+fmt(modelDistance,1)+' km fra havnen':'')+' · Hentet '+GraceDmi.localTime(new Date(received).toISOString())));
}
function liveForecastError(kind,status=null){
 const error=Error(kind);error.forecastKind=kind;error.status=status;return error;
}
function liveForecastMessage(error){
 if(navigator.onLine===false)return ('Ingen internetforbindelse. Vejrudsigten kan ikke hentes.');
 if(error.name==='AbortError')return ('Vejrudsigten svarede ikke inden for tidsfristen.');
 if(error.forecastKind==='http'){
  if(error.status===429)return ('Open-Meteo har modtaget for mange forespørgsler (HTTP 429). Vent lidt, og prøv igen.');
  if(error.status>=500)return ('Open-Meteo melder midlertidig serverfejl')+' (HTTP '+error.status+').';
  return ('Open-Meteo afviste forespørgslen')+' (HTTP '+error.status+').';
 }
 if(error.forecastKind==='network')return ('Appen kunne ikke oprette forbindelse til Open-Meteo.');
 if(error.forecastKind==='data')return ('Open-Meteo svarede, men leverede ikke brugbare vinddata for perioden.');
 return ('Der opstod en fejl ved behandling af vejrudsigten i appen.');
}
async function fetchLiveForecast(port,pos,signal,count=8){
 const query=new URLSearchParams({latitude:pos.lat,longitude:pos.lon,models:forecastModel,hourly:Object.values(forecastParams).join(','),wind_speed_unit:'ms',forecast_hours:String(count+2),timezone:'GMT',timeformat:'unixtime',cell_selection:'nearest'});
 let response;
 try{response=await fetch('https://api.open-meteo.com/v1/forecast?'+query,{signal,credentials:'omit',cache:'no-store'});if(response.status===400){query.set('hourly',Object.values(forecastParams).filter(p=>p!=='visibility').join(','));response=await fetch('https://api.open-meteo.com/v1/forecast?'+query,{signal,credentials:'omit',cache:'no-store'});if(response.status===400){query.set('hourly',Object.values(forecastParams).filter(p=>p!=='visibility'&&p!=='pressure_msl').join(','));response=await fetch('https://api.open-meteo.com/v1/forecast?'+query,{signal,credentials:'omit',cache:'no-store'});}}}
 catch(error){if(error.name==='AbortError')throw error;throw liveForecastError('network');}
 if(!response.ok)throw liveForecastError('http',response.status);
 let result;try{result=await response.json();}catch(error){if(error.name==='AbortError')throw error;throw liveForecastError('data');}
 const capturedAt=Date.now(),rows=forecastRows(result,capturedAt,count);
 if(!rows.some(r=>Number.isFinite(r.wind)||Number.isFinite(r.gust)))throw liveForecastError('data');
 const point=Number.isFinite(result?.latitude)&&Number.isFinite(result?.longitude)?{lat:result.latitude,lon:result.longitude}:null;
 const snapshot=GraceLog.cleanDepartureForecast({model:forecastModel,port,requested:pos,point,capturedAt,rows:rows.slice(0,8)});
 return {result,snapshot,extendedRows:rows};
}
async function fetchDepartureForecast(key){
 if(quickPhase!=='start'||!$('trip-dialog').open||key!==forecastKey()||key!==forecastState.key)return;
 const gen=forecastState.generation,pos=dmiPosition(dmiStates.dep),port=dmiPort(dmiStates.dep),controller=new AbortController();forecastState.controller=controller;
 const timeout=setTimeout(()=>controller.abort(),25000),current=()=>gen===forecastState.generation&&quickPhase==='start'&&$('trip-dialog').open&&key===forecastKey();
 try{
  const [model,wind,pressure]=await Promise.allSettled([fetchLiveForecast(port,pos,controller.signal),GraceDmi.observeCurrentWind(pos,controller.signal),GraceDmi.observePressureTendency(pos,controller.signal)]);
  if(!current())return;
  forecastState.snapshot=model.status==='fulfilled'?model.value.snapshot:null;
  forecastState.loadedAt=forecastState.snapshot?.capturedAt??0;
  forecastState.currentWind=wind.status==='fulfilled'?wind.value:null;
  forecastState.pressure=pressure.status==='fulfilled'?pressure.value:null;
  forecastState.loading=false;
  if(model.status==='fulfilled'){
   try{renderDepartureForecast(model.value.snapshot.rows,model.value.result,pos,model.value.snapshot.capturedAt);}
   catch(error){console.warn('Vejrudsigt hentet, visningsfejl',error);$('forecast-status').textContent='Vejrudsigten er hentet, men kunne ikke vises korrekt. Tryk Opdatér for at prøve igen.';}
  }else clearDepartureForecast(liveForecastMessage(model.reason)+' Tryk Opdatér, eller fortsæt uden vejrudsigt.');
  renderCurrentWind(forecastState.currentWind,wind.status==='rejected'?(controller.signal.aborted?'DMI-opslaget nåede ikke at svare inden for 25 sekunder. Prøv Opdatér.':wind.reason?.meanReason||'Opslaget efter DMI-måling · 10-min middelvind mislykkedes. Prøv Opdatér.'):'');
  renderHistoricWindComparison(forecastState.snapshot?.rows??[]);
 }finally{clearTimeout(timeout);if(current()){forecastState.loading=false;forecastState.controller=null;$('forecast-refresh').disabled=false;renderStartWindAlert();}}
}
// Historical forecasts are immutable archived model runs, not observations or stitched reanalysis.
function archiveRequest(e){
 const referenceAt=GraceLog.danishUtc(e.depart),pos=e.harbourPosition??knownPosition(e.from),f=e.departureForecast;
 const count=Math.max(8,Math.min(48,GraceLog.windHistoryBounds(e.depart,e.arrive)?.count??8));
 const liveCorrect=f&&f.kind!=='archive'&&GraceLog.nameKey(f.port)===GraceLog.nameKey(e.from)&&pos&&Math.abs(pos.lat-f.requested.lat)<1e-5&&Math.abs(pos.lon-f.requested.lon)<1e-5&&referenceAt!==null&&f.capturedAt<referenceAt+60000&&f.rows[0].at<=Math.floor(referenceAt/3600000)*3600000+3600000&&f.rows.at(-1).at>referenceAt;
 if(liveCorrect&&count<=8)return {saved:true};
 if(e.quickActive&&!e.arrive)return f?{saved:true}:{reason:'Ingen afgangsprognose gemt; arkivopslag afventer afslutning.'};
 if(f&&f.kind==='archive'&&referenceAt===f.referenceAt&&f.port===e.from&&pos&&Math.abs(pos.lat-f.requested.lat)<1e-5&&Math.abs(pos.lon-f.requested.lon)<1e-5&&f.rows.length>=count)return {saved:true};
 if(referenceAt===null)return {reason:'Afgangstidspunktet er ikke entydigt i dansk tid.'};
 if(referenceAt>Date.now())return {reason:'Afgang ligger i fremtiden.'};
 const runAt=GraceLog.archiveRunAt(referenceAt);
 if(runAt<GraceLog.archiveForecastCutoff)return {reason:'Turen ligger før DMI-modelarkivet (fra 2. april 2026).'};
 if(!pos)return {reason:'Afgangshavnens koordinater mangler.'};
 const key=JSON.stringify([e.id,e.depart,e.arrive,e.from,pos.lat,pos.lon,e.createdAt,count]);
 return {key,referenceAt,pos,runAt,count,positionSource:e.harbourPosition?'trip':'registry'};
}
function renderArchiveStatus(){
 const status=$('archive-summary');
 const states=entries.map(e=>archiveRequest(e)),saved=states.filter(x=>x.saved).length,eligible=states.filter(x=>x.key),failed=eligible.filter(x=>archiveState.attempts.has(x.key)).length,unavailable=states.filter(x=>x.reason).length;
 status.textContent=saved+' af '+entries.length+' sejladser med vejrudsigt'+(archiveState.running?' · Henter historiske vejrudsigter…':eligible.length?(failed?' · '+failed+' opslag uden resultat'+(eligible.length>failed?' · '+(eligible.length-failed)+' afventer':''):' · '+eligible.length+' afventer'):'')+(unavailable?' · '+unavailable+' uden mulig arkivsøgning':'')+ (archiveState.paused?' · Prøv igen senere':'')+(navigator.onLine===false?' · Offline':'')+'.';
 renderWeatherUpdateButton();
}
function archiveStatusText(e){
 const req=archiveRequest(e);
 if(req.reason)return req.reason;
 if(req.saved)return '';
 if(archiveState.current===req.key)return 'Henter historisk vejrudsigt for turen…';
 if(archiveState.attempts.has(req.key))return archiveState.attempts.get(req.key);
 if(navigator.onLine===false)return 'Historisk vejrudsigt hentes, når internetforbindelsen er tilbage.';
 if(archiveState.paused)return 'Arkivet har midlertidigt begrænset antallet af opslag. Prøv igen senere.';
 if(!storageOk)return 'Lokal lagring er ikke tilgængelig. Gem en sikkerhedskopi først.';
 return 'Den historiske vejrudsigt hentes automatisk.';
}
function scheduleArchiveForecasts(){
 renderArchiveStatus();
 if(weatherUpdateState.running||bulkDmiState.running||archiveState.running||archiveState.paused||archiveState.timer!==null||navigator.onLine===false||!storageOk||!entries.some(e=>{const r=archiveRequest(e);return r.key&&!archiveState.attempts.has(r.key)&&!quickWeatherJobs.has(e.id)&&!($('trip-dialog').open&&editing===e.id);}))return;
 archiveState.timer=setTimeout(()=>{archiveState.timer=null;return fetchArchiveForecasts();},500);
}
async function downloadArchiveForecast(e,req){
 const {referenceAt,pos}=req;
 // Single Runs returns one exact initialization. Search only older cycles, not later runs.
 for(let runAt=req.runAt,attempt=0;attempt<3&&runAt>=GraceLog.archiveForecastCutoff;attempt++,runAt-=GraceLog.archiveForecastCycle){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);
  try{
   const query=new URLSearchParams({latitude:pos.lat,longitude:pos.lon,models:forecastModel,hourly:Object.values(forecastParams).filter(p=>p!=='visibility'&&p!=='pressure_msl').join(','),wind_speed_unit:'ms',timezone:'GMT',cell_selection:'nearest',run:new Date(runAt).toISOString().slice(0,16)});
   const response=await fetch('https://single-runs-api.open-meteo.com/v1/forecast?'+query,{signal:controller.signal,credentials:'omit',cache:'no-store'});
   if([400,404,410].includes(response.status))continue;
   if(response.status===429)throw Object.assign(Error('Arkivet har midlertidigt begrænset antallet af opslag. Prøv igen senere.'),{pause:true});
   if(!response.ok)throw Error('Historisk vejrudsigt kunne ikke hentes (HTTP '+response.status+').');
   const result=await response.json(),rows=forecastRows(result,referenceAt,req.count??8);
   if(!rows.some(r=>Number.isFinite(r.wind)||Number.isFinite(r.gust)))continue;
   return GraceLog.cleanDepartureForecast({kind:'archive',model:forecastModel,port:e.from,requested:pos,point:Number.isFinite(result.latitude)&&Number.isFinite(result.longitude)?{lat:result.latitude,lon:result.longitude}:null,capturedAt:Date.now(),referenceAt,runAt,positionSource:req.positionSource,rows});
  }finally{clearTimeout(timeout);}
 }
 throw Error('Ingen tilgængelig historisk vejrudsigt i de undersøgte modelkørsler.');
}
async function fetchArchiveForecasts(retry=false){
 if(bulkDmiState.running||archiveState.running||navigator.onLine===false||!storageOk)return;
 if(retry){archiveState.attempts.clear();archiveState.paused=false;}
 if(archiveState.paused)return;
 clearTimeout(archiveState.timer);archiveState.timer=null;
 archiveState.running=true;
 const redraw=()=>{renderArchiveStatus();if(view==='analysis'){const e=selectedAnalysisTrip();if(e)renderForecastComparison(e);}};
 redraw();
 try{
  // Sequential requests and incremental persistence avoid request bursts and protect existing forecasts.
  for(const old of GraceLog.chronological(entries).reverse()){
   if(bulkDmiState.running||navigator.onLine===false||!storageOk)break;
   const e=entries.find(x=>x.id===old.id);if(!e)continue;
   const req=archiveRequest(e);
   if(!req.key||archiveState.attempts.has(req.key)||quickWeatherJobs.has(e.id)||($('trip-dialog').open&&editing===e.id))continue;
   archiveState.current=req.key;redraw();
   try{
    const snapshot=await downloadArchiveForecast(e,req),live=entries.find(x=>x.id===e.id);
    // Only attach to the same trip/departure/harbour. Merge with the current record; do not overwrite manual or DMI data.
    if(!live||archiveRequest(live).key!==req.key||quickWeatherJobs.has(e.id)||($('trip-dialog').open&&editing===e.id))continue;
    const updated={...live,...(live.departureForecast&&live.departureForecast.kind!=='archive'?{originalDepartureForecast:live.originalDepartureForecast??live.departureForecast}:{}),departureForecast:snapshot,updatedAt:new Date().toISOString()};
    entries=entries.map(x=>x.id===live.id?updated:x);
    const saved=await persist();if(view==='log')renderLog();if(!saved)break;
   }catch(err){
    archiveState.attempts.set(req.key,err?.name==='AbortError'?'Opslaget fik timeout. Prøv igen.':err?.message||'Historisk vejrudsigt kunne ikke hentes.');
    if(err?.pause){archiveState.paused=true;break;}
    if(navigator.onLine===false)break;
   }finally{archiveState.current=null;redraw();}
  }
 }finally{archiveState.running=false;archiveState.current=null;redraw();scheduleArchiveForecasts();}
}
$('forecast-refresh').addEventListener('click',()=>scheduleDepartureForecast(true));
if(typeof window.addEventListener==='function')window.addEventListener('online',()=>{if(quickPhase==='start'&&$('trip-dialog').open)scheduleDepartureForecast(true);});
function dmiDelta(a,b){
 return a?.pressure&&b?.pressure?Math.round((b.pressure.value-a.pressure.value)*10)/10:null;
}
function renderDmiDelta(target,a,b,trendAbove=false){
 const delta=dmiDelta(a,b);target.replaceChildren();target.hidden=delta===null;if(delta===null)return target;
 const ta=Date.parse(a.pressure.observedAt),tb=Date.parse(b.pressure.observedAt),minutes=Math.round((tb-ta)/60000);
 target.append(el('span','','Ændring i DMI-lufttryk: '),el('strong','',(delta>0?'+':'')+fmt(delta,1)+' hPa'));
 if(Number.isFinite(minutes)){
  target.append(el('span','',minutes<0?' · ankomstmålingen ligger ':' over '),el('strong','',formatHours(Math.abs(minutes)/60)),el('span','',minutes<0?' før afgangsmålingen':' mellem DMI-målingerne'));
 }else target.append(el('span','',' · ukendt tidsinterval'));
 if(a.pressure.stationId!==b.pressure.stationId)target.append(el('span','small',' · Målt ved forskellige stationer; ændringen kan også være geografisk.'));
 else if(minutes>0){
  const rate=delta*180/minutes,rounded=Math.sign(rate)*Math.round(Math.abs(rate)*10)/10;
  const label=delta===0?'Uændret lufttryk':pressureTrendMagnitude(rate)+' '+(delta<0?'faldende':'stigende')+' lufttryk';
  target.append(el('span','',' · '),el('strong','',label+' over turen'));
  if(minutes!==180)target.append(el('span','',rounded===0&&delta!==0?' (gennemsnitlig ændring under 0,1 hPa pr. 3 timer)':' (gennemsnit '+(rounded>0?'+':'')+fmt(rounded,1)+' hPa pr. 3 timer)'));
  if(trendAbove){target.append(el('span','','.'),el('div','pressure-trend-reference','Se de målte 3-timers tendenser ovenfor.'));}
  else if(minutes===180){const interpretation=pressureTrend(delta).split(' · ').slice(1).join(' · ');if(interpretation)target.append(el('span','',' · '+interpretation));}
 }
 return target;
}
function appendPressureCalculation(target,a,b){
 const delta=dmiDelta(a,b);if(delta===null)return target;
 const minutes=Math.round((Date.parse(b.pressure.observedAt)-Date.parse(a.pressure.observedAt))/60000);
 const signed=v=>(v>0?'+':'')+fmt(v,1),precise=v=>fmt(v,6);
 const info=el('details','pressure-calculation');info.append(el('summary','','Se beregningen'));
 const exact=Math.abs((b.pressure.value-a.pressure.value)-delta)<1e-8;
 info.append(el('p','small','Ankomst '+GraceDmi.localTime(b.pressure.observedAt)+': '+precise(b.pressure.value)+' hPa − afgang '+GraceDmi.localTime(a.pressure.observedAt)+': '+precise(a.pressure.value)+' hPa '+(exact?'=':'≈')+' '+signed(delta)+' hPa.'));
 if(minutes>0&&a.pressure.stationId===b.pressure.stationId){
  const rate=delta*180/minutes,rounded=Math.sign(rate)*Math.round(Math.abs(rate)*10)/10;
  info.append(el('p','small',signed(delta)+' hPa × (180 min / '+minutes+' min) '+(Math.abs(rate-rounded)<1e-8?'=':'≈')+' '+signed(rounded)+' hPa pr. 3 timer.'));
  info.append(el('p','small','Tallet er sejladsens gennemsnitlige trykændring omregnet til tre timer. DMI’s 3-timers tendens ved afgang viser trykændringen i de tre timer før afgangsmålingen. Tendensen ved ankomst viser ændringen i de tre timer før ankomstmålingen.'));
 }
 target.append(info);return target;
}

let stationPickerId='',stationPickerGeneration=0,stationPickerLoading=false,stationPickerMessage='';
function updateStationMapButton(select){
 const button=$(select.id+'-map');if(!button)return;
 button.textContent=(select.selectedOptions[0]?.textContent||'Automatisk')+' · Vælg på kort';
}
function stationPickerStates(){return stationPickerId==='history-station'?[dmiStates.dep,dmiStates.arr]:[stationPickerId==='dmi-arr-wind-station'?dmiStates.arr:dmiStates.dep];}
function mapStationCoordinate(station,ports){
 if(Number.isFinite(station.lat)&&Number.isFinite(station.lon))return {lat:station.lat,lon:station.lon};
 // Saved or offline measurements may not contain coordinates. Match the station's
 // ID to the embedded catalogue, preferring the location consistent with saved distance.
 const known=(portStationSnapshot.metObs??[]).filter(s=>s.id===station.id);
 const score=s=>Math.min(...ports.map(p=>{const km=GraceDmi.km(p,s),expected=station.distances?.[p.role]??station.distanceKm;return Number.isFinite(expected)?Math.abs(km-expected):km;}),Infinity);
 return known.sort((a,b)=>score(a)-score(b))[0]??null;
}
function meaningfulStationName(name){return !!name&&!/^(ukendt|(?:DMI-)?station(?:\s|$))/i.test(name);}
function stationLabel(station,position){
 if(meaningfulStationName(station.name))return station.name;
 const list=(portStationSnapshot.metObs??[]).filter(s=>s.id===station.id&&s.name);
 if(position)list.sort((a,b)=>GraceDmi.km(position,a)-GraceDmi.km(position,b)||Number(b.active)-Number(a.active));
 else list.sort((a,b)=>Number(b.active)-Number(a.active));
 return list[0]?.name||'DMI-station '+station.id;
}
function stationPickerCandidates(){
 const states=stationPickerStates(),ports=states.flatMap(state=>{const p=dmiPosition(state);return p?[{...p,name:dmiPort(state),role:state===dmiStates.dep?'afgang':'ankomst'}]:[];});
 const candidates=new Map();
 for(const state of states){
  const role=state===dmiStates.dep?'afgang':'ankomst',reading=state.reading;
  for(const s of [...state.stations,...[reading,reading?.gust,reading?.peakWind].filter(m=>m?.stationId&&Number.isFinite(m.distanceKm)).map(m=>({id:m.stationId,name:m.stationName,distanceKm:m.distanceKm}))]){
   if(!s.id||!Number.isFinite(s.distanceKm)||s.distanceKm>40)continue;
   const prior=candidates.get(s.id)??{id:s.id,name:s.name,distances:{}};prior.distances[role]=s.distanceKm;if(!meaningfulStationName(prior.name)&&meaningfulStationName(s.name))prior.name=s.name;if(Number.isFinite(s.lat)&&Number.isFinite(s.lon)){prior.lat=s.lat;prior.lon=s.lon;}candidates.set(s.id,prior);
  }
 }
 if(stationPickerId==='history-station'&&historyState.reading&&historyState.key===windHistoryKey()){
  const r=historyState.reading,prior=candidates.get(r.stationId)??{id:r.stationId,name:r.stationName,distances:{}};
  for(const [role,k] of [['afgang','distanceDepartureKm'],['ankomst','distanceArrivalKm']])if(Number.isFinite(r[k])&&r[k]<=40)prior.distances[role]??=r[k];
  if(Object.keys(prior.distances).length)candidates.set(prior.id,prior);
 }
 const stations=[...candidates.values()].map(s=>{const position=mapStationCoordinate(s,ports);return {...s,position,name:stationLabel(s,position)};}).sort((a,b)=>Math.min(...Object.values(a.distances))-Math.min(...Object.values(b.distances)));
 return {ports,stations};
}
function refreshStationPicker(){
 const dialog=$('wind-station-map-dialog');if(!dialog?.open||!stationPickerId)return;
 const select=$(stationPickerId),{ports,stations}=stationPickerCandidates(),canvas=$('station-map-canvas'),pins=$('station-map-pins'),list=$('station-map-choices'),c=canvas.getContext('2d');
 pins.replaceChildren();list.replaceChildren();const w=canvas.width,h=canvas.height;
 $('station-map-subtitle').textContent=stationPickerId==='history-station'?'Stationer med vinddata ved afgang eller ankomst. Historiske timeværdier kontrolleres ved opslag.':'Stationer med vinddata inden for 40 km af den valgte havn og tidspunktets sidste time.';
 $('station-map-status').textContent=stationPickerLoading?'Finder relevante stationer…':stationPickerMessage||(!stations.length?'Ingen stationer med bekræftede vinddata fundet. Kontrollér havn og tidspunkt, eller prøv igen med internetforbindelse.':stations.length+' relevante stationer. Tryk på et nummer på kortet eller vælg stationen nedenfor.');
 $('station-map-auto').textContent=select.options[0]?.textContent||'Automatisk valg';
 const points=[...ports,...stations.map(s=>s.position).filter(Boolean)];
 const center=points.length?{lat:(Math.min(...points.map(p=>p.lat))+Math.max(...points.map(p=>p.lat)))/2,lon:(Math.min(...points.map(p=>p.lon))+Math.max(...points.map(p=>p.lon)))/2}:{lat:56,lon:11};
 const latSpan=Math.max(.35,...points.map(p=>Math.abs(p.lat-center.lat)*2+.22)),lonSpan=Math.max(.55,...points.map(p=>Math.abs(p.lon-center.lon)*2+.35));
 const projection=portProjection(canvas,{...center,zoom:Math.min(15,4.2/latSpan,9/lonSpan)}),{x,y}=projection;
 c.fillStyle='#dceef2';c.fillRect(0,0,w,h);c.fillStyle='#f6f3e7';c.strokeStyle='#a9b5ae';c.lineWidth=1;
 for(const poly of DenmarkLand){c.beginPath();for(const ring of poly){if(!ring.length)continue;c.moveTo(x(ring[0][0]),y(ring[0][1]));for(const p of ring.slice(1))c.lineTo(x(p[0]),y(p[1]));c.closePath();}c.fill('evenodd');c.stroke();}
 c.font='600 13px system-ui';c.fillStyle='#1b4e60';c.textAlign='left';
 for(const p of ports){c.beginPath();c.arc(x(p.lon),y(p.lat),5,0,Math.PI*2);c.fill();c.fillText(p.name,Math.min(w-100,x(p.lon)+9),Math.max(14,y(p.lat)-8));}
 const placed=[];stations.forEach((s,i)=>{
  const title=s.name+' · '+Object.entries(s.distances).map(([role,km])=>fmt(km,1)+' km fra '+role).join(' · ');
  const pick=()=>chooseStationFromMap(s.id),checked=select.value===s.id,button=el('button','button compact');button.type='button';
  button.append(el('span','station-number',String(i+1)),el('span','',title));button.setAttribute('aria-pressed',String(checked));button.addEventListener('click',pick);list.append(button);
  if(!s.position)return;
  const px=x(s.position.lon),py=y(s.position.lat);let left=px,top=py;
  // Offset only overlapping markers and draw a leader back to the exact location.
  for(let k=0;k<12&&placed.some(p=>Math.hypot(p.x-left,p.y-top)<42);k++){const angle=k*2.4;left=Math.max(22,Math.min(w-22,px+42*Math.cos(angle)));top=Math.max(22,Math.min(h-22,py+42*Math.sin(angle)));}
  if(Math.hypot(left-px,top-py)>1){c.strokeStyle='#326781';c.beginPath();c.moveTo(px,py);c.lineTo(left,top);c.stroke();}
  placed.push({x:left,y:top});const pin=el('button','station-map-pin',String(i+1));pin.type='button';pin.style.left=(left/w*100)+'%';pin.style.top=(top/h*100)+'%';pin.title=title;pin.setAttribute('aria-label',title);pin.setAttribute('aria-pressed',String(checked));pin.addEventListener('click',pick);pins.append(pin);
 });
}
function chooseStationFromMap(id){
 const select=$(stationPickerId);if(!select)return;
 if(id&&!Array.from(select.options).some(o=>o.value===id)){const station=stationPickerCandidates().stations.find(s=>s.id===id);if(!station)return;select.append(new Option(station.name,id));}
 const changed=select.value!==id;select.value=id;$('wind-station-map-dialog').close();
 if(changed)select.dispatchEvent(new Event('change',{bubbles:true}));
}
async function openStationPicker(id){
 stationPickerId=id;const gen=++stationPickerGeneration;stationPickerLoading=false;stationPickerMessage='';
 $('wind-station-map-dialog').showModal();refreshStationPicker();
 const states=stationPickerStates(),pending=states.filter(s=>!s.stations.length&&!!dmiPosition(s)&&GraceLog.localDateValid(dmiDate(s))&&navigator.onLine!==false);
 if(!pending.length)return;
 stationPickerLoading=true;refreshStationPicker();
 await Promise.allSettled(pending.map(async state=>{
  const key=dmiLookupKey(state),pos=dmiPosition(state),port=dmiPort(state),date=dmiDate(state),controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),25000);
  try{
   const fresh=await GraceDmi.observe(pos,port,date,controller.signal);
   if(gen===stationPickerGeneration&&$('wind-station-map-dialog').open&&key===dmiLookupKey(state)){
    state.stations=fresh.windStations??[];renderWindStation(state);syncWindHistoryUi();
   }
  }finally{clearTimeout(timeout);}
 }));
 if(gen!==stationPickerGeneration||!$('wind-station-map-dialog').open)return;
 stationPickerLoading=false;refreshStationPicker();
}
for(const id of ['dmi-wind-station','dmi-arr-wind-station','history-station'])$(id+'-map').addEventListener('click',()=>openStationPicker(id));
for(const id of ['station-map-close','station-map-cancel'])$(id).addEventListener('click',()=>$('wind-station-map-dialog').close());
$('station-map-auto').addEventListener('click',()=>chooseStationFromMap(''));
$('wind-station-map-dialog').addEventListener('close',()=>{stationPickerGeneration++;stationPickerLoading=false;stationPickerId='';});

function renderWindStation(state){
 const select=dmiEl(state,'wind-station'),w=state.reading;
 const choices=new Map(state.stations.map(s=>[s.id,s]));
 for(const m of [w,w?.gust,w?.peakWind])if(m?.stationId&&!choices.has(m.stationId))choices.set(m.stationId,{id:m.stationId,name:m.stationName,distanceKm:m.distanceKm});
 if(state.stationChoice&&!choices.has(state.stationChoice))choices.set(state.stationChoice,{id:state.stationChoice,name:'Ukendt DMI-station',distanceKm:null});
 select.replaceChildren(new Option('Automatisk · nærmeste med vinddata',''));
 for(const s of choices.values())select.append(new Option(stationLabel(s,Number.isFinite(s.lat)&&Number.isFinite(s.lon)?s:mapStationCoordinate(s,dmiPosition(state)?[{...dmiPosition(state),role:state===dmiStates.dep?'afgang':'ankomst'}]:[]))+(Number.isFinite(s.distanceKm)?' · '+fmt(s.distanceKm,1)+' km':''),s.id));
 select.value=state.stationChoice;
 updateStationMapButton(select);refreshStationPicker();
}
function renderDmi(state){
 const w=state.reading;renderWindStation(state);updateDmiCompactSummary(state);
 dmiEl(state,'result').hidden=!w;dmiEl(state,'remove').hidden=!w;
 const target=dmiEl(state,'value');target.replaceChildren();
 const nearest=[w?.speed!==null&&w?.speed!==undefined?w:null,w?.gust,w?.peakWind,w?.pressure,w?.temperature,w?.weatherCode,w?.cloudCover].filter(m=>m&&Number.isFinite(m.distanceKm)).sort((a,b)=>a.distanceKm-b.distanceKm)[0];
 const near=dmiEl(state,'nearest');near.hidden=!nearest;near.textContent=nearest?'Nærmeste station med data: '+nearest.stationName+' · '+fmt(nearest.distanceKm,1)+' km i luftlinje fra havnen':'';
 const meta=dmiEl(state,'meta');
 meta.textContent='';meta.hidden=true;
 if(w){
  const rows=dmiRows(w).slice(3),present=rows.map(r=>r[1]).filter(Boolean),first=present[0];
  const sharedStation=!!first&&present.every(m=>m.stationId===first.stationId&&m.stationName===first.stationName&&m.distanceKm===first.distanceKm);
  const sharedTime=!!first&&present.every(m=>Date.parse(m.observedAt)===Date.parse(first.observedAt));
  const source=m=>m.stationName+' · '+fmt(m.distanceKm,1)+' km';
  const compactTimestamp=m=>'Målt '+GraceDmi.localTime(m.observedAt);
  for(const [label,m,value] of rows){
   const row=el('div','dmi-reading'),provenance=el('span','dmi-provenance');
   if(m){
    provenance.textContent=sharedStation?(sharedTime?'':compactTimestamp(m)):source(m)+' · '+compactTimestamp(m);
    row.setAttribute('title',dmiProvenance(m));
   }
   provenance.hidden=!provenance.textContent;
   row.append(el('span','',label),dmiDisplayValue(w,label,m,value),provenance);
   target.append(row);
  }
  const lines=[];
  if(sharedStation){
   lines.push(nearest&&nearest.stationId===first.stationId&&nearest.distanceKm===first.distanceKm?'Vejrmålinger fra stationen ovenfor':'Vejrmålinger: '+source(first));
   if(sharedTime)lines.push(compactTimestamp(first));
  }
  if(present.length)lines.push('Dansk tid');
  if(state.stationChoice&&!w.stationId)lines.push('Valgt vindstation har ingen '+GraceLog.dmiWindLabels.current);
  meta.textContent=lines.join(' · ');meta.hidden=!lines.length;
 }
 renderDmiDelta($('dmi-delta'),dmiStates.dep.reading,dmiStates.arr.reading);
 refreshWindHistoryComparison();
 renderFormWindComparison();
}
const historySeries=[['mean',GraceLog.dmiWindLabels.hourly,'#156d87'],['peak',GraceLog.dmiWindLabels.peak,'#b35100'],['gust',GraceLog.dmiWindLabels.gust,'#be4646']];
const forecastHistorySeries=[['forecastWind',GraceLog.dmiWindLabels.forecastMean,historySeries[0][2],true],['forecastGust',GraceLog.dmiWindLabels.forecastGust,historySeries[2][2],true]];
 for(const [row,key,label] of [[historySeries[0],'mean',()=>GraceLog.dmiWindLabels.hourly],[historySeries[1],'dmiPeak',()=>GraceLog.dmiWindLabels.peak],[historySeries[2],'gust',()=>GraceLog.dmiWindLabels.gust],[forecastHistorySeries[0],'mean',()=>GraceLog.dmiWindLabels.forecastMean],[forecastHistorySeries[1],'gust',()=>GraceLog.dmiWindLabels.forecastGust]]){Object.defineProperty(row,1,{get:label});Object.defineProperty(row,2,{get:()=>termColor(key)});}

const windBarClockFormat=new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const windBarDayFormat=new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',year:'numeric',month:'2-digit',day:'2-digit'});

// Selecting a plotted point selects the interval ENDING at that point.
// Clicking between plotted points selects the interval containing that time.

// Compare like with like only; a 10-minute mean is never a full-hour mean.

function appendWindHistoryInfo(extras,w,dep=null,arr=null,withForecast=false,options={}){
 const bounds=w?GraceLog.windHistoryBounds(w.depart,w.arrive):null;
 if(!bounds&&!options.forecast)return;
 const info=el('details','info-box');info.setAttribute('data-measurement-guide','true');info.append(el('summary','','Om målingerne'));
 const forecast=options.forecast||withForecast;
 const heading=(text,section=false)=>info.append(el('h4','measurement-info-heading'+(section?' measurement-info-section':''),text));
 const list=()=>el('ul','analysis-explanation');
 const item=(label,explanation)=>{const line=el('li','');line.append(el('strong','',label+': '),document.createTextNode(explanation));return line;};
 if(forecast)heading('Vejrudsigt vs. faktiske målinger',true);
 if(bounds){
  heading(options.analysis?'Faktiske vindmålinger (fuldt optrukne linjer og spyd)':'Faktiske vindmålinger (fuldt optrukne kurver)');
  const measured=list();
  measured.append(item('Målestation',w.stationName+' (målingerne ved afgang og ankomst kan dog stamme fra andre stationer og kortere perioder).'),item('Tidsrum','Punkterne dækker den foregående klokketime. Lyse punkter og linjer viser delvise timer, som ikke indgår i statistikken. Åbne diamanter ved afgang og ankomst er særskilte stationsmålinger, ikke ekstra timeværdier. Linjerne forbinder sammenhængende timeværdier.'));
  info.append(measured);
 }else if(forecast){
  heading(options.analysis?'Faktiske vindmålinger (fuldt optrukne linjer og spyd)':'Faktiske vindmålinger (fuldt optrukne kurver)');
  info.append(el('p','help','Der er endnu ingen historiske DMI-vindmålinger for sejladsen.'));
 }
 if(forecast){
  heading('Vejrudsigt (stiplede kurver)');
  const predicted=list();
  predicted.append(item('Model','DMI HARMONIE AROME via Open-Meteo (beregnet for et modelpunkt nær afgangshavnen – et punkt i modellens beregningsnet, ikke en fysisk målestation).'),item('Datafangst','Ved afgang gemmes normalt 8 timeværdier fra næste hele klokkeslæt. Den opdaterede GPS-prognose undervejs overskriver ikke afgangsprognosen. Vejranalysen bruger afgangsprognosen eller en arkiveret modelkørsel fra før afgang (op til 48 timeværdier, hvis de findes).'));
  const f=options.forecast;
  if(f){
   const stamp=t=>Number.isFinite(t)?GraceDmi.localTime(new Date(t).toISOString()).replace(/,\s*/,' kl. '):'Ikke registreret';
   const details=f.kind==='archive'?item('Arkivinfo','Modelkørsel startet '+stamp(f.runAt)+' (mindst 3 timer før afgang). Hentet '+stamp(f.capturedAt)+'.'):item('Gemt ved afgang','Hentet '+stamp(f.capturedAt)+'.');
   if(f.kind==='archive')details.append(document.createTextNode(' '),el('em','','(Det vides ikke, om udsigten var offentliggjort inden afgang).'));
   if(f.positionSource==='registry')details.append(document.createTextNode(' Havnens position stammer fra stedregistret.'));
   predicted.append(details);
  }
  info.append(predicted);
  heading('Hvorfor kan kurverne afvige fra hinanden?',true);
  info.append(el('p','help','DMI’s vindmålinger og DMI-vejrudsigten opgøres på lidt forskellige måder:'));
  const wrap=el('div','measurement-table-wrap'),table=el('table','measurement-table'),thead=el('thead'),tbody=el('tbody'),header=el('tr');
  wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Sammenligning af vindmålinger og vejrudsigt');wrap.setAttribute('tabindex','0');
  for(const label of ['Kurve','DMI’s måling (faktisk)','DMI-vejrudsigten (beregnet)']){const th=el('th','',label);th.setAttribute('scope','col');header.append(th);}
  thead.append(header);
  for(const [key,label,actual,predicted] of [
   ['gust',term('gust'),GraceLog.dmiWindLabels.gust+': højeste målte 3-sekunders vindstød i timen.',GraceLog.dmiWindLabels.forecastGust+': højeste forventede vindstød 10 m over overfladen i den foregående time (ikke et målt 3-sekunders vindstød).'],
   ['mean',GraceLog.dmiWindLabels.hourly,'Gennemsnit af typisk seks 10-minutters målinger i den foregående time.',GraceLog.dmiWindLabels.forecastMean+': forventet vind 10 m over overfladen ved klokkeslættet, ikke et gennemsnit af den foregående time.'],
   ['peak',GraceLog.dmiWindLabels.peak,'Højeste 10-minutters middelvind i timen.','Har ingen tilsvarende kurve i vejrudsigten.']
  ]){
   const row=el('tr'),th=el('th','',label);
   th.setAttribute('scope','row');
   th.style.color='color-mix(in srgb,'+historySeries.find(([seriesKey])=>seriesKey===key)[2]+' 55%,var(--ink))';
   row.append(th,el('td','',actual),el('td','',predicted));tbody.append(row);
  }
  table.append(thead,tbody);wrap.append(table);info.append(wrap);
  const note=el('p','help');note.append(el('em','','Bemærk: '),document.createTextNode('Afvigelser kan skyldes selve udsigten, forskellige målemetoder og lokale vindforhold ved modelpunkt og målestation. Grafen viser afvigelser, ikke årsager, og viser ikke nødvendigvis den vind, '+GraceVessel.name+' oplevede.'));info.append(note);
 }
 if(options.compare){
  heading('Sådan læser du præcisionstallene',true);
  info.append(el('p','help','Tallene bygger kun på hele klokketimer, der ligger inden for afgang og ankomst, og hvor der findes både en DMI-måling og en tilsvarende værdi fra DMI-vejrudsigten. Delvise timer kan ikke opdeles præcist og indgår ikke.'));
  const precision=list(),bias=el('li');
  bias.append(el('strong','',term('bias')),document.createTextNode(' '),el('em','','(vejrudsigt minus måling)'),document.createTextNode(' – Viser, om udsigten generelt over- eller undervurderer vinden:'));
  const signs=el('ul','precision-signs');
  signs.append(item('Plus (+)','Udsigten ligger i snit for højt.'),item('Minus (−)','Udsigten ligger i snit for lavt.'));
  const warning=el('li');warning.append(el('em','','Bemærk: '),document.createTextNode('For høje og for lave værdier udligner hinanden i dette tal.'));signs.append(warning);bias.append(signs);
  precision.append(item(term('mae'),'Viser den gennemsnitlige afvigelse i de sammenlignelige timer, hvor alle forskelle regnes som positive tal. Jo tættere på 0, jo tættere ligger udsigten på målingerne.'),bias,item(term('maxDeviation'),'Den største enkeltstående afvigelse (op eller ned) i én time under sejladsen.'));
  info.append(precision);
  const example=el('p','measurement-example');example.append(el('strong','','Eksempel: '),document.createTextNode('Er udsigten 2 m/s for høj i én time (+2) og 2 m/s for lav i den næste (−2), bliver '),el('strong','',term('mae')+' = 2 m/s'),document.createTextNode(', mens '),el('strong','',term('bias')+' = 0 m/s'),document.createTextNode('.'));info.append(example);
 }
 heading(bounds?'Datadækning og kilder':'Kilder',true);
 const coverage=list();
 if(bounds){
  const points=w.points,values=points.flatMap(p=>historySeries.filter(([k])=>Number.isFinite(p[k])).map(([k])=>p.qc?.[k]??'unknown')),checked=values.filter(q=>q==='manual').length;
  const data=item('Datadækning',points.length+' af '+bounds.count+' timer har mindst én vindværdi. '+checked+' af '+values.length+' værdier er markeret manuelt kvalitetssikrede af DMI.');data.append(document.createTextNode(' '),el('em','','(Manglende markering betyder ikke i sig selv, at en værdi er forkert).'));coverage.append(data);
 }
 const links=el('li');links.append(el('strong','','Kilder: '));
 const dmi=el('a','','DMI – Klimadata (vindmålinger)'),om=el('a','','Open-Meteo (DMI-vejrudsigten)');dmi.href='https://www.dmi.dk/friedata/dokumentation/climate-data';om.href='https://open-meteo.com/en/docs';
 for(const a of [dmi,om]){a.target='_blank';a.rel='noopener noreferrer';}
 if(bounds)links.append(dmi);if(forecast){if(bounds)links.append(document.createTextNode(' · '));links.append(om);}coverage.append(links);info.append(coverage);
 if(bounds){const box=el('div','history-comparisons');populateHistoryComparisons(box,w,dep,arr);info.append(box);}
 extras.append(info);
}
function renderWindHistory(){
 const container=$('history-result'),extras=$('history-extras');
 disconnectWindCurve(container);container.historyCanvas=null;container.replaceChildren();extras.replaceChildren();
 container.hidden=extras.hidden=$('wind-history-panel').hidden=!historyState.reading;
 $('history-fetch').textContent=historyState.reading?'Genhent manuelt':'Hent manuelt';
 if(historyState.reading){const w=historyState.reading;appendWindHistory(container,{...w,ownObservations:GraceLog.plottedObservations(formOwnWindEntry(),w.arrive)},dmiStates.dep.reading,dmiStates.arr.reading,extras);}
 renderFormWindComparison();
}
function scheduleWindHistory(){
 if(quickPhase)return;
 if(!$('trip-dialog').open||historyState.reading||historyState.controller||historyState.timer!==null)return;
 if(!$('history-auto').checked){historyStatus('Automatisk opslag er slået fra. Du kan hente grafen manuelt.');return;}
 const depart=$('depart').value,arrive=$('arrive').value,bounds=GraceLog.windHistoryBounds(depart,arrive);
 if(!bounds){historyStatus('Angiv afgang og ankomst (maks. 31 døgn).');return;}
 if(GraceLog.danishUtc(arrive)>Date.now()){historyStatus('Turen er endnu ikke afsluttet. Vindgrafen kan først hentes bagefter.');return;}
 if(!navigator.onLine){historyStatus('Ingen internetforbindelse. Grafen kan hentes senere.','error');return;}
 const station=historyStation(),d=dmiStates.dep;
 if(!station){
   if(!dmiPosition(d)){historyStatus('Angiv afgangshavn for at finde en vindstation.');return;}
   if(d.timer!==null||d.controller){historyStatus('Afventer DMI-vindstation ved afgang…');return;}
   if(!dmiEl(d,'auto').checked){historyStatus('Vælg en vindstation, eller hent grafen manuelt.');return;}
   historyStatus('Ingen vindstation fundet endnu. Vælg \'Hent manuelt\' for at prøve igen.');return;
 }
 const key=windHistoryKey();
 if(historyState.attempted===key)return;
 historyStatus('Klar til automatisk opslag hos DMI…');
 // Wait until date, time and station changes settle; re-use the station fetched by DMI.
 historyState.timer=setTimeout(()=>{historyState.timer=null;if(key===windHistoryKey()&&$('trip-dialog').open&&$('history-auto').checked)return fetchWindHistory();renderTripWeatherProgress();},900);renderTripWeatherProgress();
}
function syncWindHistoryUi(){
 const choices=windHistoryStations(),auto=historyAutoStation(),select=$('history-station');
 select.replaceChildren(new Option('Automatisk · '+(auto?.name??'afgangens vindstation'),''));
 for(const s of choices.values()){const suffix=Object.entries(s.distances).map(([k,v])=>fmt(v,1)+' km fra '+k).join(' · ');select.append(new Option(s.name+(suffix?' · '+suffix:''),s.id));}
 select.value=historyState.choice;updateStationMapButton(select);refreshStationPicker();
 const key=windHistoryKey();
 if(key!==historyState.key){
  stopWindHistory();historyState.key=key;historyState.attempted='';historyState.reading=null;
  // Clearing a reading can remove the fallback station; recompute the key.
  historyState.key=windHistoryKey();renderWindHistory();
 }
 scheduleWindHistory();renderTripWeatherProgress();
}
function initWindHistory(e){
 stopWindHistory();historyState.session++;historyState.attempted='';historyState.removed=false;
 const barView=$('wind-comparison').windComparisonView;if(barView)barView.selected='';
 historyState.choice=e?.windHistoryStation??e?.windHistory?.stationId??'';
 $('history-auto').checked=e?.windHistoryAuto!==false;
 historyState.reading=e?.windHistory??null;historyState.key=windHistoryKey();syncWindHistoryUi();renderWindHistory();
 historyStatus(historyState.reading?'':'Angiv afgang og ankomst. Grafen hentes automatisk.');
}
async function fetchWindHistory(){
 const depart=$('depart').value,arrive=$('arrive').value,bounds=GraceLog.windHistoryBounds(depart,arrive);
 if(!bounds){historyStatus('Angiv ankomst efter afgang. Grafen understøtter op til 31 døgn.','error');return;}
 if(GraceLog.danishUtc(arrive)>Date.now()){historyStatus('Turen er endnu ikke afsluttet.','error');return;}
 if(!navigator.onLine){historyStatus('Ingen internetforbindelse. Gem turen og hent grafen senere.','error');return;}
 if(!historyStation()){
  const session=historyState.session,route=windHistoryRouteKey(),choice=historyState.choice;
  historyStatus('Finder afgangens vindstation…');await fetchDmi(dmiStates.dep);
  if(!$('trip-dialog').open||session!==historyState.session||route!==windHistoryRouteKey()||choice!==historyState.choice)return;
 }
 if(!$('trip-dialog').open||depart!==$('depart').value||arrive!==$('arrive').value)return;
 const station=historyStation();if(!station){historyStatus('Ingen vindstation fundet. Vælg \'Hent DMI-målinger\' ved afgang eller vælg en station.','error');return;}
 stopWindHistory();const gen=historyState.generation,key=windHistoryKey(),controller=new AbortController();historyState.attempted=key;historyState.controller=controller;$('history-fetch').disabled=true;historyStatus('Henter historiske timeværdier fra '+station.name+'…');
 const timeout=setTimeout(()=>controller.abort(),30000);
 try{
  const w=await GraceDmi.windHistory(station,depart,arrive,controller.signal,historyState.reading);
  if(gen!==historyState.generation||key!==windHistoryKey()||!$('trip-dialog').open)return;
  historyState.reading=w;historyState.removed=false;historyState.key=key;renderWindHistory();historyStatus('Vindgrafen er klar. Ved opdatering bevares eksisterende målinger fra samme station, hvis nye værdier mangler. Gem sejladsen for at gemme ændringerne.');
 }catch(err){
  if(gen!==historyState.generation)return;
  historyStatus(err.name==='AbortError'||err instanceof TypeError?'DMI · Vindmålinger kunne ikke nås. Prøv senere med \'Hent manuelt\'.':err.message,'error');
 }finally{clearTimeout(timeout);if(gen===historyState.generation){historyState.controller=null;$('history-fetch').disabled=false;renderTripWeatherProgress();}}
}
function ownObservationSpeed(o){return unit(o.sample,o.unit==='kn'?'kn':'m/s',1)+(o.unit==='kn'?' · '+unit(GraceLog.observationMs(o),'m/s',1):'');}
function windLocationText(location,recordAt=null){if(!location)return '';return [location.position?routeDisplayName(location.name):displayPlaceCoordinates(location.name),location.position?portCoordinatesText(location.position):'',location.positionAt&&!(recordAt&&Math.floor(Date.parse(location.positionAt)/60000)===Math.floor((GraceLog.danishUtc(recordAt)??NaN)/60000))?'GPS '+GraceDmi.localTime(location.positionAt):'',Number.isFinite(location.accuracy)?'ca. '+fmt(location.accuracy,0)+' m':''].filter(Boolean).join(' · ');}
function ownObservationText(o){return [Number.isFinite(o.sample)?(o.origin==='legacy'?'Typisk vind (arkiv)':GraceLog.windLabels.ownWind)+': '+ownObservationSpeed(o):'',Number.isFinite(o.gust)?GraceLog.windLabels.ownGust+': '+unit(o.gust,'m/s',1):'',o.direction?'Vind fra '+o.direction:'',Number.isFinite(o.pressure)?'Lufttryk '+unit(o.pressure,'hPa',1):'',windLocationText(o.location)].filter(Boolean).join(' · ');}
function extraWindField(label,input){const box=el('label','field');box.append(el('span','',label),input);return box;}
function validWindTime(at){return GraceLog.localDateValid(at)&&GraceLog.danishUtc(at)!==null;}
function previousExtraWindTime(row){
 const rows=[...$('extra-wind-rows').children],index=rows.indexOf(row);
 for(let i=index-1;i>=0;i--){const at=rows[i].windFields?.at.value;if(validWindTime(at))return at;}
 const primary=$('ownWindAt').value;return validWindTime(primary)?primary:'';
}
function refreshWindTimeCopies(){
 for(const row of $('extra-wind-rows').children)if(row.windFields?.copy)row.windFields.copy.disabled=!previousExtraWindTime(row);
}
function addExtraWindRow(o={},focus=false){
 const host=$('extra-wind-rows'),row=el('div','extra-wind-row'),grid=el('div','form-grid three');
 const at=el('input');at.type='datetime-local';at.value=o.at??'';
 const sample=el('input');sample.dataset.numberField='';sample.setAttribute('min','0');sample.setAttribute('max','200');sample.setAttribute('step','any');sample.inputMode='decimal';sample.value=o.sample??'';
 const windUnit=el('select');windUnit.append(new Option('m/s','ms'),new Option('knob','kn'));windUnit.value=o.unit||'ms';
 const gust=el('input');gust.dataset.numberField='';gust.setAttribute('min','0');gust.setAttribute('max','150');gust.setAttribute('step','any');gust.inputMode='decimal';gust.value=o.gust??'';
 const remove=el('button','button compact danger ghost extra-wind-remove','Slet observation');remove.type='button';
 const copy=el('button','button compact extra-wind-copy','Kopiér forrige');copy.type='button';copy.title='Kopiér dato og tid fra forrige måling';
 const timeField=el('div','extra-wind-time-field');timeField.append(extraWindField('Måletidspunkt',at),copy);
 row.windFields={at,sample,unit:windUnit,gust,copy,location:o.location??null,observationId:o.observationId};
 const sampleField=extraWindField('Sand vindhastighed',sample),samplePair=el('div','wind-value-unit');sample.replaceWith(samplePair);windUnit.setAttribute('aria-label','Enhed på instrumentet');samplePair.append(sample,windUnit);grid.append(timeField,sampleField,extraWindField('Højeste vindstød (m/s)',gust));
 row.append(grid);if(o.location)row.append(el('p','small',windLocationText(o.location)));row.append(remove);host.append(row);refreshWindTimeCopies();
 copy.addEventListener('click',()=>{const previous=previousExtraWindTime(row);if(previous){at.value=previous;refreshOwnWindForm();}});
 for(const input of [at,sample,windUnit,gust]){input.addEventListener('input',refreshOwnWindForm);input.addEventListener('change',refreshOwnWindForm);}
 remove.addEventListener('click',()=>{if(confirm('Slet denne vindobservation?')){host.replaceChildren(...[...host.children].filter(n=>n!==row));refreshOwnWindForm();}});
 if(focus)at.focus();
}
function readExtraWindRows(){
 return [...$('extra-wind-rows').children].flatMap(row=>{const f=row.windFields;if(!f||f.sample.value===''&&f.gust.value==='')return [];return [{at:f.at.value,sample:f.sample.value===''?null:Number(f.sample.value.replace(',','.')),unit:f.unit.value,gust:f.gust.value===''?null:Number(f.gust.value.replace(',','.')),...(f.location?{location:f.location}:{}),...(f.observationId?{observationId:f.observationId}:{})}];});
}
function legacyWindFormValues(){return {ownWindSample:formNumber('ownWindSample'),ownWindUnit:$('ownWindUnit').value,ownWindAt:$('ownWindAt').value,ownWindOrigin:$('ownWindOrigin').value,gust:formNumber('gust'),additionalWindObservations:readExtraWindRows()};}
function formOwnWindEntry(){return {...(form.dataset.measurementEditor==='true'?readTripMeasurements():legacyWindFormValues()),depart:$('depart').value,arrive:$('arrive').value};}
function refreshOwnWindForm(){
 refreshWindTimeCopies();renderFormWindComparison();
 const canvas=$('history-result').historyCanvas,w=historyState.reading;
 if(canvas&&w){const data={...w,ownObservations:GraceLog.plottedObservations(formOwnWindEntry(),w.arrive),endpointReadings:graphEndpointReadings(dmiStates.dep.reading,dmiStates.arr.reading)};canvas.windCurveData=data;if(canvas.ownLegend)canvas.ownLegend.hidden=!data.ownObservations.length;drawWindHistory(canvas,data,canvas.windSelection,canvas.windCurveSeries??historySeries);}
}
function updateOwnWind(){
 const sample=formNumber('ownWindSample'),u=$('ownWindUnit').value;
 const value=sample===null?null:sample*(u==='kn'?1852/3600:1);
 const c=GraceLog.windClass(value);
 $('own-wind-conversion').textContent=value===null?'–':unit(value,'m/s',1)+' · '+unit(value*3600/1852,'kn',1)+(c?' · '+c.label+' ('+c.force+' Bft)':'');
 const note=$('own-wind-origin-note'),original=formNumber('wind'),legacy=$('ownWindOrigin').value==='legacy';
 note.textContent=!legacy&&original!==null&&original!==value?'Supplerende typisk vind: '+unit(original,'m/s',2):'';
 note.hidden=!note.textContent;
 refreshOwnWindForm();
}
$('history-station').addEventListener('change',()=>{historyState.choice=$('history-station').value;syncWindHistoryUi();});
$('history-fetch').addEventListener('click',fetchWindHistory);
$('history-auto').addEventListener('change',()=>{stopWindHistory();historyState.attempted='';syncWindHistoryUi();if(historyState.reading)historyStatus($('history-auto').checked?'Ved automatisk opdatering bevares gemte målinger fra samme station, hvis nye værdier mangler.':'Automatisk opslag er slået fra. Den gemte vindgraf bevares.');});
if(typeof window.addEventListener==='function')window.addEventListener('online',()=>{if($('trip-dialog').open){historyState.attempted='';if(!historyStation()&&dmiEl(dmiStates.dep,'auto').checked)scheduleDmi(dmiStates.dep);else syncWindHistoryUi();}});
$('ownWindSample').addEventListener('input',()=>{$('ownWindOrigin').value='manual';updateOwnWind();});
$('ownWindUnit').addEventListener('change',()=>{$('ownWindOrigin').value='manual';updateOwnWind();});
$('gust').addEventListener('input',refreshOwnWindForm);
$('ownWindAt').addEventListener('input',refreshWindTimeCopies);
$('ownWindAt').addEventListener('change',refreshOwnWindForm);
$('own-wind-now').addEventListener('click',()=>{$('ownWindAt').value=nowLocal();refreshOwnWindForm();});
$('extra-wind-add').addEventListener('click',()=>addExtraWindRow({at:nowLocal(),unit:$('ownWindUnit').value||'ms'},true));

function stopDmi(state){clearTimeout(state.timer);state.timer=null;state.controller?.abort();state.controller=null;state.generation++;dmiEl(state,'fetch').disabled=false;}
function rememberedPosition(port){
 const key=GraceLog.nameKey(port);
 if(!key)return null;
 const matches=(a,b)=>a&&b&&(GraceLog.nameKey(a)===GraceLog.nameKey(b)||GracePorts.same(a,b));
 const candidates=e=>[[e.from,e.harbourPosition],[e.arrivalHarbour,e.arrivalHarbourPosition],[e.to,e.destinationPosition],[e.via,e.viaPosition],...(e.routePoints??[]).filter(p=>p.position&&p.position.lat>=54&&p.position.lat<=58&&p.position.lon>=7.5&&p.position.lon<=16.5).map(p=>[p.name,p.position])];
 const previous=GraceLog.latestSavedTrip(entries,null,e=>candidates(e).some(([n,p])=>p&&matches(port,n)));
 if(previous)return candidates(previous).find(([n,p])=>p&&matches(port,n))?.[1]??null;
 return null;
}
function knownPosition(port){
 const registered=GracePorts.position(port);
 return registered&&GracePorts.resolve(port)?.edited?registered:rememberedPosition(port)??registered;
}
function rememberPlaces(trips, fills=[]){
 const candidates=trips.flatMap(e=>[[e.from,e.harbourPosition],[e.to,e.destinationPosition],[e.arrivalHarbour,e.arrivalHarbourPosition],[e.via,e.viaPosition],
  ...(e.routePoints??[]).map(p=>[p.name,p.position]),
  ...GraceLog.manualRows(e).flatMap(o=>[[o.location?.name,o.location?.position],...(o.speedLocation?[[o.speedLocation.name,o.speedLocation.position]]:[])])]);
 candidates.push(...fills.map(r=>[r.place,null]));
 const previous=GracePorts.getChanges(),byId=new Map(previous.map(p=>[p.id,p])),known=new Map();
 for(const record of GracePorts.allRecords()){
  for(const name of [record.name,record.label,record.legacyLabel,...record.aliases]){
   const key=GracePorts.norm(name);if(key&&!known.has(key))known.set(key,record);
  }
 }
 let changed=false;
 for(const [name,position] of candidates){
  const key=GracePorts.norm(name);
  if(!key||name.length>160)continue;
  const lat=position?.lat,lon=position?.lon;
  const usable=Number.isFinite(lat)&&Number.isFinite(lon)&&lat>=54&&lat<=58&&lon>=7.5&&lon<=16.5;
  const existing=known.get(key);
  if(existing){
   if(!usable||existing.deleted||Number.isFinite(existing.lat)||!String(existing.id).startsWith('custom-'))continue;
   byId.set(existing.id,{...byId.get(existing.id),lat,lon});
   known.set(key,{...existing,lat,lon});
  }else{
   if(byId.size>=3000)break;
   const place={id:'custom-'+id(),name,area:'',aliases:[],lat:usable?lat:null,lon:usable?lon:null,deleted:false};
   known.set(key,place);byId.set(place.id,place);
  }
  changed=true;
 }
 if(changed)GracePorts.applyChanges([...byId.values()]);
 return changed;
}
function rememberedPorts(){
 const seen=new Set(),result=[];
 for(const e of [...entries].sort((a,b)=>(b.updatedAt||b.depart).localeCompare(a.updatedAt||a.depart))){
  for(const [name,pos] of [[e.from,e.harbourPosition],[e.arrivalHarbour,e.arrivalHarbourPosition],[e.to,e.destinationPosition],[e.via,e.viaPosition],...(e.routePoints??[]).filter(p=>p.position&&p.position.lat>=54&&p.position.lat<=58&&p.position.lon>=7.5&&p.position.lon<=16.5).map(p=>[p.name,p.position])]){
   const k=GracePorts.norm(name);
   if(!name||!pos||seen.has(k)||GracePorts.resolve(name)?.edited||GracePorts.isHidden(name))continue;
   seen.add(k);result.push({name,label:name,lat:pos.lat,lon:pos.lon,area:'',source:'Tidligere gemt havn'});
  }
 }
 return result;
}
function portInput(field){return $(field==='arr'?'dmi-arr-port':field);}
function portHint(field,msg,kind=''){
 const e=$('port-hint-'+field);e.textContent=msg;e.dataset.kind=kind;
}
function clearPortOptions(field,kind='port-options-'){
 const panel=$(kind+field);panel.replaceChildren();panel.hidden=true;
}
function applyPort(field,p){
 const requestedField=field;if(field==='dep')field='from';
 resetGps();
 const name=p.label,selected=knownPosition(name)??(Number.isFinite(p.lat)&&Number.isFinite(p.lon)?{lat:p.lat,lon:p.lon}:null);
 if(field==='from'){
  $('from').value=name;
  syncDefaultDestination();
  fillDmiPosition(dmiStates.dep,selected);
  scheduleDmi(dmiStates.dep);
  syncArrivalForDeparture(true);
 }else if(field==='via'){
  $('via').value=name;
 }else if(field==='to'){
  destinationFollowsDeparture=false;$('to').value=name;
  if($('dmi-arr-mode').value==='to'){fillDmiPosition(dmiStates.arr,selected);scheduleDmi(dmiStates.arr);}
 }else{
  if(GracePorts.same($('from').value,name)||GraceLog.nameKey($('from').value)===GraceLog.nameKey(name)){
   $('dmi-arr-mode').value='from';
  }else if(GracePorts.same($('to').value,name)||GraceLog.nameKey($('to').value)===GraceLog.nameKey(name)){
   $('dmi-arr-mode').value='to';
  }else{
   $('dmi-arr-mode').value='other';$('dmi-arr-port').value=name;
  }
  fillDmiPosition(dmiStates.arr,selected);scheduleDmi(dmiStates.arr);
 }
 updatePortHints();
 $('port-gps-status-'+requestedField).textContent='';
}
function placeSuggestionButton(place,select,description=place.area||portCoordinatesText(place)){
 const button=el('button','button port-option');button.type='button';
 const name=el('strong','',place.label);name.dataset.userText='';button.append(name);
 if(description)button.append(el('span','',description));
 button.addEventListener('click',()=>select(place));
 return button;
}
function selectTripPlace(field,place){
 applyPort(field,place);
 advanceTripField($(field==='dep'?'dmi-dep-port':field==='arr'?'dmi-arr-port':field));
}
function optionButton(place,field,distance=false){
 return placeSuggestionButton(place,p=>selectTripPlace(field,p),distance?fmt(place.distance,1)+' km':undefined);
}
function portSuggestions(port){
 const n=GracePorts.norm(port),registered=GracePorts.suggest(port).filter(p=>!hiddenRecentDestinations.includes(GraceLog.nameKey(p.label)));
 if(n.length<2||GracePorts.matches(port).length)return registered;
 const remembered=rememberedPorts().filter(p=>!GracePorts.resolve(p.label)&&GracePorts.norm(p.label).includes(n)&&!hiddenRecentDestinations.includes(GraceLog.nameKey(p.label)));
 return [...registered,...remembered].slice(0,8);
}
function placeFieldSuggestions(value){
 const matches=portSuggestions(value);
 return GracePorts.norm(value)==='isefjord'?matches:matches.slice(0,5);
}
function updatePortHint(field){
 const state=field==='from'?dmiStates.dep:field==='arr'?dmiStates.arr:null;
 const port=state?dmiPort(state):portInput(field).value.trim();
 const pos=state?dmiPosition(state):field==='via'?savedViaPosition(port):knownPosition(port);
 const panel=$('port-options-'+field);panel.replaceChildren();panel.hidden=true;
 if(field==='arr'&&sharedArrival()){
  portHint(field,pos?'Samme havn som afgang · position genbruges.':'Samme havn som afgang · position mangler.',pos?'ok':'');
  return;
 }
 if(!port){portHint(field,'');return;}
 if(pos){
  const match=GracePorts.resolve(port);
  const known=rememberedPosition(port);
  const equalPos=(p,q)=>p&&q&&Math.abs(p.lat-q.lat)<1e-7&&Math.abs(p.lon-q.lon)<1e-7;
  const source=match?.edited&&equalPos(pos,match)?'Havne og steder':equalPos(pos,known)?'':equalPos(pos,match)?'Havne og steder':'Manuelt angivet';
  portHint(field,[source,match&&match.label!==port?match.label:'',portCoordinatesText(pos)].filter(Boolean).join(' · '),'ok');if(field==='via'&&match&&match.label!==port){panel.append(optionButton(match,field));panel.hidden=false;}if(!match&&(field!=='arr'||$('dmi-arr-mode').value==='other')){panel.append(registryOption(field));panel.hidden=false;}return;
 }
 const matches=GracePorts.matches(port),suggestions=placeFieldSuggestions(port);
 if(matches.length>1)portHint(field,'Flere havne matcher – vælg den rigtige.','error');
 else if(suggestions.length)portHint(field,'Vælg en havn fra forslagene:');
 else if(field==='via')portHint(field,'Ikke i stedregistret. Du kan gemme navnet eller oprette stedet.');
 else portHint(field,'Havnen findes ikke i registret. Opret den med navn og koordinater.','error');
 if(suggestions.length&&(field!=='arr'||$('dmi-arr-mode').value==='other')){
  for(const p of suggestions)panel.append(optionButton(p,field));
  panel.hidden=false;
 }
 if(!matches.length&&(field!=='arr'||$('dmi-arr-mode').value==='other')){panel.append(registryOption(field));panel.hidden=false;}
}
function updatePortHints(){
 syncTripRecentDisclosures();
 $('trip-planned-destination-name').textContent=$('to').value.trim()?' · '+$('to').value.trim():'';
 $('arrival-choice-to').textContent='Planlagt destination'+($('to').value.trim()?' - '+$('to').value.trim():'');
 $('arrival-choice-from').textContent='Afgangshavnen'+($('from').value.trim()?' - '+$('from').value.trim():'');
 for(const f of ['from','via','to','arr'])updatePortHint(f);
 $('dmi-dep-port').value=$('from').value;
 $('dmi-dep-label').textContent=$('from').value.trim()?'Afgangshavn: '+$('from').value.trim():'Angiv afgangshavn.';
 const src=$('port-hint-from'),dst=$('port-hint-dep');dst.textContent=src.textContent;dst.dataset.kind=src.dataset.kind;
 const panel=$('port-options-dep');panel.replaceChildren();panel.hidden=true;
 if(!$('port-options-from').hidden){for(const p of placeFieldSuggestions($('from').value))panel.append(optionButton(p,'dep'));if(!GracePorts.matches($('from').value).length)panel.append(registryOption('dep'));panel.hidden=false;}
 updateDmiCompactSummary(dmiStates.dep);updateDmiCompactSummary(dmiStates.arr);
}
function fillDmiPosition(state,saved=null){
 const port=dmiPort(state),key=GraceLog.nameKey(port);
 if(state.positionPort!==key){state.stationChoice='';state.stations=[];}
 const same=state===dmiStates.arr&&sharedArrival();
 const pos=same?dmiPosition(dmiStates.dep):saved??knownPosition(port);
 dmiEl(state,'lat').value=pos?String(pos.lat):'';dmiEl(state,'lon').value=pos?String(pos.lon):'';state.positionPort=key;state.shared=!!same;
 dmiEl(state,'lat').disabled=same;dmiEl(state,'lon').disabled=same;
 dmiEl(state,'position').hidden=true;
 if(state===dmiStates.arr){
  $('dmi-arr-port').hidden=$('dmi-arr-mode').value!=='other';
  $('dmi-arr-label').textContent=port?'Ankomsthavn: '+port:'Angiv ankomsthavn.';
 }
}
let gpsGeneration=0;
function resetGps(){
 gpsGeneration++;
 for(const f of ['from','via','to','arr','dep']){
  $('port-gps-'+f).disabled=false;$('port-gps-status-'+f).textContent='';clearPortOptions(f,'port-gps-options-');
 }
}
function gpsPlaceSuggestions(position){
 const own=GracePorts.records.filter(place=>place.edited||String(place.id).startsWith('custom-'));
 const saved=GracePorts.nearby(position,[...rememberedPorts(),...own],false);
 const nearest=saved[0];
 const nearby=GracePorts.nearby(position,rememberedPorts());
 if(!nearest)return nearby;
 return [nearest,...nearby.filter(place=>GracePorts.norm(place.label)!==GracePorts.norm(nearest.label))].slice(0,5);
}
function isNamedGpsPlace(place){
 return ![place.name,place.label].some(name=>/^(?:aktuel )?gps position(?: |$)/.test(GracePorts.norm(name)));
}
function gpsTripPlaces(position){
 const places=[...rememberedPorts(),...GracePorts.records].filter(isNamedGpsPlace);
 const nearby=GracePorts.nearby(position,places,false);
 if(nearby.length)return {nearby,closest:nearby[0]};
 let closest=null;for(const place of places){if(!Number.isFinite(place.lat)||!Number.isFinite(place.lon))continue;const distance=GraceDmi.km(position,place);if(Number.isFinite(distance)&&(!closest||distance<closest.distance))closest={...place,distance};}
 return {nearby,closest};
}
async function findNearbyPorts(field,automatic=false){
 const requestedGeneration=gpsGeneration;
 if(automatic&&!freshDevicePosition(60000)){
  // Do not open an unexpected permission dialog or retry a refusal.
  try{if((await navigator.permissions?.query({name:'geolocation'}))?.state!=='granted')return;}catch{return;}
  if(requestedGeneration!==gpsGeneration||!$('trip-dialog').open||!['start','finish'].includes(quickPhase))return;
 }

 const button=$('port-gps-'+field),status=$('port-gps-status-'+field);
 resetGps();const gen=gpsGeneration;
 if(!navigator.geolocation){status.textContent='Enhedens position er ikke tilgængelig. Søg efter havnens navn.';return;}
 button.disabled=true;status.textContent='Finder enhedens position…';
 const isActive=()=>gen===gpsGeneration&&$('trip-dialog').open;
 try{requestSharedPosition(result=>{
  if(!isActive())return;
  button.disabled=false;
  const {latitude:lat,longitude:lon,accuracy}=result.coords;
  if(!Number.isFinite(lat)||!Number.isFinite(lon)||!Number.isFinite(accuracy)||accuracy>5000){
   status.textContent='Positionen er for upræcis til at foreslå en havn. Søg efter navn.';return;
  }
  const position={lat,lon},places=gpsTripPlaces(position),matches=places.nearby;
  const accuracyText='GPS-nøjagtighed ca. '+(accuracy<1000?Math.round(accuracy)+' m':fmt(accuracy/1000,1)+' km')+'. ';
  const panel=$('port-gps-options-'+field);
  const harbours=['from','dep','arr','to'].includes(field)?GracePorts.harbourCandidates(position,accuracy):[];
  if(harbours.length===1){
   const harbour=harbours[0];applyPort(field,harbour);
   status.textContent=accuracyText+'Fundet automatisk: '+harbour.label+' · '+fmt(harbour.distance,1)+' km væk.';
   updateCalc();captureTripDraft();return;
  }
  if(matches.length){

   status.textContent=accuracyText+(harbours.length>1?'Flere havne tæt på positionen. Vælg den rigtige:':'Ingen entydig havn tæt på positionen. Vælg selv blandt stederne inden for 10 km:');
   (harbours.length>1?harbours:matches).forEach((place,i)=>panel.append(placeSuggestionButton(place,p=>selectTripPlace(field,p),(i===0?'Nærmeste · ':'')+fmt(place.distance,1)+' km væk')));
  }else{
   status.textContent=accuracyText+'Ingen navngiven havn eller andet registreret sted inden for 10 km.';
   if(places.closest)panel.append(el('p','port-gps-explanation','Nærmeste registrerede sted: '+places.closest.label+' ('+fmt(places.closest.distance,1)+' km væk).'));
   const canCreate=lat>=54&&lat<=58&&lon>=7.5&&lon<=16.5;
   panel.append(el('p','port-gps-explanation','Søg efter havnen i feltet ovenfor.'+(canCreate?' Du kan også oprette et nyt sted ved positionen.':' Stedregistret understøtter danske positioner.')));
   if(canCreate){const create=el('button','button compact port-new-option','＋ Opret sted ved GPS-positionen');create.type='button';create.addEventListener('click',()=>openRegistryFromTrip(field,position));panel.append(create);}
  }
  panel.hidden=false;
 },err=>{
  if(!isActive())return;button.disabled=false;
  status.textContent=err.code===1?'Adgang til position blev ikke givet. Søg efter havnens navn.':'Positionen kunne ikke bestemmes. Søg efter havnens navn.';
 },true,60000);}catch{if(isActive()){button.disabled=false;status.textContent='Positionen er ikke tilgængelig i denne browser. Søg efter havnens navn.';}}
}
$('port-gps-from').addEventListener('click',()=>findNearbyPorts('from'));
$('port-gps-via').addEventListener('click',()=>findNearbyPorts('via'));
$('port-gps-to').addEventListener('click',()=>findNearbyPorts('to'));
$('port-gps-dep').addEventListener('click',()=>findNearbyPorts('dep'));
$('port-gps-arr').addEventListener('click',()=>findNearbyPorts('arr'));
function completeDmi(w){return !!(w&&w.speed!==null&&w.speed!==undefined&&w.gust&&w.pressure&&w.temperature&&w.weatherChecked);}
function scheduleDmi(state){
 if(state===dmiStates.dep&&quickPhase==='start')scheduleDepartureForecast();
 scheduleWave(state);stopDmi(state);const key=dmiLookupKey(state);
 if(key!==state.key){state.reading=null;state.stations=[];state.key=key;renderDmi(state);updateWeatherAuto();}
 try{
 if(quickPhase){dmiStatus(state,'Hentes efter turen.');return;}
 if(completeDmi(state.reading)&&state.reading.peakWind&&state.stations.length){dmiStatus(state,'Målingerne følger sejladsen.');return;}
 if(!dmiPort(state)){dmiStatus(state,'Vælg havn.');return;}
 if(!GraceLog.localDateValid(dmiDate(state))){dmiStatus(state,state===dmiStates.arr?'Angiv tidspunktet for Ankomst.':'Angiv afgangstid.');return;}
 if(!dmiPosition(state)){dmiStatus(state,'Vælg en registerhavn, eller opret/ret den i Stedregistret.','error');return;}
 if(!dmiEl(state,'auto').checked){dmiStatus(state,'Automatisk opslag er slået fra. Du kan hente målinger manuelt.');return;}
 dmiStatus(state,'Klar til opslag hos DMI…');state.timer=setTimeout(()=>fetchDmi(state,true),750);
 }finally{syncWindHistoryUi();renderTripWeatherProgress();}
}
function mergeDmi(old,w){
 if(!old)return w;
 const station=w.windStationId||w.stationId||w.gust?.stationId||'';
 const oldStation=old.stationId||old.gust?.stationId||old.peakWind?.stationId||'';
 const same=!station||station===oldStation;
 const wind=w.speed!==null||!same?{speed:w.speed,direction:w.direction??(same&&old.observedAt===w.observedAt?old.direction:null),stationId:w.stationId,stationName:w.stationName,distanceKm:w.distanceKm,observedAt:w.observedAt}:{};
 return {...old,...wind,gust:w.gust??(same&&(!station||old.gust?.stationId===station)?old.gust:null),peakWind:w.peakWind??(same&&(!station||old.peakWind?.stationId===station)?old.peakWind:null),pressure:w.pressure??old.pressure,temperature:w.temperature??old.temperature,weatherCode:w.weatherCode??old.weatherCode,cloudCover:w.cloudCover??old.cloudCover,weatherChecked:w.weatherChecked||old.weatherChecked};
}
function savedWindStation(w){return w?.stationId||w?.gust?.stationId||w?.peakWind?.stationId||'';}
async function fetchDmi(state,fillOnly=false){
 stopDmi(state);
 const pos=dmiPosition(state),port=dmiPort(state),date=dmiDate(state),key=dmiLookupKey(state),gen=state.generation;
 if(!port||!pos||!GraceLog.localDateValid(date)){dmiStatus(state,'Angiv havn, position og tidspunkt først.','error');return;}
 if(!navigator.onLine){dmiStatus(state,'Ingen internetforbindelse. Gem turen, og hent målinger senere.','error');return;}
 const controller=new AbortController();state.controller=controller;dmiEl(state,'fetch').disabled=true;dmiStatus(state,'Henter målinger fra DMI…');
 const timeout=setTimeout(()=>controller.abort(),25000);
 try{
  const previous=state.key===key?state.reading:null;
  const w=await GraceDmi.observe(pos,port,date,controller.signal,state.stationChoice||savedWindStation(previous));
  if(gen!==state.generation||key!==dmiLookupKey(state)||!$('trip-dialog').open)return;
  state.stations=w.windStations??[];state.reading=fillOnly?mergeMissingDmi(previous,w):mergeDmi(previous,w);state.removed=false;state.key=key;renderDmi(state);updateWeatherAuto();
  dmiStatus(state,completeDmi(state.reading)?'Målingerne gemmes sammen med turen.':'Nogle målinger mangler. De fundne værdier gemmes; prøv igen senere.','');
 }catch(err){
  if(gen!==state.generation||!$('trip-dialog').open)return;
  dmiStatus(state,err.name==='AbortError'||err instanceof TypeError?'DMI kunne ikke nås. Eventuelle gemte målinger er bevaret.':err.message,'error');
 }finally{
  clearTimeout(timeout);if(gen===state.generation){state.controller=null;dmiEl(state,'fetch').disabled=false;if($('trip-dialog').open)syncWindHistoryUi();renderTripWeatherProgress();}
 }
}
function initDmi(e){
 resetGps();
 const dep=dmiStates.dep,arr=dmiStates.arr;
 $('dmi-arr-mode').value=e?.arrivalHarbourMode??(e?'from':'to');$('dmi-arr-port').value=e?.arrivalHarbourMode==='other'?e.arrivalHarbour:'';
 for(const [state,saved,reading] of [[dep,e?.harbourPosition,e?.departureWeather],[arr,e?.arrivalHarbourPosition,e?.arrivalWeather]]){
  stopDmi(state);dmiEl(state,'settings').open=false;state.removed=false;state.stations=[];fillDmiPosition(state,saved??null);state.stationChoice=(state===dep?e?.departureWindStation:e?.arrivalWindStation)??'';state.key=dmiLookupKey(state);state.reading=reading??null;dmiEl(state,'auto').checked=true;renderDmi(state);
 }
 updatePortHints();syncArrivalRecents(true);
}
function changeDmiPort(state,force=false){
 const needsShared=state===dmiStates.arr&&sharedArrival();
 if(force||GraceLog.nameKey(dmiPort(state))!==state.positionPort||!!state.shared!==needsShared)fillDmiPosition(state);
 scheduleDmi(state);updatePortHints();
}
function syncArrivalForDeparture(force=false){
 const arr=dmiStates.arr;
 if(sharedArrival()||arr.shared)changeDmiPort(arr,true);
 else if(force)updatePortHints();
}
function syncDefaultDestination(){if(destinationFollowsDeparture)$('to').value=$('from').value;}
function handleFromChange(){resetGps();syncDefaultDestination();changeDmiPort(dmiStates.dep);syncArrivalForDeparture();updatePortHints();}
$('from').addEventListener('input',handleFromChange);
$('dmi-dep-port').addEventListener('input',()=>{$('from').value=$('dmi-dep-port').value;handleFromChange();});
$('via').addEventListener('input',()=>{resetGps();updatePortHint('via');syncTripRecentDisclosures();});
$('to').addEventListener('invalid',()=>{$('trip-planned-destination').open=true;});
$('to').addEventListener('input',()=>{destinationFollowsDeparture=false;resetGps();if($('dmi-arr-mode').value==='to')changeDmiPort(dmiStates.arr);updatePortHints();});
// Move in the form's reading order, not through helper buttons or automatic fields.
const tripFieldSelector='input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]),select,textarea,#arrive-now';
// The automatic route includes routine trip fields and notes only.
// Starting motor counter, starting fuel, refuelling, tank capacity, DMI and weather remain accessible manually.
// Departure date is prefilled; retain manual access but skip it in the fast entry path.
const tripFastEntryIds=new Set(['from','via','to','crew','depart-date','depart-hour','depart-minute','arrive-date','arrive-hour','arrive-minute','arrive-now','distance','underway-hours','underway-minutes','meterEnd','fuelUsed','notes','maintenance']);
// The dialog scrolls independently of the page, with sticky header/footer.
function resetTripDialogScroll(){
 const dialog=$('trip-dialog');dialog.scrollTop=0;dialog.querySelector('.modal-body').scrollTop=0;
}
function revealTripField(field){
 const dialog=$('trip-dialog'),body=dialog.querySelector('.modal-body');
 const scrolling=getComputedStyle(body).overflowY==='visible'?dialog:body;
 const box=scrolling.getBoundingClientRect(),rect=field.getBoundingClientRect(),top=box.top+12,bottom=box.bottom-12;
 if(bottom<=top){field.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});return;}
 if(rect.top<top||rect.bottom>bottom){
  const offset=rect.bottom-rect.top>bottom-top?rect.top-top:(rect.top+rect.bottom-top-bottom)/2;
  scrolling.scrollTop+=offset;
 }
}
function fitTripVisualViewport(){
 const dialog=$('trip-dialog'),vv=window.visualViewport;
 if(!vv||!dialog.open)return;
 const keyboard=matchMedia('(pointer:coarse)').matches&&vv.scale===1&&innerHeight-vv.height>100;
 dialog.classList.toggle('keyboard-viewport',keyboard);
 if(keyboard){
  dialog.style.setProperty('--trip-vv-height',vv.height+'px');
  dialog.style.setProperty('--trip-vv-top',vv.offsetTop+'px');
  const field=document.activeElement;
  if(field&&form.contains(field)&&field.matches('input:not([type=checkbox]):not([type=radio]),textarea,select'))revealTripField(field);
 }else{dialog.style.removeProperty('--trip-vv-height');dialog.style.removeProperty('--trip-vv-top');}
}
window.visualViewport?.addEventListener('resize',fitTripVisualViewport);
window.visualViewport?.addEventListener('scroll',fitTripVisualViewport);
$('trip-dialog').addEventListener('close',()=>{$('trip-dialog').classList.remove('keyboard-viewport');});
function focusTripField(next){
 if(!next)return false;
 revealFoldedTripSection(next);
 next.focus({preventScroll:true});
 revealTripField(next);
 // Some browsers finish focus/layout after the key event; correct only if
 // the same field is still focused and the form remains open.
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>{
  if($('trip-dialog').open&&document.activeElement===next)revealTripField(next);
 });
 return true;
}
function advanceTripField(current,skipArrivalDate=false){
 if(quickPhase==='finish'&&current.id==='to')return focusTripField($('arrive-now'));
 // Follow the start dialog from harbour to time, then crew and save.
 if(quickPhase==='start'){
  if(current.id==='from')return focusTripField($('depart-date'));
  if(current.id==='depart-minute')return focusTripField($('crew-choices').querySelector('input[type="checkbox"]:not(:disabled)')??$('quick-name'));
  if(current.id==='crew')return focusTripField($('trip-save'));
 }
 const fields=Array.from($('trip-form').querySelectorAll(tripFieldSelector));
 const i=fields.indexOf(current);if(i<0)return false;
 const quickAllowed=quickPhase==='start'?new Set(['from','crew','depart-hour','depart-minute']):quickPhase==='finish'&&!quickExpanded?new Set(['via','to','arrive-now','distance','meterStart','meterEnd','notes','maintenance']):null;
 const next=fields.slice(i+1).find(f=>tripFastEntryIds.has(f.id)&&(f.id!=='arrive-now'||quickPhase==='finish')&&(!quickAllowed||quickAllowed.has(f.id))&&!(skipArrivalDate&&f.id==='arrive-date')&&!f.disabled&&!f.readOnly&&!f.hidden&&f.tabIndex!==-1&&f.getClientRects().length>0);
 return focusTripField(next);
}
$('trip-form').addEventListener('keydown',e=>{
 // Checkbox Enter must never implicitly submit the trip. Crew Enter continues
 // after the crew fields; Space and Tab retain native checkbox behavior.
 if(e.key==='Enter'&&e.target?.type==='checkbox'&&!e.isComposing){
  e.preventDefault();
  if(!e.altKey&&!e.ctrlKey&&!e.shiftKey&&!e.metaKey&&Array.from($('crew-choices').querySelectorAll('input[type="checkbox"]')).includes(e.target))advanceTripField($('crew'));
  return;
 }
 // Forward Tab from route, time and motor fields (or manually selected starting fuel) follows the entry path.
 // Shift+Tab and mouse access to the shortcuts remain available.
 if(e.key==='Tab'&&!e.defaultPrevented&&!e.isComposing&&!e.shiftKey&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&(['from','via','crew','depart-minute','arrive-minute','meterStart','meterEnd','engineHours','fuelStart'].includes(e.target?.id)||(quickPhase==='finish'&&['to','arrive-now'].includes(e.target?.id)))){
  if(advanceTripField(e.target))e.preventDefault();
  return;
 }
 if(e.key!=='Enter'||e.defaultPrevented||e.isComposing||e.altKey||e.shiftKey||e.metaKey)return;
 const f=e.target;if(!f||f.id==='quick-name'||!f.matches?.(tripFieldSelector))return;
 // Plain Enter is a newline in notes; Ctrl+Enter moves onwards.
 if(f.tagName==='TEXTAREA'&&!e.ctrlKey)return;
 if(f.tagName==='SELECT'&&!f.value)return;
 if(f.disabled||f.readOnly||f.id==='arrive-now')return;
 e.preventDefault();
 if(f.validity&&!f.validity.valid){f.reportValidity();return;}
 if(f.hasAttribute('data-number-field')){
  const message=numericFieldError(f);
  if(message){f.setCustomValidity(message);f.reportValidity();f.setCustomValidity('');return;}
 }
 // In the compact start workflow, the last time control is the explicit
 // submission shortcut. Native submission still performs form validation.
 if(quickPhase==='start'&&f.id==='depart-minute'){
  if(!e.repeat&&!e.ctrlKey){const tripForm=$('trip-form'),save=$('trip-save');if(typeof tripForm.requestSubmit==='function')tripForm.requestSubmit(save);else save.click();}
  return;
 }
 // Enter from the departure minute goes straight to the arrival hour in the detailed form.
 advanceTripField(f,f.id==='depart-minute');
});
// Pointer selection of a date or time value is a deliberate completion;
// keyboard edits of the native controls are not, so don't interrupt arrow keys.
for(const key of ['depart','arrive'])for(const part of ['date','hour','minute']){
 const f=$(key+'-'+part);let pointerChoice=false;
 f.addEventListener('pointerdown',()=>{pointerChoice=true;});
 f.addEventListener('keydown',()=>{pointerChoice=false;});
 f.addEventListener('blur',()=>{pointerChoice=false;});
 f.addEventListener('change',()=>{
  const move=pointerChoice&&document.activeElement===f&&f.value!=='';pointerChoice=false;
  if(move)advanceTripField(f);
 });
}
function syncDateParts(key){
 const val=$(key).value;$(key+'-date').value=val.slice(0,10);$(key+'-hour').value=val.slice(11,13);$(key+'-minute').value=val.slice(14,16);
}
function setTimestamp(key,val){
 $(key).value=val;syncDateParts(key);scheduleDmi(key==='depart'?dmiStates.dep:dmiStates.arr);
 if(key==='depart'){syncDefaultRate();updateMeterCarry();updateFuelCarry();}updateCalc();
}
function assembleDate(key){
 const date=$(key+'-date').value,h=$(key+'-hour').value,m=$(key+'-minute').value;
 const value=date&&h!==''&&m!==''?date+'T'+h+':'+m:'';
 $(key).value=GraceLog.localDateValid(value)?value:'';
 scheduleDmi(key==='depart'?dmiStates.dep:dmiStates.arr);if(key==='depart'){syncDefaultRate();updateMeterCarry();updateFuelCarry();}updateCalc();
}
for(const key of ['depart','arrive']){
 $(key+'-date').addEventListener('input',()=>assembleDate(key));
 for(const part of ['hour','minute'])$(key+'-'+part).addEventListener('change',()=>assembleDate(key));
 $(key+'-now').addEventListener('click',()=>{setTimestamp(key,nowLocal());if(key==='arrive'&&quickPhase==='finish')focusTripField($('distance'));});
 $(key).addEventListener('input',()=>{syncDateParts(key);scheduleDmi(key==='depart'?dmiStates.dep:dmiStates.arr);});
}
$('arrive-clear').addEventListener('click',()=>setTimestamp('arrive',''));
$('arrive-same-date').addEventListener('click',()=>{
 const date=$('depart-date').value;
 if(!date){toast('Vælg først en afgangsdato.',true);$('depart-date').focus();return;}
 $('arrive-date').value=date;
 $('arrive-hour').value=$('depart-hour').value;
 $('arrive-minute').value=$('depart-minute').value;
 assembleDate('arrive');
 $('arrive-hour').focus();
});

$('dmi-arr-mode').addEventListener('change',()=>{resetGps();changeDmiPort(dmiStates.arr,true);syncArrivalRecents(true);if($('dmi-arr-mode').value==='other'&&!$('recent-arr-wrap').hidden)$('recent-arr-wrap').open=true;});
$('dmi-arr-port').addEventListener('input',()=>{resetGps();changeDmiPort(dmiStates.arr);});
for(const state of Object.values(dmiStates)){
 for(const part of ['lat','lon'])dmiEl(state,part).addEventListener('input',()=>{
  scheduleDmi(state);
  if(state===dmiStates.dep)syncArrivalForDeparture();
  updatePortHints();
 });
 dmiEl(state,'auto').addEventListener('change',()=>scheduleDmi(state));
 dmiEl(state,'fetch').addEventListener('click',()=>fetchDmi(state));
 dmiEl(state,'wind-station').addEventListener('change',()=>{state.stationChoice=dmiEl(state,'wind-station').value;scheduleDmi(state);return fetchDmi(state);});
 dmiEl(state,'remove').addEventListener('click',()=>{stopDmi(state);state.reading=null;state.removed=true;dmiEl(state,'auto').checked=false;renderDmi(state);dmiStatus(state,'DMI-målingerne er fjernet.');updateWeatherAuto();});
}
$('trip-dialog').addEventListener('close',()=>{Object.values(dmiStates).forEach(stopDmi);Object.values(waveStates).forEach(stopWave);stopWindHistory();historyState.session++;resetGps();stopDepartureForecast();forecastState.key='';renderTripWeatherProgress();scheduleArchiveForecasts();});

function recentValues(field){
 const candidates=entries.flatMap(trip=>{
  if(field==='from')return [{name:trip.from,at:trip.depart}];
  if(field==='to')return [{name:trip.to,at:trip.arrive||trip.depart}];
  if(field==='arr')return trip.arrive?[{name:trip.arrivalHarbour||trip.to,at:trip.arrive}]:[];
  if(field==='measurement')return GraceLog.manualRows(trip).filter(o=>o.location?.name).map(o=>({name:o.location.name,at:o.at||trip.depart}));
  return [{name:trip.via,at:trip.depart},...(trip.routePoints??[]).map(point=>({name:point.name,at:point.at||trip.depart}))];
 });
 const seen=new Set(),places=[];
 for(const {name} of candidates.sort((a,b)=>b.at.localeCompare(a.at))){
  if(!name||GracePorts.isHidden(name)||hiddenRecentDestinations.includes(GraceLog.nameKey(name)))continue;
  const place=GracePorts.resolve(name)??{label:name,...knownPosition(name)};
  const key=GracePorts.norm(place.label);
  if(seen.has(key)||hiddenRecentDestinations.includes(GraceLog.nameKey(place.label)))continue;
  seen.add(key);places.push(place);if(places.length===5)break;
 }
 return places;
}
function recentMeasurementPlaces(){
 const places=[],seen=new Set();
 for(const field of ['measurement','via','from','to']){
  for(const place of recentValues(field)){
   const key=GracePorts.norm(place.label);
   if(seen.has(key))continue;
   seen.add(key);places.push(place);if(places.length===5)return places;
  }
 }
 return places;
}
function makeRecentMeasurementDisclosure(){
 const recent=el('details','recent-places');recent.hidden=true;recent.append(el('summary','','Senest anvendte steder'),el('div','recent-list'));return recent;
}
function cleanHiddenRecent(v){return Array.isArray(v)?[...new Set(v.filter(x=>typeof x==='string'&&x.length<=160).map(GraceLog.nameKey))].slice(0,2000):[];}
function hideRecent(button,name){
 button.title='Højreklik for at skjule forslaget';
 button.addEventListener('contextmenu',async event=>{
  event.preventDefault();
  if(!confirm('Fjern '+name+' fra de seneste forslag? Tidligere sejladser og stedregistret bevares.'))return;
  hiddenRecentDestinations=cleanHiddenRecent([...hiddenRecentDestinations,name]);await persist();renderRecents();
 });
}
// Only reset the disclosure when the value changes between empty and filled,
 // or when a new form/record is loaded. A manual toggle remains intact during rendering.
function syncRecentDisclosure(container,filled,reset=false){
 const state=String(!!filled);
 if(reset||container.dataset.filled!==state){
  container.dataset.filled=state;container.open=!filled;
 }
}
function syncArrivalRecents(reset=false){const recent=$('recent-arr-wrap'),other=$('dmi-arr-mode').value==='other';recent.hidden=!other||!recent.querySelector('.recent-list').children.length;syncRecentDisclosure(recent,!!$('dmi-arr-port').value.trim(),reset);}
function syncTripRecentDisclosures(reset=false){
 syncArrivalRecents(reset);
 for(const [field,container] of [['from','recent-from-wrap'],['to','recent-wrap'],['via','recent-via-wrap']])
  syncRecentDisclosure($(container),!!$(field).value.trim(),reset);
}
function renderRecentPlaces(container,places,select){
 const pair=container.closest('.place-time-row');if(pair&&container.parentElement!==pair)pair.append(container);
 const list=container.querySelector('.recent-list');
 list.replaceChildren();container.hidden=!places.length;
 for(const place of places){
  const button=el('button','button compact',place.label);button.type='button';
  button.addEventListener('click',()=>{select(place);container.open=false;});hideRecent(button,place.label);list.append(button);
 }
}
function renderRecents(reset=false){
 syncTripRecentDisclosures(reset);
 renderRecentPlaces($('recent-from-wrap'),recentValues('from'),place=>selectTripPlace('from',place));
 $('recent-wrap').hidden=true;
 renderRecentPlaces($('recent-arr-wrap'),recentValues('arr'),place=>selectTripPlace('arr',place));
 syncArrivalRecents(reset);
 const points=recentValues('via'),legacyRecent=$('recent-via-wrap');
 // On completion/edit, waypoints have their own editor. Never offer shortcuts
 // that populate the hidden legacy via field (which unified saving ignores).
 if(quickPhase==='finish'||form.dataset.unifiedVia==='true'){
  legacyRecent.hidden=true;legacyRecent.open=false;legacyRecent.querySelector('.recent-list').replaceChildren();
 }else renderRecentPlaces(legacyRecent,points,place=>selectTripPlace('via',place));
 renderRecentPlaces($('cockpit-recent-point'),points,cockpitPlaceCapture.select);
 for(const row of $('waypoint-rows').children)row.waypoint.renderRecents(points);
 const observations=recentMeasurementPlaces();
 renderRecentPlaces($('quick-wind-recent-place'),observations,quickWindPlaceCapture.select);
 for(const row of $('edit-trip-measurement-rows').children)row.measurement.renderRecents(observations);
}
function crewTokens(value){
 return value.split(/[,;\n]+/).flatMap(part=>{
   const sub=part.trim().split(/\s+og\s+/i);
   return sub.length>1&&sub.every(n=>crewNames.some(saved=>GraceLog.nameKey(saved)===GraceLog.nameKey(n)))?sub:[part.trim()];
 }).filter(Boolean);
}
function syncCrewCheckboxes(){
 const keys=new Set(crewTokens($('crew').value).map(GraceLog.nameKey));
 for(const input of $('crew-choices').querySelectorAll('input[type="checkbox"]'))input.checked=keys.has(GraceLog.nameKey(input.value));
}
function selectCrew(name,checked){
 const token=GraceLog.nameKey(name),parts=crewTokens($('crew').value).filter(n=>GraceLog.nameKey(n)!==token);
 if(checked)parts.push(name);
 const next=parts.join(', ');
 if(next.length>300){setError('Besætningsfeltet kan højst indeholde 300 tegn.');syncCrewCheckboxes();return;}
 $('crew').value=next;syncCrewCheckboxes();setError('');
}
function renderCrewChoices(){
 const list=$('crew-choices');list.replaceChildren();
 const choices=new Map(crewNames.map(name=>[GraceLog.nameKey(name),name]));
 for(const name of crewTokens($('crew').value)){
  const key=GraceLog.nameKey(name);if(!choices.has(key))choices.set(key,name);
 }
 if(!choices.size)list.append(el('span','small','Ingen gemte navne. Nyt besætningsmedlem nedenfor.'));
 for(const name of choices.values()){
  const l=el('label','crew-check');const input=el('input');input.type='checkbox';input.value=name;
  input.addEventListener('change',()=>selectCrew(name,input.checked));
  l.append(input,el('span','',name));list.append(l);
 }
 balanceCrewChoices();
 syncCrewCheckboxes();
}
function balanceCrewChoices(){
 const list=$('crew-choices'),buttons=[...list.querySelectorAll('label.crew-check')];if(!buttons.length)return;
 const width=list.clientWidth;if(!width)return;
 const maxCols=Math.max(1,Math.floor((width+7)/125)),rowCount=Math.max(buttons.length>1?2:1,Math.ceil(buttons.length/maxCols)),base=Math.floor(buttons.length/rowCount),extra=buttons.length%rowCount;
 const layout=width+':'+buttons.length+':'+rowCount;
 if(list.dataset.balance===layout&&list.querySelector('.crew-balanced-row'))return;
 const active=document.activeElement;list.dataset.balance=layout;const rows=[];let cursor=0;
 for(let i=0;i<rowCount;i++){const count=base+(i<extra?1:0);if(!count)continue;const row=el('div','crew-balanced-row');row.style.gridTemplateColumns='repeat('+count+',minmax(0,1fr))';row.append(...buttons.slice(cursor,cursor+count));cursor+=count;rows.push(row);}
 list.replaceChildren(...rows);if(buttons.some(b=>b.contains(active)))active.focus({preventScroll:true});
}
if(typeof ResizeObserver==='function')new ResizeObserver(balanceCrewChoices).observe($('crew-choices'));
function rosterError(msg){$('roster-error').textContent=msg;$('roster-error').hidden=!msg;}
function resetRosterForm(){crewEditing=null;$('roster-name').value='';$('roster-title').textContent='Nyt besætningsmedlem';$('roster-save').textContent='＋ Tilføj';rosterError('');if($('roster-editor').open)$('roster-editor').close();}
function stage4OpenRoster(i=null){resetRosterForm();crewEditing=i;if(i!==null){$('roster-name').value=crewNames[i];$('roster-title').textContent='Redigér navn';$('roster-save').textContent='Gem navn';}$('roster-editor').showModal();$('roster-title').focus({preventScroll:true});}
let crewSortOrder='trips';
function renderRoster(){
 const list=$('roster-list');list.replaceChildren();
 if(!crewNames.length){list.append(el('p','small','Ingen gemte besætningsnavne på denne enhed. Tilføj et navn ovenfor, eller vælg Kun besætningsmedlemmer under Gendan fra sikkerhedskopi. Navne på tidligere sejladser fremgår stadig af Logbog.'));return;}
 const stats=crewNames.map((name,i)=>{
  const tours=entries.filter(e=>e.arrive&&crewTokens(e.crew||'').some(n=>GraceLog.nameKey(n)===GraceLog.nameKey(name)));
  return {name,i,trips:tours.length,distance:tours.reduce((sum,e)=>sum+(Number.isFinite(e.distance)?e.distance:0),0),withDistance:tours.filter(e=>Number.isFinite(e.distance)).length};
 });
 const order=crewSortOrder;stats.sort((a,b)=>(order==='name'?0:order==='distance'?b.distance-a.distance:b.trips-a.trips)||a.name.localeCompare(b.name,'da-DK'));
 for(const {name,i,trips,distance,withDistance} of stats){
  const row=el('article','crew-row'),data=el('div','stage4-crew-person');const heading=el('h3');heading.append(el('strong','',name));data.append(heading);row.append(data);
  const metrics=el('div','stage4-crew-metrics');for(const [caption,en,value] of [['Afsluttede sejladser','Completed voyages',String(trips)],['Sejlede sømil','Nautical miles',fmt(distance,1)]]){const cell=el('div');cell.append(bilingualElement('span','small',caption,en),el('span','mono stage4-crew-value',value));metrics.append(cell);}
  if(withDistance<trips)metrics.append(bilingualElement('p','small stage4-crew-coverage',withDistance+' af '+trips+' sejladser med distance',withDistance+' of '+trips+' voyages with distance'));
  row.append(metrics);const actions=el('div','buttons stage4-crew-actions');
  const edit=el('button','button compact','Redigér');edit.type='button';edit.addEventListener('click',()=>stage4OpenRoster(i));
  const remove=el('button','button ghost compact stage4-crew-remove','Fjern');remove.type='button';remove.addEventListener('click',async ()=>{if(confirm('Fjern '+name+' fra besætningslisten? Tidligere sejladser ændres ikke.')){crewNames=crewNames.filter((_,idx)=>idx!==i);const saved=await persist();resetRosterForm();renderAll();toast(saved?'Navn fjernet.':'Navn fjernet i denne session. Gem en sikkerhedskopi.',!saved);}});
  actions.append(edit,remove);data.append(actions);list.append(row);
 }
}
$('crew-sort').addEventListener('change',()=>{crewSortOrder=$('crew-sort').value;renderRoster();});
function putName(name,at=null){
 const [clean]=GraceLog.cleanRoster([name]);
 if(crewNames.some((n,i)=>i!==at&&GraceLog.nameKey(n)===GraceLog.nameKey(clean)))throw Error('Navnet findes allerede på besætningslisten.');
 if(at===null){if(crewNames.length>=200)throw Error('Besætningslisten kan højst indeholde 200 navne.');crewNames=[...crewNames,clean];}
 else crewNames=crewNames.map((n,i)=>i===at?clean:n);
 return clean;
}
async function addQuickName(){
 const raw=$('quick-name').value.trim();if(!raw){setError('Indtast et navn først.');return;}
 try{
  const existing=crewNames.find(n=>GraceLog.nameKey(n)===GraceLog.nameKey(raw));
  const name=existing??putName(raw);
  if(!existing){const saved=await persist();renderRoster();renderData();toast(saved?'Navnet er gemt på besætningslisten.':'Navnet er tilføjet i denne session. Gem en sikkerhedskopi.',!saved);}
  $('quick-name').value='';renderCrewChoices();selectCrew(name,true);
 }catch(e){setError(e.message);}
}

function getFormRaw(){const raw={};for(const k of GraceLog.fields)raw[k]=$(k).value;raw.additionalWindObservations=readExtraWindRows();raw.speedObservations=entries.find(e=>e.id===editing)?.speedObservations;raw.ownWindLocation=entries.find(e=>e.id===editing)?.ownWindLocation??null;raw.ownWindId=entries.find(e=>e.id===editing)?.ownWindId;const waypoints=readWaypointRows();const legacy=waypoints.find(point=>point.legacy&&!point.at);raw.routePoints=waypoints.filter(point=>point!==legacy);if(form.dataset.unifiedVia==='true')raw.via=legacy?.name??'';raw.departureChecks=entries.find(e=>e.id===editing)?.departureChecks??[];raw.notesFollowUp=$('notes-followup').checked;raw.maintenanceFollowUp=$('maintenance-followup').checked;raw.fuelStart=formNumber('fuelStart');raw.fuelUsed=$('auto-fuel').checked?GraceLog.calculatedFuel(formNumber('engineHours'),formNumber('fuelRate')):formNumber('fuelUsed');raw.fuelStartFull=$('fuel-start-full').checked;raw.fuelEndFull=$('fuel-end-full').checked;raw.fuelFillTiming=$('fuel-fill-timing').value;raw.fuelStartMode=fuelStartCarried?'auto':'manual';raw.meterStartMode=meterStartCarried?'auto':'manual';raw.weatherMode=$('auto-weather').checked?'auto':'manual';raw.seaMode=$('auto-sea').checked?'auto':'manual';raw.departureWave=waveStates.dep.key===dmiFormKey(dmiStates.dep)?waveStates.dep.reading:null;raw.arrivalWave=waveStates.arr.key===dmiFormKey(dmiStates.arr)?waveStates.arr.reading:null;raw.underwayMode=$('auto-underway').checked?'auto':'manual';raw.fuelMode=$('auto-fuel').checked?'auto':'manual';raw.pressureArrivalMode=$('auto-pressure').checked?'copy':'manual';raw.harbourPosition=dmiPosition(dmiStates.dep);raw.viaPosition=form.dataset.unifiedVia==='true'?legacy?.position??null:savedViaPosition(raw.via);raw.departureWindStation=dmiStates.dep.stationChoice;raw.arrivalWindStation=dmiStates.arr.stationChoice;raw.windHistory=historyState.key===windHistoryKey()?historyState.reading:null;raw.windHistoryAuto=$('history-auto').checked;raw.windHistoryStation=historyState.choice;raw.departureWeather=dmiStates.dep.key===dmiLookupKey(dmiStates.dep)?dmiStates.dep.reading:null;raw.arrivalHarbourMode=$('dmi-arr-mode').value;raw.arrivalHarbour=dmiPort(dmiStates.arr);raw.arrivalHarbourPosition=dmiPosition(dmiStates.arr);const original=entries.find(e=>e.id===editing);raw.destinationPosition=raw.arrivalHarbourMode==='to'?raw.arrivalHarbourPosition:GracePorts.same(raw.from,raw.to)?raw.harbourPosition:original&&GracePorts.same(original.to,raw.to)?original.destinationPosition??knownPosition(raw.to):knownPosition(raw.to);raw.arrivalWeather=dmiStates.arr.key===dmiLookupKey(dmiStates.arr)?dmiStates.arr.reading:null;if(form.dataset.measurementEditor==='true')Object.assign(raw,readTripMeasurements());return raw;}
function formSnapshot(){
 const raw=getFormRaw();
 for(const k of ['departureWeather','arrivalWeather','departureWave','arrivalWave','windHistory'])delete raw[k];
 if(raw.weatherMode==='auto')delete raw.weather;
 if(raw.seaMode==='auto')delete raw.sea;
 if(raw.fuelStartMode==='auto')delete raw.fuelStart;
 if(raw.meterStartMode==='auto')delete raw.meterStart;
 if(raw.underwayMode==='auto')delete raw.underway;
 if(raw.fuelMode==='auto')delete raw.fuelUsed;
 if(raw.pressureArrivalMode==='copy')delete raw.pressureArrival;
 // Calculated motor time, dependent meter, and legacy projected wind data are not user edits.
 delete raw.engineHours;
 raw.weatherRemoved=[dmiStates.dep.removed,dmiStates.arr.removed,historyState.removed];
 raw.dmiAuto=[dmiEl(dmiStates.dep,'auto').checked,dmiEl(dmiStates.arr,'auto').checked];
 return JSON.stringify(raw);
}
function setError(text){const e=$('form-error');e.textContent=text;e.hidden=!text;if(text){e.scrollIntoView({block:'nearest',behavior:'auto'});e.focus({preventScroll:true});}}
function formatHours(hours){
 if(hours===null||!Number.isFinite(hours))return '–';
 const minutes=Math.round(hours*60);
 return Math.floor(minutes/60)+' t '+(minutes%60)+' min';
}
function ledgerEntriesForMeter(){return fuelLedger();}
function meterContext(){
 const depart=$('depart').value;
 const ledger=fuelLedger(),preceding=GraceLog.chronological(ledger.filter(e=>e.id!==editing&&e.depart<depart));
 const candidate=preceding.at(-1),prev=GraceLog.localDateValid(depart)?GraceLog.previousTrip(ledger,editing,depart):null;
 const valid=e=>e&&Number.isFinite(e.meterEnd)&&e.meterEnd>=0;
 const known=GraceLog.localDateValid(depart)?preceding.filter(e=>(!e.arrive||e.arrive<=depart)&&valid(e)).at(-1):null;
 return {depart,candidate,prev,usable:valid(prev),known};
}
function carryAgeText(source,depart){
 const day=value=>Date.parse(String(value).slice(0,10)+'T00:00:00Z');
 const diff=Math.round((day(depart)-day(source))/86400000);
 if(!Number.isFinite(diff)||diff<0)return dformat(source);
 const en=GracePreferences.get().language==='en';
 if(String(depart).slice(0,10)===nowLocal().slice(0,10))return new Intl.RelativeTimeFormat(en?'en':'da',{numeric:'auto'}).format(-diff,'day');
 if(diff===0)return en?'earlier on the same day':'tidligere samme dag';
 return en?diff+' '+(diff===1?'day':'days')+' before departure':diff+' '+(diff===1?'dag':'dage')+' før afgang';
}
function updateMeterCarry(){
 const {depart,candidate,prev,usable,known}=meterContext();
 $('auto-meter-start').checked=meterStartCarried;$('meterStart').readOnly=meterStartCarried;
 $('meter-previous').hidden=!usable||meterStartCarried;
 $('meter-last-known').hidden=!!usable||!known;
 if(known)$('meter-last-known').textContent='Brug seneste kendte: '+unit(known.meterEnd,'t',4)+' ('+dformat(known.depart)+')';
 const help=$('meter-start-help');let reason='';
 if(!GraceLog.localDateValid(depart))reason='Vælg en gyldig afgangsdato og et tidspunkt.';
 else if(!candidate)reason=entries.filter(e=>e.id!==editing).length?'Ingen registreret tur før den valgte afgang. Indtast motortælleren manuelt.':'Ingen tidligere tur registreret. Indtast motortællerens aktuelle værdi første gang.';
 else if(!prev)reason='Foregående tur overlapper den valgte afgang. Kontrollér dato og klokkeslæt eller indtast tælleren manuelt.';
 else if(!usable)reason='Foregående tur ('+dformat(prev.depart)+' · '+prev.to+') mangler motortæller ved slut. Redigér den tur, eller indtast den aktuelle værdi.';
 if(meterStartCarried){
   $('meterStart').value=usable?String(prev.meterEnd):'';
   const order=GraceLog.chronological(ledgerEntriesForMeter().filter(e=>e.id!==editing)),rank=prev?order.findIndex(e=>e.id===prev.id)+1:0,newer=order.length-rank;
   const ranking=rank?(newer===0?'Seneste registrerede tur':newer===1?'Der er 1 nyere registreret tur':'Der er '+newer+' nyere registrerede sejladser')+' i datoorden (nr. '+rank+' af '+order.length+' loggede sejladser). ':'';
   help.textContent=usable?'Automatisk overført fra sejlads '+carryAgeText(prev.depart,depart)+' · '+prev.to+'. '+ranking.trim():reason;
 }else help.textContent=$('meterStart').value!==''?'Manuelt angivet startværdi – ændres ikke af tidligere sejladser.'+(usable?' Foregående tur: '+unit(prev.meterEnd,'t',4)+'.':''):'Feltet er tomt. Automatisk overførsel er slået fra. '+(usable?'Slå den til for at genbruge '+unit(prev.meterEnd,'t',4)+'.':reason);
 if(meterStartCarried&&usable&&GracePreferences.get().language==='en'){
 const order=GraceLog.chronological(ledgerEntriesForMeter().filter(e=>e.id!==editing)),rank=order.findIndex(e=>e.id===prev.id)+1,newer=order.length-rank;
 help.textContent='Automatically carried over from voyage '+carryAgeText(prev.depart,depart)+' · '+prev.to+'. '+(rank?(newer===0?'Latest recorded voyage':newer===1?'1 more recent voyage':newer+' more recent voyages')+' in date order (no. '+rank+' of '+order.length+').':'');
 }
 help.dataset.kind=$('meterStart').value===''?'warn':'ok';
}
const compassOptions=[['dir-n','N',0],['dir-no','NØ',45],['dir-o','Ø',90],['dir-so','SØ',135],['dir-s','S',180],['dir-sv','SV',225],['dir-v','V',270],['dir-nv','NV',315],['dir-shift','Skiftende',null],['dir-none','',null]];
const seaOptions=[['sea-calm','Roligt'],['sea-slight','Let sø'],['sea-moderate','Moderat sø'],['sea-rough','Grov sø'],['sea-none','']];
function syncVisualPickers(){
 const dir=$('windDirection').value;
 for(const [id,value] of compassOptions)$(id).setAttribute('aria-pressed',String(dir===value));
 const sea=$('sea').value,displaySea=sea==='Meget grov sø'?'Grov sø':sea;
 for(const [id,value] of seaOptions)$(id).setAttribute('aria-pressed',String(displaySea===value));
 const legacy=sea==='Meget grov sø'||sea==='Skiftende';
 $('sea-legacy').hidden=!legacy;
 $('sea-legacy').textContent=legacy?'Tidligere registreret: '+sea+'. Bevares, medmindre du vælger et nyt søforhold.':'';
 const angle=compassOptions.find(x=>x[1]===dir)?.[2];
 $('compass-needle').hidden=angle===null||angle===undefined;
 if(angle!==null&&angle!==undefined)$('compass-needle').style.transform='rotate('+angle+'deg)';
}
function updateWeatherAuto(){
 if(!$('auto-weather').checked)return; // Preserve historical manual observations.
 const dep=GraceDmi.classifyWeather(dmiStates.dep.reading)?.label,arr=GraceDmi.classifyWeather(dmiStates.arr.reading)?.label;
 const value=dep&&arr&&dep!==arr?'Skiftende':dep||arr||'';
 $('weather').value=value;
}
function updatePressureCopy(){
 const copy=$('auto-pressure').checked;$('pressureArrival').readOnly=copy;
 if(copy)$('pressureArrival').value=$('pressure').value;
 $('pressure-help').textContent=copy?'Kopieret fra afgang – ikke målt ved ankomst.':'Indtast eget målt ankomsttryk.';
}
function syncUnderwayParts(){
 const value=formNumber('underway');const total=Number.isFinite(value)?Math.round(value*60):null;
 $('underway-hours').value=total===null?'':String(Math.floor(total/60));$('underway-minutes').value=total===null?'':String(total%60).padStart(2,'0');
}
function manualUnderwayValue(){
 const a=$('underway-hours').value,b=$('underway-minutes').value;if(a===''&&b==='')return {value:null,valid:true};
 const h=a===''?0:Number(a),m=b===''?0:Number(b);if(!Number.isInteger(h)||h<0||h>10000||!Number.isInteger(m)||m<0||m>59||h+m/60>10000)return {value:null,valid:false};
 return {value:Math.round((h+m/60)*10000)/10000,valid:true};
}
function editUnderwayParts(){if(!$('auto-underway').checked){const r=manualUnderwayValue();$('underway').value=r.value===null?'':String(r.value);updateCalc();}}
function updateCalc(){
 const auto=$('auto-underway').checked,depart=$('depart').value,arrive=$('arrive').value;
 const hours=GraceLog.elapsedHours(depart,arrive);
 $('underway-hours').readOnly=auto;$('underway-minutes').readOnly=auto;
 if(auto){$('underway').value=hours!==null?String(hours):'';syncUnderwayParts();$('time-help').textContent=hours!==null?'':arrive?'Kontrollér, at sluttidspunktet er efter afgang.':'Udfyld Ankomst for automatisk beregning. Samme tidszone.';}
 else $('time-help').textContent=manualUnderwayValue().valid?'Indtast faktisk tid undervejs i hele timer og minutter, fx hvis ophold skal fratrækkes.':'Indtast hele timer og 0–59 minutter.';
 $('meterEnd').readOnly=false;
 const x=formNumber('meterStart'),y=formNumber('meterEnd'),complete=x!==null&&y!==null;
 $('engineHours').readOnly=true;
 if(complete){
  $('engineHours').value=y>=x?String(Math.round((y-x)*10000)/10000):'';
  $('engine-help').textContent=y===x?'0 timer · bekræftes ved gemning.':y>x?'Automatisk beregnet: slut − start.':'Motortælleren ved slut må ikke være mindre end ved start.';
 }else{
  // Preserve only historical hours lacking a complete counter pair.
  // Never reuse a calculated result after a reading is removed.
  const prior=editing?entries.find(e=>e.id===editing):null;
  const legacy=prior&&Number.isFinite(prior.engineHours)&&(!Number.isFinite(prior.meterStart)||!Number.isFinite(prior.meterEnd));
  $('engineHours').value=legacy?String(prior.engineHours):'';
  $('engine-help').textContent=legacy?'Tidligere registreret motortid · bevaret.':arrive&&x!==null&&y===null?"Angiv sluttælleren. Indtast samme værdi som ved start, hvis motoren ikke blev brugt.":'Indtast begge motortællerværdier.';
 }
 const distance=formNumber('distance'),time=formNumber('underway');
 const source=form.dataset.measurementEditor==='true'?readTripMeasurements():entries.find(e=>e.id===editing);
 const tripTop=GraceLog.topBoatSpeed({speedObservations:(source?.speedObservations??[]).filter(row=>Number.isFinite(row.knots)&&row.knots>=0)});
 const otherTop=fastestLoggedSpeed(entries.filter(e=>e.id!==editing));
 const logTop=tripTop===null?otherTop:otherTop===null?tripTop:Math.max(tripTop,otherTop);
 renderSpeedGauge($('calc-text'),tripAverageSpeed({distance,underway:time}),tripTop,logTop);
 updateFuelCalc();updatePressureCopy();
}
function setFuelStart(value){fuelStartExact=Number.isFinite(value)?value:null;$('fuelStart').value=fuelStartExact===null?'':fuelStartExact.toFixed(1);}
function formNumber(id){
 const v=$(id).value;
 if(id==='fuelStart'&&fuelStartExact!==null&&v===fuelStartExact.toFixed(1))return fuelStartExact;if(id==='fuelUsed'&&!$('auto-fuel').checked&&fuelUsedExact!==null&&v===fuelUsedExact.toFixed(1))return fuelUsedExact;const n=v!==''?Number(String(v).replace(',','.')):NaN;return Number.isFinite(n)?n:null;
}
function fuelContext(){return GraceLog.fuelCarry(fuelLedger(),editing,$('depart').value);}
function previousFuelTrip(){return GraceLog.previousTrip(fuelLedger(),editing,$('depart').value);}
function updateFuelCarry(){
 const c=fuelContext(),usable=Number.isFinite(c.value),help=$('fuel-start-help');
 $('auto-fuel-start').checked=fuelStartCarried;$('fuelStart').readOnly=fuelStartCarried||$('fuel-start-full').checked;
 $('fuel-previous').disabled=!usable;$('fuel-previous').hidden=!usable||fuelStartCarried;
 $('fuel-last-known').hidden=usable||!c.lastKnown;
 if(c.lastKnown)$('fuel-last-known').textContent='Brug seneste kendte: '+unit(c.lastKnown.fuelRemaining,'l',1)+' ('+dformat(c.lastKnown.depart)+')';
 const stamp=t=>t?dformat(t.depart)+' · '+t.to:'';
 const source=usable?(c.through?'Beregnet fra '+stamp(c.anchor)+' gennem '+c.through+' efterfølgende '+(c.through===1?'sejlads':'sejladser')+' med registreret forbrug og optankning.':'Overført automatisk fra '+stamp(c.anchor)+'.'):'';
 let reason='';
 switch(c.reason){
  case 'dato':reason='Vælg en gyldig afgangsdato og tidspunkt.';break;
  case 'ingen':reason='Ingen tidligere tur før den valgte afgang. Indtast startbeholdningen første gang, eller vælg fuld tank.';break;
  case 'overlap':reason='Sejladser overlapper i tid. Kontrollér datoerne, eller indtast den aktuelle beholdning.';break;
  case 'ingen-beholdning':reason='Ingen tidligere tur har en beregnet restmængde. Indtast startbeholdningen, eller vælg fuld tank.';break;
  case 'forbrug-mangler':reason='Forbruget mangler på turen '+stamp(c.blocked)+'. Restmængden kan ikke beregnes sikkert. Ret den tur, eller indtast det aktuelle tankniveau.';break;
  case 'regnskab':reason='Dieselregnskabet kan ikke afstemmes på turen '+stamp(c.blocked)+'. Kontrollér tanket og forbrugt diesel.';break;
 }
 if(fuelStartCarried){setFuelStart(usable?c.value:null);help.textContent=usable?unit(c.value,'l',1)+' · '+source:reason;}
 else help.textContent=$('fuelStart').value!==''?'Manuelt angivet startbeholdning – ændres ikke af tidligere sejladser.'+(usable?' Beregnet værdi: '+unit(c.value,'l',1)+'.':''):'Feltet er tomt. Automatisk overførsel er slået fra. '+(usable?'Slå den til for at genbruge '+unit(c.value,'l',1)+'.':reason);
 help.dataset.kind=$('fuelStart').value===''?'warn':'ok';
}
function fuelDraft(){return {id:editing??'draft',depart:$('depart').value,arrive:$('arrive').value,meterStart:formNumber('meterStart'),meterEnd:formNumber('meterEnd'),fuelCapacity:formNumber('fuelCapacity'),fuelAdded:formNumber('fuelAdded'),fuelStartFull:$('fuel-start-full').checked,fuelEndFull:$('fuel-end-full').checked,fuelFillTiming:$('fuel-fill-timing').value};}
function syncDefaultRate(){
 if(!fuelRateDefault)return;
 const draft=fuelDraft(),prior=fuelLedger().filter(e=>e.id!==editing),canMeasure=draft.fuelFillTiming==='before'&&draft.fuelEndFull&&draft.fuelAdded>0&&draft.fuelCapacity>0&&draft.fuelAdded<=draft.fuelCapacity&&!draft.fuelStartFull;
 const cal=configuredFuelCalibration(canMeasure?[...prior,draft]:prior,draft.depart);$('fuelRate').value=cal.rate.toFixed(2);
 $('fuel-rate-help').textContent=(cal.periods?'Målt gennemsnit før afgang: ':'Foreløbig standard (ikke målt): ')+fmt(cal.rate,2)+' l/t. Opdateres automatisk ved kalibrering.';
}
function beforeDepartureRefuel(){return $('fuel-fill-timing').value==='before'&&(formNumber('fuelAdded')>0||$('fuel-end-full').checked);}
function clearFullStart(){
 const prior=fuelStartBeforeCheckpoint;fuelStartBeforeCheckpoint=null;$('fuel-start-full').checked=false;
 fuelStartCarried=prior?.carried??true;
 if(!fuelStartCarried)setFuelStart(prior?.value??null);
 updateFuelCarry();
}
function updateFullStartAvailability(){
 const hasRefuel=beforeDepartureRefuel(),box=$('fuel-start-full');
 if(hasRefuel&&box.checked)clearFullStart();
 box.disabled=hasRefuel;
 $('fuel-start-point').hidden=hasRefuel;
 $('fuel-checkpoint-note').hidden=!(hasRefuel&&$('fuel-end-full').checked);
}
function updateRefuelVisibility(){
 const hasAmount=formNumber('fuelAdded')>0;
 $('fuel-refuel-details').hidden=!hasAmount;
 $('fuel-fill-timing').disabled=!hasAmount;
 $('fuel-end-full').disabled=!hasAmount;
 // A full-tank confirmation cannot remain checked when there is no refuelling.
 if(!hasAmount)$('fuel-end-full').checked=false;
}
function updateFuelCalc(){
 updateRefuelVisibility();
 updateFullStartAvailability();
 syncDefaultRate();
 const auto=$('auto-fuel').checked;
 const rate=formNumber('fuelRate'),hours=formNumber('engineHours');
 $('fuelUsed').readOnly=true;
 if(auto){
   const used=GraceLog.calculatedFuel(hours,rate);
   $('fuelUsed').value=used===null?'':used.toFixed(1);
   $('fuel-help').textContent=used===null?'Udfyld motortid og liter pr. time.':fmt(hours,4)+' t × '+fmt(rate,4)+' l/t = '+unit1(used,'l')+' (skøn).';
 }else $('fuel-help').textContent='Tidligere manuelt registreret forbrug · bevaret.';
 const added=formNumber('fuelAdded'),used=auto?GraceLog.calculatedFuel(hours,rate):formNumber('fuelUsed'),capacity=formNumber('fuelCapacity');
 if($('fuel-start-full').checked&&capacity!==null&&capacity>0){fuelStartCarried=false;$('auto-fuel-start').checked=false;setFuelStart(capacity);}
 const start=formNumber('fuelStart'),full=$('fuel-end-full').checked,before=$('fuel-fill-timing').value==='before',hasBeforeFill=before&&(added>0||full);
 const result=GraceLog.tripFuelBalance({...fuelDraft(),fuelStart:start,fuelUsed:used});
 $('fuelStart').readOnly=fuelStartCarried||$('fuel-start-full').checked;
 $('fuel-start-label').textContent=hasBeforeFill?'Diesel før tankning (liter)':'Diesel ved afgang (liter)';
 $('fuel-departure-preview').hidden=!hasBeforeFill;
 $('fuel-departure-preview').textContent='Diesel ved afgang efter tankning: '+unit1(result.departure,'l');

 $('fuelRemaining').textContent=unit1(result.remaining,'l');
 $('fuelPercent').textContent=unit(result.percent,'%',1);
 $('tank-gauge').hidden=result.percent===null;
 $('tank-fill').style.width=result.percent===null?'0%':result.percent+'%';
 if(result.percent===null)$('tank-gauge').removeAttribute('aria-valuenow');
 else $('tank-gauge').setAttribute('aria-valuenow',String(result.percent));
 $('tank-help').classList.toggle('invalid',!!result.error);
 $('tank-help').textContent=result.error||(result.remaining===null?(missingFuelReason({...fuelDraft(),engineHours:hours,fuelRate:rate,fuelUsed:used,fuelDeparture:result.departure,fuelStart:start,fuelRemaining:result.remaining,fuelMode:auto?'auto':'manual'})||'Udfyld diesel ved afgang og forbrugt diesel for at beregne restmængden.'):(result.percent===null?'Indtast tankkapaciteten for at beregne procent. ':'')+(full&&!before?'Bekræftet fuld tank efter optankning.':(full?'Fuld tank ved afgang − forbrug. ':'Start + tanket − forbrugt. ')+'Beregnet skøn, ikke en tankmåling – kontrollér tankniveauet.'));
 const prior=fuelLedger().filter(e=>e.id!==editing),cal=configuredFuelCalibration(prior,$('depart').value),msg=$('fuel-calibration-form');
 if(full&&!result.error&&GraceLog.localDateValid($('depart').value)){
   const candidate=fuelDraft();
   const preview=configuredFuelCalibration([...prior,candidate],before?candidate.depart:candidate.arrive),last=preview.intervals.findLast(i=>i.endId===candidate.id);
   msg.textContent=last?.valid?'Fuld-til-fuld-måling: '+fixed1(last.litres)+' l / '+fixed1(last.hours)+' t = '+fmt(last.rate,2)+' l/t. Vægtet forbrugsstandard efter gemning: '+fmt(configuredFuelCalibration([...prior,candidate]).rate,2)+' l/t.':last?'Interval kan ikke beregnes: '+last.reason:'Dette bliver første bekræftede fulde målepunkt. Der skal endnu en fuld optankning til for at beregne forbruget.';
 }else if(full)msg.textContent=result.error||'Kontrollér oplysningerne for optankningen.';else if(editing){const current=configuredFuelCalibration(fuelLedger());msg.textContent='Aktuel forbrugsstandard for nye sejladser: '+fmt(current.rate,2)+' l/t'+(current.periods?' · '+current.periods+' gyldige fuld-til-fuld-intervaller.':' · foreløbig, endnu ingen gyldig fuld-til-fuld-måling.');}else msg.textContent='';

}
function setQuickMode(phase,e=null){
 stopDepartureForecast();forecastState.key='';forecastState.loadedAt=0;forecastState.snapshot=null;$('start-about-forecast').hidden=true;$('start-about-forecast').open=false;$('departure-forecast').hidden=phase!=='start';$('start-safety').hidden=true;$('departure-forecast').open=phase==='start';$('departure-forecast-detail').open=phase==='start'&&(Math.min(window.innerWidth,window.innerHeight)>=600||window.matchMedia('(min-width: 760px) and (hover: hover) and (pointer: fine)').matches);
 startSafetyGen++;startSafetyAt=0;startLightningStatus='unknown';$('start-lightning').textContent='Afventer søgning efter registrerede lyn.';
 $('start-storm-alert').hidden=true;$('start-visibility-alert').hidden=true;$('start-observed-lightning-alert').hidden=true;$('start-wind-alert').hidden=true;delete $('start-wind-alert').dataset.warningSignature;$('start-wind-history').hidden=true;$('start-forecast-wind').hidden=true;
 const grid=form.querySelector('.route-entry-grid'),arrival=grid.querySelector('.route-arrival');
 if(phase==='finish')grid.prepend(arrival);else grid.insertBefore(arrival,grid.querySelector('.route-destination'));
 quickPhase=phase;startHistoryYear=startWindYear();startWindVerdictDismissed='';if($('start-wind-verdict')){$('start-wind-verdict').hidden=true;delete $('start-wind-verdict').dataset.signature;}quickExpanded=false;form.dataset.quickPhase=phase;form.dataset.quickExpanded='false';$('crew').hidden=phase==='start'||!!e;
 $('arrive-clear').hidden=phase==='finish';$('arrive-same-date').hidden=phase==='finish';
 $('quick-trip-expand').hidden=phase!=='finish';$('quick-trip-expand').textContent='Vis alle felter';
 $('quick-trip-summary').hidden=phase!=='finish';$('quick-trip-summary').textContent=phase==='finish'&&e?'Afgang: '+e.from+' · '+dtformat(e.depart)+(e.crew?' · '+e.crew:''):'';
 $('trip-form-subtitle').textContent=phase==='start'?'Vælg havn, besætning og afgangstid. Kontrollér forholdene nedenfor, og vælg \'Start sejlads\'.':phase==='finish'?'Registrér ankomst, distance, motortæller og eventuel optankning. Vejrdata hentes efter turen.':'Udfyld felter med *. Brug \'Tab\' eller \'Enter\' til næste felt.';
 $('trip-save').textContent=phase==='start'?'Start sejlads':phase==='finish'?'Gem og afslut':'Gem sejlads';
}
// Keep the select as the canonical storage control, so old records and
// existing form validation retain their exact direction values.
function compactWindCompass(select){
 const directions=[
  ['NV','NW','Nordvest','Northwest'],['N','N','Nord','North'],['NØ','NE','Nordøst','Northeast'],
  ['V','W','Vest','West'],null,['Ø','E','Øst','East'],
  ['SV','SW','Sydvest','Southwest'],['S','S','Syd','South'],['SØ','SE','Sydøst','Southeast']
 ];
 if(!select.id)select.id='manual-wind-direction-'+id();
 const label=select.parentElement.querySelector('label');
 if(label){label.htmlFor='';label.id=select.id+'-label';}
 const fold=el('details','compact-wind-compass');
 const summary=el('summary','compact-compass-summary');
 const current=el('span','compact-compass-value');
 summary.append(current);summary.id=select.id+'-summary';
 current.id=select.id+'-current';
 if(label)summary.setAttribute('aria-labelledby',label.id+' '+current.id);
 const panel=el('div','compact-compass-panel'),rose=el('div','compass-rose compact-compass-rose');
 rose.setAttribute('role','group');rose.setAttribute('aria-label','Vindretning (vind fra)');
 const buttons=[];
 function choose(value){select.value=value;sync();fold.open=false;summary.focus({preventScroll:true});select.dispatchEvent(new Event('input',{bubbles:true}));select.dispatchEvent(new Event('change',{bubbles:true}));}
 function option(value,da,en,fullDa=da,fullEn=en,cls='compass-choice'){
  const b=bilingualElement('button',cls,da,en);b.type='button';b.dataset.directionValue=value;b.setAttribute('aria-label',fullDa);b.addEventListener('click',()=>choose(value));buttons.push(b);return b;
 }
 for(const d of directions){
  if(d)rose.append(option(d[0],d[0],d[1],d[2],d[3]));
  else {const center=el('div','compass-center');center.setAttribute('aria-hidden','true');center.append(el('div','compass-star'));rose.append(center);}
 }
 const other=el('div','compact-compass-other');
 other.append(option('Skiftende','Skiftende','Variable','Skiftende','Variable','button'),option('','Ikke angivet','Not specified','Ikke angivet','Not specified','button'));
 panel.append(rose,other);fold.append(summary,panel);select.after(fold);select.hidden=true;
 function sync(){
  const direction=directions.find(d=>d?.[0]===select.value),da=direction?direction[2]+' ('+direction[0]+')':select.value==='Skiftende'?'Skiftende':'Ikke angivet',en=direction?direction[3]+' ('+direction[1]+')':select.value==='Skiftende'?'Variable':'Not specified';
  current.dataset.en=en;current.textContent=da;
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.directionValue===select.value));
 }
 select.addEventListener('change',sync);fold.addEventListener('toggle',sync);
 fold.addEventListener('keydown',e=>{if(e.key==='Escape'&&fold.open){e.preventDefault();e.stopPropagation();fold.open=false;summary.focus();}});
 sync();return {sync,close:()=>{fold.open=false;sync();}};
}
const quickDirectionCompass=compactWindCompass($('quick-wind-direction'));
let quickWindTripId=null;
function previousSavedWindTime(e){
 return e?GraceLog.manualRows(e).map(o=>o.at).filter(validWindTime).sort().at(-1)??'':'';
}
function openQuickWind(e=activeQuickTrip()){
 if(!e||!e.quickActive||e.arrive)return;
 quickWindTripId=e.id;delete $('quick-wind-recent-place').dataset.userToggled;quickWindPlaceCapture.reset();renderRecentPlaces($('quick-wind-recent-place'),recentMeasurementPlaces(),quickWindPlaceCapture.select);$('quick-wind-subtitle').textContent=routeText(e);
 $('quick-wind-at').value=nowLocal();$('quick-wind-copy').disabled=!previousSavedWindTime(e);$('quick-wind-speed').value='';$('quick-wind-gust').value='';$('quick-wind-unit').value=e.ownWindUnit||getLogSettings().windUnit;
 $('quick-boat-speed').value='';syncQuickBoatLabel();$('quick-wind-direction').value='';quickDirectionCompass.close();$('quick-wind-pressure').value='';
 $('quick-wind-error').hidden=true;validateQuickGust();
 const touch=matchMedia('(pointer:coarse)').matches||innerWidth<=760,title=$('quick-wind-title');
 title.tabIndex=-1;title.toggleAttribute('autofocus',touch);$('quick-wind-dialog').showModal();
 if(touch)title.focus({preventScroll:true});else $('quick-wind-speed').focus();quickWindPlaceCapture.locate(true);
}
const gustErrorDa='Vindstødet må ikke være lavere end den sande vindhastighed. Kontrollér værdierne og enheden.';
function gustPairInvalid(sample,gust,unit){
 return Number.isFinite(sample)&&Number.isFinite(gust)&&gust+1e-8<GraceLog.observationMs({sample,unit});
}
function fieldNumber(field){return field.value.trim()===''?null:Number(field.value.trim().replace(',','.'));}
function showGustValidation(sample,gust,unit,error,prior=null){
 const invalid=gustPairInvalid(fieldNumber(sample),fieldNumber(gust),unit.value);
 const unchanged=prior&&fieldNumber(sample)===prior.sample&&fieldNumber(gust)===prior.gust&&unit.value===prior.unit;
 error.hidden=!invalid;error.textContent=invalid?(unchanged?'Tidligere gemt måling: '+gustErrorDa:gustErrorDa):'';
 gust.setAttribute('aria-invalid',String(invalid));
 return invalid&&!unchanged;
}
const quickGustError=el('p','help gust-validation');quickGustError.id='quick-gust-validation';quickGustError.setAttribute('role','status');quickGustError.hidden=true;
$('quick-wind-gust').after(quickGustError);$('quick-wind-gust').setAttribute('aria-describedby',quickGustError.id);
function validateQuickGust(){return showGustValidation($('quick-wind-speed'),$('quick-wind-gust'),$('quick-wind-unit'),quickGustError);}
for(const f of ['quick-wind-speed','quick-wind-gust','quick-wind-unit'])for(const event of ['input','change'])$(f).addEventListener(event,validateQuickGust);
async function saveQuickWind(ev){
 ev.preventDefault();const error=$('quick-wind-error');error.hidden=true;
 try{
  const e=entries.find(x=>x.id===quickWindTripId);
  if(!e||!e.quickActive||e.arrive)throw Error('Sejladsen er ikke længere i gang.');
  const at=$('quick-wind-at').value,number=id=>$(id).value.trim()===''?null:Number($(id).value.trim().replace(',','.'));
  if(at&&(!GraceLog.localDateValid(at)||at<e.depart||at>nowLocal()))throw Error('Måletidspunktet skal ligge mellem afgang og nu, eller være helt tomt.');
  const row={at,sample:number('quick-wind-speed'),gust:number('quick-wind-gust'),unit:$('quick-wind-unit').value,knots:number('quick-boat-speed'),direction:$('quick-wind-direction').value,pressure:number('quick-wind-pressure'),observationId:id(),location:quickWindPlaceCapture.value(),origin:'manual'};
  if(validateQuickGust()){$('quick-wind-gust').focus();throw Error(gustErrorDa);}
  const rows=GraceLog.cleanManualRows([...GraceLog.manualRows(e),row],e.depart,e.arrive);
  const raw={...e,...GraceLog.projectManualRows(rows,e.depart,e.arrive,e),updatedAt:new Date().toISOString()};
  const clean=GraceLog.clean(raw,{imported:true});entries=entries.map(x=>x.id===clean.id?clean:x);
  rememberPlaces([clean]);const saved=await persist();quickWindPlaceCapture.reset();$('quick-wind-dialog').close();renderAll();toast(saved?'Observation gemt. Sejladsen fortsætter.':'Observationen er kun gemt i denne session. Gem en sikkerhedskopi.',!saved);
 }catch(e){error.textContent=e.message;error.hidden=false;}
}
$('quick-wind-form').addEventListener('submit',saveQuickWind);
function syncQuickBoatLabel(){document.querySelector('label[for=quick-boat-speed]').textContent=$('quick-wind-at').value?'Bådens fart (kn)':'Maks. fart (kn)';}
$('quick-wind-at').addEventListener('input',syncQuickBoatLabel);
$('quick-wind-now').addEventListener('click',()=>{$('quick-wind-at').value=nowLocal();syncQuickBoatLabel();});
$('quick-wind-clear').addEventListener('click',()=>{$('quick-wind-at').value='';syncQuickBoatLabel();});
$('quick-wind-copy').addEventListener('click',()=>{const previous=previousSavedWindTime(entries.find(x=>x.id===quickWindTripId));if(previous)$('quick-wind-at').value=previous;syncQuickBoatLabel();});
for(const k of ['quick-wind-close','quick-wind-cancel'])$(k).addEventListener('click',()=>{quickWindPlaceCapture.reset();$('quick-wind-dialog').close();});
let gpxPreview=null;
$('gpx-import').addEventListener('click',()=>{$('gpx-file').value='';$('gpx-file').click();});
$('gpx-file').addEventListener('change',async()=>{
 const file=$('gpx-file').files?.[0];if(!file)return;
 gpxPreview=null;$('gpx-apply').disabled=true;$('gpx-result').textContent='Læser GPX-fil …';$('gpx-dialog').showModal();
 try{
  if(file.size>30*1024*1024)throw Error('GPX-filen må højst fylde 30 MB.');
  const value=GraceGpx.parse(await file.text());gpxPreview=value;
  const times=value.timed>=2&&value.last>value.first?GraceLog.danishLocalTime(value.first)+' – '+GraceLog.danishLocalTime(value.last):'Ingen entydige tider i sporet';
  $('gpx-result').textContent=fmt(value.distance,2)+' sømil · '+value.count+' sporpunkter · '+value.segments+' segmenter\n'+times+(value.untimed?'\n'+value.untimed+' punkter uden entydigt tidspunkt.':'');
  $('gpx-apply').disabled=false;
 }catch(error){$('gpx-result').textContent='GPX-filen kunne ikke læses: '+error.message;}
});
$('gpx-cancel').addEventListener('click',()=>{$('gpx-dialog').close();gpxPreview=null;});
$('gpx-apply').addEventListener('click',()=>{
 const gpx=gpxPreview;if(!gpx)return;$('gpx-dialog').close();gpxPreview=null;
 openForm();$('distance').value=gpx.distance.toFixed(2);
 if(gpx.timed>=2&&gpx.last>gpx.first&&gpx.untimed===0){
  setTimestamp('depart',GraceLog.danishLocalTime(gpx.first));setTimestamp('arrive',GraceLog.danishLocalTime(gpx.last));
 }else{setTimestamp('depart','');setTimestamp('arrive','');}
 // Do not infer ports or measured maximum speed from an external track.
 $('from').value='';$('to').value='';$('crew').value='';renderCrewChoices();updateCalc();
 $('trip-form-subtitle').textContent='GPX importeret: kontrollér dato, rute, distance og øvrige oplysninger. Intet er gemt endnu.';captureTripDraft();
});
function openQuickTrip(e=null){if(e?.quickActive&&!e.arrive)openForm(e,'finish');else{const active=activeQuickTrip();if(active)openForm(active,'finish');else openForm(null,'start');}}
function openForm(e=null,phase='',onlyWeather=false,noteField=''){
 setQuickMode(phase,e);weatherOnly=onlyWeather&&!!e;form.dataset.weatherOnly=String(weatherOnly);
 const foldedEditor=!!e&&!phase&&!weatherOnly;setTripSectionFolding(foldedEditor);form.dataset.editExisting=String(!!e);$('depart-now').hidden=!!e;
 const info=$('trip-edit-readonly');info.hidden=!foldedEditor;info.open=false;const saved=$('trip-edit-readonly-values');saved.replaceChildren();if(foldedEditor){const a=GraceLog.aggregate([e]);for(const [label,value] of [['Rute',routeText(e)],['Tidspunkt',tripDateWithCrew(e)],['Gennemsnitsfart',Number.isFinite(a.speed)?unit(a.speed,'kn',2)+' · '+unit(a.speed*1.852,'km/t',1):'Ingen distance eller tid'],['Højeste registrerede fart',unit(GraceLog.topBoatSpeed(e),'kn',2)],['DMI-målestation',e.windHistory?.stationName||'Ikke registreret']]){const item=el('div','trip-readonly-item');item.append(el('span','small',label),el('strong','',value));saved.append(item);}}
 $(weatherOnly?'dmi-arr-place-slot':'trip-arrival-place-slot').append($('trip-arrival-place'));
 const unifiedVia=!!e&&phase!=='start'&&!weatherOnly;
 form.dataset.unifiedVia=String(unifiedVia);$('legacy-via-field').hidden=unifiedVia;
 const editMeasurements=phase!=='start';
 const showOwnMeasurements=phase!=='start';
 form.dataset.measurementEditor=String(editMeasurements);$('edit-trip-measurements').hidden=!showOwnMeasurements;
 $('edit-trip-add-measurement').hidden=!editMeasurements;

 $('edit-trip-measurements').open=showOwnMeasurements&&phase!=='finish'&&!foldedEditor;$('trip-planned-destination').open=false;
 $('delete-edit-trip').hidden=!e||!!phase||weatherOnly;
 if($('detail-dialog').open)$('detail-dialog').close();
 form.reset();loadWaypointRows(e,unifiedVia);loadTripMeasurementEditor(editMeasurements?e:null);$('extra-wind-rows').replaceChildren();for(const o of e?.additionalWindObservations??[])addExtraWindRow(o);$('notes-followup').checked=e?.notesFollowUp===true;$('maintenance-followup').checked=e?.maintenanceFollowUp===true;$('wind').value='';$('gust').value='';$('ownWindOrigin').value='manual';editing=e?.id??null;destinationFollowsDeparture=!e;$('form-title').textContent=phase==='start'?'Start sejlads':phase==='finish'?'Afslut sejlads':e?'Redigér sejlads':'Ny sejlads';setError('');
 fuelStartCarried=false;meterStartCarried=false;fuelStartExact=null;fuelUsedExact=null;fuelRateDefault=!e;fuelStartBeforeCheckpoint=e?.fuelStartFull?{carried:true,value:null}:null;$('quick-name').value='';$('fuel-start-full').checked=!!e?.fuelStartFull;$('fuel-start-point').open=!!e?.fuelStartFull;$('fuel-end-full').checked=!!e?.fuelEndFull;$('fuel-fill-timing').value=e?(e.fuelFillTiming??'after'):'before';
 if(e){
   for(const k of GraceLog.fields)$(k).value=e[k]??'';if(!$('ownWindUnit').value)$('ownWindUnit').value='ms';
   fuelStartCarried=e.fuelStartMode==='auto';meterStartCarried=e.meterStartMode==='auto';setFuelStart(e.fuelStart);
   $('auto-weather').checked=e.weatherMode==='auto'||(e.weatherMode===undefined&&!e.weather);$('auto-sea').checked=e.seaMode==='auto'||(e.seaMode===undefined&&!e.sea);
   const calculated=GraceLog.elapsedHours(e.depart,e.arrive);
   $('auto-underway').checked=e.underwayMode?e.underwayMode==='auto':e.underway!==null&&calculated!==null&&Math.abs(e.underway-calculated)<0.001;
   $('auto-fuel').checked=e.fuelMode==='auto'||!Number.isFinite(e.fuelUsed);if(Number.isFinite(e.fuelUsed)){fuelUsedExact=e.fuelUsed;$('fuelUsed').value=e.fuelUsed.toFixed(1);}
   $('auto-pressure').checked=e.pressureArrivalMode==='copy';
   $('fuelRate').value=e.fuelRate??configuredFuelCalibration(fuelLedger(),e.depart).rate.toFixed(2);
   $('fuelCapacity').value=e.fuelCapacity??getLogSettings().capacity;
 }else{
   const now=nowLocal();$('depart').value=now;$('arrive').value=now;$('from').value=configuredHomePort()?.label??'';syncDefaultDestination();$('ownWindUnit').value=getLogSettings().windUnit;$('auto-underway').checked=true;$('auto-weather').checked=true;$('auto-sea').checked=true;
   $('auto-fuel').checked=true;$('fuelRate').value=configuredFuelCalibration(fuelLedger(),$('depart').value).rate.toFixed(2);$('fuelAdded').value='0';$('auto-pressure').checked=true;
   $('crew').value=crewNames[0]??'';
   $('fuelCapacity').value=getLogSettings().capacity;
   fuelStartCarried=true;meterStartCarried=true;
 }
 $('own-wind-location').hidden=!e?.ownWindLocation;$('own-wind-location').textContent=windLocationText(e?.ownWindLocation);
 if(phase==='start')$('arrive').value='';
 if(phase==='finish'){$('arrive').value=nowLocal();$('auto-underway').checked=true;}
 if(e)$('fuel-rate-help').textContent=Number.isFinite(e.fuelRate)?'Gemt rate for denne sejlads – ændres ikke af senere kalibreringer. Bruges ved beregning af dieselforbruget.':'Ingen tidligere gemt rate. Feltet viser standarden beregnet for afgangstidspunktet.';else syncDefaultRate();
 syncDateParts('depart');syncDateParts('arrive');syncUnderwayParts();renderRecents(true);renderCrewChoices();syncVisualPickers();updateFuelCarry();updateMeterCarry();updateCalc();initDmi(e);initWaves(e);initWindHistory(e);updateWeatherAuto();initialWeatherKeys=weatherFormKeys();
 if(weatherOnly){$('form-title').textContent='Redigér vejrdata';$('trip-form-subtitle').textContent=dtformat(e.depart)+' · '+routeText(e);$('trip-save').textContent='Gem vejrdata';}
 $('form-title').setAttribute('autofocus','');$('form-title').tabIndex=-1;
 $('trip-dialog').showModal();resetTripDialogScroll();fitTripVisualViewport();
 if(noteField==='notes'||noteField==='maintenance')focusTripField($(noteField));
 else if(weatherOnly)$('edit-trip-measurements').querySelector('summary').focus({preventScroll:true});
 else $('form-title').focus({preventScroll:true});
 updateOwnWind();initialForm=formSnapshot();beginTripDraft();Object.values(dmiStates).forEach(scheduleDmi);renderTripWeatherProgress();
 if(!draftPending&&(phase==='start'||phase==='finish'))void findNearbyPorts(phase==='start'?'from':'arr',true);
}
const localWork=GraceLocalWork.create({getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)});
let draftKey='',draftPending=null,draftTimer=null,draftBase=null;
function draftIdentity(){return (quickPhase||'manual')+':'+(editing||'new');}
function beginTripDraft(){
 clearTimeout(draftTimer);draftKey=weatherOnly?'':draftIdentity();draftPending=draftKey?localWork.draft(draftKey):null;
 draftBase=entries.find(x=>x.id===editing)?.updatedAt??null;
 const box=$('trip-draft-box');box.hidden=!draftPending;$('trip-draft-restore').hidden=false;$('trip-draft-discard').hidden=false;
 if(draftPending){
  const valid=draftPending.base===draftBase;
  $('trip-draft-restore').disabled=!valid;$('trip-draft-status').textContent=valid?'En lokal kladde fra '+GraceLog.danishLocalTime(Date.parse(draftPending.at)).replace('T',' ')+' kan gendannes.':'Kladden tilhører en tidligere version af sejladsen. Den kan ikke automatisk overskrive nyere data.';
 }
}
function captureTripDraft(){
 if(!$('trip-dialog').open||!draftKey||draftPending||weatherOnly)return;
 try{
  if(formSnapshot()===initialForm)return;
  const controls={},allowed=new Set([...GraceLog.fields,'depart-date','depart-hour','depart-minute','arrive-date','arrive-hour','arrive-minute','auto-underway','auto-weather','auto-sea','auto-pressure','auto-fuel','auto-fuel-start','auto-meter-start','fuel-start-full','fuel-end-full','fuel-fill-timing','notes-followup','maintenance-followup','underway-hours','underway-minutes','dmi-arr-mode']);
  for(const field of form.querySelectorAll('input[id],select[id],textarea[id]'))if(allowed.has(field.id)&&field.type!=='file')controls[field.id]=field.type==='checkbox'||field.type==='radio'?{checked:field.checked}:{value:field.value};
  const raw=getFormRaw();
  const record={key:draftKey,base:draftBase,at:new Date().toISOString(),controls,fuelStartCarried,meterStartCarried,fuelRateDefault,via:raw.via,routePoints:raw.routePoints,viaPosition:raw.viaPosition,manualMeasurements:raw.manualMeasurements,additionalWindObservations:raw.additionalWindObservations};
  localWork.saveDraft(record);
  $('trip-draft-status').textContent='Kladde gemt på denne enhed.';$('trip-draft-box').hidden=false;$('trip-draft-restore').hidden=true;$('trip-draft-discard').hidden=true;
 }catch(error){$('trip-draft-status').textContent='Kladden kunne ikke gemmes lokalt.';$('trip-draft-box').hidden=false;}
}
function clearCurrentDraft(){
 clearTimeout(draftTimer);
 if(draftKey)try{localWork.discardDraft(draftKey);}catch{}
 draftKey='';draftPending=null;$('trip-draft-box').hidden=true;
}
function restoreTripDraft(){
 const record=draftPending;if(!record||record.base!==draftBase)return;
 try{
  for(const [key,value] of Object.entries(record.controls)){
   const field=$(key);
   if(!field||!form.contains(field)||field.type==='file')continue;
   if(typeof value.checked==='boolean')field.checked=value.checked;
   else if(typeof value.value==='string')field.value=value.value;
  }
  fuelStartCarried=!!record.fuelStartCarried;meterStartCarried=!!record.meterStartCarried;fuelRateDefault=!!record.fuelRateDefault;
  fuelStartExact=null;fuelUsedExact=null;
  loadWaypointRows({via:record.via,viaPosition:record.viaPosition,routePoints:record.routePoints??[]},form.dataset.unifiedVia==='true');
  if(form.dataset.measurementEditor==='true'&&Array.isArray(record.manualMeasurements))loadTripMeasurementEditor({manualMeasurements:record.manualMeasurements});
  if(Array.isArray(record.additionalWindObservations)){$('extra-wind-rows').replaceChildren();for(const row of record.additionalWindObservations)addExtraWindRow(row);}
  syncVisualPickers();updateFuelCarry();updateMeterCarry();updateCalc();updateWeatherAuto();renderRecents(true);renderCrewChoices();
  for(const state of Object.values(dmiStates))scheduleDmi(state);
  draftPending=null;captureTripDraft();$('trip-draft-status').textContent='Kladden er indlæst. Kontrollér alle oplysninger før gemning.';$('trip-draft-restore').hidden=true;$('trip-draft-discard').hidden=true;
 }catch(error){$('trip-draft-status').textContent='Kladden kunne ikke indlæses. Åbn sejladsen igen.';}
}
$('trip-draft-restore').addEventListener('click',restoreTripDraft);
$('trip-draft-discard').addEventListener('click',()=>{
 if(!draftKey||!confirm('Kassér den lokale kladde?'))return;
 try{localWork.discardDraft(draftKey);draftPending=null;$('trip-draft-box').hidden=true;}catch{toast('Kladden kunne ikke fjernes.',true);}
});
for(const event of ['input','change'])form.addEventListener(event,()=>{clearTimeout(draftTimer);draftTimer=setTimeout(captureTripDraft,350);});
window.addEventListener('pagehide',captureTripDraft);
function rememberTripRevision(trip,action){
 if(!trip||trip.quickActive||!trip.arrive)return;
 try{localWork.recordTrip(trip,action);}catch{toast('Sejladsen er gemt, men den lokale ændringshistorik kunne ikke opdateres.',true);}
}
function renderTripRevisionList(){
 const host=$('trip-revision-list');host.replaceChildren();
 const records=localWork.history();
 if(!records.length){host.append(el('p','small','Ingen tidligere versioner på denne enhed.'));return;}
 for(const r of records){
  const current=entries.find(e=>e.id===r.trip.id),row=el('div','revision-row'),copy=el('div');
  copy.append(el('strong','',backupTripLabel(r.trip)),el('p','small',(r.action==='deleted'?'Slettet':'Tidligere version')+' · '+GraceDmi.localTime(r.at)+(current?'':' · Ikke i logbogen')));
  const button=el('button','button compact','Gendan version');button.type='button';button.disabled=!!current?.quickActive;
  button.addEventListener('click',async ()=>{
   try{
    if(!storageOk)throw Error('Lokal lagring er ikke tilgængelig.');
    const live=entries.find(e=>e.id===r.trip.id);
    if(live?.quickActive)throw Error('En igangværende sejlads kan ikke overskrives.');
    const previous=GraceLog.clean({...r.trip,updatedAt:new Date().toISOString()},{imported:true});
    const result=recalculateWithRefuels([...entries.filter(e=>e.id!==previous.id),previous]);
    const issues=GraceLog.tripQuality(result.entries).filter(w=>w.id===previous.id&&w.kind!=='open');
    if(!confirm((live?'Erstat den nuværende sejlads med denne version?':'Gendan den slettede sejlads?')+'\n'+backupTripLabel(previous)+'\nDieselregnskabet genberegnes, og ændringen kan synkroniseres.'+(issues.length?'\nKontrollér: '+issues.map(w=>w.reason).join('; '):'')))return;
    const before=entries;entries=result.entries;
    if(!await persist()){entries=before;throw Error('Gendannelsen kunne ikke gemmes.');}
    rememberTripRevision(live,'restored');renderAll();renderTripRevisionList();$('trip-revision-status').textContent='Versionen er gendannet.';
   }catch(error){$('trip-revision-status').textContent=error.message;}
  });
  row.append(copy,button);host.append(row);
 }
}
$('trip-revision-details').addEventListener('toggle',()=>{if($('trip-revision-details').open)renderTripRevisionList();});
function cancelForm(){
 if(formSnapshot()!==initialForm&&!confirm('Du har ændringer, der ikke er gemt. Vil du lukke uden at gemme?'))return;
 if(!draftPending)clearCurrentDraft();
 $('trip-dialog').close();
}
function weatherFormKeys(){
 const {dep,arr}=dmiStates;
 const windKey=state=>JSON.stringify([dmiFormKey(state),state.stationChoice]);
 return {
  departureWeather:windKey(dep),arrivalWeather:windKey(arr),
  departureWave:dmiFormKey(dep),arrivalWave:dmiFormKey(arr),
  windHistory:JSON.stringify([windHistoryRouteKey(),historyState.choice])
 };
}
function protectTripWeather(raw,previous,initialKeys,currentKeys,removed){
 if(!previous||!initialKeys)return [];
 const labels={departureWeather:'DMI-målinger ved afgang',arrivalWeather:'DMI-målinger ved ankomst',
  departureWave:'Bølgedata ved afgang',arrivalWave:'Bølgedata ved ankomst',windHistory:'Historisk vindgraf'};
 const changed=[];
 for(const [field,label] of Object.entries(labels)){
  const saved=previous[field],next=raw[field];
  if(!saved||removed[field])continue;
  const stationChanged=field==='windHistory'&&next&&saved.stationId!==next.stationId;
  if(initialKeys[field]!==currentKeys[field]||stationChanged)changed.push(label);
  else if(!next)raw[field]=saved;
 }
 return changed;
}
async function saveTrip(event){
 event.preventDefault();setError('');
 const phase=quickPhase,existing=editing?entries.find(x=>x.id===editing):null;
 if(phase==='finish'&&cockpitForecastRequest){cockpitForecastRequest.abort('finishing');}
 if(phase==='start'&&activeQuickTrip()){setError('Der er allerede en igangværende sejlads. Afslut den først.');return;}
 if(phase==='finish'&&(!existing?.quickActive||existing.arrive)){setError('Turen er ikke længere igangværende. Åbn den igen fra oversigten.');return;}
 if(phase==='finish'&&(!$('arrive').value||$('arrive').value<$('depart').value||$('arrive').value>nowLocal())){setError('Angiv et ankomsttidspunkt fra afgang til nu.');return;}
 if(!$('auto-underway').checked&&!manualUnderwayValue().valid){revealFoldedTripSection($('underway-hours'));setError('Tid undervejs skal angives i hele timer og 0–59 minutter.');return;}
 if(!$('depart').value||(!$('arrive').value&&['date','hour','minute'].some(part=>$('arrive-'+part).value))){revealFoldedTripSection($('depart-date'));setError('Vælg dato, time og minut for de angivne tidspunkter, eller ryd Ankomst.');return;}
 if(!phase&&tripWeatherProgress().pending.length&&event.submitter?.id!=='trip-save-now'){renderTripWeatherProgress();return;}
 try{
  updateCalc();const raw=getFormRaw(),prev=existing,now=new Date().toISOString();
  if(raw.routePoints.some(p=>p.at>nowLocal()&&!raw.arrive))throw Error('Et registreret sted undervejs må ikke ligge i fremtiden.');
  if(raw.manualMeasurements){
   const invalid=[...$('edit-trip-measurement-rows').children].find(row=>row.measurement.validateGust?.());
   if(invalid){revealFoldedTripSection(invalid.measurement.gust);invalid.measurement.gust.focus();throw Error(gustErrorDa);}
   GraceLog.cleanManualRows(raw.manualMeasurements,raw.depart,raw.arrive);
   if(raw.manualMeasurements.some(o=>o.at>nowLocal()))throw Error('Måletidspunktet kan ikke ligge i fremtiden.');
  }else for(const o of raw.additionalWindObservations){const checked=GraceLog.cleanWindObservation(o);if(checked.at&&(checked.at<raw.depart||raw.arrive&&checked.at>raw.arrive||!raw.arrive&&checked.at>nowLocal()))throw Error('Måletidspunktet for en ekstra vindobservation skal ligge inden for turens tidsrum.');}
  const weatherChanges=protectTripWeather(raw,prev,initialWeatherKeys,weatherFormKeys(),{
   departureWeather:dmiStates.dep.removed,arrivalWeather:dmiStates.arr.removed,windHistory:historyState.removed
  });
  if(weatherChanges.length&&!confirm('Havn, tidspunkt eller målestation er ændret. Disse gemte vejrdata hører til de tidligere oplysninger og bliver fjernet eller erstattet ved gemning:\n'+weatherChanges.map(label=>'• '+label).join('\n')+'\n\nVil du gemme ændringen? Vælg Annuller for at gå tilbage.'))return;
  if(weatherOnly&&prev){
   const weatherKeys=['manualMeasurements','speedObservations','ownWindId','wind','gust','windDirection','ownWindSample','ownWindUnit','ownWindAt','ownWindOrigin','ownWindLocation','additionalWindObservations','weather','weatherMode','sea','seaMode','pressure','pressureArrival','pressureArrivalMode','departureWeather','arrivalWeather','departureWave','arrivalWave','departureWindStation','arrivalWindStation','arrivalHarbourMode','arrivalHarbour','arrivalHarbourPosition','windHistory','windHistoryAuto','windHistoryStation','harbourPosition','destinationPosition'];
   const candidate={...prev,updatedAt:now,quickWeatherState:'',quickWeatherAttemptAt:''};for(const k of weatherKeys)candidate[k]=raw[k];
   const clean=GraceLog.clean(candidate,{imported:true});entries=entries.map(x=>x.id===clean.id?clean:x);rememberPlaces([clean]);const saved=await persist();if(saved){rememberTripRevision(prev,'edited');clearCurrentDraft();}$('trip-dialog').close();renderAll();toast(saved?'Vejrdata er gemt.':'Vejrdata er kun gemt i denne session. Gem en sikkerhedskopi.',!saved);return;
  }
  let acknowledgedWindStates=null;
  if(phase==='start'){
   const checks=startWindAlert(),lines=startAlarmLines(checks);
   if(forecastState.loading&&!confirm(GracePreferences.t('Vejrdata hentes stadig. Vil du starte sejladsen, før kontrollen er færdig?')))return;
   if(lines.length&&(!startWarningVisible()||$('start-wind-alert').dataset.warningSignature!==JSON.stringify(lines))&&!confirm('Vejralarm:\n'+lines.join('\n')+'\n\nVil du alligevel starte registreringen?'))return;
   acknowledgedWindStates=GraceLog.acknowledgeDepartureWeather(checks);
   if(forecastState.key&&forecastState.key===forecastKey()&&!forecastState.loading){
    if(checks.find(c=>c.key==='measured')?.status!=='unknown')raw.underwayDmiWind=GraceLog.addUnderwayDmiWind([],forecastState.currentWind);
    if(forecastState.currentWind?.gust)raw.underwayDmiGust=GraceLog.addUnderwayDmiGust([],forecastState.currentWind);
   }
  }else{
   if(prev?.underwayDmiWind)raw.underwayDmiWind=prev.underwayDmiWind;
   if(prev?.underwayDmiGust)raw.underwayDmiGust=prev.underwayDmiGust;
  }
  raw.departureForecast=phase==='start' &&forecastState.key===forecastKey()?forecastState.snapshot:prev?.departureForecast??null;if(prev?.originalDepartureForecast)raw.originalDepartureForecast=prev.originalDepartureForecast;if(prev?.underwayForecast)raw.underwayForecast=prev.underwayForecast;if(prev?.extraWeather)raw.extraWeather=prev.extraWeather;
  raw.quickActive=(phase==='start'||prev?.quickActive===true)&&!raw.arrive;
  const quickCompleted=phase==='finish'||(prev?.quickActive===true&&!!raw.arrive);
  raw.quickWeatherState=quickCompleted?'pending':'';
  raw.quickWeatherAttemptAt='';
  if(form.dataset.measurementEditor==='true'){
   const future=raw.speedObservations.some(o=>o.at>nowLocal())||raw.ownWindAt&&raw.ownWindAt>nowLocal();
   if(future)throw Error('Måletidspunktet kan ikke ligge i fremtiden.');
   if(raw.ownWindAt&&(raw.ownWindAt<raw.depart||raw.arrive&&raw.ownWindAt>raw.arrive))throw Error('Måletidspunktet skal ligge inden for sejladsen.');
  }
  const e=GraceLog.clean(raw);
  e.id=prev?.id??id();e.createdAt=prev?.createdAt??now;e.updatedAt=now;
  const candidate=prev?entries.map(x=>x.id===e.id?e:x):[...entries,e];
  const result=recalculateWithRefuels(candidate),changed=result.changed.filter(id=>id!==e.id).length;
  const conflicts=GraceLog.tripQuality(result.entries).filter(w=>w.id===e.id&&w.kind!=='open');
  if(conflicts.length&&!confirm('Kontrollér turens data:\n'+conflicts.map(w=>'• '+w.reason).join('\n')+'\n\nVil du gemme alligevel? Modstridende data bruges ikke til brændstofkalibrering.'))return;
  const finalTrip=result.entries.find(t=>t.id===e.id)??e;
  if(finalTrip.arrive&&finalTrip.engineHours===0){
   if(!confirm("Motortiden er 0 timer. Det ser ud til, at motoren ikke har været brugt under sejladsen.\n\nBekræfter du, at motoren ikke har været brugt?\nVælg Annuller for at rette motortælleren.")){focusTripField($('meterEnd'));return;}
  }
  entries=result.entries;
  if(acknowledgedWindStates){cockpitStartAlarmAcknowledgement={version:2,tripId:e.id,states:acknowledgedWindStates};try{localStorage.setItem(cockpitWindAlarmKey,JSON.stringify(cockpitStartAlarmAcknowledgement));}catch{}}
  rememberPlaces([finalTrip]);
  const saved=await persist();if(saved){rememberTripRevision(prev,'edited');clearCurrentDraft();}$('trip-dialog').close();renderAll();toast(saved?(phase==='start'?'Sejladsen er startet og gemt.':quickCompleted?'Sejladsen er afsluttet. Vejrdata hentes automatisk.':'Sejladsen er gemt.')+(changed?' '+changed+' efterfølgende sejladser genberegnet.':''):'Sejladsen findes i denne session. Gem en sikkerhedskopi nu.',!saved);
  if(phase==='start')navigate('sailing');else if(quickCompleted&&view==='sailing')navigate('log');
  if(quickCompleted)void fetchQuickTripWeather(e.id);
  scheduleArchiveForecasts();
 }catch(e){const msg=e.message||'Kunne ikke gemme turen.',fuelError=/tank|diesel|brændstof/i.test(msg);if(quickPhase==='finish'&&!quickExpanded&&fuelError){quickExpanded=true;form.dataset.quickExpanded='true';$('quick-trip-expand').textContent='Vis færre felter';}if(form.dataset.foldSections==='true'){
  const field=fuelError?'fuelAdded':/vind|fartmåling|måletidspunkt|bådens fart|lufttryk|egen måling|måleværdi/i.test(msg)?'edit-trip-measurements':/sted undervejs|steder undervejs/i.test(msg)?'waypoint-rows':/motor|distance|tid undervejs/i.test(msg)?'distance':/afgang|ankomst|destination|besætning/i.test(msg)?'from':null;
  if(field){revealFoldedTripSection($(field));if(field==='edit-trip-measurements')$(field).open=true;}
 }setError(msg);if(fuelError&&quickPhase!=='start')$('fuelAdded').scrollIntoView({block:'center',behavior:'auto'});}
}
function mergeMissingDmi(old,fresh){
 if(!old)return fresh;
 const merged=mergeDmi(old,fresh);
 const oldStation=old.stationId||old.gust?.stationId||old.peakWind?.stationId||'',newStation=fresh.windStationId||fresh.stationId||fresh.gust?.stationId||'';
 if(oldStation&&newStation&&oldStation!==newStation){
  for(const key of ['speed','direction','stationId','stationName','distanceKm','observedAt','gust','peakWind'])merged[key]=old[key];
 }else{
  if(Number.isFinite(old.speed)){
   for(const k of ['speed','stationId','stationName','distanceKm','observedAt'])merged[k]=old[k];
   merged.direction=old.direction??(fresh.stationId===old.stationId&&fresh.observedAt===old.observedAt?fresh.direction:null);
  }
  if(old.gust)merged.gust=old.gust;
  if(old.peakWind)merged.peakWind=old.peakWind;
 }
 for(const k of ['pressure','temperature','weatherCode','cloudCover'])if(old[k])merged[k]=old[k];
 return merged;
}
function completeDmiEndpoint(w){return completeDmi(w)&&!!w.peakWind&&(w.speed===0||Number.isFinite(w.direction));}
function completeDmiHistory(e,bounds=GraceLog.windHistoryBounds(e.depart,e.arrive)){
 const w=e.windHistory;
 return !bounds||e.windHistoryAuto===false||!!(w&&(!e.windHistoryStation||e.windHistoryStation===w.stationId)&&w.points.length===bounds.count&&w.points.every(p=>['mean','peak','gust'].every(k=>Number.isFinite(p[k]))));
}
function tripDmiPositions(e){
 const depPos=e.harbourPosition??knownPosition(e.from),arrPos=e.arrivalHarbourPosition??(GracePorts.same(e.from,e.arrivalHarbour)?depPos:knownPosition(e.arrivalHarbour));
 return {depPos,arrPos};
}
function bulkDmiPlan(e){
 const a=GraceLog.danishUtc(e.depart),b=GraceLog.danishUtc(e.arrive);
 if(!e.arrive||a===null||b===null||b<a||b>Date.now())return {complete:false,eligible:false,reason:'Tidspunkt kan ikke hentes endnu'};
 const needDep=!completeDmiEndpoint(e.departureWeather),needArr=!completeDmiEndpoint(e.arrivalWeather),needHistory=!completeDmiHistory(e);
 if(!needDep&&!needArr&&!needHistory)return {complete:true,eligible:false};
 const {depPos,arrPos}=tripDmiPositions(e);
 const stationId=e.windHistoryStation||e.windHistory?.stationId||e.departureWindStation||e.departureWeather?.stationId||e.departureWeather?.gust?.stationId||e.departureWeather?.peakWind?.stationId;
 const canDep=needDep&&!!depPos,canArr=needArr&&!!arrPos,canHistory=needHistory&&!!(stationId||depPos);
 const eligible=canDep||canArr||canHistory;
 return {complete:false,eligible,canDep,canArr,canHistory,reason:eligible?'':'Havnekoordinater eller vindstation mangler'};
}
function renderBulkDmiStatus(){
 const status=$('bulk-dmi-summary'),finished=entries.filter(e=>e.arrive),plans=finished.map(bulkDmiPlan);
 const complete=plans.filter(p=>p.complete).length,eligible=plans.filter(p=>p.eligible).length,blocked=plans.length-complete-eligible;
 let text=complete+' af '+finished.length+' afsluttede sejladser med komplette DMI-målinger.';
 if(blocked)text+=' '+sejladsCount(blocked)+' afventer gyldigt tidspunkt, koordinater eller station.';
 if(bulkDmiState.running){
   text='Henter DMI · '+bulkDmiState.processed+' / '+bulkDmiState.total+' sejladser gennemgået'+(bulkDmiState.current?' · '+bulkDmiState.current:'')+'. '+text+(bulkDmiState.stop?' Stopper efter igangværende opslag.':'');
 }else{
   if(bulkDmiState.result)text=bulkDmiState.result+' '+text;
   if(quickWeatherJobs.size)text+=' DMI-opslag i gang.';
   if(navigator.onLine===false)text+=' Offline.';
   if(!storageOk)text+=' Lokal lagring er ikke tilgængelig.';
 }
 status.textContent=text;
 renderWeatherUpdateButton();
}
function renderWeatherUpdateButton(){
 const btn=$('weather-update'),summary=$('missing-weather-summary');
 const types=new Set();
 for(const trip of entries){
   const plan=bulkDmiPlan(trip);
   if(plan.eligible){
     if(plan.canDep)types.add('DMI-målinger ved afgang');
     if(plan.canArr)types.add('DMI-målinger ved ankomst');
     if(plan.canHistory)types.add('timemålinger til vindgrafen');
   }
   if(archiveRequest(trip).key)types.add('historisk DMI-vejrudsigt');
 }
 const labels=[...types];summary.hidden=!labels.length;
 summary.textContent=labels.length?'Kan suppleres med '+new Intl.ListFormat('da',{type:'conjunction'}).format(labels)+'.':'';
 if(bulkDmiState.running){btn.textContent=bulkDmiState.stop?'Stopper…':'Stop efter denne tur';btn.disabled=bulkDmiState.stop;return;}
 if(archiveState.running){btn.textContent='Henter vejrudsigter…';btn.disabled=true;return;}
 if(weatherUpdateState.running||quickWeatherJobs.size){btn.textContent='Henter vejrdata…';btn.disabled=true;return;}
 btn.textContent='Hent manglende vejrdata';
 btn.disabled=navigator.onLine===false||!storageOk||!entries.some(e=>bulkDmiPlan(e).eligible||archiveRequest(e).key);
}
async function fetchMissingWeather(){
 if(bulkDmiState.running){bulkDmiState.stop=true;renderBulkDmiStatus();return;}
 if(weatherUpdateState.running||archiveState.running||quickWeatherJobs.size||!storageOk||navigator.onLine===false)return;
 weatherUpdateState.running=true;
 clearTimeout(archiveState.timer);archiveState.timer=null;
 let completed=false;
 try{
  renderWeatherUpdateButton();
  if(entries.some(e=>bulkDmiPlan(e).eligible)&&!await fetchBulkDmi())return;
  if(!storageOk||navigator.onLine===false)return;
  if(entries.some(e=>archiveRequest(e).key))await fetchArchiveForecasts(true);
  completed=true;
 }finally{
  weatherUpdateState.running=false;renderArchiveStatus();renderBulkDmiStatus();
  if(completed)scheduleArchiveForecasts();
 }
}
async function fetchBulkDmi(){
 if(bulkDmiState.running){bulkDmiState.stop=true;renderBulkDmiStatus();return;}
 if(archiveState.running||quickWeatherJobs.size||!storageOk||navigator.onLine===false)return false;
 const ids=GraceLog.chronological(entries).reverse().filter(e=>bulkDmiPlan(e).eligible).map(e=>e.id);
 if(!ids.length){renderBulkDmiStatus();return true;}
 Object.assign(bulkDmiState,{running:true,stop:false,total:ids.length,processed:0,current:'',result:''});
 if(view==='analysis')renderWeatherAnalysis();else renderBulkDmiStatus();
 let completed=false;
 try{
  for(const id of ids){
   if(bulkDmiState.stop||navigator.onLine===false||!storageOk)break;
   const e=entries.find(x=>x.id===id);
   if(e&&bulkDmiPlan(e).eligible&&!($('trip-dialog').open&&editing===id)){
    bulkDmiState.current=dformat(e.depart)+' · '+routeText(e);renderBulkDmiStatus();
    await fetchQuickTripWeather(id,true,{missingOnly:true});
   }
   bulkDmiState.processed++;renderBulkDmiStatus();
  }
  completed=!bulkDmiState.stop&&bulkDmiState.processed===bulkDmiState.total&&storageOk&&navigator.onLine!==false;
 }finally{
  const {processed,total,stop}=bulkDmiState;
  const stopped=stop||processed<total||!storageOk||navigator.onLine===false;
  Object.assign(bulkDmiState,{running:false,stop:false,current:'',result:(stopped?'Stoppet':'Færdig')+' · '+processed+' / '+total+' sejladser gennemgået.'});
  if(view==='analysis')renderWeatherAnalysis();else renderBulkDmiStatus();
  scheduleArchiveForecasts();
 }
 return completed;
}
function quickWeatherProgressText(id){
 const p=quickWeatherProgress.get(id);
 return 'Henter vejrdata…'+(p?.total?' '+p.done+' af '+p.total+' opslag afsluttet':'');
}
async function fetchQuickTripWeather(tripId,manual=false,{missingOnly=false}={}){
 if(quickWeatherJobs.has(tripId)||!navigator.onLine||(manual&&bulkDmiState.running&&!missingOnly))return;
 const e=entries.find(x=>x.id===tripId);if(!e?.arrive||(!manual&&!['pending','incomplete'].includes(e.quickWeatherState)))return;
 if($('trip-dialog').open&&editing===tripId)return;
 const {depPos,arrPos}=tripDmiPositions(e),bounds=GraceLog.windHistoryBounds(e.depart,e.arrive);
 const wantDep=!!depPos&&(!missingOnly||!completeDmiEndpoint(e.departureWeather)),wantArr=!!arrPos&&(!missingOnly||!completeDmiEndpoint(e.arrivalWeather));
 const wantDepWave=!missingOnly&&!!depPos&&e.seaMode==='auto'&&!e.departureWave,wantArrWave=!missingOnly&&!!arrPos&&e.seaMode==='auto'&&!e.arrivalWave;
 const wantHistory=!!bounds&&e.windHistoryAuto!==false&&(!missingOnly||!completeDmiHistory(e,bounds));
 const progress={done:0,total:[wantDep,wantArr,wantDepWave,wantArrWave,wantHistory].filter(Boolean).length};
 quickWeatherJobs.add(tripId);quickWeatherProgress.set(tripId,progress);renderLog();if(view==='analysis')renderWeatherAnalysis();
 const started=e.updatedAt,controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),45000);
 const updateProgress=()=>{progress.done++;renderLog();if(view==='analysis'&&analysisId===tripId){$('analysis-summary').textContent=quickWeatherProgressText(tripId);$('analysis-summary').hidden=false;}};
 const safe=async fn=>{try{return await fn();}catch{return null;}finally{updateProgress();}};
 const notify=!missingOnly&&(manual||e.quickWeatherState==='pending');
 const depChoice=e.departureWindStation||savedWindStation(e.departureWeather),arrChoice=e.arrivalWindStation||savedWindStation(e.arrivalWeather);
 try{
  const [depNew,arrNew,depWaveNew,arrWaveNew]=await Promise.all([
   wantDep?safe(()=>GraceDmi.observe(depPos,e.from,e.depart,controller.signal,depChoice)):null,
   wantArr?safe(()=>GraceDmi.observe(arrPos,e.arrivalHarbour,e.arrive,controller.signal,arrChoice)):null,
   wantDepWave?safe(()=>GraceWave.observe(depPos,e.from,e.depart,controller.signal)):null,
   wantArrWave?safe(()=>GraceWave.observe(arrPos,e.arrivalHarbour,e.arrive,controller.signal)):null
  ]);
  const dep=depNew?mergeMissingDmi(e.departureWeather,depNew):e.departureWeather;
  const arr=arrNew?mergeMissingDmi(e.arrivalWeather,arrNew):e.arrivalWeather;
  const w=e.windHistory,stationId=e.windHistoryStation||w?.stationId||e.departureWindStation||savedWindStation(dep);
  const stationMeasurement=(r,id)=>[r,r?.gust,r?.peakWind].find(m=>m?.stationId===id);
  const aStation=stationMeasurement(dep,stationId),bStation=stationMeasurement(arr,stationId),prior=w?.stationId===stationId?w:null;
  const history=stationId&&wantHistory?await safe(()=>GraceDmi.windHistory({id:stationId,name:aStation?.stationName||bStation?.stationName||prior?.stationName||'Ukendt DMI-station',distances:{afgang:aStation?.distanceKm??prior?.distanceDepartureKm,ankomst:bStation?.distanceKm??prior?.distanceArrivalKm}},e.depart,e.arrive,controller.signal,prior,true)):null;
  if(wantHistory&&!stationId)updateProgress();
  const live=entries.find(x=>x.id===tripId);
  // Never overwrite a newer manual edit or a trip currently being edited.
  if(!live||live.updatedAt!==started||($('trip-dialog').open&&editing===tripId))return;
  const raw={...live,harbourPosition:depPos,arrivalHarbourPosition:arrPos,departureWeather:dep||null,arrivalWeather:arr||null,departureWave:depWaveNew??live.departureWave,arrivalWave:arrWaveNew??live.arrivalWave,windHistory:history??live.windHistory};
  if(raw.weatherMode==='auto'){const a=GraceDmi.classifyWeather(dep)?.label,b=GraceDmi.classifyWeather(arr)?.label;raw.weather=a&&b&&a!==b?'Skiftende':a||b||'';}
  if(!missingOnly&&raw.seaMode==='auto'){const heights=[raw.departureWave?.height,raw.arrivalWave?.height].filter(Number.isFinite);raw.sea=heights.length?GraceWave.classify(Math.max(...heights)):'';}
  const completeHistory=completeDmiHistory(raw,bounds);
  const endpointComplete=missingOnly?completeDmiEndpoint:completeDmi;
  raw.quickWeatherState=endpointComplete(dep)&&endpointComplete(arr)&&completeHistory?'done':'incomplete';raw.quickWeatherAttemptAt=new Date().toISOString();raw.updatedAt=raw.quickWeatherAttemptAt;
  const updated=GraceLog.clean(raw,{imported:true});entries=entries.map(x=>x.id===tripId?updated:x);const saved=await persist();
  if(notify){
   const partial=updated.quickWeatherState!=='done'||updated.seaMode==='auto'&&(!updated.departureWave||!updated.arrivalWave);
   toast(saved?(partial?'Vejropslag afsluttet. Fundne data er gemt; nogle data mangler.':'Vejrdata er hentet og gemt.'):'Vejropslag afsluttet, men data kunne ikke gemmes lokalt. Gem en sikkerhedskopi.',!saved);
  }
 }catch(err){
  const live=entries.find(x=>x.id===tripId);
  if(live&&live.updatedAt===started&&!($('trip-dialog').open&&editing===tripId)){entries=entries.map(x=>x.id===tripId?{...x,quickWeatherState:'incomplete',quickWeatherAttemptAt:new Date().toISOString()}:x);await persist();}
 }finally{clearTimeout(timeout);quickWeatherJobs.delete(tripId);quickWeatherProgress.delete(tripId);renderLog();if(view==='analysis')renderWeatherAnalysis();scheduleArchiveForecasts();}
}
function retryQuickWeather(){if(bulkDmiState.running||!navigator.onLine)return;for(const e of entries)if(e.quickWeatherState==='pending'||(e.quickWeatherState==='incomplete'&&Date.now()-(Date.parse(e.quickWeatherAttemptAt)||0)>30*60000))void fetchQuickTripWeather(e.id);}
function arrivalPressureText(e){return unit(e.pressureArrival,'hPa')+(e.pressureArrivalMode==='copy'&&e.pressureArrival!==null&&e.pressureArrival!==undefined?' (kopi af afgang)':'');}
function item(label,value){const d=el('div','detail-item');d.append(el('span','',label),el('strong','',value));return d;}
function appendTripWeather(body,e,supplementalInfo=null){
 const completed=!!e.arrive&&GraceLog.danishUtc(e.arrive)!==null&&GraceLog.danishUtc(e.arrive)<=Date.now();
 const key=extraWeatherKey(e),items=e.extraWeather?.key===key?e.extraWeather.items:[];
 const compact=el('section','analysis-endpoint-summary');compact.setAttribute('aria-label','Afgang og ankomst – vejrmålinger og modeldata');
 const endpoints=[['dep','Afgang',e.departureWeather,e.from,e.departureWave],['arr','Ankomst',e.arrivalWeather,e.arrivalHarbour,e.arrivalWave]];
 const readings=new Map();
 function record(role,type,label,value,provenance='',explanation=''){
  if(!readings.has(type))readings.set(type,{label,values:{}});
  readings.get(type).values[role]={value,provenance,explanation};
 }
 for(const [role,title,w,port,wave] of endpoints){
  for(const [label,m,value] of dmiRows(w).slice(3)){
   const type=label==='Lufttryk (havniveau)'?'pressure-reading':label==='Lufttemperatur'?'temperature':'weather';
   record(role,type,label,dmiDisplayValue(w,label,m,value),m?dmiProvenance(m):'');
  }
  if(completed)for(const [type,label] of [['pressure','Lufttrykstendens · 3 timer'],['sealev_dvr','Vandstand · DVR90'],['tw','Havtemperatur']]){
   const m=items.find(r=>r.role===role&&r.type===type),trend=m&&type==='pressure'?pressureTrend(m.value).split(' · '):[];
   const value=m?(type==='pressure'?(m.value>0?'+':'')+fmt(m.value,1)+' hPa · '+trend[0]:unit(m.value,type==='tw'?'°C':'cm',1)):additionalJobs.has(key)?'Henter…':'Ingen data';
   const source=m?(type==='pressure'?'DMI · Observationer':'DMI · Havobservationer')+' · '+m.station+' · Måletid: '+GraceDmi.localTime(m.at)+(Number.isFinite(m.distance)?' · '+fmt(m.distance,1)+' km fra havnen':''):'';
   record(role,type,label,el('strong','',value),source,trend.slice(1).join(' · '));
  }
  if(completed||wave)record(role,'wave','Bølgeforhold',el('strong','',wave?fmt(wave.height,2)+' m · '+GraceWave.classify(wave.height):'Ingen modeldata'),wave?wave.source+' · '+GraceDmi.localTime(wave.validAt)+' · Modelpunkt '+fmt(wave.distanceKm,1)+' km fra havnen':'');
 }
 const table=el('table','analysis-endpoint-table');table.setAttribute('aria-label','Vejr og søforhold ved afgang og ankomst');
 const head=el('thead'),header=el('tr'),corner=el('th','','Måling');corner.scope='col';header.append(corner);
 for(const [,title,,port] of endpoints){const th=el('th');th.scope='col';th.append(el('strong','',title),el('span','',port||'–'));header.append(th);}
 head.append(header);table.append(head);
 const tbody=el('tbody'),sourceDetails=el('details','info-box analysis-endpoint-sources');sourceDetails.append(el('summary','','Målesteder, tidspunkter og kilder'));
 const sourceList=el('div','analysis-endpoint-source-grid');
 for(const [role,title,,port] of endpoints){
  const column=el('section');column.append(el('h3','',title+' · '+(port||'–')));const list=el('dl');
  for(const type of ['pressure-reading','pressure','temperature','weather','sealev_dvr','tw','wave']){
   const reading=readings.get(type),item=reading?.values[role];if(!item||!item.provenance&&!item.explanation)continue;
   const dt=el('dt','',reading.label),dd=el('dd','',item.provenance);if(item.explanation)dd.append(el('p','small',item.explanation));list.append(dt,dd);
  }
  if(!list.children.length)column.append(el('p','small','Ingen kildeoplysninger tilgængelige.'));else column.append(list);
  sourceList.append(column);
 }
 for(const type of ['pressure-reading','pressure','temperature','weather','sealev_dvr','tw','wave']){
  const reading=readings.get(type);if(!reading)continue;
  const row=el('tr');row.dataset.weatherType=type;const label=el('th','',reading.label);label.scope='row';row.append(label);
  for(const [role] of endpoints){
   const cell=el('td'),value=reading.values[role];cell.dataset.endpoint=role;cell.append(value?.value??el('span','small','–'));
   if(type==='temperature'&&value?.provenance&&value.provenance!=='–')cell.append(el('span','small temperature-provenance',value.provenance));
   row.append(cell);
  }
  tbody.append(row);
 }
 table.append(tbody);compact.append(table);
 if(e.departureForecast)compact.append(bilingualElement('p','small temperature-comparison-note','Lufttemperaturen her er en DMI-stationsmåling fra de sidste 60 minutter før afgang/ankomst, ikke modelprognosen for det nærmeste hele klokkeslæt. Temperaturerne behøver ikke være ens: tidspunkt, sted og prognosefejl kan give forskel.','Air temperature here is a DMI-station observation from the last 60 minutes before departure/arrival, not the model forecast at the nearest clock hour. The values need not agree: time, location and forecast error may all contribute.'));
 const delta=dmiDelta(e.departureWeather,e.arrivalWeather);
 if(delta!==null){
  const pressureBox=renderDmiDelta(el('div','dmi-delta analysis-pressure-delta'),e.departureWeather,e.arrivalWeather,true);
  pressureBox.querySelector('.pressure-trend-reference')?.remove();
  compact.append(appendPressureCalculation(pressureBox,e.departureWeather,e.arrivalWeather));
 }
 sourceDetails.append(sourceList);compact.append(sourceDetails);
 if(supplementalInfo)compact.append(supplementalInfo);
 body.append(compact);
 if(e.departureWave||e.arrivalWave){
  const info=el('details','info-box'),sources=new Set([e.departureWave?.source,e.arrivalWave?.source].filter(Boolean));
  let explanation='Bølgehøjden er modelberegnet, ikke målt ombord. Modelpunktet er den position, beregningen gælder for; afstanden er i luftlinje fra havnen.';
  if(sources.has('DMI WAM · danske farvande'))explanation+=' WAM er DMI’s bølgemodel.';
  if(sources.has('Open-Meteo Marine · DWD EWAM'))explanation+=' EWAM er Deutscher Wetterdiensts bølgemodel, leveret via Open-Meteo Marine.';
  info.append(el('summary','','Modelpunkt og bølgehøjde'),el('p','help',explanation));body.append(info);
 }
}
function missingFuelReason(e){
 if(!e.arrive||Number.isFinite(e.fuelRemaining))return '';
 if(!Number.isFinite(e.fuelUsed)){
  if(!Number.isFinite(e.engineHours)){
   if(!Number.isFinite(e.meterStart)&&!Number.isFinite(e.meterEnd))return 'Motortæller ved start og slut mangler.';
   if(!Number.isFinite(e.meterEnd))return 'Motortæller ved slut mangler.';
   if(!Number.isFinite(e.meterStart))return 'Motortæller ved start mangler.';
  }
  if(!Number.isFinite(e.fuelRate)&&e.fuelMode==='auto')return 'Forbrugsrate mangler.';
  return 'Dieselforbrug mangler.';
 }
 if(!Number.isFinite(e.fuelDeparture??e.fuelStart))return 'Diesel ved afgang mangler.';
 return 'Kontrollér dieselregnskabet.';
}
function showTrip(e){
 const fromStart=$('start-wind-trips-dialog').open;
 for(const id of ['edit-detail','delete-detail'])$(id).hidden=fromStart;
 detailId=e.id;$('detail-title').textContent=routeText(e);$('detail-subtitle').textContent='Afgang '+dtformat(e.depart);
 const crew=$('detail-crew'),name=(e.crew||'').trim();
 crew.hidden=!name;crew.replaceChildren();
 if(name){const names=el('span','',name);names.dataset.userText='';crew.append(bilingualElement('span','','Besætning:','Crew:'),document.createTextNode(' '),names);}
 const body=$('detail-body');disconnectWindCurve(body.windHistoryContainer);body.windHistoryContainer=null;body.replaceChildren();
 const g=el('div','detail-grid'),engine=el('div','detail-grid');let engineSection=false;const data=[
  ['Afgang',dtformat(e.depart)],['Ankomst',dtformat(e.arrive)],['Distance',unit(e.distance,'sm')],[term('underway'),formatHours(e.underway)+(e.underwayMode==='auto'&&e.underway!==null?' (beregnet inkl. evt. ophold)':'')],['Fart',null],['Motortid',unit(e.engineHours,'t')],['Motortæller start / slut',fmt(e.meterStart)+' / '+fmt(e.meterEnd)+' t'],['Fuld tank ved afgang / efter tankning',((e.fuelStartFull||e.fuelEndFull&&e.fuelFillTiming==='before')?'Ja':'–')+' / '+(e.fuelEndFull?'Ja':'–')],[term('fuelUsed'),unit1(e.fuelUsed,'l')],['Forbrugsrate',unit(e.fuelRate,'l/t',2)],[term('fuelAdded'),unit(e.fuelAdded,'l',2)+(e.fuelAdded>0?(e.fuelFillTiming==='before'?' · før afgang':' · efter turen'):'')],['Tankkapacitet',unit(e.fuelCapacity,'l',2)],['Diesel ved afgang',unit(e.fuelDeparture===undefined?e.fuelStart:e.fuelDeparture,'l',1)],['Beregnet diesel tilbage',unit1(e.fuelRemaining,'l')+' / '+unit(e.fuelPercent,'%',1)]
 ];for(const [label,value] of data){
  const tile=item(label,value);
  if(label==='Fart'){
   const gauge=el('div','speed-gauge');
   renderSpeedGauge(gauge,tripAverageSpeed(e),GraceLog.topBoatSpeed(e),fastestLoggedSpeed(entries));tile.lastElementChild.replaceWith(gauge);
  }
  if(label==='Beregnet diesel tilbage'){
   const reason=missingFuelReason(e);
   if(reason){
    const help=reason+(reason==='Motortæller ved slut mangler.'?" Vælg 'Redigér', og angiv sluttælleren. Indtast samme værdi som ved start, hvis motoren ikke blev brugt.":" Vælg 'Redigér', og kontrollér oplysningerne.");
    tile.append(el('span','fuel-missing-detail',help));
   }else if(Number.isFinite(e.fuelRemaining)&&!Number.isFinite(e.fuelPercent))tile.append(el('span','fuel-missing-detail','Tankkapacitet mangler til beregning af procent.'));
  }
  (engineSection?engine:g).append(tile);
  if(label==='Fart')engineSection=true;
 }
 const windSection=el('section','detail-wind-section');body.append(windSection);body.windHistoryContainer=windSection;
 const comparison=tripForecastComparison(e),graphRows=comparison.graphRows??comparison.rows;
 const sources=windGraphSourceInfo(e),sourceBar=el('div','wind-comparison-sources wind-source-compact');
 sourceBar.append(el('span','',sources.measured.title),el('span','',sources.forecast.title));
 renderCombinedWindGraph(windSection,e,graphRows,'',sourceBar);
 if(!windSection.historyCanvas)windSection.append(bilingualElement('p','small','Ingen vinddata at vise for denne sejlads.','No wind data available for this voyage.'));
 else appendWindHistoryInfo(windSection,e.windHistory,e.departureWeather,e.arrivalWeather,graphRows.some(r=>Number.isFinite(r.wind)||Number.isFinite(r.gust)),{forecast:e.departureForecast,compare:graphRows.length>0,analysis:true});
 body.append(g);
 if(e.via||(e.routePoints??[]).length){const route=el('section','detail-notes');route.append(el('h3','','Steder undervejs'));const steps=el('div','route-steps');appendRouteSteps(steps,e);route.append(steps);body.append(route);}

 const located=GraceLog.manualRows(e);if(located.length){const n=el('section','detail-notes');n.append(el('h3','','Egne målinger af vind, fart og lufttryk'));for(const o of located)n.append(el('p','',[o.at?dtformat(o.at):'Uden tidspunkt',ownObservationText(o),Number.isFinite(o.knots)?(o.at?'Fart ':'Maks. fart ')+unit(o.knots,'kn',2):''].filter(Boolean).join(' · ')));body.append(n);}
 body.append(engine);
 if(e.notes){const n=el('div','detail-notes');n.append(el('h3','','Logbogsnotat'+(e.notesFollowUp?' · Til opfølgning':'')),el('div','',e.notes));body.append(n);}
 if(e.maintenance){const n=el('div','detail-notes');n.append(el('h3','','Tekniske observationer / opgaver'+(e.maintenanceFollowUp?' · Til opfølgning':'')),el('div','',e.maintenance));body.append(n);}
 $('detail-dialog').showModal();
}
$('detail-dialog').addEventListener('close',()=>{const body=$('detail-body');disconnectWindCurve(body.windHistoryContainer);body.windHistoryContainer=null;});
function combinedWindData(e,rows){
 const active=!!e.quickActive&&!e.arrive,arrive=active?nowLocal():e.arrive;
 const bounds=graphBounds(e.depart,arrive);
 if(!bounds)return null;
 const ownObservations=GraceLog.plottedObservations(e,arrive);
 const measured=new Map((e.windHistory?.points??[]).map(p=>[Date.parse(p.to),p])),forecast=new Map(rows.map(r=>[r.at,r]));
 const points=Array.from({length:bounds.count>745?0:bounds.count},(_,i)=>{
  const at=bounds.start+(i+1)*3600000,obs=measured.get(at),pred=forecast.get(at);
  return {from:new Date(at-3600000).toISOString(),to:new Date(at).toISOString(),mean:obs?.mean??null,peak:obs?.peak??null,gust:obs?.gust??null,forecastWind:pred?.wind??null,forecastGust:pred?.gust??null};
 });
 const series=[...historySeries,...forecastHistorySeries].filter(([key])=>points.some(p=>Number.isFinite(p[key])));
 const endpointReadings=graphEndpointReadings(e.departureWeather,e.arrivalWeather);
 return series.length||ownObservations.length||endpointReadings.length?{history:{depart:e.depart,arrive,points,ownObservations,endpointReadings,active,stationName:e.windHistory?.stationName??'',stationId:e.windHistory?.stationId??'',forecastPort:e.departureForecast?.port??''},series}:null;
}
function windGraphSourceInfo(e){
 const w=e.windHistory,f=e.departureForecast;
 const measured={title:term('measured')+(w?.stationName?' – '+w.stationName:''),meta:w?historySourceText(w,e.departureWeather,e.arrivalWeather):'Ingen historiske timeværdier'};
 const distance=f?.point&&f.requested?GraceDmi.km(f.requested,f.point):null;
 const forecast={title:term('forecast')+(f?.port?' – '+f.port:''),meta:f?['DMI HARMONIE AROME via Open-Meteo',f.kind==='archive'?'Historisk vejrudsigt':'Gemt ved afgang',Number.isFinite(distance)?'Modelpunkt '+fmt(distance,1)+' km fra afgangshavnen':''].filter(Boolean).join(' · '):'Ingen gemt vejrudsigt'};
 return {measured,forecast};
}
function windGraphTimingText(history,series){
 const measured=series.some(s=>!s[3]),wind=series.some(s=>s[0]==='forecastWind'),gust=series.some(s=>s[0]==='forecastGust');
 if(!measured&&!wind&&!gust)return '';
 const full=GraceLog.fullTripHourBounds(history.depart,history.arrive),first=history.points.find(p=>series.some(([k])=>Number.isFinite(p[k])));
 const end=full?.count?full.start+3600000:Date.parse(first?.to);
 const clock=Number.isFinite(end)?windBarClock(end):'09.00',period=Number.isFinite(end)?windBarShortPeriod(end-3600000,end,GraceLog.danishUtc(history.depart)):'08.00–09.00';
 const parts=[];
 if(measured)parts.push('Et DMI-målepunkt kl. '+clock+' viser målinger fra perioden '+period+'.');
 if(wind||gust){
  const values=[];
  if(wind)values.push('den forventede vindhastighed kl. '+clock);
  if(gust)values.push('det kraftigste forventede vindstød '+(measured?'i samme måleperiode':'i perioden '+period));
  parts.push('Vejrudsigten viser '+values.join(' og ')+'.');
 }
 return parts.join(' ');
}
function appendOwnWindLegend(legend,observations=null){
 const group=el('div','analysis-legend-group');group.append(el('strong','',GraceVessel.name+' · egne observationer'));
 for(const [label,kind] of [[GraceLog.windLabels.ownWind,''],[GraceLog.windLabels.ownGust,'gust']]){if(observations&&!observations.some(o=>Number.isFinite(kind?o.gust:o.speed)))continue;const line=el('div','analysis-legend-item'),dot=el('i','analysis-dot-key'+(kind?' '+kind:''));dot.setAttribute('aria-hidden','true');line.append(dot,el('span','',label));group.append(line);}
 legend.append(group);return group;
}
function attachOwnWindPointReadout(canvas){
 const show=ev=>{
  const bounds=canvas.getBoundingClientRect();if(!bounds.width||!bounds.height)return;
  const x=(ev.clientX-bounds.left)*(canvas.historyDrawnWidth/bounds.width),y=(ev.clientY-bounds.top)*(parseFloat(canvas.style.height)/bounds.height);
  const target=(canvas.ownWindHitTargets??[]).map(t=>({...t,distance:Math.hypot(t.x-x,t.y-y)})).filter(t=>t.distance<=15).sort((a,b)=>a.distance-b.distance)[0];
  const endpoints=(canvas.endpointHitTargets??[]).filter(t=>Math.hypot(t.x-x,t.y-y)<=Math.max(9,t.r+2));
  if(endpoints.length){
   // Nearby/overlapping diamonds may denote different measurements.
   const text=endpoints.map(endpoint=>endpoint.role+' · '+endpoint.label+' · '+unit1(endpoint.value,'m/s')+' · '+endpoint.detail).join('\n');
   canvas.title=text;
   if(ev.type==='click'&&canvas.windEndpointReadout){canvas.windEndpointReadout.textContent=text;canvas.windEndpointReadout.hidden=false;ev.stopImmediatePropagation();}
  }else{
   if(ev.type==='click'&&canvas.windEndpointReadout)canvas.windEndpointReadout.hidden=true;
   if(target){const o=target.observation;canvas.title=dtformat(o.at)+' · '+ownObservationText(o);}
   else canvas.removeAttribute('title');
  }
 };
 canvas.addEventListener('pointermove',show);canvas.addEventListener('click',show);
}
function windGraphDisplayedHours(history,includePartial=false){return includePartial?history.points:GraceLog.tripHistoryPoints(history);}
const windGraphFilter={partialHours:false,gust:true,mean:true,peak:false,forecastWind:true,forecastGust:true,measured:true,forecast:true,own:true,ownMean:true,ownGust:true,labelMean:false,labelPeak:false,labelGust:false,labelForecastWind:false,labelForecastGust:false};
function renderCombinedWindGraph(host,e,rows,priorHour='',sourceBar=null){
 const data=combinedWindData(e,rows);if(!data)return;
 const graph=el('section','analysis-chart'),legend=el('div','analysis-legend'),controls=el('div','graph-series-controls'),keys=new Map();
 const labelChecks=new Map();
 const labelKey=k=>'label'+k[0].toUpperCase()+k.slice(1);
 const completeHours=windGraphDisplayedHours(data.history),partialExists=data.history.points.some(p=>!completeHours.includes(p)&&data.series.some(([k])=>Number.isFinite(p[k])));
 const availableKeys=new Set(data.series.map(s=>s[0])),visible=k=>windGraphFilter[k]&&windGraphFilter[k.startsWith('forecast')?'forecast':'measured'];
 let history=data.history,series=data.series;
 graph.append(bilingualElement('h3','','Vejrudsigt vs. virkelighed','Forecast vs. reality'));
 if(sourceBar)graph.append(sourceBar);
 controls.setAttribute('role','group');controls.setAttribute('aria-label','Vælg vindkurver efter kilde og type');
 const toggle=(label,key,kind,available,name)=>{
  const check=el('input');check.type='checkbox';check.checked=available&&windGraphFilter[key];check.disabled=!available;check.dataset[kind]=key;
  check.setAttribute('aria-label',name);label.title=available?name:'Ingen data for denne valgmulighed';
  check.addEventListener('change',()=>{windGraphFilter[key]=check.checked;refreshSeries();});label.append(check);return check;
 };
 const sources=windGraphSourceInfo(e);
 const sourceControls=new Map();
 for(const [key,dashed] of [['measured',false],['forecast',true]]){
  const group=el('div','graph-series-group'),{title}=sources[key],head=el('label','graph-source-control'),copy=el('span','graph-source-copy');
  toggle(head,key,'windSource',(data.series.some(s=>!!s[3]===dashed)||(!dashed&&data.history.endpointReadings.length>0)),'Vis '+title);
  copy.append(el('strong','',key==='measured'?term('measured'):term('forecast')));head.append(copy);group.append(head);
  const headers=el('div','graph-series-header');
  headers.append(bilingualElement('span','','Kurve','Series'),bilingualElement('span','','Tal','Values'));group.append(headers);
  sourceControls.set(key,group);controls.append(group);
 }
 const curveKey=(key)=>{
  const spec=[...historySeries,...forecastHistorySeries].find(s=>s[0]===key),node=el('span','graph-curve-key'),swatch=el('i','analysis-line-key'+(spec[3]?' forecast':''));
  swatch.style.color=spec[2];swatch.setAttribute('aria-hidden','true');node.append(swatch,el('span','',spec[1]));node.title=availableKeys.has(key)?spec[1]:'Ingen data for denne kurve';keys.set(key,node);return node;
 };
 for(const [key,source] of [['gust','measured'],['mean','measured'],['peak','measured'],['forecastGust','forecast'],['forecastWind','forecast']]){
  const spec=[...historySeries,...forecastHistorySeries].find(s=>s[0]===key),row=el('div','graph-series-row'),curve=el('label','graph-row-control'),values=el('label','graph-value-control');
  const hasData=availableKeys.has(key),hasEndpoints=source==='measured'&&data.history.endpointReadings.some(p=>p.kind===key);
  toggle(curve,key,'windMetric',hasData||hasEndpoints,'Vis kurve: '+spec[1]);curve.append(curveKey(key));
  const check=toggle(values,labelKey(key),'windLabel',hasData,'Vis tal: '+spec[1]);labelChecks.set(key,check);
  row.append(curve,values);
  sourceControls.get(source).append(row);
 }
 // Keep the own-data controls visible even when their data points are hidden.
 const ownKeys=new Map();
 if(data.history.ownObservations.length){
  const group=el('div','analysis-legend-group own-wind-controls'),source=el('label','analysis-legend-item own-wind-source');
  const name=GraceVessel.name+' · egne observationer',heading=el('strong','',name);
  heading.dataset.en=GraceVessel.name+' · own observations';
  toggle(source,'own','windSource',true,'Vis '+name);source.append(heading);group.append(source);
  for(const [key,field,kind,label,en] of [['ownMean','speed','',GraceLog.windLabels.ownWind,'Grace · true wind speed'],['ownGust','gust','gust',GraceLog.windLabels.ownGust,'Grace · highest onboard gusts']]){
   if(!data.history.ownObservations.some(o=>Number.isFinite(o[field])))continue;
   const line=el('label','analysis-legend-item'),dot=el('i','analysis-dot-key'+(kind?' '+kind:'')),text=el('span','',label);
   text.dataset.en=en;dot.setAttribute('aria-hidden','true');
   toggle(line,key,'windOwnMetric',true,'Vis egne målinger: '+label);line.append(dot,text);group.append(line);ownKeys.set(key,line);
  }
  legend.append(group);
 }
 legend.hidden=!data.history.ownObservations.length;
 const filterBox=el('details','info-box wind-chart-options');
 filterBox.append(bilingualElement('summary','','Vis kurver og tal','Show series and values'),controls,legend);
 if(partialExists){
  const options=el('div','wind-label-options'),label=el('label','checkline');toggle(label,'partialHours','windPartialHours',true,'Vis delvise timer før og efter sejladsen');label.append(bilingualElement('span','','Vis delvise timer ved afgang og ankomst','Show partial hours at departure and arrival'));options.append(label);filterBox.append(options);
 }
 const mainKey=el('div','wind-comparison-key');
 for(const [key,da,en] of [['mean',term('mean'),'Mean wind'],['gust',term('gust'),'Gusts'],['dmiPeak',term('dmiPeak'),'DMI observation · 10-min mean wind (max.)'],['own',term('own'),'Own observations'],['over',term('over'),'Overestimated'],['under',term('under'),'Underestimated']]){
  const line=el('span','wind-key-'+key);line.style.setProperty('--swatch','var(--kpi-'+key+')');line.append(bilingualElement('span','',da,en));mainKey.append(line);
 }
 const styles=el('div','small wind-style-key');
 for(const [da,en] of [['━ ● DMI-måling','━ ● DMI observation'],['┄ ○ DMI-vejrudsigt','┄ ○ DMI forecast'],['│ Vindstød · fra middelvind til vindstødets værdi','│ Gust · from mean wind to gust value'],['◇ Særskilt DMI-måling ved afgang eller ankomst','◇ Separate DMI observation at departure or arrival']])styles.append(bilingualElement('span','',da,en));
 const optionRow=el('div','wind-graph-disclosures');optionRow.append(filterBox);graph.append(optionRow);
 const notes=el('details','graph-notes'),caption=el('p','history-caption'),canvas=el('canvas'),noData=el('p','small','Ingen data for de valgte kurver.');
 notes.append(el('summary','','Om grafen og datagrundlaget'),caption,bilingualElement('p','small','Fyldt cirkel (●): DMI-stationens målte værdi. Åben cirkel (○) og stiplet linje: DMI-prognosens værdi. De lodrette spyd viser vindstødet fra middelvindens niveau, når begge værdier findes; ellers vises kun punktet. DMI-målingens vindstød er den højeste 3-sekunders værdi i timen. Vejrudsigten viser det forventede kraftigste vindstød i timen.','Filled circle (●): DMI station observation. Open circle (○) and dashed line: DMI forecast. Gust stems begin at the mean wind level when both values exist; otherwise only the gust point is shown. The observed gust is the highest 3-second value of the hour; the forecast is the expected highest gust of the hour.'),bilingualElement('p','small','Blågrøn kurve: middelvind; okkerfarvet spyd: vindstød; orange: højeste 10-minutters middelvind i timen. Ruder (◇) er særskilte DMI-målinger ved afgang og ankomst. Egne observationer er særskilte grønne punkter: fyldt for vindhastighed, åbent for vindstød. Lyse punkter ved delvise timer kan også være åbne målepunkter. Farvefelt: rød = vejrudsigten var for høj, blågrøn = for lav, mellem sammenhængende hele timer med begge middelvindsværdier. Gråt område: tid uden for sejladsen.','Teal curve: mean wind; ochre stem: gust; orange: highest 10-minute mean wind in the hour. Diamonds (◇) are separate DMI observations at departure and arrival. Own observations are separate green points: filled for wind speed, open for gust. Pale points in partial hours can also be open observation points. Red shading: forecast too high; teal: too low, between consecutive complete hours with both mean wind values. Grey: time outside the voyage.'));
 notes.append(bilingualElement('p','small','Timer, der kun delvist ligger inden for sejladsen, vises ikke som standard. De kan slås til under Vis kurver og tal og indgår ikke i statistikken. Særskilte målinger ved afgang og ankomst bevares.','Hours only partly within the voyage are hidden by default. They can be enabled under Show series and values and are excluded from statistics. Separate departure and arrival observations are retained.'));
 for(const key of ['measured','forecast']){const source=sources[key];const line=el('p','small');line.append(el('strong','',source.title+' · '),el('span','',source.meta));notes.append(line);}
 attachWindGraphNotes(canvas,graph,notes,!!data.history.stationName);graph.append(mainKey,styles,notes,noData);host.append(graph);host.historyCanvas=canvas;canvas.setAttribute('role','img');
 canvas.comparisonStyle=true;attachOwnWindPointReadout(canvas);
 const hour=el('div','analysis-hour'),live=el('p','analysis-hour-values'),reset=el('button','button compact','Vis hele sejladsen');
 live.setAttribute('aria-live','polite');reset.type='button';hour.append(live,reset);graph.append(hour);
 canvas.tabIndex=0;
 canvas.setAttribute('aria-describedby', 'analysis-wind-hours-help');
 const selectionHelp=el('p','small graph-interaction-help','Tryk på grafen for at se værdierne for den valgte time (eller brug piletasterne).');
 selectionHelp.id='analysis-wind-hours-help';notes.append(selectionHelp);
 let selectedHour='',available=[];
 canvas.selectWindHour=at=>{selectedHour=available.find(p=>Date.parse(p.to)===at)?.from??'';update();};
 const choose=point=>{selectedHour=point?.from??'';update();canvas.dispatchEvent(new CustomEvent('wind-hour-selection',{detail:selectedHour}));};
 function pointAt(clientX,clientY){return windGraphPointAt(canvas,available,clientX,clientY);}
 canvas.addEventListener('click',event=>{
  const point=pointAt(event.clientX,event.clientY);if(point)choose(point.from===selectedHour?null:point);
 });
 canvas.addEventListener('keydown',event=>{
  if(!available.length||!['ArrowLeft','ArrowRight','Escape'].includes(event.key))return;
  event.preventDefault();
  if(event.key==='Escape'){choose(null);return;}
  const index=available.findIndex(p=>p.from===selectedHour);
  const next=index<0?(event.key==='ArrowRight'?0:available.length-1):Math.max(0,Math.min(available.length-1,index+(event.key==='ArrowRight'?1:-1)));
  choose(available[next]);
 });
 reset.addEventListener('click',()=>choose(null));
 const footer=el('p','history-caption');notes.append(footer);
 let fullLabel='';
 const update=()=>{
  const selected=history.points.find(p=>p.from===selectedHour),comparison=selectedGustComparison(selected,series,GraceLog.fullTripHourBounds(history.depart,history.arrive));
  const description=selected?'Vindgraf · '+windTimeRange(Date.parse(selected.from),Date.parse(selected.to))+'. '+(!GraceLog.isFullTripHour(Date.parse(selected.to),GraceLog.fullTripHourBounds(history.depart,history.arrive))?'Delvis time – indgår ikke i sejladsens statistik. ':'')+series.map(([key,name,,forecast])=>(name.startsWith('DMI-')?'':forecast?'Vejrudsigt: ':term('measured')+': ')+name+', '+(Number.isFinite(selected[key])?unit1(selected[key],'m/s'):'ingen værdi')).join('. ')+(comparison?'. '+comparison.summary:''):fullLabel;
  canvas.setAttribute('aria-label',description);live.textContent=selected?description:'';reset.hidden=!selected;hour.hidden=!selected;
  canvas.windSelection=selectedHour;canvas.windCurveData=history;canvas.windCurveSeries=series;canvas.windLabelSeries=series.filter(([key])=>windGraphFilter['label'+key[0].toUpperCase()+key.slice(1)]);if(!canvas.hidden)drawWindHistory(canvas,history,selectedHour,series);
 };
 function refreshSeries(initial=false){
  const old=initial?priorHour:selectedHour;
  series=data.series.filter(([k])=>visible(k));
  for(const [key,node] of keys){
   const enabled=visible(key),hasData=availableKeys.has(key);
   node.className='graph-curve-key'+(!hasData&&!data.history.endpointReadings.some(p=>p.kind===key)?' unavailable':enabled?'':' inactive');
   const labelCheck=labelChecks.get(key);labelCheck.disabled=!hasData||!enabled;
   labelCheck.parentElement.classList.toggle('inactive',labelCheck.disabled);
  }
  history={...data.history,points:windGraphDisplayedHours(data.history,windGraphFilter.partialHours),endpointReadings:data.history.endpointReadings.filter(p=>windGraphFilter.measured&&windGraphFilter[p.kind]),ownObservations:windGraphFilter.own?data.history.ownObservations.map(o=>({...o,speed:windGraphFilter.ownMean?o.speed:null,sample:windGraphFilter.ownMean?o.sample:null,gust:windGraphFilter.ownGust?o.gust:null})).filter(o=>Number.isFinite(o.speed)||Number.isFinite(o.gust)):[]};
  for(const [key,node] of ownKeys)node.classList.toggle('inactive',!windGraphFilter.own||!windGraphFilter[key]);
  const haveHours=history.points.some(p=>series.some(([k])=>Number.isFinite(p[k]))),shown=!!(haveHours||history.ownObservations.length||history.endpointReadings.length);
  noData.textContent=partialExists&&!windGraphFilter.partialHours&&series.length&&!haveHours?'Ingen data i hele klokketimer. Delvise timer kan slås til under Vis kurver og tal.':'Ingen data for de valgte kurver.';
  caption.textContent=haveHours?windGraphTimingText({...history,points:history.points.map(p=>({...p,mean:windGraphFilter.mean?p.mean:null,gust:windGraphFilter.gust?p.gust:null,peak:windGraphFilter.peak?p.peak:null}))},series):'';caption.hidden=!shown||!caption.textContent;canvas.hidden=!shown;noData.hidden=shown;canvas.endpointKey.hidden=!history.endpointReadings.length;canvas.contextKey.hidden=!shown||!windGraphContextText(history,series);if(!shown)canvas.windEndpointReadout.hidden=true;footer.hidden=!shown;
  footer.textContent='Dansk tid.'+(series.length?' Huller mellem hele timer betyder manglende data.':'');
  notes.hidden=!partialExists&&(!shown||(!series.length&&!history.endpointReadings.length));
  fullLabel='Vindgraf for hele sejladsen. '+series.map(([key,name,,forecast])=>{const maximum=Math.max(...GraceLog.tripHistoryPoints(history).map(p=>p[key]).filter(Number.isFinite));return (name.startsWith('DMI-')?'':forecast?'Vejrudsigt: ':term('measured')+': ')+name+(Number.isFinite(maximum)?', maks. i hele timer '+fixed1(maximum)+' m/s':', ingen data i hele timer');}).join('. ')+(history.ownObservations.length?'. Egne observationer: '+history.ownObservations.map(o=>dtformat(o.at)+' · '+ownObservationText(o)).join('; '):'')+(series.length?'. Vælg et timeinterval for de præcise tal.':'');
  available=haveHours?history.points:[];
  selectedHour=available.some(p=>p.from===old)?old:'';selectionHelp.hidden=!available.length;update();
  if(!initial&&old&&!selectedHour)canvas.dispatchEvent(new CustomEvent('wind-hour-selection',{detail:''}));
 }
 refreshSeries(true);mountWindCurve(canvas,history,series);update();
}
function renderHourlyErrorDetail(host,e,r,mode='signed'){
 const heading=el('strong','hourly-error-period',shortWindHour(r.at));
 const table=el('table','hourly-error-table'),head=el('thead'),header=el('tr');
 for(const label of ['Vindparameter',term('forecast'),term('measured'),mode==='absolute'?'Absolut afvigelse':term('deviation')]){const th=el('th','',label);th.scope='col';header.append(th);}head.append(header);table.append(head);
 const body=el('tbody');for(const [label,predicted,measured,diff] of [[term('mean'),r.predictedWind,r.measuredWind,r.wind],[term('gust'),r.predictedGust,r.measuredGust,r.gust]]){
  const row=el('tr'),th=el('th','',label);th.scope='row';row.append(th);
  for(const [i,value] of [unit1(predicted,'m/s'),unit1(measured,'m/s'),mode==='absolute'?(Number.isFinite(diff)?unit1(Math.abs(diff),'m/s'):'–'):signedHour(diff)].entries()){const cell=el('td',i===2?'hourly-difference':'',value);if(i<2){const metricLabel=label===term('mean')?(i===1?GraceLog.dmiWindLabels.hourly:GraceLog.dmiWindLabels.forecastMean):(i===1?GraceLog.dmiWindLabels.gust:GraceLog.dmiWindLabels.forecastGust);if(metricLabel){cell.title=metricLabel;cell.setAttribute('aria-label',metricLabel+': '+value);cell.prepend(el('span','small hourly-measured-label',metricLabel));}}row.append(cell);}
  body.append(row);
 }table.append(body);
 host.replaceChildren(heading,table);
}
function renderHourlyForecastErrors(host,e,rows,onSelection=()=>{}){
 const errors=GraceInsights.hourlyErrors(rows),section=el('section','hourly-error-panel'),title=el('h3','',term('deviation')+' gennem sejladsen');
 section.append(title);
 if(!errors.some(r=>r.wind!==null||r.gust!==null)){section.append(el('p','small','Ingen hele klokketimer med både måling og vejrudsigt.'));host.append(section);onSelection(null);return;}
 const modes=el('div','annual-forecast-modes hourly-error-modes');modes.setAttribute('role','group');modes.setAttribute('aria-label','Vis prognosefejl som');
 const labels={absolute:term('mae'),signed:term('bias'),'max-signed':term('maxDeviation')+' med fortegn'};
 const modeChoices=Object.entries(labels).map(([key,label])=>{const button=el('button','button compact',label);button.type='button';button.dataset.hourlyErrorMode=key;modes.append(button);return button;});
 const errorIntro=el('p','small'),legend=el('div','hourly-error-legend');section.append(modes,errorIntro,legend);
 const scroller=el('div','hourly-error-scroll'),chart=el('div','hourly-error-chart'),scale=el('div','hourly-error-scale');
 const bars=el('div','hourly-error-bars');bars.style.setProperty('--hour-count',errors.length);
 const reference=el('div','hourly-error-reference');reference.setAttribute('aria-hidden','true');
 const time=t=>new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',hour:'2-digit',minute:'2-digit'}).format(new Date(t));
 const accuracy=GraceLog.forecastAccuracy(e,rows),keys=['wind','gust'],names=[term('mean'),term('gust')];
 const hourButtons=[];
 const picker=stage3PeriodPicker('Vælg time','Select hour',[['','Hele sejladsen','Entire voyage'],...errors.map((r,i)=>[i,GraceDmi.localTime(r.at)])],value=>select(value===''?-1:Number(value)));
 const modeHost=$('analysis-forecast-content');let mode=Object.hasOwn(labels,modeHost.hourlyErrorMode)?modeHost.hourlyErrorMode:'signed',selected=-1;
 const valueText=v=>Number.isFinite(v)?(mode==='absolute'?unit1(Math.abs(v),'m/s'):signedHour(v)):'–';
 function select(index){
  selected=index;picker.select.value=index<0?'':String(index);
  onSelection(index>=0?errors[index].at:null);
  hourButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 }
 for(const [index,r] of errors.entries()){
  const button=el('button','hourly-error-hour');button.type='button';
  const plot=el('span','hourly-error-pair');plot.setAttribute('aria-hidden','true');
  for(const key of keys)plot.append(el('span','hourly-error-bar '+key));
  button.append(plot,el('span','hourly-error-time',time(r.at)));button.addEventListener('click',()=>select(index===selected?-1:index));bars.append(button);hourButtons.push(button);
 }
 bars.append(reference);chart.append(scale,bars);scroller.append(chart);section.append(scroller,picker.control);
 function applyMode(next){
  mode=next;modeHost.hourlyErrorMode=mode;section.dataset.errorMode=mode;
  const absolute=mode==='absolute',maxSigned=mode==='max-signed',field=absolute?'mean':maxSigned?'maxError':'bias';
  const max=Math.max(1,Math.ceil(errors.reduce((m,r)=>Math.max(m,Math.abs(r.wind??0),Math.abs(r.gust??0)),0)));
  const min=absolute?0:-max,range=max-min;
  title.textContent=term('deviation')+' gennem sejladsen · '+labels[mode];
  modeChoices.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.hourlyErrorMode===mode)));
  errorIntro.textContent=(absolute?'Søjlerne viser forskellens størrelse i hver hel klokketime, uanset fortegn. De stiplede linjer viser den gennemsnitlige absolutte afvigelse.':maxSigned?'Søjlerne er de samme som ved gns. afvigelse med fortegn. De stiplede linjer viser den største afvigelse i en enkelt time under sejladsen, med fortegn.':'Søjlerne viser vejrudsigt minus måling i hver hel klokketime. De stiplede linjer viser gennemsnittet med fortegn. Kun referencelinjerne ændres ved valg af største absolutte afvigelse med fortegn.')+(!absolute?' Over nul var vejrudsigten for høj; under nul for lav.':'')+' Vælg en time for at se dens værdier i kortene nedenfor. Tryk igen for at fravælge.';
  scale.replaceChildren(el('span','',(absolute?'':'+')+fmt(max,1)+' m/s'),el('span','',absolute?fmt(max/2,1):'0 m/s'),el('span','',absolute?'0':'−'+fmt(max,1)));
  legend.replaceChildren();reference.replaceChildren();
  for(const [i,key] of keys.entries()){
   const v=accuracy[key][field],text=Number.isFinite(v)?valueText(v):'Ingen sammenlignelige timer';
   legend.append(el('span','hourly-error-key '+key,names[i]+' · '+labels[mode]+': '+text));
   if(Number.isFinite(v)){
    const line=el('span','hourly-error-ref '+key);line.dataset.reference=key;line.dataset.value=String(v);line.style.top=(100*(max-v)/range)+'%';reference.append(line);
   }
  }
  for(const [i,r] of errors.entries()){
   const button=hourButtons[i];
   for(const key of keys){
    const value=r[key],bar=button.querySelector('.hourly-error-bar.'+key);
    if(!Number.isFinite(value)){bar.dataset.missing='true';bar.style.setProperty('--height','0%');continue;}
    delete bar.dataset.missing;
    const v=absolute?Math.abs(value):value;
    bar.style.setProperty('--height',Math.max(v===0?0.7:0,Math.abs(v)/range*100)+'%');
    bar.dataset.sign=v<0?'negative':'positive';bar.dataset.zero=String(v===0);
   }
   button.title=GraceDmi.localTime(r.at)+' · '+names[0]+' '+valueText(r.wind)+' · '+names[1]+' '+valueText(r.gust);button.setAttribute('aria-label',button.title);
  }
  select(selected);
 }
 for(const button of modeChoices)button.addEventListener('click',()=>applyMode(button.dataset.hourlyErrorMode));
 applyMode(mode);
 host.selectWindHour=at=>select(errors.findIndex(r=>r.at===at));
 host.append(section);
}
function signedHour(v){return v===null||!Number.isFinite(v)?'–':(v>0?'+':v<0?'−':'')+fmt(Math.abs(v),1)+' m/s';}
function renderForecastComparison(e){
 const host=$('analysis-forecast-content'),priorHour=host.tripId===e.id?host.historyCanvas?.windSelection??'':'';
 disconnectWindCurve(host);host.historyCanvas=null;host.tripId=e.id;host.replaceChildren();
 const f=e.departureForecast,comparison=tripForecastComparison(e),rows=comparison.rows,graphRows=comparison.graphRows??rows;
 if(!f)host.append(el('p','analysis-source',archiveStatusText(e)||comparison.reason));
 const history=e.windHistory;
 const sources=windGraphSourceInfo(e),sourceBar=el('div','wind-comparison-sources wind-source-compact');
 sourceBar.append(el('span','',sources.measured.title+(e.windHistory?'':' · '+sources.measured.meta)),el('span','',sources.forecast.title+' · '+(f?'DMI HARMONIE AROME':sources.forecast.meta)));
 host.append(sourceBar);
 if(f?.kind==='archive'){
  const status=archiveStatusText(e);if(status)host.append(el('p','analysis-source',status));
 }
 if(f&&comparison.reason)host.append(el('p','analysis-source',comparison.reason));
 const bounds=GraceLog.windHistoryBounds(e.depart,e.arrive);
 const availableHours=graphRows.filter(r=>Number.isFinite(r.wind)||Number.isFinite(r.gust)).length;if(f&&bounds&&availableHours<bounds.count)host.append(el('p','analysis-source','Vejrudsigten har vinddata i '+availableHours+' af '+bounds.count+' timeintervaller. Der vises ingen stiplet kurve for timer uden data.'));
 renderCombinedWindGraph(host,e,graphRows,priorHour,sourceBar);
 if(!host.historyCanvas)for(const source of Object.values(sources))sourceBar.append(el('span','small',source.meta));
 const ownCount=GraceLog.ownWindObservations(e).length,plotCount=GraceLog.plottedObservations(e,e.quickActive&&!e.arrive?nowLocal():e.arrive).length;if(ownCount>plotCount){const omitted=ownCount-plotCount;host.append(el('p','analysis-source',omitted+(omitted===1?' egen vindobservation vises':' egne vindobservationer vises')+' ikke i grafen, fordi måletidspunktet mangler eller ligger uden for turen.'));}
 const metricsHost=el('div','analysis-hourly-kpis'),errorDetails=el('details','info-box wind-error-details');
 errorDetails.append(bilingualElement('summary','','Afvigelser time for time','Hourly deviations'));
 host.append(metricsHost,errorDetails);
 renderHourlyForecastErrors(errorDetails,e,rows,selectedAt=>{metricsHost.replaceChildren();renderAnalysisWindMetrics(metricsHost,e,rows,selectedAt);host.historyCanvas?.selectWindHour?.(selectedAt);});
 if(priorHour)errorDetails.selectWindHour?.(Date.parse(priorHour)+3600000);
 // The existing hour picker and graph now control the same visible cards.
 host.historyCanvas?.addEventListener('wind-hour-selection',event=>{
  const selectedAt=event.detail?Date.parse(event.detail)+3600000:null;
  if(selectedAt===null||rows.some(r=>r.at===selectedAt))errorDetails.selectWindHour?.(selectedAt);
 });

 if(history||f)appendWindHistoryInfo(host,history,e.departureWeather,e.arrivalWeather,graphRows.some(r=>Number.isFinite(r.wind)||Number.isFinite(r.gust)),{forecast:f,compare:graphRows.length>0,analysis:true});
 if(f){
  const replay=el('details','analysis-replay');replay.append(el('summary','',(f.kind==='archive'?'Se arkiveret modelkørsel':'Se gemt afgangsprognose')+' ('+f.rows.length+' timeværdier)'));replay.append(el('p','analysis-source','Kilde: DMI · HARMONIE AROME (via Open-Meteo) · '+f.port+' · '+(f.kind==='archive'?'Arkiveret modelkørsel '+GraceDmi.localTime(f.runAt):'Hentet '+GraceDmi.localTime(f.capturedAt))));
  const scroll=el('div','forecast-scroll'),table=el('table','forecast-table');table.setAttribute('aria-label',f.kind==='archive'?'Arkiveret modelkørsel':'Gemt afgangsprognose');fillForecastTable(table,f.rows,e);scroll.append(table);replay.append(scroll,bilingualElement('p','small','Grå områder viser tiden før afgang og efter ankomst. Værdierne er en modelprognose for afgangsstedet på de viste klokkeslæt; afgangs- og ankomstmarkørerne angiver kun tidspunktet for sejladsen.','Grey areas show time before departure and after arrival. Values are model forecasts at the departure location for the displayed clock times; the departure and arrival markers only indicate the voyage times.'));const first=f.rows[0].at-3600000,last=f.rows.at(-1).at;for(const [label,t] of [['Afgang',GraceLog.danishUtc(e.depart)],['Ankomst',GraceLog.danishUtc(e.arrive)]])if(t!==null&&(t<first||t>last))replay.append(el('p','small',label+' '+GraceDmi.localTime(t)+' ligger uden for den gemte udsigts tidsrum.'));host.append(replay);
 }
}
function showAnalysis(e=null){
 if(e)analysisId=e.id;
 if($('detail-dialog').open)$('detail-dialog').close();
 navigate('analysis');
}
function selectedAnalysisTrip(){return entries.find(e=>e.id===analysisId)??null;}
function appendAnalysisObservations(body,e){
 const own=[],automatic=[];
 const add=(rows,label,value)=>{if(value!==null&&value!==undefined&&value!=='')rows.push([label,value]);};
 const observations=GraceLog.manualRows(e);
 for(const o of observations){
  if(o.at||observations.length>1)add(own,'Måletidspunkt',o.at?dtformat(o.at):'Ikke angivet');
  if(Number.isFinite(o.sample))add(own,o.origin==='legacy'?'Egen vindobservation':GraceLog.windLabels.ownWind,ownObservationSpeed(o));
  if(Number.isFinite(o.gust))add(own,GraceLog.windLabels.ownGust,unit(o.gust,'m/s',1));
  if(o.direction)add(own,'Vindretning (vind fra)',o.direction);
  if(Number.isFinite(o.pressure))add(own,'Lufttryk',unit(o.pressure,'hPa',1));
  if(Number.isFinite(o.knots))add(own,o.at?'Bådens fart':'Maks. fart',unit(o.knots,'kn',2));
  if(o.location)add(own,'Sted / position',windLocationText(o.location));
 }
 if(hasArchivedWind(e))add(own,'Tidligere typisk vind (arkiv)',unit(e.wind,'m/s',2)+(e.windLabel?' · '+e.windLabel+' ('+e.windForce+' Bft)':''));
 if(e.weather){
  if(e.weatherMode==='auto'){
   const a=GraceDmi.classifyWeather(e.departureWeather)?.label,b=GraceDmi.classifyWeather(e.arrivalWeather)?.label;
   const displayed=a&&b&&a!==b?'Skiftende':a||b||'';
   // If the automatic label merely summarizes the DMI panels above, don't repeat it.
   if(e.weather!==displayed)add(automatic,'Vejr på turen · DMI-forslag',e.weather);
  }else add(own,'Vejr på turen',e.weather);
 }
 if(e.sea&&(e.seaMode!=='auto'||!e.departureWave&&!e.arrivalWave))add(e.seaMode==='auto'?automatic:own,e.seaMode==='auto'?'Søforhold · beregnet':'Søforhold',e.sea);
 if(Number.isFinite(e.pressureArrival)&&e.pressureArrivalMode==='copy')add(own,'Lufttryk ved ankomst (tidligere kopieret, ikke målt)',arrivalPressureText(e));
 for(const [title,rows] of [['Vejr- og søforhold fra datakilder',automatic],['Egne observationer og søforhold',own]]){
  if(!rows.length)continue;
  const section=el('section','analysis-observations'),list=el('dl','analysis-observation-list'+(rows===own?' analysis-own-observations':''));
  section.append(el('h3','',title));
  for(const [label,value] of rows){const windRow=rows===own&&['Vindretning (vind fra)','Måletidspunkt','Egen vindobservation',GraceLog.windLabels.ownWind,GraceLog.windLabels.ownGust,'Tidligere typisk vind (arkiv)'].includes(label);const row=el('div','analysis-observation-row'+(windRow?' analysis-own-wind-row':'')+(label==='Måletidspunkt'?' analysis-observation-time':''));row.append(el('dt','',label),el('dd','',value));list.append(row);}
  section.append(list);body.append(section);
 }
}
function analysisTripLabel(e){
 const end=e.arrive?(e.arrive.slice(0,10)===e.depart.slice(0,10)?e.arrive.slice(11,16):dtformat(e.arrive)):'';
 return dtformat(e.depart)+(end?'–'+end:'')+' · '+routeText(e)+(e.quickActive?' · igangværende':'');
}
function renderAnalysisTripPicker(list,selected){
 const current=$('analysis-trip-value'),options=$('analysis-trip-results'),search=$('analysis-trip-search');
 const tripText=e=>{
  const date=el('span','trip-picker-date',dformat(e.depart)),crew=typeof e.crew==='string'?e.crew.trim():'';
  if(crew)date.append(el('span','trip-picker-crew',' · '+crew));
  return [date,el('span','trip-picker-detail',analysisTripLabel(e).slice(11))];
 };
 current.replaceChildren(...(selected?tripText(selected):['Ingen sejladser']));
 options.replaceChildren(...GraceLog.filterTrips(list,{search:search.value}).map(e=>{
   const option=el('button','button trip-picker-option');option.type='button';option.dataset.id=e.id;
   option.append(...tripText(e));
   if(e.id===selected?.id)option.setAttribute('aria-current','true');
   return option;
 }));
 if(!options.children.length)options.append(bilingualElement('p','small analysis-trip-no-results','Ingen sejladser matcher søgningen.','No voyages match your search.'));
 $('analysis-trip').hidden=!selected;
}
function renderWeatherAnalysis(){
 const list=GraceLog.chronological(entries).reverse(),body=$('analysis-weather-content');
 disconnectWindCurve(body.windHistoryContainer);body.windHistoryContainer=null;body.replaceChildren();
 if(!list.some(e=>e.id===analysisId))analysisId=list[0]?.id??null;
 const e=selectedAnalysisTrip();renderAnalysisTripPicker(list,e);renderArchiveStatus();renderBulkDmiStatus();
 $('analysis-empty').hidden=!!e;$('analysis-comparison').hidden=!e;$('analysis-weather').hidden=!e;
 $('analysis-edit').disabled=$('analysis-edit-trip').disabled=!e;$('analysis-add-wind').hidden=!e?.quickActive||!!e?.arrive;
 $('analysis-summary').textContent=e?(quickWeatherJobs.has(e.id)?quickWeatherProgressText(e.id):navigator.onLine===false?'Offline':''):'';
 $('analysis-summary').hidden=!$('analysis-summary').textContent;
 if(!e){const host=$('analysis-forecast-content');disconnectWindCurve(host);host.historyCanvas=null;host.tripId=null;host.replaceChildren();return;}
 renderForecastComparison(e);
 const supplemental=buildSupplementalWeather(e);appendTripWeather(body,e,supplemental?.info);appendSupplementalWeather(body,e,supplemental);appendTimedPoints(body,e);appendAnalysisObservations(body,e);
 if(!body.children.length)body.append(el('p','small','Ingen vejr- eller sødata registreret.'));
}
async function deleteTrip(e){
 if(!e||!entries.some(x=>x.id===e.id))return;
 const uid=e.quickActive?null:window.GraceTripSyncStore.deletionOwner?.();
 const effect=uid?'Turen slettes her og på dine andre enheder næste gang, '+GraceVessel.companion+' synkroniserer.':'Turen fjernes permanent fra logbogen på denne enhed.';
 const question=e.quickActive?'Fortryd den igangværende sejlads '+routeText(e)+'? Notater, målinger og steder på turen fjernes fra logbogen.':'Slet sejladsen '+routeText(e)+' ('+dformat(e.depart)+')?\n\n'+effect+' Eventuelle tidligere sikkerhedskopier ændres ikke.';
 if(!confirm(GracePreferences.t(question)))return;
 let result;try{result=recalculateWithRefuels(entries.filter(x=>x.id!==e.id));}catch(err){toast(err.message,true);return;}
 const previousDeletion=pendingTripDeletions.get(e.id);
 entries=result.entries;
 if(uid)pendingTripDeletions.set(e.id,{uid,trip:e});
 const saved=await persist();
 if(saved)rememberTripRevision(e,'deleted');
 if(!saved&&uid){
   if(previousDeletion)pendingTripDeletions.set(e.id,previousDeletion);
   else pendingTripDeletions.delete(e.id);
 }
 if(detailId===e.id){if($('detail-dialog').open)$('detail-dialog').close();detailId=null;}
 if(editing===e.id&&$('trip-dialog').open)$('trip-dialog').close();
 renderAll();toast(saved?(uid?'Sejladsen er slettet her og synkroniseres automatisk.':'Sejladsen er slettet.')+(result.changed.length?' '+result.changed.length+' efterfølgende sejladser genberegnet.':''):'Turen er slettet i denne session. Gem en sikkerhedskopi nu.',!saved);
}
function download(name,mime,contents){
 const blob=new Blob([contents],{type:mime}),url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);
}
function csvTimestamp(date=new Date()){
 const formatter=new Intl.DateTimeFormat('sv-SE',{
  timeZone:'Europe/Copenhagen',year:'numeric',month:'2-digit',day:'2-digit',
  hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'
 });
 const {year,month,day,hour,minute,second}=Object.fromEntries(formatter.formatToParts(date).map(({type,value})=>[type,value]));
 return year+'-'+month+'-'+day+'_'+hour+'-'+minute+'-'+second;
}
const backupReceiptPrefix='grace-companion-backup-receipt-v1-';
function backupFilename(prefix,extension,stamp=new Date().toISOString()){
 const version=$('app-version').textContent.trim();
 if(!/^\d+\.\d+\.\d+$/.test(version))throw Error('Appversionen kan ikke læses.');
 return prefix+'-v'+version+'-'+stamp.slice(0,19).replace(/:/g,'-')+'.'+extension;
}
const backupReceipts={},backupReceiptGenerations={json:0,zip:0};
function loadBackupReceipt(kind){
 try{
  const v=JSON.parse(localStorage.getItem(backupReceiptPrefix+kind)||'null');
  return v&&typeof v.name==='string'&&Number.isFinite(Date.parse(v.stamp))&&/^[a-f0-9]{64}$/.test(v.digest)?v:null;
 }catch{return null;}
}
for(const kind of ['json','zip'])backupReceipts[kind]=loadBackupReceipt(kind);
function backupSnapshotContent(payload){const {exportedAt,backupMeta,...content}=payload;return JSON.stringify(content);}
function currentBackupContent(kind){
 const log=backupSnapshotContent(backupPayload());
 return kind==='zip'?JSON.stringify([log,projectBackupSettings()]):log;
}
async function backupDigest(content){
 if(!globalThis.crypto?.subtle)return null;
 try{return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(content))),b=>b.toString(16).padStart(2,'0')).join('');}catch{return null;}
}
// Backup overview reports confirmed copies, independently of prepared downloads.
function stage6BackupStatus(kind){
 const node=$('stage6-'+kind+'-verified'),pending=$('stage6-'+kind+'-pending');
 let stamp=kind==='json'?backupMeta.lastConfirmedAt:null;
 if(kind==='zip')try{stamp=JSON.parse(localStorage.getItem(backupReceiptPrefix+'zip-confirmed')||'null')?.stamp;}catch{}
 const valid=!!stamp&&Number.isFinite(Date.parse(stamp)),en=GracePreferences.get().language==='en';
 node.dataset.userText='';node.dataset.confirmed=String(valid);
 node.textContent=valid?(en?'Confirmed: ':'Bekræftet: ')+GraceDmi.localTime(stamp):en?'None confirmed on this device':'Ingen bekræftet på denne enhed';
 pending.hidden=!backupReceipts[kind];
}
function renderBackupReceipt(kind){
 const button=$('backup-confirm-'+kind),receipt=backupReceipts[kind];
 button.hidden=!receipt;button.disabled=!!receipt?.busy;
 button.title=receipt?receipt.name:'';stage6BackupStatus(kind);
}
async function rememberPreparedBackup(kind,name,stamp,content){
 const generation=++backupReceiptGenerations[kind];
 backupReceipts[kind]=null;renderBackupReceipt(kind);
 try{localStorage.removeItem(backupReceiptPrefix+kind);}catch{}
 const digest=await backupDigest(content);
 if(generation!==backupReceiptGenerations[kind])return;
 const receipt={stamp,name,digest,...(digest?{}:{content})};
 backupReceipts[kind]=receipt;
 if(digest)try{localStorage.setItem(backupReceiptPrefix+kind,JSON.stringify(receipt));}catch{}
 $('backup-confirm-'+kind+'-status').textContent='Kontrollér, at filen '+name+' er gemt uden for browserens webstedsdata. Bekræft derefter her.';
 renderBackupReceipt(kind);
 return receipt;
}
async function confirmPreparedBackup(kind){
 const receipt=backupReceipts[kind],status=$('backup-confirm-'+kind+'-status');
 if(!receipt||receipt.busy)return;
 receipt.busy=true;renderBackupReceipt(kind);
 try{
  const current=currentBackupContent(kind),digest=receipt.digest?await backupDigest(current):null;
  if(backupReceipts[kind]!==receipt)return;
  if((receipt.digest?digest!==receipt.digest:current!==receipt.content)||currentBackupContent(kind)!==current){
   status.textContent='Der er ændret data efter klargøringen. Gem en ny kopi; ændringslisten er ikke nulstillet.';return;
  }
  if(kind==='json'){
   const old=backupMeta;backupMeta=emptyBackupMeta(old.lastExportAt,receipt.stamp);
   if(!await persist(false)){backupMeta=old;renderBackupReminder();status.textContent='Bekræftelsen kunne ikke gemmes lokalt. Ændringerne er ikke nulstillet.';return;}
  }else{
   // ZIP contains log and settings; JSON confirmation remains independent.
   const projectSettings=projectBackupSettings(),settingsContent=JSON.stringify(projectSettings),settingsDigest=await backupDigest(settingsContent),groupDigests=await backupSettingDigests(projectSettings);
   if(backupReceipts[kind]!==receipt||currentBackupContent(kind)!==current||JSON.stringify(projectBackupSettings())!==settingsContent){
    status.textContent='Der er ændret data efter klargøringen. Gem en ny kopi.';return;
   }
   localStorage.setItem(backupReceiptPrefix+'zip-confirmed',JSON.stringify({stamp:receipt.stamp,digest:receipt.digest,settingsDigest,groupDigests}));
   renderLastProjectBackup();
  }
  backupReceipts[kind]=null;try{localStorage.removeItem(backupReceiptPrefix+kind);}catch{}
  status.textContent='';if(kind==='zip')$('project-backup-status').textContent='';
 }catch{status.textContent='Bekræftelsen kunne ikke registreres. Behold filen, og prøv igen.';}
 finally{receipt.busy=false;renderBackupReceipt(kind);}
}
for(const kind of ['json','zip'])$('backup-confirm-'+kind).addEventListener('click',()=>confirmPreparedBackup(kind));
async function exportBackup(prefix=GraceVessel.filename+'-Companion-sikkerhedskopi'){
 const stamp=new Date().toISOString(),old=backupMeta,name=backupFilename(prefix,'json',stamp);
 try{
  const payload=backupPayload(),content=backupSnapshotContent(payload);
  download(name,'application/json',JSON.stringify(payload,null,2));
  backupMeta={...old,lastExportAt:stamp};await persist(false);renderBackupReminder();
  const receipt=await rememberPreparedBackup('json',name,stamp,content);
  toast('JSON klargjort. Kontrollér filen i Overførsler, og bekræft den under Sikkerhedskopi.');
  return receipt;
 }catch(err){backupMeta=old;toast('Sikkerhedskopien kunne ikke klargøres: '+err.message,true);throw err;}
}
async function prepareUserJsonBackup(){
 try{
  const receipt=await exportBackup(),button=$('backup-confirm-json');
  // Wait for the receipt to be ready and scroll only for an explicit export on this page.
  if(receipt&&receipt===backupReceipts.json&&view==='data'&&!button.hidden){
   button.focus({preventScroll:true});
   button.scrollIntoView({block:'center',behavior:'instant'});
  }
 }catch{}
}
function mergeRecords(current,incoming,mode,label,describe,changes){
 const old=new Map(current.map(x=>[x.id,x])),next=new Map(mode==='replace'?[]:old);
 for(const x of incoming){
  const previous=old.get(x.id);
  if(!previous){changes.added++;next.set(x.id,x);}
  else if(JSON.stringify(previous)!==JSON.stringify(x)){changes.conflicts.push(label+': '+describe(x));if(mode!=='merge'){next.set(x.id,x);changes.updated++;}}
  else if(mode==='replace')next.set(x.id,x);
 }
 if(mode==='replace'){const ids=new Set(incoming.map(x=>x.id));changes.removed+=current.filter(x=>!ids.has(x.id)).length;}
 return [...next.values()];
}
function missingCrewFromBackup(data,current){
 if(data?.type!=='grace-logbook'||data.version!==1)throw Error('Filen er ikke en understøttet sikkerhedskopi af logbogen.');
 const registered=new Set(current.map(GraceLog.nameKey));
 const backup=GraceLog.cleanRoster(data.crewNames??[]);
 return backup.filter(name=>!registered.has(GraceLog.nameKey(name)));
}
async function importCrewFromBackup(data,result){
 const added=missingCrewFromBackup(data,crewNames);
 if(!added.length){
  result.textContent=data.crewNames?.length?'Alle navne fra sikkerhedskopien findes allerede i besætningsregistret.':'Sikkerhedskopien indeholder ingen gemte besætningsnavne.';
  return;
 }
 const next=GraceLog.cleanRoster([...crewNames,...added]);
 const label=added.length===1?'ét besætningsnavn':added.length+' besætningsnavne';
 if(!confirm('Vil du tilføje '+label+' fra sikkerhedskopien?\n\nKun det lokale besætningsregister opdateres.')){
  result.textContent='Gendannelse annulleret.';return;
 }
 const previous=crewNames;crewNames=next;
 if(!await persist(true,false)){
  crewNames=previous;
  result.textContent='Besætningsregistret kunne ikke gemmes i denne browser.';
  return;
 }
 renderRoster();renderData();
 result.textContent='Tilføjede '+label+' til besætningsregistret.';toast(result.textContent);
}
function compareBoatSpecsFromBackup(data,current){
 if(data?.type!=='grace-logbook'||data.version!==1)throw Error('Filen er ikke en understøttet sikkerhedskopi af logbogen.');
 const incoming=migrateBoatSpecs(data.boatSpecs,data.boatSpecsRevision)??[];
 const existing=new Map();
 for(const row of current){
  const key=specKey(row);
  if(!existing.has(key))existing.set(key,[]);
  existing.get(key).push(row);
 }
 const added=[],conflicts=[];
 for(const row of incoming){
  const matches=existing.get(specKey(row));
  if(!matches)added.push(row);
  else if(!matches.some(saved=>saved.value===row.value&&saved.source===row.source))conflicts.push(row);
 }
 return {added,conflicts,available:incoming.length};
}
async function importBoatSpecsFromBackup(data,result){
 const current=specRecords(),{added,conflicts,available}=compareBoatSpecsFromBackup(data,current);
 const differences=conflicts.length?' Lokale oplysninger med afvigende værdier eller kilder er bevaret.':'';
 if(!added.length){
  result.textContent=available?'Ingen nye oplysninger til det tekniske stamkort.'+differences:'Sikkerhedskopien indeholder ingen oplysninger til det tekniske stamkort.';
  return;
 }
 const next=[...current,...added];
 if(next.length>500)throw Error('Stamkortet kan højst indeholde 500 oplysninger.');
 const label=added.length===1?'én oplysning':added.length+' oplysninger';
 const groups=[...new Set(added.map(row=>row.group))];
 const groupPreview=groups.slice(0,8).join(', ')+(groups.length>8?' m.fl.':'');
 const conflictPreview=conflicts.length?'\nLokale oplysninger beholdes ved '+conflicts.length+(conflicts.length===1?' forskel.':' forskelle.'):'';
 if(!confirm('Vil du tilføje '+label+' til det tekniske stamkort?\nAfsnit: '+groupPreview+conflictPreview+'\n\nKun det lokale stamkort opdateres.')){
  result.textContent='Gendannelse annulleret.';return;
 }
 const previous=boatSpecs;boatSpecs=next;
 if(!await persist(true,false)){
  boatSpecs=previous;
  result.textContent='Det tekniske stamkort kunne ikke gemmes i denne browser.';
  return;
 }
 renderBoatSpecs();renderData();
 result.textContent='Tilføjede '+label+' til det tekniske stamkort.'+differences;toast(result.textContent);
}
const GraceProjectZip=(()=>{
 const encoder=new TextEncoder(),decoder=new TextDecoder();
 const crcTable=Uint32Array.from({length:256},(_,byte)=>{
  let crc=byte;
  for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
  return crc;
 });
 function crc32(bytes){
  let crc=0xffffffff;
  for(const byte of bytes)crc=(crc>>>8)^crcTable[(crc^byte)&255];
  return (crc^0xffffffff)>>>0;
 }
 function create(files){
  const blocks=[],directory=[];
  let offset=0,directorySize=0;
  for(const [path,content] of files){
   const name=encoder.encode(path),data=typeof content==='string'?encoder.encode(content):content;
   const crc=crc32(data);
   const header=new Uint8Array(30+name.length),local=new DataView(header.buffer);
   local.setUint32(0,0x04034b50,true);local.setUint16(4,20,true);
   local.setUint16(6,0x800,true);local.setUint16(12,33,true);
   local.setUint32(14,crc,true);local.setUint32(18,data.length,true);local.setUint32(22,data.length,true);
   local.setUint16(26,name.length,true);header.set(name,30);
   const record=new Uint8Array(46+name.length),central=new DataView(record.buffer);
   central.setUint32(0,0x02014b50,true);central.setUint16(4,20,true);central.setUint16(6,20,true);
   central.setUint16(8,0x800,true);central.setUint16(14,33,true);
   central.setUint32(16,crc,true);central.setUint32(20,data.length,true);central.setUint32(24,data.length,true);
   central.setUint16(28,name.length,true);central.setUint32(42,offset,true);record.set(name,46);
   blocks.push(header,data);directory.push(record);
   offset+=header.length+data.length;directorySize+=record.length;
  }
  const end=new Uint8Array(22),footer=new DataView(end.buffer);
  footer.setUint32(0,0x06054b50,true);footer.setUint16(8,directory.length,true);footer.setUint16(10,directory.length,true);
  footer.setUint32(12,directorySize,true);footer.setUint32(16,offset,true);
  return new Blob([...blocks,...directory,end],{type:'application/zip'});
 }
 async function read(file,path){
  const bytes=new Uint8Array(await file.arrayBuffer()),view=new DataView(bytes.buffer);
  let offset=0;
  while(offset+30<=bytes.length&&view.getUint32(offset,true)===0x04034b50){
   const flags=view.getUint16(offset+6,true),method=view.getUint16(offset+8,true);
   const size=view.getUint32(offset+18,true),nameSize=view.getUint16(offset+26,true),extra=view.getUint16(offset+28,true);
   const dataStart=offset+30+nameSize+extra,dataEnd=dataStart+size;
   if(method!==0||(flags&~0x800)||dataEnd>bytes.length)break;
   const name=decoder.decode(bytes.subarray(offset+30,offset+30+nameSize));
   if(name===path){
    const data=bytes.subarray(dataStart,dataEnd);
    if(view.getUint32(offset+22,true)!==size||view.getUint32(offset+14,true)!==crc32(data))throw Error('ZIP-filen er beskadiget.');
    return decoder.decode(data);
   }
   offset=dataEnd;
  }
  throw Error('Den valgte fil mangler '+path+'. Brug den originale ZIP-fil fra appen.');
 }
 return {create,read};
})();

const projectProfileFields=['vessel','type','call','mmsi'];
const lastProjectBackupKey='grace-companion-last-project-backup';
let lastProjectBackup='';
try{lastProjectBackup=localStorage.getItem(lastProjectBackupKey)??'';}catch{}
const backupSettingLabels={profile:['Bådprofil','Vessel profile'],log:['Logbogsstandarder','Logbook defaults'],limits:['Personlige vejrgrænser','Personal weather limits'],colors:['Farver','Colours'],terms:['Nøgletalsnavne','Metric names'],display:['Sprog og visning','Language and display'],night:['Automatisk nattilstand','Automatic night mode'],menu:['Menuvisning','Menu display'],maintenance:['Serviceintervaller','Service intervals']};
async function backupSettingDigests(settings){
 const {windAlertMeasured,windAlertForecast,visibilityAlertMeters,kpiColors,kpiTerms,homeId,...log}=settings.logSettings??{};
 const port=typeof configuredHomePort==='function'?configuredHomePort(settings.logSettings):null;
 if(port||homeId)log.homeId=String(port?.id??homeId);
 const values={profile:settings.boatProfile,log,limits:{windAlertMeasured:windAlertMeasured??GraceLog.windAlertDefaults.measured,windAlertForecast:windAlertForecast??GraceLog.windAlertDefaults.forecast,visibilityAlertMeters:visibilityAlertMeters??GraceLog.visibilityAlertDefault},colors:kpiColors??{},terms:kpiTerms??{},display:settings.displayPreferences,night:settings.autoNight??GraceLog.autoNightDefault,menu:[settings.sidebarPreviewSeconds,settings.sidebarIdleSeconds],maintenance:settings.maintenanceIntervals};
 const ordered=v=>Array.isArray(v)?v.map(ordered):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(key=>[key,ordered(v[key])])):v;
 const hashes=await Promise.all(Object.entries(values).map(async([key,value])=>[key,await backupDigest(JSON.stringify(ordered(value??null)))]));
 return Object.fromEntries(hashes);
}
let settingsBackupGeneration=0;
function renderLastProjectBackup(){
 let confirmed=null;
 try{confirmed=JSON.parse(localStorage.getItem(backupReceiptPrefix+'zip-confirmed')||'null');}catch{}
 const prepared=lastProjectBackup&&Number.isFinite(Date.parse(lastProjectBackup))?'Seneste ZIP klargjort: '+GraceDmi.localTime(lastProjectBackup):'Ingen ZIP klargjort i denne browser.';
 const verified=confirmed&&Number.isFinite(Date.parse(confirmed.stamp))?' · Seneste bekræftede ZIP: '+GraceDmi.localTime(confirmed.stamp):' · Ingen ZIP bekræftet.';
 $('project-backup-last').textContent=prepared+verified;
 const status=$('settings-backup-status'),generation=++settingsBackupGeneration;
 if(!confirmed?.settingsDigest){settingsBackupDirty=false;settingsBackupChanges=[];renderLocalStorageWarning();status.textContent='Indstillinger: ingen bekræftet ZIP med registreret indstillingsstatus.';}
 else{
  const settings=projectBackupSettings(),content=JSON.stringify(settings);
  status.textContent='Kontrollerer indstillinger …';
  void Promise.all([backupDigest(content),backupSettingDigests(settings)]).then(([digest,groups])=>{
   if(generation!==settingsBackupGeneration)return;
   if(JSON.stringify(projectBackupSettings())!==content){renderLastProjectBackup();return;}
   const comparable=Object.keys(backupSettingLabels).every(key=>groups[key]&&confirmed.groupDigests?.[key]);
   settingsBackupChanges=comparable?Object.keys(backupSettingLabels).filter(key=>groups[key]!==confirmed.groupDigests[key]):[];
   settingsBackupDirty=comparable?settingsBackupChanges.length>0:!!digest&&digest!==confirmed.settingsDigest;renderLocalStorageWarning();
   status.textContent=!digest?'Indstillinger: status kan ikke kontrolleres.':!settingsBackupDirty?'Indstillinger: uændrede siden den bekræftede ZIP.':'Indstillinger: ændret siden den bekræftede ZIP. Gem en ny projektbackup.';
  });
 }
 renderBackupReceipt('zip');
}
const maintenanceKey='Grace.Companion.MaintenanceIntervals.v1';
let maintenanceEditing=null,maintenanceRecording=false;
const maintenanceDateValid=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
const localMaintenanceDay=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Copenhagen'});
function validMaintenanceRows(rows){
 return Array.isArray(rows)&&rows.length<=50&&rows.every(r=>typeof r.id==='string'&&r.id.length<=100&&typeof r.name==='string'&&r.name.trim()&&r.name.length<=100&&Number.isFinite(r.last)&&r.last>=0&&r.last<=100000&&Number.isFinite(r.interval)&&r.interval>0&&r.interval<=100000&&(r.archived===undefined||typeof r.archived==='boolean')&&(r.history===undefined||Array.isArray(r.history)&&r.history.length<=1000&&r.history.every(h=>h&&typeof h.id==='string'&&h.id.length<=120&&maintenanceDateValid(h.date)&&Number.isFinite(h.meter)&&h.meter>=0&&h.meter<=100000&&typeof h.note==='string'&&h.note.length<=4000)&&new Set(r.history.map(h=>h.id)).size===r.history.length))&&new Set(rows.map(r=>r.id)).size===rows.length;
}
function maintenanceRows(){try{const rows=JSON.parse(localStorage.getItem(maintenanceKey)||'[]');return validMaintenanceRows(rows)?rows:[];}catch{return [];}}
function newestMaintenanceMeter(){
 const readings=[...entries.flatMap(e=>[[e.depart,e.meterStart],[e.arrive,e.meterEnd]]),...refuels.map(r=>[r.at,r.meter])].filter(r=>r[0]&&Number.isFinite(r[1])).sort((a,b)=>b[0].localeCompare(a[0]));
 return readings[0]??null;
}
function setMaintenanceRecording(value){
 $('maintenance-task').readOnly=value;$('maintenance-period').readOnly=value;maintenanceRecording=value;$('maintenance-record-date').hidden=!value;$('maintenance-record-note').hidden=!value;
 $('maintenance-when').required=value;const caption=$('maintenance-interval-editor').querySelector('summary');caption.dataset.en=value?'Record service':'Add or edit maintenance interval';caption.textContent=GracePreferences.get().language==='en'?caption.dataset.en:value?'Registrér service':'Tilføj eller redigér interval';const b=$('maintenance-submit');b.dataset.en=value?'Save service':'Save interval';b.textContent=GracePreferences.get().language==='en'?b.dataset.en:value?'Gem service':'Gem interval';
}
function resetMaintenanceForm(){maintenanceEditing=null;setMaintenanceRecording(false);$('maintenance-setup-host').append($('maintenance-interval-editor'),$('maintenance-status'));$('maintenance-interval-form').reset();$('maintenance-cancel').hidden=true;$('maintenance-interval-editor').open=false;}
let techReturn=null;
if(typeof ResizeObserver==='function'){
 const nav=$('boat-tech-nav');new ResizeObserver(()=>{if(nav.offsetHeight)$('view-boat').style.setProperty('--boat-tech-nav-height',nav.offsetHeight+'px');}).observe(nav);
}
function setTechReturn(label,action){
 techReturn=action?{label,action}:null;const button=$('boat-tech-back');button.hidden=!techReturn;button.textContent=techReturn?'← '+label:'';
}
$('boat-tech-back').addEventListener('click',()=>{if(GraceChecklist.hasDraft()){toast(restoreText('Gem eller annullér først ændringerne i tjeklisten.','Save or cancel checklist changes first.'),true);return;}const back=techReturn;setTechReturn('',null);back?.action();});
function scrollTechTarget(target){
 if(!target)return;
 const nav=$('boat-tech-nav'),inset=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
 const stickyHeight=nav.getBoundingClientRect().height;
 window.scrollTo({top:Math.max(0,window.scrollY+target.getBoundingClientRect().top-inset-stickyHeight-12),behavior:'auto'});
}
function selectTechSection(section,{scroll=false,keepReturn=false}={}){
 const current=document.querySelector('#view-boat [data-tech-panel]:not([hidden])')?.dataset.techPanel;
 if(current==='season'&&section!==current&&GraceChecklist.hasDraft()){ $('boat-tech-mobile').value=current;toast(restoreText('Gem eller annullér først ændringerne i tjeklisten.','Save or cancel checklist changes first.'),true);return false;}

 if(section==='hours'&&maintenanceRecording){$('boat-tech-mobile').value=document.querySelector('#view-boat [data-tech-panel]:not([hidden])')?.dataset.techPanel||'service';toast(GracePreferences.get().language==='en'?'Finish or cancel the current service registration first.':'Gem eller annullér først den igangværende serviceregistrering.',true);return;}
 if(!keepReturn)setTechReturn('',null);
 const panels=[...document.querySelectorAll('#view-boat [data-tech-panel]')];if(!panels.some(p=>p.dataset.techPanel===section))return;
 for(const p of panels)p.hidden=p.dataset.techPanel!==section;
 for(const b of document.querySelectorAll('#boat-tech-nav [data-tech-section]')){const active=b.dataset.techSection===section;b.classList.toggle('primary',active);b.setAttribute('aria-pressed',String(active));}
 $('boat-tech-mobile').value=section;
 const labels={overview:['Overblik','Overview'],season:['Vedligeholdelsesplan','Maintenance plan'],service:['Serviceplan','Service plan'],hours:['Opsætning','Setup'],specs:['Teknisk stamkort','Technical register'],report:['Servicerapport','Service report']};
 const en=GracePreferences.get().language==='en';
 $('boat-tech-context').textContent=(en?'Maintenance & engineering':'Vedligeholdelse og teknik')+' › '+labels[section][en?1:0];
 if(section==='report')renderMaintenanceReport();
 if(section==='service')updateMaintenanceRelated();
 if(scroll){const header=document.querySelector('#view-boat>.topline');window.scrollTo({top:Math.max(0,header.getBoundingClientRect().bottom+window.scrollY-(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0)),behavior:'auto'});}
}
document.querySelectorAll('#boat-tech-nav [data-tech-section]').forEach(b=>b.addEventListener('click',()=>selectTechSection(b.dataset.techSection,{scroll:true})));
$('boat-tech-mobile').addEventListener('change',()=>selectTechSection($('boat-tech-mobile').value,{scroll:true}));
$('maintenance-go-setup').addEventListener('click',()=>selectTechSection('hours',{scroll:true}));
function jumpToMaintenanceSection(id){
 const target=$(id);if(!target)return;
 const panel=target.closest('[data-tech-panel]');if(panel)selectTechSection(panel.dataset.techPanel);
 target.scrollIntoView({block:'start'});
}
function renderSeasonOverview(){
 const host=$('maintenance-season-summary');if(!host||!window.GraceChecklist)return;
 const active=maintenancePlan.rows.filter(GraceChecklist.activeTask),done=active.filter(r=>r.status==='done').length,husk=active.filter(r=>r.remember&&r.status==='open').length,critical=active.filter(r=>r.critical&&r.status==='open').length,needed=maintenancePlan.parts.filter(p=>p.needed&&!p.purchased).length,references=maintenancePlan.rows.filter(r=>r.kind==='reference'&&!GraceChecklist.isMomentRow(r)&&!r.archived).length;
 host.replaceChildren();
 const open=(v,filters={})=>{if(!GraceChecklist.selectView(v,filters)){toast(restoreText('Gem eller annullér først ændringerne i tjeklisten.','Save or cancel checklist changes first.'),true);return;}selectTechSection('season');renderSeasonChecklist();$('boat-tech-nav').scrollIntoView({block:'start'});};
 const card=(da,en,value,details,detailEn,fn)=>{const b=el('button','button maintenance-overview-card');b.type='button';b.append(bilingualElement('span','',da,en),el('strong','',value),bilingualElement('span','small',details,detailEn));b.addEventListener('click',fn);host.append(b);};
 if(!GraceChecklist.hasData(maintenancePlan)){card('Vedligeholdelsesplan','Maintenance plan','–','Importér privat plan','Import private plan',()=>open('tasks'));return;}
 card('Sæsonplan','Seasonal plan',done+'/'+active.length,'Udførte tjekpunkter','Completed checklist items',()=>open('tasks'));
 card('Husk denne sæson','Remember this season',String(husk),'Endnu ikke udført','Not yet done',()=>open('tasks',{status:'husk'}));
 card('Kritiske punkter','Critical items',String(critical),'Åbne, markeret som kritiske','Open, explicitly marked critical',()=>open('tasks',{status:'critical'}));
 card('Reservedelsliste','Spare parts',String(needed),'Reservedele der skal købes','Parts to buy',()=>open('parts',{partStatus:'need'}));
 card('Opslag','References',String(references),'Vejledninger og opslag','Instructions and references',()=>open('reference'));
 card('Moment og montage','Torque and assembly',String(maintenancePlan.rows.filter(r=>GraceChecklist.isMomentRow(r)&&!r.archived).length),'Tilspænding og montageanvisninger','Torque and assembly instructions',()=>open('moment'));
}
function maintenanceOverviewGroups(rows,meter){
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Copenhagen'}),groups={due:[],soon:[],next:[],unknown:[],done:[]};
 for(const task of GraceMaintenance.catalog){
  const state=maintenanceBook.items[task.id],last=[...(state?.history??[])].sort((a,b)=>a.when.localeCompare(b.when)||a.meter-b.meter).at(-1);
  const item={da:task.da,en:task.en,target:task.id,kind:'service'};
  groups[GraceMaintenance.deadlineState(task,last,meter?.[1]??null,today)].push(item);
 }
 for(const r of rows.filter(r=>!r.archived)){
  const item={da:r.name,en:r.name,target:null,intervalId:r.id,kind:'custom'};if(!meter||meter[1]<r.last)groups.unknown.push(item);else if(meter[1]>=r.last+r.interval)groups.due.push(item);else if(r.last+r.interval-meter[1]<=GraceMaintenance.advanceWarning.hours)groups.soon.push(item);else groups.next.push(item);
 }
 return groups;
}
function stage5RenderMaintenanceSummary(rows,meter){
 const host=$('stage5-maintenance-summary');if(!host||!window.GraceMaintenance)return;const groups=maintenanceOverviewGroups(rows,meter);
 host.replaceChildren();
 for(const [key,da,en] of [['due','Frist nået / overskredet','Due / overdue'],['soon','Snart forfalden','Due soon'],['next','Kommende service','Upcoming service'],['unknown','Mangler oplysninger','Missing information'],['done','Engangsservice registreret','One-time service recorded']]){
  const list=groups[key],detail=el('details','info-box stage5-maintenance-state');detail.dataset.state=key;
  const summary=el('summary');summary.append(bilingualElement('span','',da,en),el('strong','stage5-count',String(list.length)));detail.append(summary);
  if(list.length){const body=el('div','stage5-maintenance-links');for(const item of list){const button=bilingualElement('button','button ghost',item.da,item.en);button.type='button';if(!item.target)button.setAttribute('data-user-text','');button.addEventListener('click',()=>{selectTechSection('service');const target=item.target?document.querySelector('[data-service-item="'+item.target+'"]'):[...document.querySelectorAll('#maintenance-service-intervals [data-maintenance-id]')].find(r=>r.dataset.maintenanceId===item.intervalId)||$('maintenance-own-service');if(target){if(target.tagName==='DETAILS')target.open=true;scrollTechTarget(target);}});body.append(button);}detail.append(body);}
  else detail.append(bilingualElement('p','small','Ingen','None'));
  host.append(detail);
 }
 host.append(bilingualElement('p','small','Forvarsel: højst 30 dage eller 10 motortimer til næste frist. Producentens frister ændres ikke.','Early warning: at most 30 days or 10 engine hours to the next deadline. Manufacturer intervals are unchanged.'));
}
function updateMaintenanceRelated(){queueMicrotask(()=>$('maintenance-book')?.dispatchEvent(new CustomEvent('grace:service-related-update')));
 for(const b of document.querySelectorAll('#maintenance-book [data-service-related]')){
  const count=GraceChecklist.linkedRows(maintenancePlan,b.dataset.serviceRelated).length;
  b.textContent=(GracePreferences.get().language==='en'?'Show related checklist items':'Vis relaterede tjekpunkter')+' · '+count;b.hidden=!count;
  const empty=b.parentElement.querySelector('[data-service-related-empty]');if(empty)empty.hidden=!!count;b.parentElement.dispatchEvent(new CustomEvent('grace:service-related-update'));
 }
}
function openServiceFromChecklist(serviceId,record=null,rowId=null){
 if(GraceChecklist.hasDraft()){toast(restoreText('Gem eller annullér først ændringerne i tjeklisten.','Save or cancel checklist changes first.'),true);return;}
 const state=GraceChecklist.captureView(),prior=techReturn,origin=rowId?maintenancePlan.rows.find(r=>r.id===rowId):null;
 selectTechSection('service');const card=[...document.querySelectorAll('[data-service-item]')].find(x=>x.dataset.serviceItem===serviceId);if(!card)return;
 setTechReturn(restoreText('Tilbage til tjekliste','Back to checklist')+(origin?' · '+GraceChecklist.readableText(origin.title):''),()=>{
  GraceChecklist.restoreView(state);selectTechSection('season');renderSeasonChecklist();
  if(prior)setTechReturn(prior.label,prior.action);
  if(Number.isFinite(state.scrollY))window.scrollTo({top:state.scrollY,behavior:'auto'});
  else{const target=rowId?[...document.querySelectorAll('[data-checklist-id]')].find(x=>x.dataset.checklistId===rowId):$('season-maintenance');scrollTechTarget(target||$('season-maintenance'));}
 });
 card.open=true;scrollTechTarget(card);if(record)card.dispatchEvent(new CustomEvent('grace:service-evidence',{detail:record}));
}
function openRelatedChecklist(serviceId,rowId=null){
 const prior=techReturn,scrollY=window.scrollY,serviceCard=document.querySelector('[data-service-item="'+serviceId+'"]'),opened=serviceCard?[...serviceCard.querySelectorAll('details')].map(d=>d.open):[],serviceTitle=GraceMaintenance.catalog.find(t=>t.id===serviceId);
 const row=rowId?maintenancePlan.rows.find(r=>r.id===rowId):null;
 if(rowId&&!row){toast(GracePreferences.get().language==='en'?'The original checklist item is not available on this device.':'Det oprindelige tjekpunkt findes ikke på denne enhed.',true);return;}
 if(!GraceChecklist.selectView('tasks',{serviceFilter:rowId?'':serviceId,rowId,status:row?.archived?'archived':'all'})){
  toast(GracePreferences.get().language==='en'?'Finish the current checklist edit first.':'Afslut først redigeringen i vedligeholdelsesplanen.',true);return;
 }
 selectTechSection('season');renderSeasonChecklist();
 setTechReturn(restoreText('Tilbage til serviceplan','Back to service plan')+(serviceTitle?' · '+restoreText(serviceTitle.da,serviceTitle.en):''),()=>{
  selectTechSection('service');const card=[...document.querySelectorAll('[data-service-item]')].find(x=>x.dataset.serviceItem===serviceId);if(card){card.open=true;[...card.querySelectorAll('details')].forEach((d,i)=>{if(opened[i]!==undefined)d.open=opened[i];});}
  if(prior)setTechReturn(prior.label,prior.action);window.scrollTo({top:scrollY,behavior:'auto'});
 });
 const target=rowId?[...document.querySelectorAll('[data-checklist-id]')].find(x=>x.dataset.checklistId===rowId):$('season-maintenance');scrollTechTarget(target||$('season-maintenance'));
}
function renderSeasonChecklist(){
 if($('season-checklist'))GraceChecklist.render($('season-checklist'),maintenancePlan,async next=>{
  const previous=maintenancePlan,previousBook=maintenanceBook;maintenancePlan=next;maintenanceBook=GraceChecklist.reconcileServiceBook(next,previousBook);const bookChanged=JSON.stringify(previousBook)!==JSON.stringify(maintenanceBook);const ok=await persist(true,true);if(!ok){maintenancePlan=previous;maintenanceBook=previousBook;}else{renderSeasonOverview();updateMaintenanceRelated();if(bookChanged){renderServiceBook();stage5RenderMaintenanceSummary(maintenanceRows(),newestMaintenanceMeter());}}return ok;
 },{meter:newestMaintenanceMeter()?.[1]??null,openService:openServiceFromChecklist,exportPlan:plan=>download('Grace-vedligeholdelsesplan-'+localMaintenanceDay()+'.json','application/json',JSON.stringify({type:'grace-maintenance-plan',version:1,plan}))});
}
function renderServiceBook(){
 if($('maintenance-book'))GraceMaintenance.render($('maintenance-book'),maintenanceBook,newestMaintenanceMeter()?.[1]??null,async next=>{
  const previous=maintenanceBook;maintenanceBook=next;
  const ok=await persist(true,true);if(!ok)maintenanceBook=previous;else stage5RenderMaintenanceSummary(maintenanceRows(),newestMaintenanceMeter());return ok;
 },{getRelated:serviceId=>GraceChecklist.linkedRows(maintenancePlan,serviceId),getEvidence:serviceId=>GraceChecklist.serviceEvidence(maintenancePlan,serviceId),openRelated:openRelatedChecklist});
}
function renderMaintenance(){
 renderSeasonChecklist();renderServiceBook();
 const rows=maintenanceRows(),meter=newestMaintenanceMeter(),host=$('maintenance-items'),execution=$('maintenance-service-intervals');host.replaceChildren();execution.replaceChildren();$('maintenance-own-service').classList.toggle('has-intervals',rows.some(r=>!r.archived));renderSeasonOverview();stage5RenderMaintenanceSummary(rows,meter);
 $('maintenance-meter').textContent=meter?'Seneste registrerede motortæller: '+fmt(meter[1],1)+' t · '+dtformat(meter[0]):'Ingen registreret motortæller endnu.';
 for(const r of rows.filter(r=>!r.archived)){
  const row=el('div','revision-row'),copy=el('div'),due=r.last+r.interval,remaining=meter&&meter[1]>=r.last?due-meter[1]:null;row.dataset.maintenanceId=r.id;
  copy.append(el('strong','',r.name),el('p','small','Næste ved '+fmt(due,1)+' t · '+(remaining===null?'Kontrollér tæller / sidste service':remaining>0?fmt(remaining,1)+' t tilbage':fmt(Math.abs(remaining),1)+' t over intervallet')));
  if(remaining!==null&&remaining<=GraceMaintenance.advanceWarning.hours)copy.append(bilingualElement('p','small',remaining<=0?'Frist nået':'Snart forfalden',remaining<=0?'Due':'Due soon'));
  const fill=record=>{maintenanceEditing=r.id;setMaintenanceRecording(record);const parent=$(record?'maintenance-record-host':'maintenance-setup-host');parent.append($('maintenance-interval-editor'),$('maintenance-status'));$('maintenance-task').readOnly=record;$('maintenance-period').readOnly=record;$('maintenance-interval-editor').open=true;$('maintenance-task').value=r.name;$('maintenance-last').value=record?meter&&meter[1]>=r.last?meter[1]:'':r.last;$('maintenance-period').value=r.interval;$('maintenance-when').value=record?localMaintenanceDay():'';$('maintenance-comment').value='';$('maintenance-cancel').hidden=false;$('maintenance-interval-editor').scrollIntoView({block:'nearest'});};
  const edit=bilingualElement('button','button compact','Redigér','Edit');edit.type='button';edit.addEventListener('click',()=>fill(false));
  const done=bilingualElement('button','button compact','Registrér service','Record service');done.type='button';done.addEventListener('click',()=>{fill(true);$('maintenance-status').textContent='Kontrollér den faktiske motortæller ved service, og gem serviceposten.';});
  const remove=bilingualElement('button','button compact','Arkivér','Archive');remove.type='button';remove.addEventListener('click',()=>{if(confirm('Arkivér vedligeholdelsesintervallet for '+r.name+'? Historikken bevares.'))try{localStorage.setItem(maintenanceKey,JSON.stringify(maintenanceRows().map(x=>x.id===r.id?{...x,archived:true}:x)));window.dispatchEvent(new Event('grace:trip-storage-changed'));renderMaintenance();}catch{toast('Intervallet kunne ikke arkiveres.',true);}});
  const buttons=el('div','button-row');buttons.append(edit,remove);const setup=el('div','revision-row');setup.dataset.setupInterval=r.id;setup.append(el('div','',r.name+' · '+fmt(r.interval,1)+' t'),buttons);host.append(setup);row.append(copy,done);
  if(r.history?.length){const history=el('details','gc-interval-history');history.append(bilingualElement('summary','','Servicehistorik · '+r.history.length,'Service history · '+r.history.length));for(const h of [...r.history].reverse()){const p=el('p','small',h.date.split('-').reverse().join('.')+' · '+fmt(h.meter,1)+' t'+(h.note?' · '+h.note:''));p.setAttribute('data-user-text','');history.append(p);}row.append(history);}execution.append(row);
 }
 const archived=rows.filter(r=>r.archived);if(archived.length){const fold=el('details','info-box');fold.append(bilingualElement('summary','','Arkiverede intervaller · '+archived.length,'Archived intervals · '+archived.length));for(const r of archived){const row=el('div','revision-row'),copy=el('div','',r.name),restore=bilingualElement('button','button compact','Gendan','Restore');restore.type='button';restore.addEventListener('click',()=>{try{localStorage.setItem(maintenanceKey,JSON.stringify(maintenanceRows().map(x=>x.id===r.id?{...x,archived:false}:x)));window.dispatchEvent(new Event('grace:trip-storage-changed'));renderMaintenance();}catch{toast('Intervallet kunne ikke gendannes.',true);}});row.append(copy,restore);fold.append(row);}host.append(fold);}
 if(!$('maintenance-report').hidden)renderMaintenanceReport();
}
document.querySelectorAll('[data-stage5-jump]').forEach(a=>a.addEventListener('click',event=>{event.preventDefault();jumpToMaintenanceSection(a.dataset.stage5Jump);}));
$('maintenance-cancel').addEventListener('click',resetMaintenanceForm);
$('maintenance-interval-form').addEventListener('submit',event=>{
 event.preventDefault();
 if(!$('maintenance-last').value||!$('maintenance-period').value){$('maintenance-status').textContent='Indtast motortæller og interval.';return;}
 const old=maintenanceRows().find(r=>r.id===maintenanceEditing),record={...old,id:maintenanceEditing||id(),name:$('maintenance-task').value.trim(),last:Number($('maintenance-last').value),interval:Number($('maintenance-period').value)};
 if(maintenanceRecording){const when=$('maintenance-when').value,note=$('maintenance-comment').value.trim(),lastHistory=[...(old?.history??[])].sort((a,b)=>a.date.localeCompare(b.date)).at(-1);if(!maintenanceDateValid(when)||when>localMaintenanceDay()||lastHistory&&when<lastHistory.date||old&&record.last<old.last){$('maintenance-status').textContent='Kontrollér servicedato og motortæller. Begge skal være i kronologisk rækkefølge.';return;}record.history=[...(old?.history??[]),{id:id(),date:when,meter:record.last,note}];}
 const rows=[...maintenanceRows().filter(r=>r.id!==record.id),record];
 if(!validMaintenanceRows(rows)){$('maintenance-status').textContent='Kontrollér navn, motortæller og interval.';return;}
 try{localStorage.setItem(maintenanceKey,JSON.stringify(rows));window.dispatchEvent(new Event('grace:trip-storage-changed'));const recorded=maintenanceRecording;resetMaintenanceForm();renderMaintenance();$(recorded?'maintenance-service-status':'maintenance-status').textContent=recorded?'Service gemt i historikken.':'Interval gemt.';}catch{$('maintenance-status').textContent='Intervallet kunne ikke gemmes.';}
});
// Local, offline report. Do not copy reference images into a public file or
// imply that a reference photo was taken on a historical service date.
function maintenanceReportRecords(){
 const records=[];
 for(const r of maintenancePlan.rows){
  if(r.kind!=='task'||GraceChecklist.isReferenceTask(r))continue;
  const completed=r.history.filter(h=>h.status==='done'),partNames=r.parts.map(id=>maintenancePlan.parts.find(p=>p.id===id)).filter(Boolean).map(p=>p.name+(p.number?' · '+p.number:''));
  for(const h of completed)records.push({kind:'season',historyId:h.id,partNames,date:h.date,title:GraceChecklist.readableText(r.title)||r.title,da:'Sæsonplan · '+r.section,en:'Seasonal plan · '+r.section,meter:h.meter,note:h.comment,source:h.sourceStatus,photoIds:r.images,rowId:r.id});
  if(r.status==='done'&&!completed.length)records.push({kind:'season',partNames,date:'',title:GraceChecklist.readableText(r.title)||r.title,da:'Sæsonplan · '+r.section,en:'Seasonal plan · '+r.section,note:r.note,photoIds:r.images,rowId:r.id});
 }
 for(const task of GraceMaintenance.catalog)for(const h of maintenanceBook.items[task.id]?.history??[])records.push({kind:'service',date:h.when,title:GracePreferences.get().language==='en'?task.en:task.da,performed:task.tasks.filter(t=>h.done.includes(t.id)).map(t=>GracePreferences.get().language==='en'?t.en:t.da),da:'Serviceplan · Volvo Penta',en:'Service plan · Volvo Penta',meter:h.meter,note:h.note,photo:h.photo,checklistRefs:h.checklistRefs});
 for(const r of maintenanceRows())for(const h of r.history??[])records.push({kind:'custom',date:h.date,title:r.name,da:'Egne motortimeintervaller',en:'Custom engine-hour intervals',meter:h.meter,note:h.note});
 return records.sort((a,b)=>b.date.localeCompare(a.date)||a.title.localeCompare(b.title));
}
function renderMaintenanceReport(){
 const host=$('maintenance-report-preview');if(!host)return;host.replaceChildren();
 const en=GracePreferences.get().language==='en',t=(da,eng)=>en?eng:da,from=$('maint-report-from').value,to=$('maint-report-to').value,photos=$('maint-report-photos').checked,topic=$('maint-report-topic').value,includePlanned=$('maint-report-planned').checked;
 const print=$('maint-report-print'),invalid=from&&to&&from>to;print.disabled=!!invalid;
 if(invalid){host.append(el('p','small',t('Fra dato skal ligge før eller på til dato.','From date must be on or before to date.')));return;}
 const records=maintenanceReportRecords().filter(r=>(topic==='all'||r.kind===topic)&&(!from||r.date&&r.date>=from)&&(!to||r.date&&r.date<=to));
 const heading=el('h2','gc-report-title',GraceVessel.name+' · '+t('Servicerapport','Service report'));
 const summary=el('p','small',t('Genereret','Generated')+' '+localMaintenanceDay()+' · '+records.length+' '+t('historikposter','history entries')+' · '+(from||t('Alle datoer','All dates'))+(to?' – '+to:''));
 host.append(heading,summary,el('p','small',t('Rapporten viser gemte poster, ikke en attest for, at alle servicearbejder er udført eller stadig gyldige. Datoer og målinger, som ikke er registreret, er ikke udfyldt.','This report contains saved records, not certification that all service work is complete or current. Unrecorded dates and measurements are not invented.')));
 const meter=newestMaintenanceMeter(),overview=el('div','gc-report-overview');
 for(const [label,value] of [[t('Seneste motortæller','Latest engine-hour reading'),meter?fmt(meter[1],1)+' '+t('t','h'):'–'],[t('Historikposter','History entries'),String(records.length)],[t('Uden servicedato','Without service date'),String(records.filter(r=>!r.date).length)],[t('Uden motortæller','Without engine-hour reading'),String(records.filter(r=>!Number.isFinite(r.meter)).length)]]){const card=el('div');card.append(el('span','',label),el('strong','',value));overview.append(card);}host.append(overview);
 const linked=new Set(records.flatMap(r=>(r.checklistRefs??[]).map(ref=>ref.rowId+'|'+ref.historyId)));
 if(linked.size)host.append(el('p','small',t('En servicepost kan have underliggende tjekpunkter. De vises som dokumentation, ikke som yderligere servicearbejder.','A service record may have underlying checklist entries. These are shown as evidence, not additional service work.')));
 if(!records.length)host.append(el('p','small',t('Ingen udførte serviceposter i den valgte periode.','No completed service records in the selected period.')));
 const imageMap=new Map(maintenancePlan.pictures.map(p=>[p.id,p])),shown=new Set(),groups=new Map();
 for(const record of records){const label=en?record.en:record.da;const list=groups.get(label)||[];list.push(record);groups.set(label,list);}
 for(const [label,entries] of [...groups].sort(([a],[b])=>a.localeCompare(b,en?'en':'da'))){
 const section=el('section','gc-report-section');
 section.append(el('h3','gc-report-group-title',label+' · '+entries.length));
 for(const record of entries){
  const item=el('article','gc-report-item');item.append(el('strong','',record.title),el('p','small',(record.date?record.date.split('-').reverse().join('.'):t('Dato ikke registreret','Date not recorded'))+(Number.isFinite(record.meter)?' · '+fmt(record.meter,1)+' '+t('t','h'):'')));
  if(record.source)item.append(el('p','small',record.source));if(record.note)item.append(el('p','',record.note));if(record.rowId&&record.historyId&&linked.has(record.rowId+'|'+record.historyId))item.append(el('p','small',t('Dokumentation for servicepost ovenfor/nedenfor','Evidence for a linked service record')));if(record.performed?.length){const list=el('ul');for(const task of record.performed)list.append(el('li','',task));item.append(list);}if(record.partNames?.length)item.append(el('p','small',t('Tilknyttede reservedele (ikke nødvendigvis forbrugt)','Linked parts (not necessarily consumed)')+': '+record.partNames.join(', ')));
  for(const ref of record.checklistRefs??[]){const p=el('p','small',t('Tjekpunktshenvisning','Checklist reference')+' · '+ref.title+' · '+ref.date+(ref.meter===undefined?'':' · '+fmt(ref.meter,1)+' '+t('t','h')));p.setAttribute('data-user-text','');item.append(p);}
  if(photos&&record.photo){const img=el('img');img.src=record.photo;img.alt=t('Billede gemt med servicepost','Image saved with this service record');item.append(img);}
  if(photos&&record.rowId&&!shown.has(record.rowId)&&record.photoIds?.length){shown.add(record.rowId);item.append(el('p','small',t('Billeder knyttet til tjekpunktet – ikke nødvendigvis til denne servicedato.','Images associated with the checklist item – not necessarily with this service date.')));for(const picId of record.photoIds){const p=imageMap.get(picId);if(!p)continue;const img=el('img');img.src=p.data;img.alt=p.name;item.append(img);}}
  section.append(item);
 }host.append(section);
 }
 if(includePlanned){
  const panel=el('section','gc-report-planned');panel.append(el('h2','',t('Aktuel servicestatus','Current service status')),el('p','small',t('Status i dag, uafhængig af den valgte historikperiode. Planlagt, forfaldent og uafklaret arbejde er ikke udført service.','Status today, independent of the historical period. Planned, due and unresolved work is not completed service.')));
  const state=maintenanceOverviewGroups(maintenanceRows(),meter);
  for(const [key,caption] of [['due',t('Frist nået / overskredet','Due / overdue')],['soon',t('Snart forfalden','Due soon')],['next',t('Kommende service','Upcoming service')],['unknown',t('Mangler oplysninger','Missing information')]]){
   const items=state[key].filter(r=>topic==='all'||r.kind===topic);if(!items.length)continue;panel.append(el('h3','',caption+' · '+items.length));const list=el('ul');for(const item of items)list.append(el('li','',en?item.en:item.da));panel.append(list);
  }
  if(topic==='all'||topic==='season'){const rows=maintenancePlan.rows.filter(r=>GraceChecklist.activeTask(r)&&r.status==='open');panel.append(el('h3','',t('Åbne sæsonopgaver','Open seasonal tasks')+' · '+rows.length));const counts=new Map();for(const r of rows)counts.set(r.section,(counts.get(r.section)||0)+1);const list=el('ul');for(const [section,count] of counts)list.append(el('li','',section+' · '+count));panel.append(list);}
  host.append(panel);
 }
}
for(const id of ['maint-report-from','maint-report-to','maint-report-photos','maint-report-topic','maint-report-planned'])$(id).addEventListener('change',renderMaintenanceReport);
$('maint-report-print').addEventListener('click',async()=>{
 renderMaintenanceReport();if($('maint-report-print').disabled)return;
 $('maintenance-print-report')?.remove();const report=$('maintenance-report-preview').cloneNode(true);report.id='maintenance-print-report';document.body.append(report);document.body.classList.add('maintenance-printing');
 const clear=()=>{document.body.classList.remove('maintenance-printing');report.remove();};
 window.addEventListener('afterprint',clear,{once:true});try{await Promise.allSettled([...report.querySelectorAll('img')].map(img=>img.decode()));window.print();}catch{clear();}
});
$('maintenance-backup-link').addEventListener('click',()=>navigate('data',{fromMenu:true}));
function projectBackupSettings(){
 let stored={};
 try{stored=JSON.parse(localStorage.getItem(GraceVessel.profileKey)||'{}')??{};}catch{}
 const boatProfile=Object.fromEntries(projectProfileFields.map(key=>[key,typeof stored[key]==='string'?stored[key]:'']));
 const night=readAutoNight(),defaultNight=night.enabled===GraceLog.autoNightDefault.enabled&&night.offset===GraceLog.autoNightDefault.offset;
 return {type:'grace-project-settings',version:1,boatProfile:boatProfile.vessel?boatProfile:null,sidebarPreviewSeconds,sidebarIdleSeconds,logSettings:getLogSettings(),displayPreferences:GracePreferences.get(),maintenanceIntervals:maintenanceRows(),...(!defaultNight?{autoNight:night}:{})};
}
function projectRecoveryGuide({version,address}){
 return `# Gendan Grace Companion

Appversion: ${version}
Webadresse ved eksport: ${address}

## Appen på GitHub Pages

Opret et repository, og læg indholdet fra mappen publicer i roden. Publicér kun filerne fra publicer.
Under Settings → Pages skal kilden være Deploy from a branch, main og / (root).
Åbn den nye adresse for at kontrollere, at appen starter. Alt fra mappen privat skal opbevares uden for repositoryet.

## Logbog og indstillinger

På den nye adresse: Åbn Sikkerhedskopiering → Gendan fra sikkerhedskopi.
Vælg ZIP-filen eller privat/logbog.json. Start med Sammenflet – behold eksisterende ved konflikter.
Vælg derefter Kun indstillinger (projektbackup .zip), og indlæs den samme ZIP-fil for at gendanne bådprofil, logbogsstandarder (inkl. foretrukket positionsformat) og menuindstillinger. Egne steder skal først indlæses fra logbogsdelen af ZIP-filen. Bådprofil, logbogsstandarder og serviceintervaller følger også med den fulde private synkronisering, når Firebase-reglerne er aktiveret. Visnings- og menuindstillinger forbliver lokale.
Logbogen i ZIP-filen svarer til de registreringer, der var på den enhed, da kopien blev taget.

## Privat synkronisering

Hvis det oprindelige Firebase-projekt stadig eksisterer, behold webkonfigurationen i trip-sync.mjs, og log ind med din eksisterende konto.
Hvis du skal oprette Firebase igen, aktivér Email/Password og opret din egen bruger. Opret Firestore med database-ID (default).
Brug firebase/firestore.rules.example som skabelon. Erstat DIT_FIREBASE_BRUGER_ID med brugerens nye UID, og udgiv reglerne i Firebase Console.
Opdatér project og apiKey i trip-sync.mjs med webkonfigurationen fra det nye projekt.
Kontrollér reglerne i Rules Simulator. Adgang uden login og adgang til andre brugeres sejladser og private registre skal afvises.
Efter lokal import logger du ind med samme Firebase-konto på hver enhed/browser og bruger Synkronisér nu. Login og loginsessioner indgår ikke i backupfilerne. Kontrollér en sejlads og de private registre på en anden enhed.
Begrænsninger på Firebase-webnøglen og eventuelle godkendte domæner skal passe til den nye webadresse.

ZIP-filen indeholder appfilerne for den angivne version og en regelsætsskabelon.
Git-historik, indstillinger i GitHub og Firebase Console, Firebase-login og private nøgler hører til de respektive tjenester.
`;
}
async function projectAppFiles(){
 const version=$('app-version').textContent.trim();
 const tag=new URL(document.querySelector('script[src^="./webapp.js"]').src).searchParams.get('v');
 const root=new URL('./',location.href);
 if(root.protocol==='file:')throw Error('Åbn appens webadresse for at hente de sammenhørende appfiler.');
 const paths=['index.html','release.json','webapp.js','trip-sync.mjs','grace-register-sync.mjs','grace-storage.js','grace-preferences.js','grace-ux.js','grace-map-data.js','grace-gpx.js','grace-local-work.js','grace-insights.js','grace-maintenance.js','grace-primary.js','sw.js','grace.css','vessel-identity.js','grace-core.js','grace-dmi.js','grace-ports.js','grace-annual-view.js','grace-port-view.js','grace-wind-charts.js','grace-app.js','grace-trim.js','grace-calendar.js','app.webmanifest','ikon-192.png','ikon-512.png','grace-photo-01621c587b1e.webp','grace-photo-0c1c198fedfe.webp','grace-photo-1ee74f907567.webp','grace-photo-1f15e5297d47.webp','grace-photo-200f6a116b91.webp','grace-photo-24dec9607aa5.webp','grace-photo-307290a8b5d0.webp','grace-photo-3bb6ebd7b1bf.webp','grace-photo-45dbbfdd715f.webp','grace-photo-4ea44d46cf2f.webp','grace-photo-54cc68a5fba6.webp','grace-photo-61c8c199babf.webp','grace-photo-84ebe8846428.webp','grace-photo-be184326fe34.webp','grace-photo-becff31305c4.webp','grace-photo-c2f91c1c59a8.webp','grace-photo-d2afd59bd228.webp','grace-photo-d5f266e76270.webp','grace-photo-e9a8efb0c49c.webp','grace-photo-f320c38870bc.webp'];
 const files=await Promise.all(paths.map(async path=>{
  const url=new URL(path,root);
  if(['index.html','webapp.js','trip-sync.mjs','grace-register-sync.mjs','grace-storage.js','grace-preferences.js','grace-ux.js','grace-map-data.js','grace-gpx.js','grace-local-work.js','grace-insights.js','grace-maintenance.js','grace-primary.js','sw.js','grace.css','vessel-identity.js','grace-core.js','grace-dmi.js','grace-ports.js','grace-annual-view.js','grace-port-view.js','grace-wind-charts.js','grace-app.js','grace-trim.js','grace-calendar.js'].includes(path))url.searchParams.set('v',tag);
  const response=await fetch(url,{cache:'no-cache'});
  if(!response.ok)throw Error('Kunne ikke hente '+path+'.');
  const bytes=new Uint8Array(await response.arrayBuffer());
  if(!bytes.length)throw Error(path+' er tom.');
  if(path==='index.html'&&!new TextDecoder().decode(bytes).includes('<span id="app-version">'+version+'</span>')){
   throw Error('Appfilerne tilhører en nyere version. Opdatér appen, og prøv igen.');
  }
  if(path==='release.json'&&JSON.parse(new TextDecoder().decode(bytes)).version!==version)throw Error('Appfilerne tilhører forskellige versioner. Opdatér appen, og prøv igen.');
  if(path==='sw.js'&&!new TextDecoder().decode(bytes).includes("cachePrefix + '"+tag+"'")){
   throw Error('Appfilerne tilhører forskellige versioner. Opdatér appen, og prøv igen.');
  }
  return ['publicer/'+path,bytes];
 }));
 return {files,version,address:root.href};
}
async function exportProjectBackup(){
 const button=$('project-backup-btn'),status=$('project-backup-status');
 button.disabled=true;status.textContent='Henter appfiler og klargør projektbackup …';
 try{
  const {files,version,address}=await projectAppFiles();
  const now=new Date(),backup=backupPayload(),stamp=now.toISOString(),settings=projectBackupSettings(),content=JSON.stringify([backupSnapshotContent(backup),settings]);
  const zip=GraceProjectZip.create([
   ...files,['publicer/.nojekyll',''],
   ['privat/logbog.json',JSON.stringify(backup,null,2)],
   ['privat/indstillinger.json',JSON.stringify(settings,null,2)],
   ['firebase/firestore.rules.example',$('firebase-rule-example').textContent+'\n'],
   ['GENDAN.md',projectRecoveryGuide({version,address})]
  ]);
  const link=$('project-backup-download');
  if(link.hasAttribute('href'))URL.revokeObjectURL(link.href);
  link.href=URL.createObjectURL(zip);
  link.download=backupFilename(GraceVessel.filename+'-projektbackup','zip',stamp);
  link.click();
  lastProjectBackup=stamp;
  try{localStorage.setItem(lastProjectBackupKey,stamp);}catch{}
  renderLastProjectBackup();
  void rememberPreparedBackup('zip',link.download,stamp,content);
  status.textContent='';
 }catch(error){status.textContent='Projektbackup kunne ikke klargøres. '+(error.message||'Prøv igen med internetforbindelse.');}
 finally{button.disabled=false;}
}
async function readProjectSettings(file){
 if(!/\.zip$/i.test(file.name))throw Error('Vælg den originale ZIP-fil fra projektbackup.');
 const settings=JSON.parse(await GraceProjectZip.read(file,'privat/indstillinger.json'));
 if(settings?.type!=='grace-project-settings'||settings.version!==1)throw Error('Indstillingerne kan ikke læses.');
 const profile=settings.boatProfile,seconds=settings.sidebarPreviewSeconds,idle=settings.sidebarIdleSeconds,logSettings=settings.logSettings;
 if(settings.maintenanceIntervals!==undefined&&!validMaintenanceRows(settings.maintenanceIntervals))throw Error('Vedligeholdelsesintervallerne er ugyldige.');
 if(settings.displayPreferences!==undefined&&!GracePreferences.valid(settings.displayPreferences))throw Error('Visningsindstillingerne er ugyldige.');
 if(settings.autoNight!==undefined&&!GraceLog.validAutoNight(settings.autoNight))throw Error('Indstillingerne for automatisk nattilstand er ugyldige.');
 if(logSettings!==undefined&&!validLogSettings(logSettings))throw Error('Logbogsindstillingerne er ugyldige.');
 if(idle!==undefined&&!validSidebarIdleSeconds(idle))throw Error('Menuens inaktivitetstid er ugyldig.');
 if(!Number.isFinite(seconds)||seconds<.5||seconds>15||!Number.isInteger(seconds*2))throw Error('Menuens visningstid er ugyldig.');
 if(profile!==null&&(!projectProfileFields.every(key=>typeof profile?.[key]==='string'&&profile[key].length<=$('profile-'+key).maxLength)||
  !profile.vessel.trim()||profile.call&&!/^[A-Z0-9]{3,12}$/.test(profile.call)||profile.mmsi&&!/^\d{9}$/.test(profile.mmsi))){
  throw Error('Bådprofilen er ugyldig.');
 }
 return settings;
}
async function importProjectSettings(file,result){
 const settings=await readProjectSettings(file),profile=settings.boatProfile,seconds=settings.sidebarPreviewSeconds,idle=settings.sidebarIdleSeconds,logSettings=settings.logSettings;
 if(!confirm('Gendan de tilgængelige båd-, logbogs- og menuindstillinger fra projektbackuppen?')){result.textContent='Gendannelse annulleret.';return;}
 const updates=new Map([[sidebarPreviewKey,String(seconds)],[autoNightKey,JSON.stringify(settings.autoNight??GraceLog.autoNightDefault)]]);
 if(idle!==undefined)updates.set(sidebarIdleKey,String(idle));
 if(logSettings!==undefined)updates.set(logSettingsKey,JSON.stringify(logSettings));
 if(profile)updates.set(GraceVessel.profileKey,JSON.stringify(Object.fromEntries(projectProfileFields.map(key=>[key,profile[key]]))));
 if(settings.displayPreferences!==undefined)updates.set('Grace.Companion.Display.v1',JSON.stringify(settings.displayPreferences));
 if(settings.maintenanceIntervals!==undefined)updates.set(maintenanceKey,JSON.stringify(settings.maintenanceIntervals));
 const old=new Map([...updates.keys()].map(key=>[key,localStorage.getItem(key)])),written=[];
 try{
  for(const [key,value] of updates){localStorage.setItem(key,value);written.push(key);}
 }catch(error){
  for(const key of written.reverse())try{const value=old.get(key);if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);}catch{}
  throw error;
 }
 endAutoNight(true);if(settings.displayPreferences!==undefined)GracePreferences.apply(settings.displayPreferences,{save:false});
 sidebarPreviewSeconds=seconds;sidebarPreviewInput.value=String(seconds);
 if(idle!==undefined){sidebarIdleSeconds=idle;sidebarIdleInput.value=String(idle);clearSidebarIdle();markSidebarActivity();}
 if(profile)window.dispatchEvent(new Event('grace-vessel-profile-restored'));
 fillLogSettings();renderMaintenance();renderLastProjectBackup();void autoNightTick();
 result.textContent='Indstillingerne i projektbackuppen er gendannet.';window.dispatchEvent(new Event('grace:trip-storage-changed'));
}

async function importFile(file){
 if(!file)return;const result=$('import-result');result.textContent='';
 const isZip=/\.zip$/i.test(file.name),maxSize=(isZip?48:35)*1024*1024;
 if(file.size>maxSize){result.textContent='Filen er for stor til denne logbog.';$('import-input').value='';return;}
 try{
  const choice=$('import-mode').value;
  if(choice==='project-settings'){await importProjectSettings(file,result);return;}
  const data=JSON.parse(isZip?await GraceProjectZip.read(file,'privat/logbog.json'):await file.text());
  if(choice==='crew'){await importCrewFromBackup(data,result);return;}
  if(choice==='specs'){await importBoatSpecsFromBackup(data,result);return;}
  const incoming=GraceLog.decode(data),mode=['merge','update','replace'].includes(choice)?choice:'merge';
  const c={added:0,updated:0,removed:0,conflicts:[]};
  const nextEntries=mergeRecords(entries,incoming,mode,'Sejlads',e=>dtformat(e.depart)+' · '+routeText(e),c);
  const nextNotes=mergeRecords(standaloneNotes,GraceLog.cleanStandaloneNotes(data.standaloneNotes??[]),mode,'Notat',n=>n.date+' · '+n.text.slice(0,65),c);
  const nextRefuels=mergeRecords(refuels,GraceLog.cleanRefuels(data.refuels),mode,'Optankning',r=>dtformat(r.at)+' · '+r.litres+' l',c);
  const nextPorts=GracePorts.cleanChanges(mergeRecords(GracePorts.getChanges(),GracePorts.cleanChanges(data.portChanges??[]),mode,'Havn',r=>r.name??r.id,c));
  const remoteCrew=GraceLog.cleanRoster(data.crewNames??[]),nextCrew=GraceLog.cleanRoster(mode==='replace'&&data.crewNames!==undefined?remoteCrew:[...crewNames,...remoteCrew]);
  const incomingSpecs=migrateBoatSpecs(data.boatSpecs,data.boatSpecsRevision),nextSpecs=mode==='replace'?incomingSpecs:incomingSpecs&&(mode==='update'||!boatSpecs)?incomingSpecs:boatSpecs;
  if(incomingSpecs&&boatSpecs&&JSON.stringify(incomingSpecs)!==JSON.stringify(boatSpecs)){c.conflicts.push(GraceVessel.name+' · teknik: de tekniske registreringer er forskellige');if(mode!=='merge')c.updated++;}
  const incomingHidden=cleanHiddenRecent(data.hiddenRecentDestinations),nextHidden=mode==='replace'?incomingHidden:cleanHiddenRecent([...hiddenRecentDestinations,...incomingHidden]);
  const nextPlan=GraceChecklist.merge(maintenancePlan,data.maintenancePlan,mode),nextMaintenance=GraceChecklist.reconcileServiceBook(nextPlan,GraceMaintenance.merge(maintenanceBook,data.maintenanceBook,mode));
  const settingsChanged=JSON.stringify([nextCrew,nextSpecs,nextHidden,nextMaintenance,nextPlan])!==JSON.stringify([crewNames,boatSpecs,hiddenRecentDestinations,maintenanceBook,maintenancePlan]);
  const ledger=recalculateWithRefuels(nextEntries,nextRefuels);
  const action=mode==='merge'?restoreText('Behold eksisterende ved konflikt','Keep existing data at conflicts'):mode==='update'?restoreText('Overskriv matchende registreringer med filens version','Use the file version of matching records'):restoreText('Erstat alle registreringer med filens indhold','Replace all records with the contents of this file');
  const serviceCount=book=>Object.values(book.items).reduce((n,item)=>n+item.history.length,0);
  const overview=[
   ['Sejladser','Voyages',entries,nextEntries],['Notater','Notes',standaloneNotes,nextNotes],['Optankninger','Refuellings',refuels,nextRefuels],['Besætningsnavne','Crew names',crewNames,nextCrew],['Tilpassede steder','Customised places',GracePorts.getChanges(),nextPorts],
   ['Stamkortposter','Technical records',boatSpecs??[],nextSpecs??[]],['Skjulte seneste steder','Hidden recent places',hiddenRecentDestinations,nextHidden],['Vedligeholdelsesrækker','Maintenance rows',maintenancePlan.rows,nextPlan.rows],['Reservedele','Spare parts',maintenancePlan.parts,nextPlan.parts],['Referencebilleder','Reference images',maintenancePlan.pictures,nextPlan.pictures]
  ].map(([da,en,old,next])=>restoreText(da,en)+': '+old.length+' → '+next.length+(JSON.stringify(old)!==JSON.stringify(next)?restoreText(' (ændres)',' (changes)'):restoreText(' (uændret)',' (unchanged)')));
  overview.push(restoreText('Serviceposter','Service records')+': '+serviceCount(maintenanceBook)+' → '+serviceCount(nextMaintenance)+(JSON.stringify(maintenanceBook)!==JSON.stringify(nextMaintenance)?restoreText(' (ændres)',' (changes)'):restoreText(' (uændret)',' (unchanged)')));
  const description=action+(mode==='replace'?restoreText('\nBemærk: Oplysninger, der ikke findes i filen, kan blive fjernet.','\nRecords absent from the file may be removed.'):'')+'\n'+restoreText(`${c.added} nye · ${c.updated} ændres · ${c.removed} fjernes · ${c.conflicts.length} konflikter`,`${c.added} new · ${c.updated} changed · ${c.removed} removed · ${c.conflicts.length} conflicts`)+
   '\n\n'+restoreText('Før → efter (antal poster):','Before → after (record counts):')+'\n'+overview.join('\n')+(c.conflicts.length?'\n\n'+restoreText('Forskelle:','Differences:')+'\n'+c.conflicts.slice(0,12).join('\n')+(c.conflicts.length>12?'\n… '+(c.conflicts.length-12)+' '+restoreText('flere','more'):''):'');
  if(!c.added&&!c.updated&&!c.removed&&!settingsChanged){result.textContent='Ingen nye registreringer. '+c.conflicts.length+' konflikter; eksisterende data er bevaret.'+(c.conflicts.length?'\n'+c.conflicts.slice(0,12).join('\n'):'');return c.conflicts.length===0;}
  if(!confirm(description+(mode!=='merge'?'\n\nDer klargøres først en sikkerhedskopi af dine nuværende data. Kontrollér downloadmappen.':'')+'\n\nFortsæt?')){result.textContent=restoreText('Gendannelse annulleret.','Restore cancelled.');return;}
  if(mode!=='merge')await exportBackup(GraceVessel.filename+'-Companion-foer-import');
  GracePorts.applyChanges(nextPorts);entries=ledger.entries;crewNames=nextCrew;standaloneNotes=nextNotes;refuels=nextRefuels;boatSpecs=nextSpecs;hiddenRecentDestinations=nextHidden;maintenanceBook=nextMaintenance;maintenancePlan=nextPlan;rememberPlaces(entries,refuels);
  const saved=await persist(true,true,true);renderAll();retryQuickWeather();scheduleArchiveForecasts();
  result.textContent=c.added+' nye registreringer, '+c.updated+' ændret, '+c.removed+' fjernet. '+(mode==='merge'?c.conflicts.length+' konflikter bevaret lokalt.':'Filens version anvendt ved konflikter.')+(saved?'':' Gem en sikkerhedskopi nu.');toast(result.textContent,!saved);return saved;
 }catch(e){result.textContent='Sikkerhedskopien kunne ikke indlæses: '+(e.message||'filen kunne ikke læses.');toast('Sikkerhedskopien kunne ikke indlæses. Kontrollér oplysningerne.',true);}
 finally{$('import-input').value='';}
}
$('mobile-sailing-nav').addEventListener('click',()=>navigate('sailing',{fromMenu:true}));
document.querySelectorAll('nav [data-view]').forEach(button=>button.addEventListener('click',()=>{
 
 const preview=appShell.classList.contains('is-sidebar-collapsed')&&!sidebarMobile.matches;
 if(navigate(button.dataset.view,{fromMenu:true})!==false&&preview)previewCollapsedSidebar();
}));
for(const link of document.querySelectorAll('[data-guide-view]'))link.addEventListener('click',event=>{
 event.preventDefault();
 navigate(link.dataset.guideView,{after:()=>{
  const target=$(link.hash.slice(1));
  if(!target||target.closest('[hidden]'))return;
  const heading=target.querySelector('h1,h2')??target;
  heading.tabIndex=-1;heading.focus({preventScroll:true});target.scrollIntoView({block:'start'});
 }});
});
$('quick-wind-btn').addEventListener('click',()=>openQuickWind());$('analysis-add-wind').addEventListener('click',()=>openQuickWind(selectedAnalysisTrip()));
$('quick-trip-btn').addEventListener('click',()=>openQuickTrip());$('quick-trip-expand').addEventListener('click',()=>{quickExpanded=!quickExpanded;form.dataset.quickExpanded=String(quickExpanded);const grid=form.querySelector('.route-entry-grid'),arrival=grid.querySelector('.route-arrival');if(quickExpanded)grid.insertBefore(arrival,grid.querySelector('.route-destination'));else grid.prepend(arrival);$('quick-trip-expand').textContent=quickExpanded?'Vis færre felter':'Vis alle felter';});
$('analysis-btn').addEventListener('click',()=>showAnalysis({id:firstLogTripId}));$('analysis-back').addEventListener('click',()=>navigate('log'));
$('analysis-trip-options').addEventListener('click',event=>{
 const option=event.target.closest('button[data-id]');if(!option)return;
 analysisId=option.dataset.id;$('analysis-trip').open=false;$('analysis-trip-search').value='';renderWeatherAnalysis();$('analysis-trip-current').focus();
});
$('analysis-trip-search').addEventListener('input',()=>renderAnalysisTripPicker(entries,selectedAnalysisTrip()));
$('analysis-trip').addEventListener('toggle',()=>{
 if($('analysis-trip').open){$('analysis-trip-search').focus();}
 else if($('analysis-trip-search').value){$('analysis-trip-search').value='';renderAnalysisTripPicker(entries,selectedAnalysisTrip());}
});
$('analysis-trip').addEventListener('keydown',event=>{
 if(event.key==='Escape'){$('analysis-trip').open=false;$('analysis-trip-current').focus();}
});
document.addEventListener('click',event=>{
 if($('analysis-trip').open&&!$('analysis-trip').contains(event.target))$('analysis-trip').open=false;
});
$('weather-update').addEventListener('click',()=>fetchMissingWeather());
$('analysis-edit').addEventListener('click',()=>{const e=selectedAnalysisTrip();if(e)openForm(e,'',true);});
$('analysis-edit-trip').addEventListener('click',()=>{const e=selectedAnalysisTrip();if(e)openForm(e);});
$('add-btn').addEventListener('click',()=>openForm());$('empty-add').addEventListener('click',()=>openForm());
$('close-form').addEventListener('click',cancelForm);$('cancel-form').addEventListener('click',cancelForm);
$('trip-dialog').addEventListener('cancel',e=>{e.preventDefault();cancelForm();});
form.addEventListener('submit',saveTrip);form.addEventListener('input',e=>{if(!['fuel-start-full','auto-fuel-start'].includes(e?.target?.id))updateCalc();});
$('crew').addEventListener('input',syncCrewCheckboxes);
$('quick-add').addEventListener('click',addQuickName);
$('quick-name').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();addQuickName();}});
for(const [id,value] of compassOptions)$(id).addEventListener('click',()=>{$('windDirection').value=value;syncVisualPickers();});
for(const [id,value] of seaOptions)$(id).addEventListener('click',()=>{$('sea').value=value;$('auto-sea').checked=false;renderWaves();syncVisualPickers();});
$('auto-sea').addEventListener('change',()=>{Object.values(dmiStates).forEach(state=>scheduleWave(state));renderWaves();});
$('wave-fetch').addEventListener('click',()=>Promise.all(Object.values(dmiStates).map(fetchWave)));
$('auto-pressure').addEventListener('change',updatePressureCopy);
$('pressureArrival').addEventListener('input',()=>{$('auto-pressure').checked=false;updatePressureCopy();});
$('auto-underway').addEventListener('change',()=>{if(!$('auto-underway').checked)syncUnderwayParts();updateCalc();});
$('underway-hours').addEventListener('input',editUnderwayParts);$('underway-minutes').addEventListener('input',editUnderwayParts);
$('auto-fuel').addEventListener('change',()=>{fuelUsedExact=null;updateFuelCalc();});
$('depart').addEventListener('input',()=>{syncDefaultRate();updateMeterCarry();updateFuelCarry();updateCalc();});
$('meterStart').addEventListener('input',()=>{meterStartCarried=false;updateMeterCarry();updateCalc();});
$('meter-previous').addEventListener('click',()=>{meterStartCarried=true;updateMeterCarry();updateCalc();});
$('auto-meter-start').addEventListener('change',()=>{meterStartCarried=$('auto-meter-start').checked;updateMeterCarry();updateCalc();});
$('meter-last-known').addEventListener('click',()=>{const {known}=meterContext();if(known&&confirm('Den foregående tur mangler en brugbar slutværdi. Er '+unit(known.meterEnd,'t',4)+' stadig korrekt? Værdien registreres som en manuel startværdi.')){meterStartCarried=false;$('meterStart').value=String(known.meterEnd);updateMeterCarry();updateCalc();}});
$('fuelStart').addEventListener('input',()=>{fuelStartBeforeCheckpoint=null;$('fuel-start-full').checked=false;fuelStartExact=null;fuelStartCarried=false;updateFuelCarry();});
$('fuelStart').addEventListener('blur',()=>{if(!fuelStartCarried){const n=formNumber('fuelStart');if(n!==null)setFuelStart(Math.round(n*10)/10);updateFuelCalc();}});
$('fuel-previous').addEventListener('click',()=>{fuelStartBeforeCheckpoint=null;$('fuel-start-full').checked=false;fuelStartCarried=true;updateFuelCarry();updateFuelCalc();});
$('auto-fuel-start').addEventListener('change',()=>{fuelStartCarried=$('auto-fuel-start').checked;if(fuelStartCarried){fuelStartBeforeCheckpoint=null;$('fuel-start-full').checked=false;}updateFuelCarry();updateFuelCalc();});
$('fuel-last-known').addEventListener('click',()=>{const c=fuelContext();if(c.lastKnown&&confirm('Dette er den seneste kendte restmængde, men forbruget siden da kan ikke afstemmes. Er '+unit(c.lastKnown.fuelRemaining,'l',1)+' stadig det aktuelle tankniveau? Værdien registreres manuelt.')){fuelStartBeforeCheckpoint=null;$('fuel-start-full').checked=false;fuelStartCarried=false;setFuelStart(c.lastKnown.fuelRemaining);updateFuelCarry();updateFuelCalc();}});
function markFullStart(){
 if(beforeDepartureRefuel()){$('fuel-start-full').checked=false;updateFuelCalc();return;}
 const cap=formNumber('fuelCapacity');
 if(cap!==null&&cap>0){
   if(!fuelStartBeforeCheckpoint)fuelStartBeforeCheckpoint={carried:fuelStartCarried,value:formNumber('fuelStart')};
   $('fuel-start-full').checked=true;fuelStartCarried=false;setFuelStart(cap);updateFuelCarry();updateFuelCalc();
 }else{$('fuel-start-full').checked=false;setError('Indtast tankkapacitet først.');}
}

$('fuel-start-full').addEventListener('change',()=>{if($('fuel-start-full').checked)markFullStart();else{clearFullStart();updateFuelCalc();}});
$('fuel-end-full').addEventListener('change',updateFuelCalc);
$('fuel-fill-timing').addEventListener('change',updateFuelCalc);
$('fuelUsed').addEventListener('input',()=>{fuelUsedExact=null;});$('fuelUsed').addEventListener('blur',()=>{if(!$('auto-fuel').checked&&formNumber('fuelUsed')!==null){$('fuelUsed').value=formNumber('fuelUsed').toFixed(1);updateFuelCalc();}});
$('roster-form').addEventListener('submit',async e=>{
 e.preventDefault();rosterError('');
 try{putName($('roster-name').value,crewEditing);const saved=await persist();resetRosterForm();renderAll();toast(saved?'Besætningslisten er gemt.':'Listen er opdateret i denne session. Gem en sikkerhedskopi.',!saved);}
 catch(err){rosterError(err.message);}
});
$('roster-add').addEventListener('click',()=>stage4OpenRoster());$('roster-cancel').addEventListener('click',resetRosterForm);$('roster-close').addEventListener('click',resetRosterForm);$('roster-editor').addEventListener('cancel',e=>{e.preventDefault();resetRosterForm();});
async function toggleNoteFollowUp(b){
 let active;
 if(b.dataset.action==='standalone-followup'){
  const n=standaloneNotes.find(x=>x.id===b.dataset.id);if(!n)return;
  active=!n.followUp;standaloneNotes=standaloneNotes.map(x=>x.id===n.id?{...x,followUp:active}:x);
  if(standaloneEditing===n.id)$('standalone-note-followup').checked=active;
 }else{
  const key=b.dataset.noteType,e=entries.find(x=>x.id===b.dataset.id);if(!['notes','maintenance'].includes(key)||!e?.[key])return;
  active=!e[key+'FollowUp'];entries=entries.map(x=>x.id===e.id?{...x,[key+'FollowUp']:active,updatedAt:new Date().toISOString()}:x);
 }
 const saved=await persist();renderNotes();toast(saved?(active?'Notatet er markeret til opfølgning.':'Opfølgning afsluttet. Notatet er bevaret.'):'Ændringen er kun gemt i denne session. Gem en sikkerhedskopi.',!saved);
}
function handleTripAction(ev){const b=ev.target.closest('button[data-action]');if(!b)return;if(['trip-followup','standalone-followup'].includes(b.dataset.action)){toggleNoteFollowUp(b);return;}if(['note-edit','note-delete'].includes(b.dataset.action)){const n=standaloneNotes.find(x=>x.id===b.dataset.id);if(n){if(b.dataset.action==='note-edit')openStandaloneNote(n);else deleteStandaloneNote(n);}return;}const e=entries.find(x=>x.id===b.dataset.id);if(!e)return;if(b.dataset.action==='quick-wind')openQuickWind(e);else if(b.dataset.action==='quick-finish')openQuickTrip(e);else if(b.dataset.action==='quick-weather')void fetchQuickTripWeather(e.id);else if(b.dataset.action==='analysis')showAnalysis(e);else if(b.dataset.action==='edit')openForm(e,'',false,b.dataset.noteField);else if(b.dataset.action==='view')showTrip(e);}
$('trip-rows').addEventListener('click',handleTripAction);$('notes-list').addEventListener('click',handleTripAction);
$('filter-note-log').checked=false;$('filter-note-tech').checked=true;$('notes-type').value='maintenance';
function filterNoteTypes(){const a=$('filter-note-log').checked,b=$('filter-note-tech').checked;$('notes-type').value=a&&b?'':a?'notes':b?'maintenance':'none';renderNotes();}
$('filter-note-log').addEventListener('change',filterNoteTypes);$('filter-note-tech').addEventListener('change',filterNoteTypes);
$('filter-note-followup').addEventListener('change',()=>{if($('filter-note-followup').checked){$('filter-note-log').checked=true;$('filter-note-tech').checked=true;}filterNoteTypes();});
$('standalone-note-add').addEventListener('click',()=>openStandaloneNote());$('standalone-note-cancel').addEventListener('click',closeStandaloneNote);$('standalone-note-close').addEventListener('click',closeStandaloneNote);$('standalone-note-panel').addEventListener('cancel',e=>{e.preventDefault();closeStandaloneNote();});$('standalone-note-form').addEventListener('submit',saveStandaloneNote);
$('notes-search').addEventListener('input',renderNotes);$('notes-type').addEventListener('change',renderNotes);$('notes-year').addEventListener('change',renderNotes);
for(const id of ['start-wind-trips-close','start-wind-trips-done'])$(id).addEventListener('click',()=>$('start-wind-trips-dialog').close());
$('close-detail').addEventListener('click',()=>$('detail-dialog').close());$('finish-detail').addEventListener('click',()=>$('detail-dialog').close());
$('edit-detail').addEventListener('click',()=>{const e=entries.find(x=>x.id===detailId);if(e)openForm(e);});
$('delete-detail').addEventListener('click',()=>deleteTrip(entries.find(x=>x.id===detailId)));
$('delete-edit-trip').addEventListener('click',()=>deleteTrip(entries.find(x=>x.id===editing)));
$('search').addEventListener('input',renderLog);$('year-filter').addEventListener('change',renderLog);$('sort-filter').addEventListener('change',()=>{updateLogSortPicker();renderLog();});
const logSortSelect=$('sort-filter'),logSortPicker=$('log-sort-picker'),logSortOptions=$('log-sort-options');
function updateLogSortPicker(){
 $('log-sort-current').textContent=logSortSelect.selectedOptions[0]?.textContent??'Sortering';
 for(const button of logSortOptions.querySelectorAll('button')){
  button.setAttribute('aria-pressed',String(button.value===logSortSelect.value));
 }
}
for(const option of logSortSelect.options){
 const parent=option.parentElement;
 if(parent.tagName==='OPTGROUP'&&parent.firstElementChild===option)logSortOptions.append(el('div','',parent.label));
 const button=el('button','button compact',option.textContent);
 button.type='button';button.value=option.value;logSortOptions.append(button);
}
function closeLogSort(restoreFocus=false){
 logSortPicker.open=false;
 if(restoreFocus)logSortPicker.querySelector('summary').focus();
}
logSortOptions.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button)return;
 logSortSelect.value=button.value;closeLogSort(true);
 logSortSelect.dispatchEvent(new Event('change'));
});
logSortPicker.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&logSortPicker.open){event.preventDefault();closeLogSort(true);}
});
document.addEventListener('pointerdown',event=>{
 if(logSortPicker.open&&!logSortPicker.contains(event.target))closeLogSort();
});
logSortSelect.hidden=true;logSortPicker.hidden=false;updateLogSortPicker();$('stats-year').addEventListener('change',renderStats);
$('season-months').addEventListener('click',event=>{
 const button=event.target.closest('button[data-month]:enabled');
 if(!button)return;
 event.currentTarget.dataset.selectedMonth=button.dataset.month;
 renderStats();
});
$('print-btn').addEventListener('click',()=>{renderPrintDetails();window.print();});
let notesOpenedForPrint=[];
let stage5OpenedForPrint=[];
let stage6OpenedForPrint=false;
window.addEventListener('beforeprint',()=>{const routine=document.querySelector('.stage6-routine-vhf');if(view==='safety'&&!routine.open){stage6OpenedForPrint=true;routine.open=true;}});
window.addEventListener('afterprint',()=>{if(stage6OpenedForPrint){document.querySelector('.stage6-routine-vhf').open=false;stage6OpenedForPrint=false;}});
window.addEventListener('beforeprint',()=>{if(view==='log')renderPrintDetails();if(view==='notes'){notesOpenedForPrint=[...document.querySelectorAll('.stage4-note-details:not([open])')];notesOpenedForPrint.forEach(detail=>detail.open=true);}if(view==='boat'||view==='trim'){stage5OpenedForPrint=[...document.querySelectorAll((view==='boat'?'#spec-list .spec-section':'#view-trim .trim-feedback,#view-trim .stage5-trim-sources').split(',').map(s=>s+':not([open])').join(','))];stage5OpenedForPrint.forEach(detail=>detail.open=true);}});
window.addEventListener('afterprint',()=>{$('print-details').replaceChildren();notesOpenedForPrint.forEach(detail=>detail.open=false);notesOpenedForPrint=[];stage5OpenedForPrint.forEach(detail=>detail.open=false);stage5OpenedForPrint=[];});
function stage6SyncStatus(){
 const panel=$('trip-sync-panel'),node=$('stage6-sync-status'),en=GracePreferences.get().language==='en';
 const source=$('trip-sync-status').textContent.trim();
 node.dataset.userText='';
 node.textContent=panel.hidden?(en?'Sync is unavailable here':'Synkronisering er ikke tilgængelig her'):source;
 document.querySelector('[data-stage6-jump="trip-sync-panel"]').disabled=panel.hidden;
}
const stage6SyncObserver=new MutationObserver(stage6SyncStatus);
stage6SyncObserver.observe($('trip-sync-status'),{childList:true,subtree:true,characterData:true});
stage6SyncObserver.observe($('trip-sync-panel'),{attributes:true,attributeFilter:['hidden']});
stage6SyncStatus();
for(const button of document.querySelectorAll('[data-stage6-jump]'))button.addEventListener('click',()=>{
 const target=$(button.dataset.stage6Jump);if(target.hidden)return;
 target.scrollIntoView({block:'start'});const heading=target.querySelector('h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
});
let restoreSelection=null,restoreFileGeneration=0,restoreBusy=false;
function renderRestoreMethod(){
 const mode=$('import-mode').value;
 $('stage6-restore-warning').hidden=mode!=='replace';
 for(const r of document.querySelectorAll('input[name=restore-option]'))r.checked=r.value===mode;
}
function restoreText(da,en){return GracePreferences.get().language==='en'?en:da;}
function renderRestoreFile(){
 const host=$('restore-file-summary'),selection=restoreSelection;
 host.replaceChildren();host.hidden=!selection;
 $('restore-choices').hidden=!selection?.modes?.length;
 for(const card of document.querySelectorAll('[data-restore-mode]'))card.hidden=!selection?.modes?.includes(card.dataset.restoreMode);
 $('restore-parts').hidden=!selection?.modes?.some(mode=>['crew','specs','project-settings'].includes(mode));
 if(!selection)return;
 host.append(el('strong','',selection.file.name));
 if(selection.pending){host.append(el('p','',restoreText('Undersøger filen …','Checking file …')));return;}
 if(selection.counts){const {trips,notes,refuels,crew,specs,plan}=selection.counts;host.append(el('p','',restoreText(`${trips} sejladser · ${notes} notater · ${refuels} optankninger`,`${trips} voyages · ${notes} notes · ${refuels} refuellings`)),el('p','small',restoreText(`${crew} besætningsnavne · ${specs} stamkortposter · ${plan} vedligeholdelsesrækker`,`${crew} crew names · ${specs} technical records · ${plan} maintenance rows`)));}
 if(selection.modes.includes('project-settings'))host.append(el('p','small',restoreText('ZIP-filen indeholder også indstillinger. Du kan gendanne dem separat under Gendan kun dele.','The ZIP also contains settings. Restore them separately under Restore only selected parts.')));
 if(selection.error)host.append(el('p','small',restoreText('Logbogen kunne ikke læses: ','Could not read the logbook: ')+selection.error));
 if(selection.settingsError)host.append(el('p','small',restoreText('Indstillinger kan ikke gendannes fra denne fil.','Settings cannot be restored from this file.')));
 if(!selection.modes.length)host.append(el('p','',restoreText('Ingen understøttede oplysninger i filen. Vælg en anden sikkerhedskopi.','No supported data in this file. Choose another backup.')));
}
async function inspectRestoreFile(file){
 if(!file||restoreBusy)return;
 const generation=++restoreFileGeneration,selection={file,pending:true,modes:[],counts:null,error:'',settingsError:''};restoreSelection=selection;
 $('import-input').value='';$('import-result').textContent='';$('import-mode').value='merge';$('restore-parts').open=false;renderRestoreMethod();renderRestoreFile();
 const zip=/\.zip$/i.test(file.name);
 if(file.size>(zip?48:35)*1024*1024){selection.error=restoreText('Filen er for stor.','File is too large.');}
 else{
  try{
   const data=JSON.parse(zip?await GraceProjectZip.read(file,'privat/logbog.json'):await file.text());
   if(data?.type!=='grace-logbook'||data.version!==1)throw Error('Ikke en Grace-logbog / Not a Grace logbook.');
   const crew=GraceLog.cleanRoster(data.crewNames??[]),specs=migrateBoatSpecs(data.boatSpecs,data.boatSpecsRevision)??[];
   // A supported partial restore remains available even if another register is damaged.
   if(crew.length)selection.modes.push('crew');if(specs.length)selection.modes.push('specs');
   const trips=GraceLog.decode(data),notes=GraceLog.cleanStandaloneNotes(data.standaloneNotes??[]),refuelling=GraceLog.cleanRefuels(data.refuels);
   GracePorts.cleanChanges(data.portChanges??[]);GraceMaintenance.clean(data.maintenanceBook);const plan=GraceChecklist.clean(data.maintenancePlan);
   selection.counts={trips:trips.length,notes:notes.length,refuels:refuelling.length,crew:crew.length,specs:specs.length,plan:plan.rows.length};
   selection.modes.unshift('merge','update','replace');
  }catch(e){selection.error=String(e.message||e);}
  if(zip)try{await readProjectSettings(file);selection.modes.push('project-settings');}catch(e){selection.settingsError=String(e.message||e);}
 }
 if(generation!==restoreFileGeneration)return;
 selection.pending=false;$('import-mode').value=selection.modes[0]||'merge';
 $('restore-parts').open=selection.modes.length>0&&!selection.modes.includes('merge');renderRestoreMethod();renderRestoreFile();
}
for(const r of document.querySelectorAll('input[name=restore-option]'))r.addEventListener('change',()=>{if(r.checked&&restoreSelection?.modes.includes(r.value)){$('import-mode').value=r.value;renderRestoreMethod();}});
$('import-mode').addEventListener('change',renderRestoreMethod);renderRestoreMethod();
$('restore-review').addEventListener('click',async()=>{
 const selection=restoreSelection,mode=$('import-mode').value;if(restoreBusy||!selection?.modes.includes(mode))return;
 restoreBusy=true;$('restore-review').disabled=$('import-btn').disabled=true;for(const r of document.querySelectorAll('input[name=restore-option]'))r.disabled=true;
 try{await importFile(selection.file);}finally{restoreBusy=false;$('restore-review').disabled=$('import-btn').disabled=false;for(const r of document.querySelectorAll('input[name=restore-option]'))r.disabled=false;}
});
new MutationObserver(()=>{
 for(const kind of ['json','zip'])stage6BackupStatus(kind);
 stage6SyncStatus();renderLocalStorageWarning();renderRestoreFile();
}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
$('backup-btn').addEventListener('click',prepareUserJsonBackup);
$('project-backup-btn').addEventListener('click',exportProjectBackup);
$('csv-btn').addEventListener('click',()=>download(GraceVessel.filename+'-Companion-sejladser-'+csvTimestamp()+'.csv','text/csv;charset=utf-8',GraceLog.csv(GraceLog.filterTrips(entries))));
$('import-btn').addEventListener('click',()=>$('import-input').click());$('import-input').addEventListener('change',ev=>inspectRestoreFile(ev.target.files[0]));
const legacyBaseSpecs=[];
const BOAT_SPECS_REVISION=4;
const specKey=r=>r.group.trim().toLocaleLowerCase('da-DK')+'|'+r.label.trim().toLocaleLowerCase('da-DK');
const specUpdates=new Map();
const specAdditions=[];
// Product rows supplement the existing relevant maintenance system, not an empty public stamkort.
const driveCoatingAdditions=[
 {group:'Skrog og vedligehold',label:'Primer til sejldrev og propel',value:'Hempel Light Primer · 45551 · grå · 0,75 L (fås i hvid og grå).\nAnvendelse: bart metal på saildrive og GORI-propel. 2-komponent epoxyprimer; første primerlag på den klargjorte, ubehandlede overflade. Efterfølges af Underwater Primer som tiecoat.',source:'Ejer · oplyst reference: BNFarver'},
 {group:'Skrog og vedligehold',label:'Bundmaling til sejldrev og propel',value:'Hempel Alu Prop NCT · 7473A · Black 19990 · 0,75 L.\nAnvendelse: Volvo Penta 130S-C saildrive og GORI 2-bladet propel. Bundmaling mod begroning. Light Primer og Underwater Primer er angivet som anbefalede forudgående produkter. Normalt 2 lag Alu Prop NCT; ekstra lag på særligt udsatte områder.',source:'Ejer · oplyst reference: Hempel'}
];
function enrichCoatingRows(rows){
 const additions=[
  {match:/underwater primer.*26030/i, text:'Hempel Underwater Primer · 26030 / 19000 Aluminiumsgrå / 0,75 L (fås kun i grå).\nAnvendelse: skrog samt mellemlag/tiecoat på saildrive og GORI-propel. På skroget ved primerreparation; på metaldele mellem Light Primer og Alu Prop NCT. Hempel anbefaler Underwater Primer oven på Light Primer før bundmaling. (hempelyacht.com)',old:/^Hempel Underwater Primer[ ·]*26030$/i},
  {match:/mille\s*nct.*12400/i,text:'Hempel Mille NCT · 7183A / Grey 12400 (SKU: 43-141-250) / 2,5 L.\nSelvpolerende. 4 L til hele undervandsskroget ved 2 lag; 3,3 L til første lag. Grace’s eksisterende type bundmaling; Grey 12400 er valgt ud fra den nuværende bundfarve.',old:/^Hempel Mille NCT[ ·]*Grey 12400$/i}
 ];
 return rows.map(row=>{
  if(row.group.toLocaleLowerCase('da-DK')!=='skrog og vedligehold')return row;
  const item=additions.find(x=>x.match.test(row.value.split('\n')[0]));
  if(!item||row.value.includes(item.text))return row;
  const value=item.old.test(row.value)?item.text:row.value+'\n'+item.text;
  return {...row,value:value.slice(0,1000)};
 });
}
function addDriveCoatings(rows){
 const maintenance=rows.filter(r=>r.group.toLocaleLowerCase('da-DK')==='skrog og vedligehold');
 const hasMille=maintenance.some(r=>/mille\s*nct.*12400/i.test(r.value));
 const hasUnderwater=maintenance.some(r=>/underwater primer.*26030/i.test(r.value));
 const ownSystem=hasMille&&hasUnderwater;
 if(!ownSystem)return rows;
 const next=rows.slice();
 // Match product/label as well as row key, so user-written records remain untouched.
 for(const [i,record] of driveCoatingAdditions.entries()){
  const product=i===0?/light primer|45551/i:/alu prop nct|7473a/i;
  if(next.some(r=>specKey(r)===specKey(record)||product.test(r.label+' '+r.value.split('\n')[0])))continue;
  if(next.length>=500)break;
  const last=next.findLastIndex(r=>r.group===record.group);
  next.splice(last<0?next.length:last+1,0,{...record});
 }
 return next;
}
const specGroupOrder=['Identitet','Dimensioner','Nøgletal','Rig og sejl','Dæk og anker','Motor og drivlinje','El','Navigation og styring','Vand og varme','Komfort og pantry','Skrog og vedligehold'];
const baseSpecs=[...legacyBaseSpecs.map(r=>specUpdates.get(specKey(r))??r),...specAdditions].sort((a,b)=>specGroupOrder.indexOf(a.group)-specGroupOrder.indexOf(b.group));
function cleanBoatSpecs(v){
 if(!Array.isArray(v))return null;
 return v.slice(0,500).filter(r=>r&&['group','label','value','source'].every(k=>typeof r[k]==='string')&&r.group.trim()&&r.label.trim()&&r.value.trim()).map(r=>({group:r.group.trim().slice(0,100),label:r.label.trim().slice(0,160),value:r.value.trim().slice(0,1000),source:r.source.trim().slice(0,400)}));
}
function migrateBoatSpecs(value,revision){
 const rows=cleanBoatSpecs(value);
 if(rows===null||Number(revision)>=BOAT_SPECS_REVISION)return rows;
 const legacy=new Map(legacyBaseSpecs.map(r=>[specKey(r),r]));
 const upgraded=rows.map(r=>{const old=legacy.get(specKey(r));return old&&['group','label','value','source'].every(k=>r[k]===old[k])?specUpdates.get(specKey(r))??r:r;});
 const existing=new Set(upgraded.map(specKey));
 for(const r of specAdditions){if(upgraded.length>=500)break;if(!existing.has(specKey(r))){upgraded.push({...r});existing.add(specKey(r));}}
 return enrichCoatingRows(addDriveCoatings(upgraded));
}
function specMoveRow(rows,index,delta){
 const row=rows[index];if(!row||![-1,1].includes(delta))return null;
 let other=index+delta;while(other>=0&&other<rows.length&&rows[other].group!==row.group)other+=delta;
 if(other<0||other>=rows.length)return null;
 const next=rows.slice();[next[index],next[other]]=[next[other],next[index]];return {rows:next,index:other};
}
function specMoveGroup(rows,group,delta){
 const groups=[...new Set(rows.map(r=>r.group))],i=groups.indexOf(group),j=i+delta;
 if(i<0||j<0||j>=groups.length||![-1,1].includes(delta))return null;
 [groups[i],groups[j]]=[groups[j],groups[i]];
 return {rows:groups.flatMap(g=>rows.filter(r=>r.group===g)),group};
}
const boatManuals=[
 {group:'Rig og sejl',title:'Seldén · rullemast type RA (595-059-E)',url:'https://support.seldenmast.com/files/1426855955/595-059-E.pdf',match:/rullemast|rullestorsejl|f176|595-059/i,prefer:/mast/i},
 {group:'Rig og sejl',title:'Seldén · Furlex 204S og 304S (597-132-E)',url:'https://support.seldenmast.com/files/597-132-E.pdf',match:/\b204\s*s\b|597-132/i,prefer:/furlex|rulle|forstag/i},
 {group:'Rig og sejl',title:'Seldén · Rodkicker, montering (595-073)',url:'https://support.seldenmast.com/files/595-073-SET.pdf',match:/rodkicker|rodvang|kicking strap/i,prefer:/rodkicker|rodvang|kicking strap/i},
 {group:'Rig og sejl',title:'Bartels · rullesystemer til Code 0',url:'https://www.bartels.eu/en/unsere-produkte/rollsysteme-fuer-code0-und-gennaker/a1-rollsysteme-fuer-code0',match:/bartels/i,prefer:/code\s*0|gennaker|rulle/i},
 {group:'Dæk og anker',title:'Lewmar · service af spil, herunder 40ST',url:'https://www.lewmar.com/mst_attachment/attachment/click/attachment_id/191/',match:/\b40\s*st\b/i,prefer:/spil|winch/i},
 {group:'Dæk og anker',title:'Quick · Genius GP2, specifikationer og manualer',url:'https://www.quickitaly.com/en/products/windlasses-and-capstans/horizontal-on-deck-windlasses/genius-gp2/',match:/\bgp\s*2\b/i,prefer:/ankerspil/i},
 {group:'Motor og drivlinje',title:'Volvo Penta · D1-20 med 130S, producentens dokumentation',url:'https://www.volvopenta.com/marine/all-marine-engines/d1-saildrive/',match:/\bd1[\s-]*20f?\b/i,prefer:/^motor\b/i},
 {group:'Motor og drivlinje',title:'Volvo Penta · manualopslag efter produkt eller serienummer',url:'https://www.volvopenta.com/support/',match:/\b130\s*s[\s-]*c\b/i,prefer:/saildrive|sejldrev|drev/i},
 {group:'Motor og drivlinje',title:'GORI · manual til tobladet foldepropel på sejldrev',url:'https://gori-propeller.com/app/uploads/sites/5/2023/04/Manual-BL2-SD-A4-1.pdf',match:/(?:gori.*(?:2[\s-]*blad|toblad|2[\s-]*blade)|(?:2[\s-]*blad|toblad|2[\s-]*blade).*gori)/i,prefer:/propel/i},
 {group:'El',title:'Mastervolt · ChargeMaster 12/35-3, manual og specifikationer',url:'https://www.mastervolt.com/products/chargemaster-12v/chargemaster-12-35-3/',match:/charge\s*master\s+(?!plus)12\s*[/-]\s*35\s*[-/]\s*3/i,prefer:/lader|chargemaster/i},
 {group:'Navigation og styring',title:'JEFA · vedligeholdelse af wirestyring',url:'https://www.jefa.com/ftp/steering/maintenance_guides/cable/Jefa_wire_steering_system_maintenance_guide.PDF',match:/jefa/i,prefer:/^styring|wire|ratstyring/i,exclude:/autopilot|rudder feedback/i},
 {group:'Navigation og styring',title:'B&G · Vulcan 7, produktdokumentation',url:'https://prod.bandg.com/en-eu/bg/type/chartplotter/vulcan-7r-no-xd/',match:/\bvulcan\s*7\b/i,prefer:/plotter|vulcan/i},
 {group:'Navigation og styring',title:'B&G · dokumentation til autopiloter',url:'https://www.bandg.com/downloads/autopilots/',match:/\b(?:ac\s*12|triton\s*pilot)\b/i,prefer:/autopilot|pilot/i},
 {group:'Navigation og styring',title:'B&G · V50 VHF, producentens produktside',url:'https://www.bandg.com/bg/type/vhf-ais/vhf-marine-radiov50/',match:/\bv\s*50\b/i,prefer:/vhf|radio/i},
 {group:'Vand og varme',title:'Xylem · Jabsco Twist ’n’ Lock, dokumentation',url:'https://www.xylem.com/da-dk/products--services/pumps-packaged-pump-systems/packaged-solutions/marine-toilets/twist-n-lock-manual-marine-toilet/',match:/jabsco|twist.{0,6}lock/i,prefer:/toilet/i}
];
function boatManualAssignments(rows){
 const byRow=new Map(),unmatched=[];
 for(const manual of boatManuals){
  const matches=rows.map((row,index)=>({row,index})).filter(({row})=>{
   const text=row.label+' '+row.value;
   return manual.match.test(text)&&!manual.exclude?.test(text);
  });
  const preferred=matches.find(({row})=>manual.prefer.test(row.label)&&row.group===manual.group)
   ??matches.find(({row})=>manual.prefer.test(row.label))
   ??matches.find(({row})=>row.group===manual.group)??matches[0];
  if(!preferred){unmatched.push(manual);continue;}
  const links=byRow.get(preferred.index)??[];
  links.push(manual);byRow.set(preferred.index,links);
 }
 return {byRow,unmatched};
}
function boatManualLink({title,url}){
 const link=el('a','',title);
 link.href=url;link.target='_blank';link.rel='noopener noreferrer';
 return link;
}
function renderUnmatchedBoatManuals(host,manuals){
 if(!manuals.length)return;
 const info=el('details','panel info-box spec-manual-library');
 info.append(el('summary','','Flere manualer og produktlinks'));
 for(const group of new Set(manuals.map(manual=>manual.group))){
  const list=el('ul','spec-manual-links');
  for(const manual of manuals.filter(manual=>manual.group===group)){
   const item=el('li');item.append(boatManualLink(manual));list.append(item);
  }
  info.append(el('h3','',group),list);
 }
 host.append(info);
}
let specEditing=null;
function specRecords(){return boatSpecs??baseSpecs;}
let stage5SpecBeforeSearch=null;
function stage5FilterSpecs(){
 const query=$('spec-search').value.trim().toLocaleLowerCase('da-DK'),sections=[...$('spec-list').querySelectorAll('.spec-section')];
 if(query&&stage5SpecBeforeSearch===null)stage5SpecBeforeSearch=new Set(sections.filter(e=>e.open).map(e=>e.dataset.specGroup));
 let count=0;
 for(const sec of sections){
  let visible=0;for(const row of sec.querySelectorAll('tr[data-spec-search]')){row.hidden=!!query&&!row.dataset.specSearch.includes(query);if(!row.hidden)visible++;}
  count+=visible;sec.hidden=!!query&&!visible;
  if(query&&visible)sec.open=true;else if(!query&&stage5SpecBeforeSearch!==null)sec.open=stage5SpecBeforeSearch.has(sec.dataset.specGroup);
 }
 if(!query)stage5SpecBeforeSearch=null;
 const result=$('spec-search-count');result.textContent=count+' oplysninger';result.dataset.en=count+' entries';
}
function renderBoatSpecs(focus=null){
 const rows=specRecords(),groups=[...new Set(rows.map(r=>r.group))],host=$('spec-list'),opened=new Set([...host.querySelectorAll('.spec-section[open]')].map(e=>e.dataset.specGroup));host.replaceChildren();
 const {byRow,unmatched}=boatManualAssignments(rows);
 $('spec-groups').replaceChildren(...groups.map(g=>{const n=el('option');n.value=g;return n;}));
 const picker=$('spec-jump-group'),placeholder=el('option','','Vælg afsnit');
 placeholder.value='';
 picker.replaceChildren(placeholder,...groups.map((group,index)=>{
  const option=el('option','',group);option.value=String(index);return option;
 }));
 picker.value='';$('spec-jump').hidden=!groups.length;
 let focusButton=null;
 async function applyMove(move,target,delta){
  if(!move)return;
  const editing=$('spec-edit').open&&specEditing!==null?rows[specEditing]:null;
  boatSpecs=move.rows;if(editing)specEditing=boatSpecs.indexOf(editing);
  await persist();renderBoatSpecs({...target,delta});
 }
 function action(label,english,disabled,fn,cls=''){
  const b=bilingualElement('button','button '+cls,label,english);b.type='button';b.disabled=disabled;
  b.addEventListener('click',()=>{$('spec-actions-dialog').close();fn();});return b;
 }
 function menu(label,buttons,isTarget,group=false){
  const b=el('button','button ghost spec-menu-trigger','⋯');b.type='button';b.setAttribute('aria-haspopup','dialog');
  b.setAttribute('aria-label',(group?'Handlinger for kategori: ':'Handlinger for: ')+label);b.title=b.getAttribute('aria-label');
  b.addEventListener('click',()=>{const dialog=$('spec-actions-dialog'),title=$('spec-actions-title');title.textContent=label;$('spec-actions-list').replaceChildren(...buttons);dialog.showModal();});
  if(isTarget)focusButton=b;return b;
 }
 function moveAction(delta,disabled,fn){return action(delta===-1?'↑ Flyt op':'↓ Flyt ned',delta===-1?'↑ Move up':'↓ Move down',disabled,fn,'spec-arrow');}
 for(const [gi,group] of groups.entries()){
  const sec=el('details','info-box spec-section'),head=el('summary','stage5-spec-heading'),groupControls=el('div','spec-reorder stage5-spec-group-actions');
  sec.dataset.specGroup=group;sec.open=opened.has(group)||focus?.group===group||(focus?.index!==undefined&&rows[focus.index]?.group===group);
  sec.tabIndex=-1;sec.setAttribute('aria-label',group);
  const title=el('span','',group);title.setAttribute('data-user-text','');head.append(title,el('span','small stage5-spec-group-count',String(rows.filter(r=>r.group===group).length)));
  groupControls.append(menu(group,[-1,1].map(delta=>moveAction(delta,gi+delta<0||gi+delta>=groups.length,()=>applyMove(specMoveGroup(rows,group,delta),{group},delta))),focus?.group===group,true));
  sec.append(head,groupControls);
  const table=el('table','summary-table spec-table'),body=el('tbody'),indices=rows.map((r,i)=>r.group===group?i:-1).filter(i=>i>=0);
  indices.forEach((i,ri)=>{const r=rows[i],tr=el('tr'),value=el('td','',r.value),actions=el('td'),controls=el('div','spec-actions');tr.dataset.specSearch=[r.group,r.label,r.value,r.source??''].join(' ').toLocaleLowerCase('da-DK');if(r.source)value.append(el('small','',r.source));
   const manuals=byRow.get(i);
   if(manuals){
    const links=el('ul','spec-manual-links');
    for(const manual of manuals){const item=el('li');item.append(boatManualLink(manual));links.append(item);}
    value.append(links);
   }
   const moves=[-1,1].map(delta=>moveAction(delta,ri+delta<0||ri+delta>=indices.length,()=>{const move=specMoveRow(rows,i,delta);if(move)applyMove(move,{index:move.index},delta);}));
   const edit=action('Redigér','Edit',false,()=>editSpec(i),'spec-edit-action');
   const del=action('Slet','Delete',false,async()=>{if(!confirm('Slet '+r.label+' fra stamkortet?'))return;
    if($('spec-edit').open&&specEditing!==null){if(specEditing===i){$('spec-edit').close();specEditing=null;}else if(specEditing>i)specEditing--;}
    boatSpecs=specRecords().filter((_,j)=>i!==j);await persist();renderBoatSpecs();},'ghost stage5-spec-delete');
   controls.append(menu(r.label,[edit,...moves,del],focus?.index===i));actions.append(controls);tr.append(el('td','',r.label),value,actions);body.append(tr);
  });
  table.append(body);sec.append(table);host.append(sec);
 }
 if(!rows.length)host.append(el('p','small','Ingen oplysninger. Tilføj en oplysning.'));
 renderUnmatchedBoatManuals(host,unmatched);
 if(!rows.length)host.querySelector('.spec-manual-library').open=true;
 stage5FilterSpecs();focusButton?.focus();
}
$('spec-search').addEventListener('input',stage5FilterSpecs);
$('spec-jump-group').addEventListener('change',()=>{
 const picker=$('spec-jump-group');
 if(picker.value==='')return;
 const section=$('spec-list').children[Number(picker.value)];
 if(!section)return;
 picker.value='';$('spec-search').value='';stage5FilterSpecs();section.open=true;
 section.focus({preventScroll:true});
 section.scrollIntoView({block:'start'});
});
function editSpec(i=null){specEditing=i;const r=specRecords()[i]??{};$('spec-title').textContent=i===null?'Tilføj oplysning':'Redigér oplysning';for(const k of ['group','label','value','source'])$('spec-'+k).value=r[k]??'';$('spec-edit').showModal();$('spec-title').focus({preventScroll:true});}
$('spec-new').addEventListener('click',()=>editSpec());
$('spec-actions-close').addEventListener('click',()=>$('spec-actions-dialog').close());
$('spec-actions-done').addEventListener('click',()=>$('spec-actions-dialog').close());
$('spec-cancel').addEventListener('click',()=>{$('spec-edit').close();});$('spec-close').addEventListener('click',()=>{$('spec-edit').close();});$('spec-edit').addEventListener('close',()=>{specEditing=null;});
$('spec-form').addEventListener('submit',async ev=>{ev.preventDefault();const record={};for(const k of ['group','label','value','source'])record[k]=$('spec-'+k).value.trim();if(!record.group||!record.label||!record.value)return;const list=specRecords().slice();if(specEditing===null)list.push(record);else list[specEditing]=record;boatSpecs=cleanBoatSpecs(list);const ok=await persist();$('spec-edit').close();renderBoatSpecs({group:record.group});toast(ok?'Stamkort gemt.':'Gem en sikkerhedskopi.',!ok);});
const isIsefjord=p=>p&&p.lat>=55.60&&p.lat<=56.03&&p.lon>=11.56&&p.lon<=12.20;
const rescueStations=[
 ['Lynæs',55.952,11.858,'27601103'],['Helsingør',56.037,12.614,'27601101'],['Bregnør',55.472,10.577,'27601102'],['Rudkøbing',54.938,10.706,'27601104'],['Juelsminde',55.714,10.017,'27601105'],['København',55.704,12.603,'27601106'],['Løgstør',56.970,9.247,'27601107'],['Struer',56.495,8.603,'27601108'],['Vordingborg',55.005,11.910,'27601109'],['Køge',55.455,12.194,'27601110'],['Assens-Lillebælt',55.270,9.888,'27601111'],['Faaborg',55.093,10.239,'27601113'],['Faxe Ladeplads',55.216,12.172,'27601114']
];
// The same in-memory location session serves harbour lookup and emergency templates.
// Starting a trip never requests location permission in the background.
const deviceGps={fix:null,watchId:null,pending:false,attempted:false,waiters:new Set(),error:null,refreshPending:false,refreshGeneration:0,refreshTimer:null};
const GPS_FRESH_MS=120000;
function freshDevicePosition(maxAge=60000){
 const fix=deviceGps.fix;return fix&&Date.now()-fix.timestamp<=maxAge?fix:null;
}
function gpsError(code,message){return {code,message};}
function settlePositionWaiters(fix,err){
 for(const w of [...deviceGps.waiters]){
  deviceGps.waiters.delete(w);clearTimeout(w.timer);
  if(fix)w.ok(fix);else w.fail(err);
 }
}
function acceptDevicePosition(g){
 const c=g?.coords,lat=c?.latitude,lon=c?.longitude;
 if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180){
  rejectDevicePosition(gpsError(2,'Positionen var ugyldig.'));return;
 }
 const timestamp=Number.isFinite(g.timestamp)&&g.timestamp>0?Math.min(Date.now(),g.timestamp):Date.now();
 deviceGps.fix={coords:{latitude:lat,longitude:lon,accuracy:Number.isFinite(c.accuracy)&&c.accuracy>=0?c.accuracy:null},timestamp};
 deviceGps.pending=false;deviceGps.error=null;
 if(!freshDevicePosition(GPS_FRESH_MS)){
  settlePositionWaiters(null,gpsError(2,'Positionen er for gammel.'));return;
 }
 settlePositionWaiters(deviceGps.fix,null);
 if(view==='safety'&&!manualSafetyFix)renderSafetyPosition(deviceGps.fix,false);
}
function cancelDeviceRefresh(){
 deviceGps.refreshGeneration++;deviceGps.refreshPending=false;clearTimeout(deviceGps.refreshTimer);deviceGps.refreshTimer=null;
}
function rejectDevicePosition(err){
 deviceGps.pending=false;deviceGps.error=err??gpsError(2,'Positionen er ikke tilgængelig.');
 if(deviceGps.error.code===1){
  cancelDeviceRefresh();
  if(deviceGps.watchId!==null){try{navigator.geolocation?.clearWatch?.(deviceGps.watchId);}catch{}deviceGps.watchId=null;}
  deviceGps.fix=null;
 }
 settlePositionWaiters(null,deviceGps.error);
 if(view==='safety'&&!manualSafetyFix&&!freshDevicePosition(GPS_FRESH_MS))clearSafetyPosition(safetyPositionError(deviceGps.error));
}
function requestSharedPosition(ok,fail,explicit=false,maxAge=60000,forceFresh=false){
 const cached=forceFresh?null:freshDevicePosition(maxAge);
 if(cached){ok(cached);return;}
 const geo=navigator.geolocation;
 if(!geo||typeof geo.getCurrentPosition!=='function'){fail(gpsError(2,'Enhedens position er ikke tilgængelig.'));return;}
 // A refused or expired one-time request is not repeated automatically.
 if(!explicit&&!deviceGps.pending&&deviceGps.watchId===null){fail(deviceGps.error??gpsError(2,'Tryk \'Opdatér position\' for et nyt opslag.'));return;}
 const waiter={ok,fail,timer:null};deviceGps.waiters.add(waiter);
 waiter.timer=setTimeout(()=>{if(deviceGps.waiters.delete(waiter)){const err=gpsError(3,'Der kom ikke en aktuel position inden for 12 sekunder.');if(!deviceGps.waiters.size){deviceGps.pending=false;deviceGps.error=err;}fail(err);}},12500);
 if(deviceGps.pending||forceFresh&&deviceGps.refreshPending)return;
 const options={enableHighAccuracy:true,maximumAge:0,timeout:12000};
 if(deviceGps.watchId!==null){
  if(forceFresh&&!deviceGps.error){
   // A live watch continues supplying coordinates. Request a fresh fix now,
   // rather than waiting for the next watch event or returning a cached fix.
   const generation=++deviceGps.refreshGeneration;deviceGps.refreshPending=true;deviceGps.pending=true;
   const finish=()=>{if(generation!==deviceGps.refreshGeneration||!deviceGps.refreshPending)return false;clearTimeout(deviceGps.refreshTimer);deviceGps.refreshTimer=null;deviceGps.refreshPending=false;return true;};
   const failed=err=>{if(finish()&&(err?.code===1||deviceGps.waiters.size))rejectDevicePosition(err);};
   deviceGps.refreshTimer=setTimeout(()=>failed(gpsError(3,'Der kom ikke en aktuel position i tide.')),12500);
   try{geo.getCurrentPosition(g=>{
    if(!finish())return;
    if(deviceGps.fix&&Number.isFinite(g.timestamp)&&g.timestamp<deviceGps.fix.timestamp&&freshDevicePosition(GPS_FRESH_MS)){
     deviceGps.pending=false;settlePositionWaiters(deviceGps.fix,null);return;
    }
    acceptDevicePosition(g);
   },failed,options);}catch{failed(gpsError(2,'Browseren kunne ikke starte positionsopslaget.'));}
   return;
  }
  if(!(explicit||forceFresh)||!deviceGps.error||deviceGps.error.code===1)return;
  try{geo.clearWatch?.(deviceGps.watchId);}catch{}deviceGps.watchId=null;
 }
 deviceGps.pending=true;deviceGps.attempted=true;deviceGps.error=null;
 try{
  if(deviceGps.watchId===null&&typeof geo.watchPosition==='function'){
   const watchId=geo.watchPosition(acceptDevicePosition,rejectDevicePosition,options);
   if(deviceGps.error?.code===1){try{geo.clearWatch?.(watchId);}catch{}}
   else deviceGps.watchId=watchId;
  }else geo.getCurrentPosition(acceptDevicePosition,rejectDevicePosition,options);
 }catch(e){rejectDevicePosition(gpsError(2,'Browseren kunne ikke starte positionsopslaget.'));}
}
if(typeof window.addEventListener==='function')window.addEventListener('pagehide',()=>{
 if(deviceGps.watchId!==null){try{navigator.geolocation?.clearWatch?.(deviceGps.watchId);}catch{}deviceGps.watchId=null;}
 cancelDeviceRefresh();deviceGps.pending=false;deviceGps.fix=null;
});
let safetyGpsGeneration=0,safetyExpireTimer=null,manualSafetyFix=null;
const blankSafetyPosition='___ grader ___ komma ___ minutter nordlig bredde\n___ grader ___ komma ___ minutter østlig længde.';
function safetyPositionError(err){
 return err?.code===1?'Adgang til position er ikke givet. Tillad placering i browseren, tryk \'Opdatér position\', eller indtast koordinater fra bådens GPS.'
 :err?.code===3?'Der kom ikke en position i tide. Prøv \'Opdatér position\', eller indtast koordinater fra bådens GPS.'
 :'Aktuel GPS-position kunne ikke hentes. Kontrollér enhedens placeringstjenester, eller indtast koordinater fra bådens GPS.';
}
// Weather and waypoint dialogs cannot use the manual emergency-position fields.
function gpsPositionRetryError(err,label){
 const action='Tryk »'+label+'« for at prøve igen.';
 return err?.code===1?'Adgang til position er ikke givet. Tillad placering i browseren. '+action
 :err?.code===3?'Der kom ikke en position i tide. '+action
 :'Aktuel GPS-position kunne ikke hentes. Kontrollér enhedens placeringstjenester. '+action;
}
function safetyCrewStatus(list,when=nowLocal()){
 const active=list.filter(e=>e.quickActive===true&&!e.arrive&&GraceLog.localDateValid(e.depart)&&e.depart<=when);
 if(active.length!==1)return {count:null,reason:active.length>1?'multiple':'none'};
 const count=new Set(crewTokens(active[0].crew||'').map(GraceLog.nameKey)).size;
 return {count:count||null,reason:count?'active':'missing'};
}
function renderSafetyCrew(){
 const {count,reason}=safetyCrewStatus(entries);
 const phrase=count===null?'Vi er ___ personer ombord':'Vi er '+count+' '+(count===1?'person':'personer')+' ombord';
 for(const id of ['safety-persons-mayday','safety-persons-panpan'])$(id).textContent=phrase;
 const note=$('safety-crew-note');
 note.textContent=reason==='active'?'Antallet i nødskabelonerne er hentet fra den igangværende turs besætning. Kontrollér før brug.':reason==='multiple'?'Flere igangværende sejladser – kontrollér og oplys selv antal personer.':reason==='missing'?'Ingen besætning registreret på den igangværende tur – oplys selv antal personer.':'';
 note.hidden=!note.textContent;
}
function setSafetyTemplates(value){
 for(const id of ['safety-pos-mayday','safety-pos-panpan'])$(id).textContent=value;
}
// Zoom keeps the currently displayed fix centred and never starts a new GPS lookup.
const safetyMapWidths=[256,128,64,32,16,8,4];
let safetyMapZoom=2,safetyMapFix=null;
function hideSafetyMapCanvas(){
 const canvas=$('safety-map');canvas.hidden=true;canvas.removeAttribute('data-position');canvas.removeAttribute('data-map-width');
 $('safety-map-toolbar').hidden=true;$('safety-map-zoom-in').disabled=true;$('safety-map-zoom-out').disabled=true;
 safetyMapFix=null;
}
function changeSafetyMapZoom(delta){
 if(!safetyMapFix||$('safety-map').hidden)return;
 const next=Math.max(0,Math.min(safetyMapWidths.length-1,safetyMapZoom+delta));
 if(next===safetyMapZoom)return;
 safetyMapZoom=next;
 const {p,accuracy,manual,good}=safetyMapFix;drawSafetyMap(p,accuracy,manual,good);
}
function clearSafetyMap(){
 const canvas=$('safety-map'),link=$('safety-map-link');
 hideSafetyMapCanvas();link.hidden=true;link.removeAttribute('href');
 $('safety-map-status').textContent='Kortet vises, når en aktuel position er tilgængelig.';
}
function drawSafetyMap(p,accuracy,manual,good){
 const canvas=$('safety-map'),link=$('safety-map-link'),status=$('safety-map-status');
 const valid=Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180;
 if(!valid){clearSafetyMap();return;}
 // No network requests: use the same embedded Natural Earth coastline as the harbour registry.
 link.href='https://www.openstreetmap.org/?mlat='+p.lat.toFixed(6)+'&mlon='+p.lon.toFixed(6)+'#map=14/'+p.lat.toFixed(6)+'/'+p.lon.toFixed(6);link.hidden=false;
 const inside=p.lat>=53.2&&p.lat<=58.2&&p.lon>=7&&p.lon<=16.8;
 if(!inside){hideSafetyMapCanvas();status.textContent='Positionen er uden for det indbyggede Danmarkskort. Åbn det detaljerede kort, hvis der er internet.';return;}
 if(typeof canvas.getContext!=='function'){hideSafetyMapCanvas();status.textContent='Det indbyggede kort kan ikke vises i denne browser.';return;}
 const c=canvas.getContext('2d');if(!c){hideSafetyMapCanvas();status.textContent='Det indbyggede kort kan ikke vises i denne browser.';return;}
 safetyMapFix={p:{lat:p.lat,lon:p.lon},accuracy,manual,good};
 const kmsWide=safetyMapWidths[safetyMapZoom];
 canvas.hidden=false;canvas.setAttribute('data-position',p.lat.toFixed(6)+','+p.lon.toFixed(6));canvas.setAttribute('data-map-width',String(kmsWide));
 $('safety-map-toolbar').hidden=false;$('safety-map-scale').textContent='Kortbredde '+kmsWide+' km';
 $('safety-map-zoom-out').disabled=safetyMapZoom===0;$('safety-map-zoom-in').disabled=safetyMapZoom===safetyMapWidths.length-1;
 const palette=getComputedStyle(document.documentElement),color=(name,fallback)=>palette.getPropertyValue('--port-map-'+name).trim()||fallback;
 const w=canvas.width,h=canvas.height,centerX=w/2,centerY=h/2,pxPerKm=w/kmsWide,latScale=111.2*pxPerKm,lonScale=latScale*Math.cos(p.lat*Math.PI/180);
 const x=v=>centerX+(v-p.lon)*lonScale,y=v=>centerY-(v-p.lat)*latScale;
 c.clearRect(0,0,w,h);c.fillStyle=color('water','#dceef2');c.fillRect(0,0,w,h);
 c.fillStyle=color('land','#f6f3e7');c.strokeStyle=color('coast','#a5b4ac');c.lineWidth=1;
 for(const poly of DenmarkLand){
  c.beginPath();for(const ring of poly){if(!ring.length)continue;c.moveTo(x(ring[0][0]),y(ring[0][1]));for(const q of ring.slice(1))c.lineTo(x(q[0]),y(q[1]));c.closePath();}c.fill('evenodd');c.stroke();
 }
 const west=Math.max(0,Math.min(w,x(6.7))),east=Math.max(0,Math.min(w,x(17.1))),north=Math.max(0,Math.min(h,y(58.4))),south=Math.max(0,Math.min(h,y(53.0)));
 const partialCoverage=west>0||east<w||north>0||south<h;
 if(partialCoverage){c.fillStyle=document.documentElement.dataset.display==='night'?'#514740':'#e2e7e9';c.fillRect(0,0,west,h);c.fillRect(east,0,w-east,h);c.fillRect(west,0,east-west,north);c.fillRect(west,south,east-west,h-south);}
 const used=[];c.font='15px system-ui';c.textAlign='left';c.textBaseline='middle';
 const ports=GracePorts.allRecords().filter(q=>!q.deleted&&Number.isFinite(q.lat)&&Number.isFinite(q.lon)).map(q=>({q,x:x(q.lon),y:y(q.lat),d:GraceDmi.km(p,q)})).filter(a=>a.x>12&&a.x<w-12&&a.y>18&&a.y<h-35).sort((a,b)=>a.d-b.d);
 for(const a of ports.slice(0,14)){
  if(Math.hypot(a.x-centerX,a.y-centerY)<34||used.some(v=>Math.abs(v.x-a.x)<35&&Math.abs(v.y-a.y)<24))continue;
  c.beginPath();c.arc(a.x,a.y,3.8,0,Math.PI*2);c.fillStyle=color('port','#477583');c.fill();used.push(a);
  if(used.length<=5){const label=String(a.q.label||'').slice(0,30),tw=c.measureText(label).width,tx=Math.max(4,Math.min(w-tw-5,a.x+8)),ty=a.y-8;
   if(Math.abs(ty-centerY)>28&&!used.slice(0,-1).some(v=>Math.abs(v.y-ty)<20&&Math.abs(v.x-tx)<tw+18)){c.fillStyle=color('label','#244b56');c.fillText(label,tx,ty);}
  }
 }
 if(!manual&&Number.isFinite(accuracy)&&accuracy>0){c.beginPath();c.arc(centerX,centerY,Math.max(3,accuracy/1000*pxPerKm),0,Math.PI*2);c.fillStyle='rgba(20,105,143,.16)';c.fill();c.strokeStyle='#16769c';c.lineWidth=1.5;c.stroke();}
 c.beginPath();c.arc(centerX,centerY,8,0,Math.PI*2);c.fillStyle=good?color('port','#006a8d'):color('selected','#b26c15');c.fill();c.strokeStyle=color('outline','white');c.lineWidth=3;c.stroke();
 c.fillStyle=color('label','#173c4b');c.font='bold 15px system-ui';c.fillText('N ↑',12,18);c.textAlign='center';c.fillStyle=color('callout','#fff');c.fillRect(centerX-60,centerY+13,120,23);c.fillStyle=color('callout-text','#124253');c.fillText(manual?(GracePreferences.get().language==='en'?'Manual position':'Manuel position'):(GracePreferences.get().language==='en'?'GPS position':'GPS-position'),centerX,centerY+24);c.textAlign='left';
 const km=[50,20,10,5,2,1,.5].find(v=>v<=kmsWide*.2)??.5,bar=km*pxPerKm;c.fillStyle=color('callout','#fff');c.fillRect(8,h-32,bar+18,25);c.strokeStyle=color('callout-text','#244b56');c.lineWidth=2;c.beginPath();c.moveTo(16,h-13);c.lineTo(16+bar,h-13);c.stroke();c.font='12px system-ui';c.fillStyle=color('callout-text','#244b56');c.fillText(String(km).replace('.',',')+' km',16,h-23);
 status.textContent=(manual?'Viser manuelt indtastet position.':good?'Viser den aktuelle GPS-position.':'GPS-positionen er usikker – kontrollér bådens GPS.')+(partialCoverage?' Grå områder er uden kortdata.':'');
}
new MutationObserver(()=>{if(safetyMapFix&&!$('safety-map').hidden){const {p,accuracy,manual,good}=safetyMapFix;drawSafetyMap(p,accuracy,manual,good);}}).observe(document.documentElement,{attributes:true,attributeFilter:['data-display','lang']});
function clearSafetyPosition(message){
 clearTimeout(safetyExpireTimer);safetyExpireTimer=null;setSafetyTemplates(blankSafetyPosition);
 $('safety-gps-value').hidden=true;$('safety-gps-value').textContent='';
 $('safety-gps-status').textContent=message;clearSafetyMap();
 $('safety-dsrs').textContent='Ingen aktuel position. Se DSRS’ stationsliste.';
}
function renderSafetyPosition(g,manual=false){
 const p={lat:g.coords.latitude,lon:g.coords.longitude};
 if(!Number.isFinite(p.lat)||!Number.isFinite(p.lon))return;
 if(Date.now()-g.timestamp>GPS_FRESH_MS){clearSafetyPosition('Positionen er mere end 2 minutter gammel. Opdatér, eller indtast en aktuel position.');return;}
 const spoken=(n,axis)=>{const d=toDmm(n);return d.deg+' grader '+d.min+' komma '+d.frac+' minutter '+(axis==='lat'?(n>=0?'nordlig bredde':'sydlig bredde'):(n>=0?'østlig længde':'vestlig længde'));};
 const value=spoken(p.lat,'lat')+'\n'+spoken(p.lon,'lon')+'.',accuracy=g.coords.accuracy;
 const display=$('safety-gps-value');display.textContent=portCoordinatesText(p);display.hidden=false;
 const good=manual||Number.isFinite(accuracy)&&accuracy<=1000;
 drawSafetyMap(p,accuracy,manual,good);
 setSafetyTemplates(good?value:blankSafetyPosition);
 const date=new Date(g.timestamp),sameDay=GraceLog.danishLocalTime(g.timestamp).slice(0,10)===GraceLog.danishLocalTime(Date.now()).slice(0,10),time=sameDay?new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',hour:'2-digit',minute:'2-digit'}).format(date):GraceDmi.localTime(date.toISOString());
 $('safety-gps-status').textContent=(manual?'Manuelt indtastet':'GPS-position')+' · kl. '+time+(manual?'':' · nøjagtighed '+(Number.isFinite(accuracy)?'ca. '+fmt(accuracy,0)+' m':'ukendt'))+(good?'':'. Positionen er for upræcis til automatisk indsættelse i nødkaldet – kontrollér bådens GPS.');
 if(good){
  const closest=rescueStations.map(([name,lat,lon,tel])=>({name,tel,d:GraceDmi.km(p,{lat,lon})})).sort((a,b)=>a.d-b.d)[0],host=$('safety-dsrs'),a=el('a','safety-dsrs-phone',closest.tel.replace(/(..)(..)(..)(..)/,'$1 $2 $3 $4'));
  a.href='tel:+45'+closest.tel;host.replaceChildren(el('span','safety-dsrs-name','Nærmeste station i luftlinje (ca.): DSRS '+closest.name+' · '+fmt(closest.d/1.852,1)+' sm'),a,el('p','small','Se aktuel bemanding og dækningsområde på DSRS’ stationsliste. Ved sejlads i Isefjord/Roskilde Fjord dækker DSRS Lynæs området.'));
 }else $('safety-dsrs').textContent='Positionen er for upræcis til at foreslå en station. Se DSRS’ stationsliste.';
 clearTimeout(safetyExpireTimer);safetyExpireTimer=setTimeout(()=>{if(view==='safety'){manualSafetyFix=null;clearSafetyPosition('Positionen er mere end 2 minutter gammel. Opdatér, eller indtast en aktuel position.');}},Math.max(1,GPS_FRESH_MS-(Date.now()-g.timestamp)+1));
}
function locateSafety(explicit=false){
 const gen=++safetyGpsGeneration;
 // Opening Nødkommunikation requests the same fresh fix as the refresh button.
 manualSafetyFix=null;
 const start=allowed=>{
 if(gen!==safetyGpsGeneration||view!=='safety'&&!explicit)return;
 if(!allowed){$('safety-locate').disabled=false;clearSafetyPosition(deviceGps.error?safetyPositionError(deviceGps.error):'Tryk \'Opdatér position\' for at hente aktuel GPS-position, eller indtast koordinater manuelt.');return;}
 clearSafetyPosition('Henter aktuel position…');
 $('safety-locate').disabled=true;
 requestSharedPosition(g=>{
  if(gen!==safetyGpsGeneration)return;
  $('safety-locate').disabled=false;if(view==='safety'||explicit)renderSafetyPosition(g,false);
 },err=>{
  if(gen!==safetyGpsGeneration)return;
  $('safety-locate').disabled=false;clearSafetyPosition(safetyPositionError(err));
 },explicit||deviceGps.watchId===null&&!deviceGps.pending,GPS_FRESH_MS,true);
 };
 if(explicit||!deviceGps.attempted||deviceGps.pending||deviceGps.watchId!==null){start(true);return;}
 // Browser permission is controlled by the user. Revisit without repeated permission prompts.
 if(typeof navigator.permissions?.query==='function'){
  try{navigator.permissions.query({name:'geolocation'}).then(p=>start(p.state==='granted'),()=>start(deviceGps.error?.code!==1));}catch{start(deviceGps.error?.code!==1);}
 }else start(deviceGps.error?.code!==1);
}
function parseSafetyCoordinate(input,axis){
 let value=String(input??'').trim().toUpperCase().replace(/,/g,'.').replace(/[′’']/g,'').trim();
 const direction=value.match(/([NSØEVW])$/)?.[1];
 if(direction){if(!((axis==='lat'?'NS':'ØEVW').includes(direction)))return null;value=value.slice(0,-1).trim();}
 const parts=value.replace(/°/g,' ').trim().split(/\s+/);
 if(parts.length<1||parts.length>2||parts.some(x=>!/^[-+]?\d+(?:\.\d+)?$/.test(x)))return null;
 let n=Number(parts[0]);
 if(parts.length===2){const minutes=Number(parts[1]);if(!Number.isInteger(n)||minutes<0||minutes>=60)return null;n=(n<0||parts[0].startsWith('-')?-1:1)*(Math.abs(n)+minutes/60);}
 if(direction){if(n<0)return null;n*=('SVW'.includes(direction)?-1:1);}
 return Number.isFinite(n)&&Math.abs(n)<=(axis==='lat'?90:180)?n:null;
}
$('safety-locate').addEventListener('click',()=>locateSafety(true));
$('safety-map-zoom-in').addEventListener('click',()=>changeSafetyMapZoom(1));
$('safety-map-zoom-out').addEventListener('click',()=>changeSafetyMapZoom(-1));
$('safety-manual-use').addEventListener('click',()=>{
 const lat=parseSafetyCoordinate($('safety-manual-lat').value,'lat'),lon=parseSafetyCoordinate($('safety-manual-lon').value,'lon'),error=$('safety-manual-error');
 error.hidden=lat!==null&&lon!==null;
 error.textContent=error.hidden?'':'Kontrollér koordinaterne: fx 55° 43,492′ N  11° 45,573′ Ø.';
 if(!error.hidden)return;
 ++safetyGpsGeneration;$('safety-locate').disabled=false;
 manualSafetyFix={coords:{latitude:lat,longitude:lon,accuracy:null},timestamp:Date.now()};renderSafetyPosition(manualSafetyFix,true);
});
function bboxAround(pos,km){const lat=km/111.2,lon=km/(111.2*Math.max(.1,Math.cos(pos.lat*Math.PI/180)));return [pos.lon-lon,pos.lat-lat,pos.lon+lon,pos.lat+lat].join(',');}
async function extraFeatures(api,collection,params,signal){
 const r=await fetch('https://opendataapi.dmi.dk/v2/'+api+'/collections/'+collection+'/items?'+new URLSearchParams(params),{signal,credentials:'omit',cache:'no-store'});
 if(!r.ok)throw Error('DMI '+r.status);const j=await r.json();if(!Array.isArray(j.features))throw Error('Ugyldige DMI-data');return {features:j.features,more:j.links?.some(x=>x.rel==='next')??false};
}
let startSafetyGen=0,startSafetyKey='',startSafetyAt=0,startLightningStatus='unknown';
function scheduleStartSafety(pos,port,force){
 const host=$('start-safety'),light=$('start-lightning'),alert=$('start-observed-lightning-alert');host.hidden=true;
 $('start-bredetved').hidden=!isIsefjord(pos);
 $('start-marine-check').textContent=isIsefjord(pos)?'Kontrollér aktuelle varsler, farvandsudsigten og eventuelle skydeøvelser for den planlagte rute via nedenstående kilder. FCOO og Bredetved dækker også Isefjord.':'Kontrollér aktuelle varsler, farvandsudsigten og eventuelle skydeøvelser for den planlagte rute via nedenstående kilder.';
 const key=pos?pos.lat+','+pos.lon:'';if(!force&&key===startSafetyKey&&Date.now()-startSafetyAt<180000)return;startSafetyKey=key;startSafetyAt=Date.now();const gen=++startSafetyGen;
 alert.hidden=true;alert.replaceChildren();light.className='';startLightningStatus='unknown';if(!pos){light.textContent='Vælg en kendt afgangshavn for at søge efter registrerede lyn.';renderStartWindAlert();return;}if(navigator.onLine===false){light.textContent='Ingen internetforbindelse – lynstatus ukendt.';renderStartWindAlert();return;}
 light.textContent='Henter nylige lyn i nærheden af '+port+'…';renderStartWindAlert();
 const run=async(center,label)=>{
  if(gen!==startSafetyGen)return;
  const now=Date.now(),controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  try{
   const {features,more}=await extraFeatures('lightningdata','observation',{bbox:bboxAround(center,37.04),datetime:new Date(now-1800000).toISOString()+'/'+new Date(now).toISOString(),limit:'1000'},controller.signal);
   const nearby=features.map(f=>{const c=f.geometry?.coordinates,t=Date.parse(f.properties?.observed);return Array.isArray(c)&&c.slice(0,2).every(Number.isFinite)&&t>=now-1800000&&t<=now?{d:GraceDmi.km(center,{lon:c[0],lat:c[1]}),t}:null;}).filter(r=>r&&r.d<=37.04).sort((a,b)=>a.d-b.d);
   if(gen!==startSafetyGen)return;light.className=nearby.length?'warning':'';
   const headline=nearby.length?'⚠ Lyn registreret inden for 20 sømil: nærmeste '+fmt(nearby[0].d/1.852,1)+' sømil væk ('+nearby.length+' registreringer). Seneste '+alarmAt(Math.max(...nearby.map(x=>x.t)))+'.':more?'Søgningen efter registrerede lyn er ufuldstændig.':'Ingen lyn fundet i DMI’s registreringer de seneste 30 minutter inden for 20 sømil af '+label+'.';
   startLightningStatus=nearby.length?'exceeded':more?'unknown':'clear';
   light.textContent=headline+' '+(nearby.length||more?'Opslag omkring '+label+' · DMI · Lynregistreringer'+(more?' (ufuldstændigt datasæt)':'')+'. ':'')+'Automatisk opslag. Torden kan stadig udvikle sig eller nærme sig. Se DMI’s aktuelle varsler.';
  }catch{if(gen===startSafetyGen){startLightningStatus='unknown';light.textContent='Søgningen efter registrerede lyn kunne ikke gennemføres – status ukendt. Kontrollér DMI’s varsler.';}}finally{clearTimeout(timer);if(gen===startSafetyGen)renderStartWindAlert();}
 };
 const fix=freshDevicePosition(60000),accuracy=fix?.coords.accuracy,actual=fix?{lat:fix.coords.latitude,lon:fix.coords.longitude}:null;
 if(actual&&Number.isFinite(accuracy)&&accuracy<=1000&&GraceDmi.km(actual,pos)<10)void run(actual,'din aktuelle GPS-position');
 else void run(pos,port||'den valgte afgangshavn');
}
function pressureTrendMagnitude(v){
 const n=Math.round(Math.abs(v)*10)/10;
 return n<=1.5?'Langsomt':n<=3.5?'Moderat':n<=6?'Hurtigt':'Meget hurtigt';
}
function pressureTrend(v){
 const n=Math.round(Math.abs(v)*10)/10;if(n===0)return 'Uændret lufttryk';
 const magnitude=pressureTrendMagnitude(v),amount=v>0?({'Langsomt':'Langsom','Hurtigt':'Hurtig','Meget hurtigt':'Meget hurtig'}[magnitude]??magnitude):magnitude;
 return amount+' '+(v<0?'fald':'stigning')+(v<0&&n>=1.6?' · Kan varsle et lavtryk og friskere eller kraftigere vind.':v>0?' · Kan tyde på stigende højtryk; kraftig vind er stadig mulig.':' · Vurder sammen med udsigt og varsler.');
}
const additionalAttempts=new Set(),additionalJobs=new Set();
function extraWeatherKey(e){return JSON.stringify([e.id,e.depart,e.arrive,e.from,e.arrivalHarbour,e.harbourPosition??knownPosition(e.from),e.arrivalHarbourPosition??knownPosition(e.arrivalHarbour),e.via,e.viaPosition??knownPosition(e.via),e.departureWeather?.pressure,e.arrivalWeather?.pressure]);}
async function getPressureTrend(role,pressure,signal){
 if(!pressure)return null;
 const at=Date.parse(pressure.observedAt),prior=at-10800000;
 const {features}=await extraFeatures('metObs','observation',{stationId:pressure.stationId,parameterId:'pressure_at_sea',datetime:new Date(prior).toISOString(),limit:'100'},signal);
 const m=features.map(f=>f.properties).find(m=>m?.stationId===pressure.stationId&&m.parameterId==='pressure_at_sea'&&Date.parse(m.observed)===prior&&Number.isFinite(m.value)&&m.value>=800&&m.value<=1100);
 return m?{role,type:'pressure',value:Math.round((pressure.value-m.value)*10)/10,station:pressure.stationName,at:pressure.observedAt,distance:pressure.distanceKm}:null;
}
async function getOceanReading(role,pos,date,type,signal){
 const t=GraceLog.danishUtc(date);if(!pos||t===null)return null;
 const {features}=await extraFeatures('oceanObs','observation',{bbox:bboxAround(pos,25),parameterId:type,datetime:new Date(t-3600000).toISOString()+'/'+new Date(t).toISOString(),limit:'1000'},signal);
 const rows=features.map(f=>{const m=f.properties,c=f.geometry?.coordinates;if(!m||m.parameterId!==type||!Number.isFinite(m.value)||!Array.isArray(c)||!c.slice(0,2).every(Number.isFinite)||!m.stationId||(Number.isFinite(m.qcResult)&&m.qcResult!==0))return null;const at=Date.parse(m.observed),d=GraceDmi.km(pos,{lon:c[0],lat:c[1]});return at<=t&&at>=t-3600000&&d<=25&&(type==='tw'?m.value>=-3&&m.value<=40:Math.abs(m.value)<1000)?{m,at,d}:null;}).filter(Boolean).sort((a,b)=>a.d-b.d||b.at-a.at);
 if(!rows.length)return null;const {m,d}=rows[0];let station='DMI-målestation';
 try{const x=await extraFeatures('oceanObs','station',{stationId:m.stationId,limit:'100'},signal);station=x.features.find(f=>f.properties?.stationId===m.stationId)?.properties?.name??station;}catch{}
 return {role,type,value:m.value,station:String(station).slice(0,160),at:m.observed,distance:d};
}
async function getViaWind(e,signal){
 const pos=e.viaPosition??knownPosition(e.via);if(!e.via||!pos||!e.arrive||!GraceLog.fullTripHourBounds(e.depart,e.arrive)?.count)return null;
 const observation=await GraceDmi.observe(pos,e.via,e.depart,signal);const station=observation.stationId?{id:observation.stationId,name:observation.stationName,distanceKm:observation.distanceKm}:null;
 if(!station)return null;const hist=await GraceDmi.windHistory(station,e.depart,e.arrive,signal);
 const max=GraceLog.tripHistoryPoints(hist).filter(x=>Number.isFinite(x.gust)).sort((a,b)=>b.gust-a.gust)[0];return max?{role:'via',type:'routeWind',value:max.gust,station:station.name,at:max.to,distance:station.distanceKm}:null;
}
async function fetchSupplemental(e,key,force=false){
 if(additionalJobs.has(key)||(!force&&additionalAttempts.has(key))||navigator.onLine===false)return;
 additionalAttempts.add(key);additionalJobs.add(key);
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),25000);
 try{
  const jobs=[];
  for(const [role,date,pos,weather] of [['dep',e.depart,e.harbourPosition??knownPosition(e.from),e.departureWeather],['arr',e.arrive,e.arrivalHarbourPosition??knownPosition(e.arrivalHarbour),e.arrivalWeather]]){
   if(!date)continue;if(weather?.pressure)jobs.push(getPressureTrend(role,weather.pressure,controller.signal));for(const type of ['sealev_dvr','tw'])jobs.push(getOceanReading(role,pos,date,type,controller.signal));
  }
  if(e.via)jobs.push(getViaWind(e,controller.signal));
  const results=await Promise.allSettled(jobs),items=results.filter(r=>r.status==='fulfilled'&&r.value).map(r=>r.value),live=entries.find(x=>x.id===e.id);
  if(live&&extraWeatherKey(live)===key&&items.length&&!($('trip-dialog').open&&editing===e.id)){
   const old=live.extraWeather?.key===key?live.extraWeather.items:[],merged=new Map(old.map(m=>[m.role+':'+m.type,m]));for(const m of items)merged.set(m.role+':'+m.type,m);
   entries=entries.map(x=>x.id===e.id?{...x,extraWeather:{key,items:[...merged.values()]}}:x);await persist();
  }
 }finally{clearTimeout(timeout);additionalJobs.delete(key);if(view==='analysis'&&analysisId===e.id)renderWeatherAnalysis();}
}
function buildSupplementalWeather(e){
 if(!e.arrive||GraceLog.danishUtc(e.arrive)===null||GraceLog.danishUtc(e.arrive)>Date.now())return;
 const key=extraWeatherKey(e),full=GraceLog.fullTripHourBounds(e.depart,e.arrive),items=(e.extraWeather?.key===key?e.extraWeather.items:[]).filter(m=>m.type!=='routeWind'||GraceLog.isFullTripHour(Date.parse(m.at),full)),expected=[];
 for(const [role,w,pos] of [['dep',e.departureWeather,e.harbourPosition??knownPosition(e.from)],['arr',e.arrivalWeather,e.arrivalHarbourPosition??knownPosition(e.arrivalHarbour)]]){
  if(w?.pressure)expected.push([role,'pressure']);if(pos)expected.push([role,'sealev_dvr'],[role,'tw']);
 }
 if(e.via&&(e.viaPosition??knownPosition(e.via))&&full?.count)expected.push(['via','routeWind']);
 const missing=expected.some(([role,type])=>!items.some(m=>m.role===role&&m.type===type));
 const info=el('details','info-box'),link=el('a','','Met Office · tryktendens');link.href='https://weather.metoffice.gov.uk/guides/coast-and-sea';link.target='_blank';link.rel='noopener noreferrer';
 info.append(el('summary','','Lufttryk, vandstand og havtemperatur'),el('p','help','Lufttrykstendens er ændringen i havniveaukorrigeret lufttryk på samme station over tre timer. 0,1–1,5 hPa: langsom; 1,6–3,5: moderat; 3,6–6: hurtig; over 6: meget hurtig. Ændringen over turen vurderes efter samme grænser, omregnet til tre timer. Faldende tryk kan være tegn på et lavtryk og tiltagende vind, men er ikke i sig selv et varsel.'),link,el('p','help','DVR90 (Dansk Vertikal Reference 1990) er Danmarks faste højdesystem. Nul svarer omtrent til den gennemsnitlige vandstand omkring Danmark i 1990. Fx betyder −4 cm, at vandoverfladen er 4 cm under dette nulpunkt. Vandstanden er ikke dybden, og søkortets nulpunkt kan være et andet. Havtemperatur og vandstand hentes fra en målestation op til 25 km fra havnen.'));
 const waterLink=el('a','','DMI · Om vandstand');waterLink.href='https://www.dmi.dk/dmis-vejrprodukter/om-vandstand';waterLink.target='_blank';waterLink.rel='noopener noreferrer';info.append(waterLink);
 if(missing){const refresh=el('button','button compact','Hent manglende tryk- og havdata');refresh.type='button';refresh.disabled=additionalJobs.has(key)||navigator.onLine===false;refresh.addEventListener('click',()=>{void fetchSupplemental(e,key,true);renderWeatherAnalysis();});info.append(refresh);}
 return {info,key,items,missing};
}
function appendSupplementalWeather(body,e,plan){
 const prepared=plan===undefined?buildSupplementalWeather(e):plan;if(!prepared)return;
 const {info,key,items,missing}=prepared;if(plan===undefined)body.append(info);
 if(e.via){
  const section=el('section','analysis-via-wind'),m=items.find(r=>r.type==='routeWind'),text=el('p','small');
  section.append(el('h3','','Vind ved viapunkt · '+e.via),text);
  if(m)text.append(el('strong','',GraceLog.dmiWindLabels.gust+' · højeste · '+unit1(m.value,'m/s')+' · '+fmt(m.distance,1)+' km fra viapunkt'),document.createTextNode(' · '+m.station+' · '+windTimeRange(Date.parse(m.at)-3600000,Date.parse(m.at))+'. Højeste vindstød ved stationen i turens hele klokketimer. Passagetidspunkt og måling ombord kan afvige.'));
  else text.textContent=GraceLog.fullTripHourBounds(e.depart,e.arrive)?.count?'Ingen gyldig måling for turens hele klokketimer ved viapunktet endnu. En tidsbestemt ruteprofil kræver et registreret passagetidspunkt.':'Ingen hele klokketimer under sejladsen – der beregnes ikke højeste vindstød ved viapunktet.';
  body.append(section);
 }
 if(missing&&!additionalAttempts.has(key)&&navigator.onLine!==false&&!quickWeatherJobs.has(e.id))void fetchSupplemental(e,key);
}

// Quick sailing workflow, timed waypoints and independent fuel events.
function setupPlaceSearch(input,host,onSelect=()=>{},onInput=()=>{}){
 const clear=()=>{host.replaceChildren();host.hidden=true;};
 const select=place=>{input.value=place.label;clear();onSelect(place);};
 input.addEventListener('input',()=>{
  onInput();clear();
  if(GracePorts.norm(input.value).length<2)return;
  const matches=placeFieldSuggestions(input.value);
  for(const place of matches)host.append(placeSuggestionButton(place,select));
  host.hidden=!matches.length;
 });
 input.addEventListener('keydown',event=>{if(event.key==='Escape'&&!host.hidden){event.preventDefault();clear();}});
 return {clear,select};
}
function loadWaypointRows(e,unified){
 $('waypoint-rows').replaceChildren();
 const points=e?.routePoints??[];
 if(unified&&e.via){
  const duplicate=points.find(p=>GraceLog.nameKey(p.name)===GraceLog.nameKey(e.via)&&
   (!p.position||!e.viaPosition||p.position.lat===e.viaPosition.lat&&p.position.lon===e.viaPosition.lon));
  if(!duplicate)addWaypointRow({name:e.via,at:'',position:e.viaPosition,legacy:true});
  for(const p of points)addWaypointRow(p===duplicate&&!p.position&&e.viaPosition?{...p,position:e.viaPosition}:p);
 }else for(const p of points)addWaypointRow(p);
}
function makeTripTime(label,initial='',allowClear=true){
 const field=el('div','field waypoint-at-field'),controls=el('div','datetime-parts'),parts=el('div','time-parts');
 const date=el('input'),hour=$('depart-hour').cloneNode(true),minute=$('depart-minute').cloneNode(true),now=el('button','button compact','Nu'),clear=el('button','button compact','Ryd'),buttons=el('div','trip-time-buttons');
 date.type='date';date.setAttribute('aria-label',label+' dato');
 for(const [input,suffix] of [[hour,'time'],[minute,'minut']]){
  input.removeAttribute('id');input.setAttribute('aria-label',label+' '+suffix);
 }
 const at={value:initial};
 function set(value){date.value=value.slice(0,10);hour.value=value.slice(11,13);minute.value=value.slice(14,16);at.value=value;}
 function read(){
  const complete=date.value&&hour.value!==''&&minute.value!=='';
  at.value=complete?date.value+'T'+hour.value+':'+minute.value:'';
  date.setCustomValidity(!complete&&(date.value||hour.value!==''||minute.value!=='')?'Angiv dato, time og minut, eller ryd alle delene.':'');
  field.dispatchEvent(new Event('input',{bubbles:true}));
 }
 for(const input of [date,hour,minute])input.addEventListener('change',read);
 now.type='button';now.addEventListener('click',()=>{set(nowLocal());read();});
 const colon=el('span','',':');colon.setAttribute('aria-hidden','true');
 clear.type='button';clear.setAttribute('aria-label','Ryd '+label.toLowerCase());clear.addEventListener('click',()=>{set('');read();});
 parts.append(hour,colon,minute);buttons.append(now);if(allowClear)buttons.append(clear);controls.append(date,parts,buttons);field.append(el('span','',label),controls);set(initial);
 return {field,at};
}
function loadTripMeasurementEditor(trip){
 const host=$('edit-trip-measurement-rows');host.replaceChildren();
 const note=$('manual-pressure-copy-note');note.hidden=!(trip?.pressureArrivalMode==='copy'&&Number.isFinite(trip.pressureArrival));note.textContent=note.hidden?'':'Tidligere ankomsttryk var kopieret fra afgang og er ikke en selvstændig måling.';
 if(trip)for(const record of GraceLog.measurementRecords(trip).reverse())addTripMeasurementRow(record);
 updateTripMeasurementCount();
}
function updateTripMeasurementCount(){
 const count=readTripMeasurements().manualMeasurements.length;
 $('edit-trip-measurement-count').textContent=count?'· '+count+' måling'+(count===1?'':'er'):'';
}
function addTripMeasurementRow(record={}){
 const row=el('div','edit-measurement-record'),pair=el('div','place-time-row'),place=el('div','field obs-place-field');
 const input=el('input'),options=el('div','port-options'),tools=el('div','port-tools'),status=el('p','small');
 const locate=el('button','button compact','Brug aktuel position'),clear=el('button','button compact','Fjern GPS-position');
 input.maxLength=160;input.autocomplete='off';input.placeholder='Søg sted eller indtast navn';
 locate.type=clear.type='button';status.setAttribute('role','status');
 const recent=makeRecentMeasurementDisclosure();tools.append(locate,clear);place.append(extraWindField('Sted (valgfrit)',input),options,tools,status,recent);
 const {field,at}=makeTripTime('Måletidspunkt (valgfrit)',record.at??'');
 const wind=record.wind,speed=record.speed,manual=record.manual??{},previous=(record.manual?manual.location:wind?.location??speed?.location)??{};
 const location=createPlaceCapture({input,host:options,button:locate,clear,status,isOpen:()=>row.isConnected&&$('trip-dialog').open,onPlaceChange:(_filled,reset)=>syncRecentDisclosure(recent,!!input.value.trim(),reset)},previous);
 const values=el('div','form-grid three manual-measurement-values');
 function numeric(label,value,max,min=0){
  const n=el('input');n.type='text';n.inputMode='decimal';n.dataset.numberField='';n.setAttribute('min',min);n.setAttribute('max',max);n.setAttribute('step','any');n.value=value??'';
  return [n,extraWindField(label,n)];
 }
 const [sample,sampleField]=numeric('Sand vindhastighed',wind?.sample,200);
 const unit=el('select');unit.append(new Option('m/s','ms'),new Option('knob','kn'));unit.value=wind?.unit||getLogSettings().windUnit;
 const [gust,gustField]=numeric('Højeste vindstød (m/s)',wind?.gust,150);
 const gustError=el('span','help gust-validation');gustError.id='gust-'+id();gustError.hidden=true;gustError.setAttribute('role','status');gustField.append(gustError);gust.setAttribute('aria-describedby',gustError.id);
 const validateGust=()=>showGustValidation(sample,gust,unit,gustError,wind);validateGust();
 for(const input of [sample,gust,unit])for(const event of ['input','change'])input.addEventListener(event,validateGust);
 const [boat,boatField]=numeric('Bådens fart (kn)',speed?.knots,100);
 const [pressure,pressureField]=numeric('Lufttryk (hPa)',manual.pressure,1100,800);
 const direction=el('select');for(const d of ['','N','NØ','Ø','SØ','S','SV','V','NV','Skiftende'])direction.append(new Option(d||'Ikke angivet',d));direction.value=manual.direction||'';
 const windDirectionField=el('div','field');windDirectionField.append(bilingualElement('label','','Vindretning (vind fra)','Wind direction (from)'),direction);compactWindCompass(direction);
 const boatNote=el('span','help','Kan aflæses manuelt i Skippo.');boatField.append(boatNote);
 const boatLabel=boatField.querySelector('span');
 const syncBoatLabel=()=>{boatLabel.textContent=at.value?'Bådens fart (kn)':'Maks. fart (kn)';boatNote.hidden=false;};syncBoatLabel();
 const remove=el('button','button compact','Fjern observation');remove.type='button';
 remove.addEventListener('click',()=>{row.remove();updateTripMeasurementCount();updateCalc();updateOwnWind();});
 const samplePair=el('div','wind-value-unit');sample.replaceWith(samplePair);unit.setAttribute('aria-label','Enhed på instrumentet');samplePair.append(sample,unit);pair.append(place,field);values.append(sampleField,gustField,windDirectionField,pressureField,boatField);
 if(manual.role==='trip')row.append(el('p','small','Tidligere vindretning for turen · uden måletidspunkt'));
 else if(manual.role==='departure'||manual.role==='arrival')row.append(el('p','small',manual.role==='departure'?'Tidligere lufttryk ved afgang':'Tidligere lufttryk ved ankomst'));
 row.append(pair,values,remove);row.measurement={at,sample,unit,gust,boat,direction,pressure,location,record,validateGust,id:manual.observationId??wind?.observationId??speed?.observationId??id(),renderRecents:places=>renderRecentPlaces(recent,places,location.select)};
 row.measurement.renderRecents(recentMeasurementPlaces());
 row.addEventListener('input',()=>{syncBoatLabel();updateTripMeasurementCount();updateCalc();updateOwnWind();});
 row.addEventListener('change',()=>{syncBoatLabel();updateTripMeasurementCount();updateCalc();updateOwnWind();});
 $('edit-trip-measurement-rows').append(row);updateTripMeasurementCount();return input;
}
function readTripMeasurements(){
 const rows=[],number=input=>input.value.trim()===''?null:Number(input.value.trim().replace(',','.'));
 for(const row of $('edit-trip-measurement-rows').children){
  const {at,sample,unit,gust,boat,direction,pressure,location,record,id}=row.measurement;
  const time=at.value,wind=number(sample),pust=number(gust),speed=number(boat),barometer=number(pressure),dir=direction.value,place=location.value(),prior=record.manual??{};
  if(wind===null&&pust===null&&speed===null&&barometer===null&&!dir)continue;
  const same=JSON.stringify(place)===JSON.stringify(prior.location??null);
  const origin=prior.origin==='legacy'&&wind===prior.sample&&pust===prior.gust&&unit.value===prior.unit?'legacy':'manual';
  rows.push({at:time,sample:wind,unit:unit.value,gust:pust,knots:speed,direction:dir,pressure:barometer,origin,role:time===prior.at?prior.role??'':'',primary:prior.primary===true,observationId:id,location:place,...(same&&prior.speedLocation!==undefined?{speedLocation:prior.speedLocation}:{})});
 }
 return GraceLog.projectManualRows(rows,$('depart').value,$('arrive').value,entries.find(e=>e.id===editing)??{});
}
$('edit-trip-add-measurement').addEventListener('click',()=>focusTripField(addTripMeasurementRow()));
function addWaypointRow(p={}){
 if(p.name)p={...p,name:displayPlaceCoordinates(p.name,null,'dmm')};
 const row=el('div','waypoint-row'),input=el('input'),remove=el('button','button compact','Fjern');
 input.type='text';input.maxLength=160;input.placeholder='Søg eller indtast sted';input.value=p.name??'';input.setAttribute('aria-label','Sted (navn og/eller position)');input.autocomplete='off';
 const {field:time,at}=makeTripTime('Dato og klokkeslæt (valgfrit)',p.at??'');
 const place=el('div','field point-place-field'),host=el('div','port-options'),tools=el('div','port-tools');
 const button=el('button','button compact','Brug min position'),clear=el('button','button compact','Fjern GPS-position'),status=el('div','port-hint');
 button.type=clear.type='button';status.setAttribute('role','status');
 const recent=el('details','recent-places');recent.hidden=true;recent.append(el('summary','','Senest anvendte steder undervejs'),el('div','recent-list'));
 tools.append(button,clear);place.append(el('span','','Sted (navn og/eller position)'),input,host,tools,status,recent);
 const pair=el('div','place-time-row');pair.append(place,time);
 remove.type='button';remove.addEventListener('click',()=>row.remove());
 const capture=createPlaceCapture({input,host,button,clear,status,isOpen:()=>row.isConnected&&$('trip-dialog').open,onPlaceChange:(filled,reset)=>syncRecentDisclosure(recent,filled,reset)},p);
 row.waypoint={at,id:p.id??id(),previous:p,capture,renderRecents:points=>renderRecentPlaces(recent,points,capture.select)};
 row.append(pair,remove);$('waypoint-rows').append(row);return input;
}
function readWaypointRows(){
 return Array.from($('waypoint-rows').children).map(row=>{
  const {at,id,previous,capture}=row.waypoint,location=capture.value();
  const shownName=location?.name||(location?.position?'GPS-position · '+portCoordinatesText(location.position,false,'dmm'):'');
  const name=previous.name&&GraceLog.nameKey(shownName)===GraceLog.nameKey(previous.name)?previous.name:shownName;
  const same=name===previous.name&&at.value===previous.at
   &&location?.position?.lat===previous.position?.lat&&location?.position?.lon===previous.position?.lon
   &&location?.positionAt===(previous.positionAt||undefined);
  return {...location,id,name,at:at.value,legacy:previous.legacy===true&&!location?.positionAt,weather:same?previous.weather:null};
 }).filter(point=>point.name);
}
$('waypoint-add').addEventListener('click',()=>{const input=addWaypointRow();renderRecents();focusTripField(input);});
let cockpitForecastRequest=null,cockpitForecastTrip=null,cockpitForecastRequestMode='';
let cockpitAutoEnabled=true;
const cockpitWeatherAuto={tripId:null,lastAttempt:0,denied:false,status:'',positionAt:null,position:null,weatherAt:null,extendedForecast:null,backfillCursor:{wind:0,gust:0}};
const cockpitWeatherSuccessKey='Grace.Companion.CockpitWeatherLastSuccess.v1';
function lastCockpitWeatherSuccess(trip){
 if(!trip)return null;
 try{const saved=JSON.parse(localStorage.getItem(cockpitWeatherSuccessKey)||'null');if(saved?.tripId===trip.id&&Number.isFinite(saved.at)&&saved.at>0&&saved.at<=Date.now())return saved.at;}catch{}
 const forecastAt=trip.underwayForecast?.capturedAt;
 return Number.isFinite(forecastAt)&&forecastAt>0&&forecastAt<=Date.now()?forecastAt:null;
}
function recordCockpitWeatherSuccess(trip,at=Date.now()){
 cockpitWeatherAuto.weatherAt=at;
 try{localStorage.setItem(cockpitWeatherSuccessKey,JSON.stringify({tripId:trip.id,at}));}catch{}
}
const cockpitRefreshInterval=10*60000;
const cockpitWindAlarmKey='Grace.Companion.CockpitWindAlarm.v1';
let cockpitStartAlarmAcknowledgement=null,cockpitWindAlarmState={},cockpitWindAlarmRows=new Map(),cockpitPhoneAlarmError='',cockpitAlarmStatuses={},cockpitAlarmLastChange='',cockpitAlarmLastChangeEn='';
function resetCockpitWindAlarm(trip){
 cockpitWindAlarmState=cockpitStartAlarmAcknowledgement?.tripId===trip?.id?{...cockpitStartAlarmAcknowledgement.states}:{};cockpitStartAlarmAcknowledgement=null;cockpitWindAlarmRows.clear();cockpitAlarmStatuses={};cockpitAlarmLastChange='';cockpitAlarmLastChangeEn='';
 const dialog=$('cockpit-wind-alarm-dialog');if(dialog.open)dialog.close();
 try{const saved=JSON.parse(localStorage.getItem(cockpitWindAlarmKey)||'null');if(trip&&saved?.version===2&&saved?.tripId===trip.id&&saved.states){cockpitWindAlarmState=saved.states;cockpitAlarmStatuses=saved.statuses??{};cockpitAlarmLastChange=typeof saved.lastChange==='string'?saved.lastChange:'';cockpitAlarmLastChangeEn=typeof saved.lastChangeEn==='string'?saved.lastChangeEn:cockpitAlarmLastChange;}}catch{}
}
function renderCockpitAlarmCounts(){
 const statuses=Object.values(cockpitAlarmStatuses),known=statuses.length>0;
 const count=status=>statuses.filter(v=>v===status).length;
 $('cockpit-alert-count').textContent=known?String(count('exceeded')):'–';
 $('cockpit-alarm-test').dataset.alertState=count('exceeded')?'warning':'neutral';
 $('cockpit-clear-count').textContent=known?String(count('clear')):'–';
 const missing=$('cockpit-alarm-missing');missing.textContent=known&&count('unknown')?'Manglende data: '+count('unknown')+' · ikke en godkendelse.':known?'':'Afventer kontrol af vejrgrænser.';
 missing.dataset.en=known&&count('unknown')?'Missing data: '+count('unknown')+' · not a safety clearance.':known?'':'Awaiting weather limit checks.';
 GraceUX.renderAlarmChange(cockpitAlarmLastChange,cockpitAlarmLastChangeEn);
}
function phoneWindAlarmSupported(){return typeof window.Notification!=='undefined'&&typeof navigator.serviceWorker?.getRegistration==='function';}
function renderPhoneWindAlarm(){
 const button=$('cockpit-phone-alarm-enable'),status=$('cockpit-phone-alarm-status'),supported=phoneWindAlarmSupported();
 const permission=supported?window.Notification.permission:'unsupported';
 const phoneBrief=permission==='granted'?['Telefonnotifikationer aktive','Phone notifications active']:permission==='denied'?['Telefonnotifikationer blokeret','Phone notifications blocked']:permission==='unsupported'?['Telefonnotifikationer ikke tilgængelige','Phone notifications unavailable']:['',''];
 GraceUX.setText($('cockpit-phone-brief'),cockpitPhoneAlarmError?'Telefonnotifikation fejlede · se Om grafen':phoneBrief[0],cockpitPhoneAlarmError?'Phone notification failed · see About the chart':phoneBrief[1]);
 button.hidden=permission==='granted'||permission==='unsupported'||permission==='denied';
 status.textContent=cockpitPhoneAlarmError||(permission==='granted'?'Telefonnotifikationer er aktiveret.':permission==='denied'?'Telefonnotifikationer er blokeret. Tillad dem i telefonens indstillinger.':permission==='unsupported'?'Telefonnotifikationer er ikke tilgængelige her. På iPhone: føj appen til hjemmeskærmen og åbn den derfra.':'');
}
async function enablePhoneWindAlarm(){
 if(!phoneWindAlarmSupported())return;
 try{await window.Notification.requestPermission();cockpitPhoneAlarmError='';}
 catch{cockpitPhoneAlarmError='Telefonnotifikationer kunne ikke aktiveres.';}
 renderPhoneWindAlarm();
}
async function sendPhoneWindAlarm(trip,rows,title='Vindgrænse overskredet'){
 if(!phoneWindAlarmSupported()||window.Notification.permission!=='granted')return;
 try{
  const registration=await navigator.serviceWorker.getRegistration();
  if(!registration||typeof registration.showNotification!=='function')throw Error('Notifikation ikke tilgængelig');
  if(activeQuickTrip()?.id!==trip.id)return;
  await registration.showNotification('Grace · '+GracePreferences.t(title),{body:rows.map(row=>{const en=GracePreferences.get().language==='en';return (en?row.sourceEn??GracePreferences.t(row.source):row.source)+': '+(en?row.valueEn??GracePreferences.t(row.value,'cockpit-wind-alarm-summary'):row.value)+' · '+(en?'limit ':'grænse ')+(en?row.limitEn??row.limit:row.limit);}).join('\n'),icon:'./ikon-192.png',tag:'grace-wind-alert-'+trip.id,renotify:true});
  cockpitPhoneAlarmError='';
 }catch{cockpitPhoneAlarmError='Telefonnotifikationen kunne ikke leveres. Alarmen vises i appen.';}
 renderPhoneWindAlarm();
}
function checkCockpitWindAlarm(trip,snapshot,actual,now=Date.now(),manual=false,pressureData=null){
 const departure=trip.originalDepartureForecast??(trip.departureForecast?.kind==='archive'?null:trip.departureForecast);
 const previous=cockpitWindAlarmState,checks=GraceLog.weatherAlarmAssessment({departure,snapshot,actual,pressure:pressureData,settings:getLogSettings(),now});
 const {states,events}=GraceLog.advanceWeatherAlarms(previous,checks);
 cockpitWindAlarmState=states;cockpitAlarmStatuses=Object.fromEntries(checks.map(c=>[c.key,c.status]));
 const rowsByKey=new Map(checks.map(c=>[c.key,weatherAlarmRow(c,previous[c.key])]));
 const rows=status=>checks.filter(c=>c.status===status).map(c=>rowsByKey.get(c.key));
 const alarms=rows('exceeded'),normal=rows('clear'),missing=rows('unknown');
 const newEvents=events.filter(e=>e.event==='new'||e.event==='worse'||e.event==='reconfirmed');
 const dialog=$('cockpit-wind-alarm-dialog'),host=$('cockpit-wind-alarm-rows'),missingHost=$('cockpit-wind-alarm-missing'),summary=$('cockpit-wind-alarm-summary'),dismiss=$('cockpit-wind-alarm-dismiss');
 if(events.length){
  [cockpitAlarmLastChange,cockpitAlarmLastChangeEn]=GraceUX.alarmChange(events,checks,forecastClock.format(now),value=>fmt(value,1),rowsByKey);
  const title=newEvents.length?'Vejralarm: vejrgrænse overskredet':events.some(e=>e.event==='unavailable')?'Vejrstatus ændret · manglende data':events.some(e=>e.event==='expired')?'Afgangsprognosen er udløbet':'Vejrstatus forbedret · inden for grænserne';
  const changed=events.map(e=>{
   const row=rowsByKey.get(e.key);
   if(!row)return {source:'DMI-vejrudsigt · ved afgang',sourceEn:'DMI forecast · at departure',value:'Prognoseperioden er udløbet',valueEn:'Forecast period has expired',limit:'–'};
   const prefix={resolved:['Inden for grænsen: ','Within limit: '],unavailable:['Manglende data: ','Missing data: '],worse:['Forværret: ','Worsened: '],reconfirmed:['Fortsat overskredet: ','Still exceeded: '],available:['Data igen tilgængelige: ','Data available again: ']}[e.event]??['',''];
   return {...row,value:prefix[0]+row.value,valueEn:prefix[1]+row.valueEn};
  });
  void sendPhoneWindAlarm(trip,changed,title);
  if(!newEvents.length&&!manual)toast(cockpitAlarmLastChange.split('\n')[0],events.some(e=>e.event==='unavailable'));
 }
 try{localStorage.setItem(cockpitWindAlarmKey,JSON.stringify({version:2,tripId:trip.id,states,statuses:cockpitAlarmStatuses,lastChange:cockpitAlarmLastChange,lastChangeEn:cockpitAlarmLastChangeEn}));}catch{}
 renderCockpitAlarmCounts();
 // Rebuild every open view with fresh data, not cached alert rows. New
 // badges live until the current dialog is acknowledged; all active alarms
 // remain visible even if some were acknowledged earlier.
 if(!dialog.open)cockpitWindAlarmRows.clear();
 for(const k of [...cockpitWindAlarmRows.keys()])if(!alarms.some(r=>r.key===k))cockpitWindAlarmRows.delete(k);
 for(const e of newEvents)cockpitWindAlarmRows.set(e.key,e.event);
 const activeRows=alarms.map(r=>({...r,new:cockpitWindAlarmRows.has(r.key),worse:cockpitWindAlarmRows.get(r.key)==='worse'}));
 const missingWarning=['Manglende data er ikke en godkendelse.','Missing data is not a safety clearance.'];
 const renderMissing=list=>{
  missingHost.replaceChildren();missingHost.hidden=!list.length;
  if(list.length)missingHost.append(setAlarmText(el('h3'),list.length+' med manglende vejrdata',list.length+' with missing weather data'),startWindAlertTable(list));
 };
 const show=(title,list,status,mode,message=['',''],extraMissing=[])=>{
  setAlarmText($('cockpit-wind-alarm-title'),title[0],title[1]);host.dataset.alertStatus=status;host.dataset.alertMode=mode==='automatic'?'automatic':'manual';host.dataset.alertView=mode;
  host.replaceChildren(list.length?startWindAlertTable(list):setAlarmText(el('p'),message[0]||'Ingen værdier at vise.',message[1]||'No values to display.'));
  renderMissing(extraMissing);missingHost.append(manualMarineChecks());missingHost.hidden=false;setAlarmText(summary,list.length?message[0]:'',list.length?message[1]:'');summary.hidden=!list.length||!message[0];setAlarmText(dismiss,status==='exceeded'?'Kvittér alarm':'Luk',status==='exceeded'?'Acknowledge alert':'Close');
  if(!dialog.open)dialog.showModal();
 };
 const mode=manual||(newEvents.length?'automatic':dialog.open?host.dataset.alertView||'automatic':null);
 if(!mode)return;
 if(mode==='clear'){
  const note=[(alarms.length?alarms.length+(alarms.length===1?' aktiv alarm. ':' aktive alarmer. ')+'Se alarmknappen. ':'')+(missing.length?missingWarning[0]:''),(alarms.length?alarms.length+(alarms.length===1?' active alert. ':' active alerts. ')+'See the alert button. ':'')+(missing.length?missingWarning[1]:'')];
  show(normal.length?['Vejrdata inden for dine grænser','Weather data within your limits']:missing.length?['Manglende vejrdata','Missing weather data']:['Ingen værdier inden for grænserne','No values within limits'],normal.length?normal:missing,normal.length?'clear':'unknown',mode,note,normal.length?missing:[]);return;
 }
 if(activeRows.length){
  const title=mode==='automatic'?weatherAlarmTitle(checks.filter(c=>c.status==='exceeded')):['Alarmtest: vejrgrænse overskredet','Alert check: weather limit exceeded'];
  show(title,activeRows,'exceeded',mode,missing.length?missingWarning:['',''],missing);return;
 }
 if(mode==='automatic'){if(dialog.open)dialog.close();return;}
 show(missing.length?['Alarmtest: manglende vejrdata','Alert check: missing weather data']:['Alarmtest: ingen aktive alarmer','Alert check: no active alerts'],missing,missing.length?'unknown':'clear',mode,missing.length?missingWarning:['Ingen overskridelse fundet i de tilgængelige data. Se den grønne knap for værdierne inden for grænserne.','No exceedance found in available data. See the green button for values within limits.']);
}
$('cockpit-alarm-test').addEventListener('click',()=>refreshCockpitForecast(true,{manualAlarm:'exceeded'}));
$('cockpit-alarm-clear').addEventListener('click',()=>refreshCockpitForecast(true,{manualAlarm:'clear'}));
$('cockpit-phone-alarm-enable').addEventListener('click',enablePhoneWindAlarm);
$('cockpit-wind-alarm-dismiss').addEventListener('click',()=>$('cockpit-wind-alarm-dialog').close());
function setCockpitWeatherStatus(message){
 cockpitWeatherAuto.status=message;$('cockpit-forecast-status').textContent=message;
 renderCockpitWeatherAutoStatus();
}
function renderCockpitWeatherAutoStatus(){
 const weatherAt=cockpitWeatherAuto.weatherAt;
 $('cockpit-weather-last-update').textContent='Senest opdateret: '+(weatherAt?GraceDmi.localTime(new Date(weatherAt).toISOString()):'–');
 const note=$('cockpit-weather-auto-status');
 note.textContent=(!cockpitAutoEnabled?'Automatisk opdatering sat på pause. ':cockpitWeatherAuto.denied?'Automatisk GPS-opslag afventer placeringstilladelse. ':'Automatisk opdatering hvert 10. minut og ved tilbagevenden. ')+(cockpitWeatherAuto.status||'')+(cockpitWeatherAuto.positionAt?' · Seneste GPS-opslag kl. '+forecastClock.format(cockpitWeatherAuto.positionAt):'');
 GraceUX.setText($('cockpit-weather-now'),...GraceUX.refreshLabel(weatherAt,Date.now(),!!cockpitForecastRequest));
 $('cockpit-weather-now').title=GracePreferences.get().language==='en'?'Tap to refresh weather':'Tryk for at hente nye vejrdata';
 $('cockpit-weather-now').disabled=!!cockpitForecastRequest;$('cockpit-alarm-test').disabled=!!cockpitForecastRequest;$('cockpit-alarm-clear').disabled=!!cockpitForecastRequest;
 $('cockpit-forecast-position').disabled=!!cockpitForecastRequest;
 GraceUX.setText($('cockpit-weather-brief'),...GraceUX.briefWeather({enabled:cockpitAutoEnabled,denied:cockpitWeatherAuto.denied,busy:!!cockpitForecastRequest,status:cockpitWeatherAuto.status,online:navigator.onLine}));
 renderPhoneWindAlarm();
}
function resetCockpitWeatherTrip(trip){
 const id=trip?.id??null;if(cockpitWeatherAuto.tripId===id)return;
 if(cockpitForecastRequest){cockpitForecastRequest.abort('trip-changed');cockpitForecastRequest=null;}
 Object.assign(cockpitWeatherAuto,{tripId:id,lastAttempt:0,denied:false,status:'',positionAt:null,position:null,weatherAt:lastCockpitWeatherSuccess(trip),extendedForecast:null,backfillCursor:{wind:0,gust:0}});
 resetCockpitWindAlarm(trip);renderCockpitAlarmCounts();
 $('cockpit-wind-chart-horizon').value='8';
 renderCockpitWeatherAutoStatus();
}
function autoCockpitWeatherTick(now=Date.now(),force=false){
 const trip=activeQuickTrip();resetCockpitWeatherTrip(trip);
 if(!trip||!cockpitAutoEnabled||cockpitWeatherAuto.denied||document.visibilityState==='hidden'||cockpitForecastRequest||navigator.onLine===false||$('trip-dialog').open||(!force&&now-cockpitWeatherAuto.lastAttempt<cockpitRefreshInterval))return;
 // Reserve an attempt before scheduling so render and timer cannot start duplicate requests.
 cockpitWeatherAuto.lastAttempt=now;void refreshCockpitForecast(true,{automatic:true});
}
let cockpitResumePending=false;
function resumeCockpitWeather(){
 if(cockpitForecastRequest?.signal.aborted){cockpitResumePending=true;return;}
 autoCockpitWeatherTick(Date.now(),true);
}
let generalGpsRequest=null;
function requestGeneralGps({highAccuracy=false,maxAge=30000,timeout=18000}={}){
 if(generalGpsRequest)return generalGpsRequest;
 const geo=navigator.geolocation;if(!geo||typeof geo.getCurrentPosition!=='function')return Promise.reject(gpsError(2,'Enhedens GPS er ikke tilgængelig.'));
 const pending=new Promise((resolve,reject)=>{
  let done=false;const complete=(fn,value)=>{if(done)return;done=true;clearTimeout(timer);fn(value);};
  const timer=setTimeout(()=>complete(reject,gpsError(3,'GPS svarede ikke i tide.')),timeout+500);
  try{geo.getCurrentPosition(g=>{
   const lat=g.coords?.latitude,lon=g.coords?.longitude,accuracy=Number.isFinite(g.coords?.accuracy)?g.coords.accuracy:null;
   if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180||!Number.isFinite(g.timestamp)||Date.now()-g.timestamp>120000){complete(reject,gpsError(2,'GPS-positionen er ugyldig eller for gammel.'));return;}
   const timestamp=Math.min(g.timestamp,Date.now());nightFix={lat,lon,timestamp};complete(resolve,{coords:{latitude:lat,longitude:lon,accuracy},timestamp});
  },error=>{if(error?.code===1)nightFix=null;complete(reject,error);},{enableHighAccuracy:highAccuracy,maximumAge:maxAge,timeout});}catch(error){complete(reject,error);}
 });
 generalGpsRequest=pending.finally(()=>{generalGpsRequest=null;});
 return generalGpsRequest;
}
async function cockpitGpsPosition(){
 const g=await requestGeneralGps();
 return {port:'Aktuel GPS-position',pos:{lat:g.coords.latitude,lon:g.coords.longitude},timestamp:g.timestamp};
}
$('cockpit-weather-now').addEventListener('click',()=>refreshCockpitForecast(true));
if(typeof IntersectionObserver==='function')new IntersectionObserver(items=>{if(view==='sailing'&&items.some(i=>i.isIntersecting))autoCockpitWeatherTick();},{threshold:.1}).observe($('cockpit-weather-now'));
document.addEventListener('visibilitychange',()=>{
 if(document.visibilityState==='hidden'&&cockpitForecastRequestMode==='auto')cockpitForecastRequest?.abort('hidden');
 else if(document.visibilityState!=='hidden')resumeCockpitWeather();
});
window.addEventListener('pageshow',event=>{if(event.persisted)resumeCockpitWeather();});
window.addEventListener('online',()=>resumeCockpitWeather());
function cockpitForecastOf(trip){return trip?.underwayForecast??trip?.departureForecast??null;}
function trimWindUnderway(trip,now=Date.now()){
 const measurements=trip?GraceLog.ownWindObservations(trip).reverse()
  .filter(row=>Number.isFinite(row.sample)||Number.isFinite(row.gust))
  .sort((a,b)=>(b.at||'').localeCompare(a.at||'')):[];
 const ownWind=measurements.find(row=>Number.isFinite(row.sample));
 const ownGust=measurements.find(row=>Number.isFinite(row.gust));
 const forecast=currentForecastWind(trip,now);
 return {wind:ownWind?GraceLog.observationMs(ownWind):forecast?.wind??null,gust:ownGust?.gust??forecast?.gust??null,gustFromForecast:!ownGust&&Number.isFinite(forecast?.gust),windFromForecast:!ownWind&&Number.isFinite(forecast?.wind),windOrigin:ownWind?.origin??null};
}
function currentForecastWind(trip,now=Date.now()){
 const candidates=[trip?.underwayForecast,trip?.departureForecast];
 for(const forecast of candidates){
  const row=forecast?.rows.find(row=>row.at>=now&&row.at-3600000<now);
  if(Number.isFinite(row?.wind)||Number.isFinite(row?.gust))return row;
 }
 return null;
}
function cockpitWindHorizon(){return [8,12,24].includes(Number($('cockpit-wind-chart-horizon').value))?Number($('cockpit-wind-chart-horizon').value):8;}
function cockpitWindAxis(first,now,hours,width){
 const hour=3600000,start=Math.floor(Math.min(first,now)/hour)*hour,end=now+hours*hour,days=end-start>24*hour;
 const maxLabels=Math.max(2,Math.floor((width-47)/(days?100:52))+1),minStep=Math.max(1,Math.ceil((end-start)/hour/(maxLabels-1)));
 const step=[1,2,3,4,6,8,12,24,48,72,168].find(v=>v>=minStep)??Math.ceil(minStep/168)*168;
 const ticks=[];for(let t=start;t<=end;t+=step*hour)ticks.push(t);
 return {start,end,ticks,days};
}
// The forecast is a model series; observations remain separate points at their actual times.
function renderCockpitWindChart(trip,now=Date.now()){
 const host=$('cockpit-wind-chart'),source=$('cockpit-wind-chart-sources'),chart=$('cockpit-wind-chart-svg');
 const plotKey=$('cockpit-series-key');plotKey.replaceChildren();
 const metric=$('cockpit-wind-chart-metric').value,mean=metric==='wind',visibility=metric==='visibility',field=visibility?'visibility':mean?'wind':'gust',units=visibility?'m':'m/s',settings=getLogSettings();
 const limits=visibility?[{label:'Sigtbarhedsgrænse · DMI-vejrudsigt',value:settings.visibilityAlertMeters??GraceLog.visibilityAlertDefault,color:'#8b3c70'}]:mean?[{label:'Alarmgrænse · '+GraceLog.dmiWindLabels.forecastMean,value:settings.windAlertForecast??GraceLog.windAlertDefaults.forecast,color:'#a04431'},{label:'Alarmgrænse · '+GraceLog.dmiWindLabels.current,value:settings.windAlertMeasured??GraceLog.windAlertDefaults.measured,color:'#17697d'}]:[];
 const references=$('cockpit-history-toggle').checked?GraceLog.historicalWeatherReferences(entries,Number(trip.depart.slice(0,4)),metric):[];
 const departure=GraceLog.danishUtc(trip.depart);
 const series=[];
 const forecast=(f,label,color,kind='departure')=>{
  if(f)series.push({label,place:cockpitForecastPlace(f),graphPlace:cockpitForecastPlace(f),fetchedAt:f.capturedAt,color,line:true,kind,opacity:kind==='departure'?.65:1,points:f.rows.map(r=>({time:r.at,value:r[field]}))});
 };
 const departureForecast=trip.originalDepartureForecast??(trip.departureForecast?.kind==='archive'?null:trip.departureForecast);
 forecast(departureForecast,(visibility?term('forecast'):mean?GraceLog.dmiWindLabels.forecastMean:GraceLog.dmiWindLabels.forecastGust)+' ved afgang',termColor('forecast'));
 const extended=cockpitWeatherAuto.extendedForecast,localForecast=extended?.capturedAt===trip.underwayForecast?.capturedAt?extended:trip.underwayForecast;
 forecast(localForecast,(visibility?term('forecast'):mean?GraceLog.dmiWindLabels.forecastMean:GraceLog.dmiWindLabels.forecastGust)+' opdateret',termColor('forecast'),'updated');
 const observed=visibility?[]:mean?GraceLog.cleanUnderwayDmiWind([...(Number.isFinite(trip.departureWeather?.speed)?[{...trip.departureWeather,value:trip.departureWeather.speed}]:[]),...(trip.underwayDmiWind??[])]):
  GraceLog.cleanUnderwayDmiGust([...(trip.departureWeather?.gust?[trip.departureWeather.gust]:[]),...(trip.underwayDmiGust??[])]);
 const underway=visibility?[]:mean?(trip.underwayDmiWind??[]):(trip.underwayDmiGust??[]);
 const recordedKeys=new Set(underway.map(m=>m.stationId+'|'+Date.parse(m.observedAt)));
 const measured=observed.map(m=>({time:Date.parse(m.observedAt),value:m.value,fetchedAt:m.fetchedAt,stationId:m.stationId,endpoint:!recordedKeys.has(m.stationId+'|'+Date.parse(m.observedAt)),place:m.stationName+' · '+fmt(m.distanceKm,1)+' km fra opslagspunkt',name:m.stationName+' · '+fmt(m.distanceKm,1)+' km fra opslagspunkt'+(!mean?' · '+shortWindHour(Date.parse(m.observedAt)):'')}));
 const own=visibility?[]:GraceLog.plottedObservations(trip,nowLocal()).map(o=>({time:o.time,value:mean?o.speed:o.gust,name:'Egen måling'}));
 if(measured.length)series.push({label:mean?GraceLog.dmiWindLabels.current:GraceLog.dmiWindLabels.gust,color:termColor('measured'),points:measured});
 if(own.some(p=>Number.isFinite(p.value)))series.push({label:mean?GraceLog.windLabels.ownWind:GraceLog.windLabels.ownGust,color:termColor('own'),points:own});
 const width=Math.max(300,Math.round(host.clientWidth||600)),left=visibility?56:width<440?102:124,right=12,top=15,bottom=29,hours=cockpitWindHorizon();
 const endLimit=now+hours*3600000;
 for(const s of series)s.points=s.points.filter(p=>Number.isFinite(p.time)&&p.time<=endLimit);
 const visible=series.flatMap(s=>s.points).filter(p=>Number.isFinite(p.value));
 const {start,end,ticks,days}=cockpitWindAxis(Math.min(departure??now,...visible.map(p=>p.time)),now,hours,width-left-right+47);
 const step=visibility?4000:1,roundedMax=Math.ceil(Math.max(0,...visible.map(p=>p.value),...limits.map(l=>l.value),...references.map(l=>l.value))/step)*step,max=Math.max(visibility?step:4,roundedMax+(visibility?0:1)),height=visibility?204:Math.max(204,top+bottom+max*17);
 const x=t=>left+(t-start)/(end-start)*(width-left-right),y=v=>height-bottom-v/max*(height-top-bottom);
 const ns='http://www.w3.org/2000/svg';
 function svg(tag,attrs={},content){const node=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));if(content!==undefined)node.textContent=content;return node;}
 chart.replaceChildren();chart.setAttribute('viewBox','0 0 '+width+' '+height);chart.setAttribute('aria-label',(visibility?'Sigtbarhed':mean?term('mean'):term('gust'))+' i '+units+', gemte vejrudsigter'+(visibility?'':' og faktiske målinger')+'. Vælg en signatur, en kurve eller et punkt for kildeoplysninger.');
 let lastWindClass=null;
 for(let i=0,n=visibility?4:max;i<=n;i++){
  const value=max*i/n,yy=y(value);
  chart.append(svg('line',{x1:left,x2:width-right,y1:yy,y2:yy,stroke:'#c7d4d7','stroke-width':0.7}),svg('text',{x:left-5,y:yy+4,'text-anchor':'end',class:'cockpit-chart-axis','data-weather-y':value},fmt(value,0)));
  if(!visibility){
   const windClass=GraceLog.windClass(value);
   if(windClass&&windClass.force!==lastWindClass){
    chart.append(svg('text',{x:left-26,y:yy+4,'text-anchor':'end',class:'cockpit-chart-axis cockpit-chart-wind-class','data-wind-class':windClass.force},windClass.label));
    lastWindClass=windClass.force;
   }
  }
 }
 chart.append(svg('text',{x:3,y:10,class:'cockpit-chart-axis'},visibility?units:'Beaufort · '+units));
 for(const at of ticks){const local=GraceLog.danishLocalTime(at),xx=x(at);chart.append(svg('text',{x:xx,y:height-9,'text-anchor':xx-left<25?'start':width-right-xx<25?'end':'middle',class:'cockpit-chart-axis','data-weather-hour':at},(days?local.slice(8,10)+'/'+local.slice(5,7)+' ':'')+local.slice(11)));}
 chart.append(svg('line',{x1:x(now),x2:x(now),y1:top,y2:height-bottom,stroke:'#627881','stroke-dasharray':'3 3'}),svg('text',{x:Math.min(width-right-15,x(now)+4),y:top+10,class:'cockpit-chart-axis'},'Nu'));
 const dialog=$('cockpit-chart-sources-details'),entriesByKey=new Map();
 source.replaceChildren();
 const clockLabel=value=>value?GraceDmi.localTime(new Date(value).toISOString()):'';
 const headers=[['Seneste værdi','Latest value'],['Sted','Location'],['Målt','Measured'],['Hentet','Retrieved'],['Nye data','New data']];
 const valueText=v=>visibility?fmt(v,0)+' m':unit1(v,units);
 function register(key,label,color,values,points=[],extra={}){entriesByKey.set(key,{label,color,values,points,...extra});}
 function display(key,at=null,open=true){
  const entry=entriesByKey.get(key);if(!entry){if(dialog.open)dialog.close();return;}
  if(open){dialog.dataset.series=key;dialog.dataset.point=at===null?'':String(at);}
  const title=$('cockpit-series-dialog-title');title.textContent=entry.label;title.dataset.uiText='';
  source.replaceChildren();const dl=el('dl','series-detail');
  const field=(da,en,value)=>{if(!value)return;const row=el('div','series-detail-row');const content=el('dd','',value);content.dataset.uiText='';row.append(bilingualElement('dt','',da,en),content);dl.append(row);};
  entry.values.forEach((v,i)=>{if(entry.settingsField&&i===0){field('Din alarmgrænse','Your alarm limit',v);const number=dl.lastElementChild.querySelector('dd');number.style.color=entry.color;number.style.fontWeight='700';}else field(...headers[i],v);});
  if(entry.history){field('Datagrundlag','Data coverage',sejladsCount(entry.history.count)+' · '+entry.history.year);field('Reference','Reference','Afsluttede sejladser med data i mindst halvdelen af hele klokketimer. Ikke en alarmgrænse.');}
  source.append(dl);
  if(entry.settingsField){
   const link=bilingualElement('button','button compact cockpit-settings-link','Til alarmgrænser i Indstillinger →','Weather limits in Settings →');link.type='button';
   link.addEventListener('click',()=>{dialog.close();navigate('help',{after:()=>{const field=$(entry.settingsField);revealSettingsField(field);field.scrollIntoView({block:'center'});field.focus({preventScroll:true});}});});
   source.append(link);
  }
  if(entry.points.length){
   const selected=at===null?entry.points.filter(p=>p.stationId).reduce((out,p)=>{const index=out.findIndex(q=>q.stationId===p.stationId);if(index<0)out.push(p);else if(out[index].time<p.time)out[index]=p;return out;},[]):entry.points.filter(p=>p.time===at);
   if(selected.length){const list=el('div','series-detail');list.append(bilingualElement('strong','',at!==null?'Valgt tidspunkt':'Målestationer',at!==null?'Selected time':'Observation stations'));
    for(const p of selected){const item=el('div','series-detail-row');item.append(el('strong','',valueText(p.value)),el('p','small',[p.name??p.place,GraceLog.danishLocalTime(p.time),p.fetchedAt?'Hentet '+clockLabel(p.fetchedAt):'',p.endpoint?'Ved afgang':''].filter(Boolean).join(' · ')));list.append(item);}source.append(list);
   }
  }
  if(open&&!dialog.open)dialog.showModal();
 }
 function action(node,key,at=null){
  node.setAttribute('data-series-action',key);node.setAttribute('role','button');node.setAttribute('tabindex','0');
  node.addEventListener('click',()=>display(key,at));node.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();display(key,at);}});
 }
 function plotButton(key,label,color,kind){
  const button=el('button','cockpit-series-key-item'),swatch=el('span',kind==='dot'?'cockpit-chart-dot':'cockpit-chart-solid '+kind);button.type='button';swatch.style.setProperty('--series-color',color);button.append(swatch,el('span','',label));button.setAttribute('aria-label',label);button.addEventListener('click',()=>display(key));button.dataset.seriesKey=key;plotKey.append(button);
 }
 for(const ref of references){
  const key='history-'+ref.source,color=ref.source==='forecast'?termColor('forecast'):termColor('measured'),yy=y(ref.value);
  const label='Historisk '+(visibility?'min. sigtbarhed':mean?'maks. middelvind':'maks. vindstød')+' · '+(ref.source==='forecast'?'prognose':'måling');
  const line=svg('line',{x1:left,x2:width-right,y1:yy,y2:yy,stroke:color,'stroke-width':1.5,'stroke-dasharray':'5 5','data-historical-reference':ref.source});
  line.append(svg('title',{},label+': '+valueText(ref.value)));line.setAttribute('aria-label',label+': '+valueText(ref.value));chart.append(line);action(line,key);
  const target=svg('line',{x1:left,x2:width-right,y1:yy,y2:yy,stroke:'transparent','stroke-width':10,'aria-hidden':'true'});target.addEventListener('click',()=>display(key));chart.append(target);
  register(key,label,color,[valueText(ref.value),'','','',''],[],{history:ref});plotButton(key,label+' · '+valueText(ref.value),color,'historical');
 }
 for(const [i,limit] of limits.entries()){
  const key='limit-'+i,yy=y(limit.value),line=svg('line',{x1:left,x2:width-right,y1:yy,y2:yy,stroke:limit.color,'stroke-width':1.5,'data-alarm-limit':limit.value});
  line.append(svg('title',{},limit.label+': '+valueText(limit.value)));chart.append(line);action(line,key);
  const target=svg('line',{x1:left,x2:width-right,y1:yy,y2:yy,stroke:'transparent','stroke-width':12,'aria-hidden':'true'});target.addEventListener('click',()=>display(key));chart.append(target);
  register(key,limit.label,limit.color,[visibility?'under '+fmt(limit.value,0)+' m':valueText(limit.value),'','','',''],[],{settingsField:visibility?'settings-visibility-alert':i===0?'settings-wind-alert-forecast':'settings-wind-alert-measured'});plotButton(key,visibility?'Sigtbarhedsgrænse':i===0?'Grænse · prognose':'Grænse · måling',limit.color,'limit');
 }
 for(const s of series){
  const valid=s.points.filter(p=>Number.isFinite(p.time)&&Number.isFinite(p.value));if(!valid.length)continue;
  const key=s.line?s.kind:valid.some(p=>p.stationId)?'measured':'own';
  const last=valid.filter(p=>!p.endpoint).at(-1)??valid.at(-1),label=s.label+(s.line&&last.time<now?' · prognoseperioden udløbet':'');
  const stationNames=[...new Set(valid.filter(p=>p.stationId).map(p=>p.place.split(' · ')[0]))];
  const place=s.line?s.graphPlace:last.stationId?last.place.split(' · ')[0]+(stationNames.length>1?' +'+(stationNames.length-1):''):'Ombord';
  register(key,label,s.color,[valueText(last.value),s.line?s.place:last.place||last.name,s.line?'':clockLabel(last.time),s.line?clockLabel(s.fetchedAt):clockLabel(last.fetchedAt),s.line?(s.kind==='departure'?'Gemt ved afgang':'Model hver 3. time'):last.place?(mean?'Hvert 10. minut':'Hver time'):'Ved egen måling'],valid);
  plotButton(key,s.line?(s.kind==='departure'?'Ved afgang: ':'Opdateret: ')+place:place,s.color,s.line?'forecast-'+s.kind:'dot');
  if(s.line)for(let i=1;i<s.points.length;i++){const a=s.points[i-1],b=s.points[i];if(Number.isFinite(a.value)&&Number.isFinite(b.value)){const line=svg('line',{x1:x(a.time),y1:y(a.value),x2:x(b.time),y2:y(b.value),stroke:s.color,'stroke-width':s.kind==='updated'?2.3:2,'stroke-opacity':s.opacity??1});chart.append(line);action(line,key);const target=svg('line',{x1:x(a.time),y1:y(a.value),x2:x(b.time),y2:y(b.value),stroke:'transparent','stroke-width':10,'aria-hidden':'true'});target.addEventListener('click',()=>display(key));chart.append(target);}}
  for(const p of valid){
   const dot=s.line?svg('rect',{x:x(p.time)-3,y:y(p.value)-3,width:6,height:6,fill:'var(--white)',stroke:s.color,'stroke-width':1.4,'stroke-opacity':s.opacity??1,...(s.kind==='updated'?{transform:'rotate(45 '+x(p.time)+' '+y(p.value)+')'}:{}),'data-weather-kind':'forecast'}):svg('circle',{cx:x(p.time),cy:y(p.value),r:p.endpoint?5.5:4.5,fill:p.endpoint?'var(--white)':s.color,stroke:p.endpoint?s.color:'var(--white)','stroke-width':p.endpoint?2:1,'data-weather-kind':'measurement',...(p.stationId?{'data-station-id':p.stationId,'data-observed-at':p.time,'data-weather-origin':p.endpoint?'departure':'underway'}:{})});
   const tip=(s.line?'Forventet: ':p.endpoint?'Målt ved afgang: ':'Målt: ')+GraceLog.danishLocalTime(p.time)+' · '+valueText(p.value)+((p.name||s.place)?' · '+(p.name||s.place):'');dot.append(svg('title',{},tip));dot.setAttribute('aria-label',tip);chart.append(dot);action(dot,key,p.time);
   const hit=svg('circle',{cx:x(p.time),cy:y(p.value),r:10,fill:'transparent','aria-hidden':'true'});hit.addEventListener('click',()=>display(key,p.time));chart.append(hit);
  }
 }
 plotKey.hidden=!plotKey.children.length;
 if(dialog.open)display(dialog.dataset.series,dialog.dataset.point?Number(dialog.dataset.point):null,false);
  if(!limits.length){const note=el('span','small','Ingen alarmgrænse for vindstød.');plotKey.append(note);plotKey.hidden=false;}
 if(hours>8){const last=(localForecast??departureForecast)?.rows.filter(r=>Number.isFinite(r[field])).at(-1)?.at;if(!last||last<end-3600000){plotKey.append(el('span','small','Vejrudsigten rækker endnu ikke '+hours+' timer frem'+(last?' (seneste prognose kl. '+GraceLog.danishLocalTime(last)+')':'')+'. Opdatér vejrdata for at hente flere timer.'));plotKey.hidden=false;}}
 if(!visible.length){plotKey.append(el('span','small',visibility?'Ingen sigtbarhedsprognose tilgængelig. Opdatér vejrdata.':'Ingen gemte vinddata endnu. Opdatér vejrdata eller tilføj en egen måling.'));plotKey.hidden=false;}
 else if(visibility)source.append(el('p','small','Sigtbarhed er en prognose, ikke en faktisk måling. Advarsel ved sigt under din grænse eller varslet tåge.'));
 else if(!measured.length)source.append(el('p','small',mean?'Ingen målinger af '+GraceLog.dmiWindLabels.current+' gemt endnu.':'Ingen faktiske DMI-vindstødsmålinger gemt endnu. De åbne symboler er forventede vindstød fra vejrudsigten.'));
}
for(const id of ['cockpit-series-close','cockpit-series-dismiss'])$(id).addEventListener('click',()=>$('cockpit-chart-sources-details').close());
$('cockpit-history-toggle').addEventListener('change',()=>{const trip=activeQuickTrip();if(trip)renderCockpitWindChart(trip);});
$('cockpit-wind-chart-metric').addEventListener('change',()=>{const trip=activeQuickTrip();if(trip)renderCockpitWindChart(trip);});
$('cockpit-wind-chart-horizon').addEventListener('change',()=>{const trip=activeQuickTrip();if(!trip)return;renderCockpitWindChart(trip);const hours=cockpitWindHorizon(),last=cockpitWeatherAuto.extendedForecast?.rows.filter(r=>Number.isFinite(r.wind)||Number.isFinite(r.gust)).at(-1)?.at??0;if(hours>8&&last<Date.now()+(hours-1)*3600000&&!cockpitForecastRequest)refreshCockpitForecast(true);});
if(typeof ResizeObserver==='function')new ResizeObserver(()=>{if(view==='sailing'){const trip=activeQuickTrip();if(trip)renderCockpitWindChart(trip);}}).observe($('cockpit-wind-chart'));
function cockpitForecastPlace(forecast){
 if(!forecast)return '';
 if(forecast.port!=='Aktuel GPS-position')return routeDisplayName(forecast.port);
 if(!forecast.requested)return 'GPS';
 const nearest=gpsTripPlaces(forecast.requested).closest;
 return nearest&&nearest.distance<=1?'GPS · '+nearest.label:nearest?fmt(nearest.distance/1.852,1)+' sm fra '+nearest.label:'GPS · '+portCoordinatesText(forecast.requested);
}
function renderCockpitForecast(trip){
 resetCockpitWeatherTrip(trip);renderCockpitWindChart(trip);renderCockpitWeatherAutoStatus();
 if(cockpitForecastTrip!==trip.id){
  cockpitForecastTrip=trip.id;$('cockpit-forecast-status').textContent=cockpitWeatherAuto.status;
 }
 const panel=$('cockpit-forecast-panel');
 updateCockpitForecastButton();
 const forecast=cockpitForecastOf(trip);
 $('cockpit-forecast-title-place').textContent=forecast?' · '+cockpitForecastPlace(forecast):'';
 GraceUX.updateForecast(forecast,{pos:cockpitWeatherAuto.position,at:cockpitWeatherAuto.positionAt},Date.now(),GraceDmi.km,cockpitForecastPlace(forecast));
 $('cockpit-forecast-last-update').textContent='Senest opdateret: '+(forecast?GraceDmi.localTime(new Date(forecast.capturedAt).toISOString()):'–');
 if(panel.hidden)return;
 const source=$('cockpit-forecast-source');
 GraceUX.setText(source,forecast?'DMI · '+cockpitForecastPlace(forecast)+' · '+(trip.underwayForecast?'Undervejs':forecast.kind==='archive'?'Arkiveret':'Ved afgang'):'Ingen gemt vejrudsigt. Opdatér for aktuel position.',forecast?'DMI · '+cockpitForecastPlace(forecast).replace(' sm fra ',' nm from ')+' · '+(trip.underwayForecast?'Underway':forecast.kind==='archive'?'Archived':'At departure'):'No saved forecast. Refresh for current position.');
 source.title=forecast?'DMI HARMONIE AROME via Open-Meteo · '+portCoordinatesText(forecast.requested):'';
 renderStormAlert($('cockpit-storm-alert'),forecast?.rows??[]);renderVisibilityAlert($('cockpit-visibility-alert'),forecast?.rows??[]);
 if(forecast)fillForecastTable($('cockpit-forecast-table'),forecast.rows,trip);
 else $('cockpit-forecast-table').replaceChildren();
}
function forecastAtLastPlace(trip){
 for(const point of [...(trip.routePoints??[])].reverse()){
  const position=point.position??knownPosition(point.name);
  if(position)return {port:point.name,pos:position};
 }
 if(trip.via){
  const pos=trip.viaPosition??knownPosition(trip.via);
  if(pos)return {port:trip.via,pos};
 }
 const pos=trip.harbourPosition??knownPosition(trip.from);
 if(!pos)throw Error('Der mangler koordinater for de registrerede steder.');
 return {port:trip.from,pos};
}
async function backfillCockpitDmi(trip,actual,signal,now=Date.now()){
 const departureAt=GraceLog.danishUtc(trip.depart);
 const mean=Number.isFinite(actual?.speed)?{...actual,value:actual.speed}:null;
 const gust=actual?.gust??null;
 const departureWind=Number.isFinite(trip.departureWeather?.speed)?{...trip.departureWeather,value:trip.departureWeather.speed}:null;
 const metrics=[
  {key:'wind',parameter:'wind_speed',step:600000,old:trip.underwayDmiWind??[],initial:departureWind,latest:mean,max:100},
  {key:'gust',parameter:'wind_gust_always_past1h',step:3600000,old:trip.underwayDmiGust??[],initial:trip.departureWeather?.gust,latest:gust,max:150}
 ];
 const result={wind:[],gust:[],failed:false};
 await Promise.all(metrics.map(async m=>{
  const anchors=[...(m.initial?[m.initial]:[]),...m.old,...(m.latest?[m.latest]:[])];
  const end=m.latest?Math.min(now,Date.parse(m.latest.observedAt)):now-m.step;
  // Backfill older gaps without deleting history or delaying the live
  // forecast indefinitely. Rotate across day/station batches so an
  // unavailable older day cannot starve the other days.
  const groups=GraceLog.underwayDmiGaps(anchors,m.latest,departureAt,end,m.step);
  const batches=[];
  for(const group of groups){
   const days=new Map();
   for(const at of group.slots){const day=Math.floor(at/86400000);if(!days.has(day))days.set(day,[]);days.get(day).push(at);}
   for(const slots of days.values())batches.push({station:group.station,slots});
  }
  batches.sort((a,b)=>a.slots[0]-b.slots[0]);
  const start=batches.length?(cockpitWeatherAuto.backfillCursor[m.key]??0)%batches.length:0;
  let handled=0;const limit=Math.min(batches.length,6);
  for(;handled<limit;handled++){
   if(signal.aborted){result.failed=true;break;}
   const group=batches[(start+handled)%batches.length];
   try{const readings=await GraceDmi.observeWindSeries(group,m.parameter,signal);for(const reading of readings)result[m.key].push(reading);}
   catch{result.failed=true;}
  }
  cockpitWeatherAuto.backfillCursor[m.key]=batches.length?(start+handled)%batches.length:0;
  if(handled<batches.length)result.failed=true;

 }));
 return result;
}
async function refreshCockpitForecast(useGps,{automatic=false,manualAlarm=false}={}){
 const trip=activeQuickTrip();if(!trip||cockpitForecastRequest||automatic&&(!cockpitAutoEnabled||document.visibilityState==='hidden'))return;
 resetCockpitWeatherTrip(trip);
 const controller=new AbortController();cockpitForecastRequest=controller;cockpitForecastRequestMode=automatic?'auto':'manual';
 if(useGps)cockpitWeatherAuto.lastAttempt=Date.now();renderCockpitForecast(trip);
 const current=()=>activeQuickTrip()?.id===trip.id&&cockpitForecastRequest===controller&&(!automatic||cockpitAutoEnabled&&document.visibilityState!=='hidden')&&(!controller.signal.aborted||controller.signal.reason==='timeout');
 let timer;
 try{
  if(navigator.onLine===false)throw Error('Ingen internetforbindelse. Gemte vejrdata vises stadig.');
  setCockpitWeatherStatus(useGps?'Henter enhedens GPS-position…':'Finder seneste registrerede sted…');
  const location=useGps?await cockpitGpsPosition():forecastAtLastPlace(trip);
  if(!current())return;
  if(useGps){cockpitWeatherAuto.denied=false;cockpitWeatherAuto.positionAt=location.timestamp;cockpitWeatherAuto.position=location.pos;}
  setCockpitWeatherStatus('Henter lokal vejrudsigt og DMI-målinger…');
  timer=setTimeout(()=>controller.abort('timeout'),25000);
  const [forecast,observed,pressure]=await Promise.allSettled([fetchLiveForecast(location.port,location.pos,controller.signal,24),GraceDmi.observeCurrentWind(location.pos,controller.signal,Date.now(),{direction:false}),GraceDmi.observePressureTendency(location.pos,controller.signal)]);
  if(!current())return;
  const snapshot=forecast.status==='fulfilled'?forecast.value?.snapshot:null,actual=observed.status==='fulfilled'?observed.value:null;
  const pressureData=pressure.status==='fulfilled'?pressure.value:null;
  const updated=[],messages=[];
  const series=await backfillCockpitDmi(trip,actual,controller.signal);
  if(!current())return;
  if(series.wind.length||series.gust.length)messages.push('Efterhentet: '+series.wind.length+' middelvindsmålinger, '+series.gust.length+' vindstødsmålinger.');
  if(series.failed)messages.push('Manglende stationsmålinger forsøges efterhentet igen.');
  if(snapshot)updated.push('vejrudsigt');else messages.push('Vejrudsigt kunne ikke opdateres.');
  if(Number.isFinite(actual?.speed))updated.push(GraceLog.dmiWindLabels.current);else messages.push(actual?.meanReason||observed.reason?.meanReason||'Ingen ny '+GraceLog.dmiWindLabels.current+'.');
  if(actual?.gust)updated.push(GraceLog.dmiWindLabels.gust);else messages.push('Ingen nye data for '+GraceLog.dmiWindLabels.gust+'.');
  if(snapshot){const vis=GraceLog.visibilityAlertStatus(snapshot.rows,getLogSettings());if(vis.coverage===8)updated.push('sigtbarhed');else messages.push('Sigtbarhed tilgængelig i '+vis.coverage+' af 8 prognosetimer.');}
  const pressureStatus=GraceLog.pressureForecastStatus(snapshot?.rows),measuredPressure=GraceLog.pressureMeasuredStatus(pressureData);
  if(pressureStatus.complete&&measuredPressure.complete)updated.push('lufttryk');
  else {if(!pressureStatus.complete)messages.push('Lufttryksprognose mangler helt eller delvist.');if(!measuredPressure.complete)messages.push('Ingen målt 3-timers tryktendens.');}
  if(updated.length)messages.unshift('Opdateret: '+updated.join(', ')+'.');
  let changed=false;
  entries=entries.map(e=>{
   if(e.id!==trip.id)return e;
   const wind=GraceLog.mergeUnderwayDmiSeries(GraceLog.addUnderwayDmiWind(e.underwayDmiWind,actual),series.wind),gust=GraceLog.mergeUnderwayDmiSeries(GraceLog.addUnderwayDmiGust(e.underwayDmiGust,actual),series.gust,150);
   const windChanged=JSON.stringify(wind)!==JSON.stringify(e.underwayDmiWind??[]),gustChanged=JSON.stringify(gust)!==JSON.stringify(e.underwayDmiGust??[]);
   if(!snapshot&&!windChanged&&!gustChanged)return e;
   changed=true;return {...e,...(snapshot?{underwayForecast:snapshot}:{}),...(windChanged?{underwayDmiWind:wind}:{}),...(gustChanged?{underwayDmiGust:gust}:{}),updatedAt:new Date().toISOString()};
  });
  const saved=!changed||await persist();if(current()){if(snapshot)cockpitWeatherAuto.extendedForecast={...snapshot,rows:forecast.value.extendedRows};if(snapshot||Number.isFinite(actual?.speed)||Number.isFinite(actual?.gust?.value))recordCockpitWeatherSuccess(trip,snapshot?.capturedAt??Date.now());setCockpitWeatherStatus(messages.join(' ')+(saved?'':' Kun gemt i denne session.'));checkCockpitWindAlarm(trip,snapshot,actual,Date.now(),manualAlarm,pressureData);}
 }catch(error){
  if(current()){
   if(useGps&&!timer&&error?.code===1)cockpitWeatherAuto.denied=true;
   if(useGps&&!timer&&navigator.onLine!==false){
    timer=setTimeout(()=>controller.abort('timeout'),25000);
    try{
     const past=await backfillCockpitDmi(trip,null,controller.signal);
     if(current()&&(past.wind.length||past.gust.length)){
      entries=entries.map(e=>e.id===trip.id?{...e,underwayDmiWind:GraceLog.mergeUnderwayDmiSeries(e.underwayDmiWind,past.wind),underwayDmiGust:GraceLog.mergeUnderwayDmiSeries(e.underwayDmiGust,past.gust,150),updatedAt:new Date().toISOString()}:e);
      await persist();
     }
    }catch{}
    clearTimeout(timer);timer=null;
   }
   if(!current())return;
   setCockpitWeatherStatus(useGps&&!timer&&navigator.onLine!==false?'GPS kunne ikke hentes. '+gpsPositionRetryError(error,'Hent vejrdata')+' Gemte vejrdata bevares.':(error?.message||'Vejrdata kunne ikke hentes.')+' Gemte vejrdata bevares.');
   checkCockpitWindAlarm(trip,null,null,Date.now(),manualAlarm);
  }
 }finally{
  clearTimeout(timer);
  if(cockpitForecastRequest===controller){cockpitForecastRequest=null;cockpitForecastRequestMode='';const active=activeQuickTrip();if(active)renderCockpitForecast(active);else resetCockpitWeatherTrip(null);if(cockpitResumePending){cockpitResumePending=false;resumeCockpitWeather();}}
 }
}
async function saveCockpitDeletion(e,replacement,focusId){
 const raw=GraceLog.clean({...replacement,updatedAt:new Date().toISOString()},{imported:true});
 const previous=entries;entries=entries.map(trip=>trip.id===e.id?raw:trip);
 if(!await persist()){entries=previous;toast('Sletningen kunne ikke gemmes. Posten er bevaret.',true);return;}
 renderAll();$(focusId).focus({preventScroll:true});toast('Registreringen er slettet.');
}
function renderCockpitObservations(trip){
 const host=$('cockpit-observations');host.replaceChildren();
 const records=GraceLog.measurementRecords(trip).sort((a,b)=>(a.at||'9999').localeCompare(b.at||'9999'));
 if(!records.length)return;
 for(const record of records){
  const {wind,speed,at}=record,card=el('article','cockpit-observation');
  const values=[wind?ownObservationText({...wind,location:null}):'',speed?(at?'Bådens fart ':'Maks. fart ')+unit(speed.knots,'kn',2):''].filter(Boolean).join(' · ');
  const title=at?dtformat(at):'Tidspunkt ikke registreret';
  card.append(el('p','cockpit-observation-values',values));
  const tools=el('div','cockpit-record-tools');tools.append(el('span','small',title));
  const remove=el('button','button compact','Slet');remove.type='button';
  remove.setAttribute('aria-label','Slet måling: '+title+' '+values);
  remove.addEventListener('click',()=>{
   if(activeQuickTrip()!==trip||!confirm(GracePreferences.t('Slet målingen '+title+'?\n'+values)))return;
   saveCockpitDeletion(trip,GraceLog.withoutMeasurement(trip,record),'cockpit-wind-add');
  });
  tools.append(remove);card.append(tools);
  const place=windLocationText(wind?.location??speed?.location,at);
  if(place)card.append(el('p','small',place));
  const windPos=wind?.location?.position,speedPos=speed?.location?.position;
  const conflicting=windPos&&speedPos&&(windPos.lat!==speedPos.lat||windPos.lon!==speedPos.lon);
  if(!place)card.append(el('p','small','Position ikke registreret'));
  if(conflicting)card.append(el('p','small','Vind og fart har forskellige positioner; afstand beregnes ikke.'));
  card.timeline={at,position:conflicting?null:windPos??speedPos??null,kind:'measurement'};host.append(card);
 }
}
function renderCockpit(){
 const e=activeQuickTrip();if(!e)return;
 $('cockpit-route-title').textContent=routeText(e);$('cockpit-status').hidden=storageOk;$('cockpit-status').textContent=storageOk?'':'Kun gemt i denne session · tag sikkerhedskopi';
 $('cockpit-depart').textContent=weekdayNames[tripWeekday(e.depart)]+' '+dtformat(e.depart);GraceUX.setText($('cockpit-duration'),...GraceUX.elapsedLabel(GraceLog.elapsedHours(e.depart,nowLocal())));
 const crew=safetyCrewStatus(entries);$('cockpit-crew').textContent=crew.count===null?'Ikke angivet':crew.count+(crew.count===1?' person':' personer');
 renderCockpitObservations(e);
 appendRouteSteps($('cockpit-points'),e,(id,name)=>{
  if(activeQuickTrip()!==e||!confirm(GracePreferences.t('Slet registreringen for '+routeDisplayName(name)+'?')))return;
  const routePoints=(e.routePoints??[]).filter(point=>point.id!==id);
  const clearLegacy=id==='legacy'||GraceLog.nameKey(e.via)===GraceLog.nameKey(name)&&!routePoints.some(point=>GraceLog.nameKey(point.name)===GraceLog.nameKey(name));
  saveCockpitDeletion(e,{...e,routePoints,...(clearLegacy?{via:'',viaPosition:null}:{})},'cockpit-point-add');
 });
 alignCockpitTimeline();
 renderCockpitForecast(e);queueMicrotask(()=>autoCockpitWeatherTick());
}
function alignCockpitTimeline(){
 const distanceHelp=$('cockpit-distance-help');distanceHelp.hidden=true;
 const rows=[...$('cockpit-points').children,...$('cockpit-observations').children].filter(n=>n.timeline);
 // With minute precision a place and an observation in the same minute are
 // tied. Avoid inventing an order or distance within such a tie.
 rows.sort((a,b)=>(a.timeline.at||'9999').localeCompare(b.timeline.at||'9999'));
 let previous=null;
 for(const [i,row] of rows.entries()){
  const data=row.timeline,next=rows[i+1]?.timeline;
  row.style.setProperty('--timeline-row',String(i+2));
  if(data.at&&previous?.at&&data.at!==previous.at&&data.position&&previous.position&&(!next||next.at!==data.at)&&!previous.tied){
   const distance=GraceDmi.km(previous.position,data.position)/1.852;
   if(Number.isFinite(distance))distanceHelp.hidden=false;
   const line=el('p','small timeline-distance',fmt(distance,2)+' sm i fugleflugt fra forrige registrering');
   line.dataset.en=fmt(distance,2)+' NM straight-line from previous record';row.append(line);
  }else if(data.at&&previous?.at){
   const text=data.at===previous.at||next?.at===data.at||previous.tied?'Samme minut: rækkefølge og afstand er ikke bestemt.':'Afstand ikke beregnet · position mangler.';
   const line=el('p','small timeline-distance',text);row.append(line);
  }
  previous={...data,tied:!!data.at&&(data.at===previous?.at||data.at===next?.at)};
 }
}
let cockpitEntryMode='',cockpitEntryTrip='';
function createPlaceCapture({input,host,button,clear,status,isOpen,onPlaceChange=()=>{},autoNearby=false},previous={}){
 let gps=null,registry=null,generation=0,suggestedName='',userEdited=false;
 const prompt=el('div','gps-place-prompt');prompt.hidden=true;host.after(prompt);
 function clearPrompt(){prompt.replaceChildren();prompt.hidden=true;}
 function show(reset=false){
  const p=gps??registry;
  clear.hidden=!gps;
  status.textContent=p?portCoordinatesText(p)+(gps&&Number.isFinite(gps.accuracy)?' · Nøjagtighed ca. '+fmt(gps.accuracy,0)+' m':''):'';
  onPlaceChange(!!(input.value.trim()||p),reset);
 }
 const search=setupPlaceSearch(input,host,place=>{
  ++generation;suggestedName='';userEdited=true;button.disabled=false;registry=knownPosition(place.label);clearPrompt();show(true);
 },()=>{++generation;suggestedName='';userEdited=true;button.disabled=false;clearPrompt();registry=knownPosition(input.value.trim());show();});
 function reset(initial={}){
  ++generation;suggestedName='';userEdited=!!initial.name;input.value=initial.name??'';button.disabled=false;
  gps=initial.positionAt&&initial.position?{...initial.position,accuracy:initial.accuracy,positionAt:initial.positionAt}:null;
  registry=gps?null:initial.position??null;
  search.clear();clearPrompt();show(true);
 }
 function locate(automatic=false){
  const gen=++generation;clearPrompt();status.textContent='Henter aktuel GPS-position…';if(!automatic){status.tabIndex=-1;status.focus({preventScroll:true});}button.disabled=true;
  requestSharedPosition(g=>{
   if(gen!==generation||!isOpen())return;button.disabled=false;
   const {latitude:lat,longitude:lon,accuracy}=g.coords;
   if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180){status.textContent='Ingen gyldig GPS-position modtaget.';return;}
   const measured={lat,lon,accuracy,positionAt:new Date(g.timestamp).toISOString()};
   search.clear();
   const nearest=gpsPlaceSuggestions(measured).filter(isNamedGpsPlace).sort((a,b)=>a.distance-b.distance)[0];
   if(suggestedName&&input.value===suggestedName)input.value='';
   suggestedName='';gps=measured;registry=null;
   const closeEnough=nearest&&nearest.distance<=(autoNearby?1:Math.min(.3,Math.max(.1,(Number.isFinite(accuracy)?accuracy:0)/1000)));
   if(!input.value.trim()&&closeEnough&&(!automatic||!userEdited)){input.value=nearest.label;suggestedName=nearest.label;}
   show(true);
   if(!input.value.trim()&&nearest&&nearest.distance<=1){
    prompt.append(placeSuggestionButton(nearest,p=>{input.value=p.label;suggestedName=p.label;clearPrompt();show(true);},'Foreslået sted · '+fmt(nearest.distance,1)+' km væk'));
    prompt.hidden=false;
   }
  },error=>{if(gen===generation&&isOpen()){button.disabled=false;status.textContent=gpsPositionRetryError(error,button.textContent.trim());}},true,15000);
 }
 button.addEventListener('click',()=>locate());
 clear.addEventListener('click',()=>{++generation;if(autoNearby&&suggestedName&&input.value===suggestedName){input.value='';suggestedName='';userEdited=true;}gps=null;registry=knownPosition(input.value.trim());button.disabled=false;clearPrompt();show();});
 reset(previous);
 return {reset,locate,select:search.select,value(){
  const name=input.value.trim(),p=gps??registry??(name?knownPosition(name):null);
  if(!name&&!p)return null;
  return {name,position:p?{lat:p.lat,lon:p.lon}:null,...(gps?{positionAt:gps.positionAt,accuracy:gps.accuracy}:{})};
 }};
}
const cockpitPlaceCapture=createPlaceCapture({input:$('cockpit-entry-place'),host:$('cockpit-place-options'),button:$('cockpit-use-gps'),clear:$('cockpit-clear-gps'),status:$('cockpit-position-status'),isOpen:()=>$('cockpit-entry-dialog').open,onPlaceChange:(filled,reset)=>syncRecentDisclosure($('cockpit-recent-point'),filled,reset)});
const quickWindPlaceCapture=createPlaceCapture({input:$('quick-wind-place'),host:$('quick-wind-place-options'),button:$('quick-wind-use-gps'),clear:$('quick-wind-clear-gps'),status:$('quick-wind-position-status'),isOpen:()=>$('quick-wind-dialog').open,autoNearby:true,onPlaceChange:(_filled,reset)=>{const recent=$('quick-wind-recent-place');if(recent.dataset.userToggled!=='true')syncRecentDisclosure(recent,!!$('quick-wind-place').value.trim(),reset);}});
$('quick-wind-recent-place').querySelector('summary').addEventListener('click',()=>$('quick-wind-recent-place').dataset.userToggled='true');
const {clear:clearRefuelPlaceSearch}=setupPlaceSearch($('refuel-place'),$('refuel-place-options'));
function openCockpitEntry(mode){
 const e=activeQuickTrip();if(!e)return;cockpitEntryMode=mode;cockpitEntryTrip=e.id;cockpitPlaceCapture.reset();
 $('cockpit-entry-title').textContent=mode==='point'?'Registrér sted undervejs':'Redigér notater';
 $('cockpit-entry-time').value=nowLocal();$('cockpit-entry-place').value='';$('cockpit-entry-note').value=e.notes||'';$('cockpit-entry-followup').checked=e.notesFollowUp===true;$('cockpit-entry-maintenance').value=e.maintenance||'';$('cockpit-maintenance-followup').checked=e.maintenanceFollowUp===true;
 $('cockpit-point-fields').hidden=mode!=='point';$('cockpit-entry-time').required=mode==='point';
 $('cockpit-entry-note-field').hidden=mode!=='note';
 if(mode==='point')renderRecents();
 $('cockpit-entry-place').required=false;$('cockpit-entry-note').required=false;$('cockpit-entry-error').hidden=true;const heading=$('cockpit-entry-title');heading.tabIndex=-1;heading.setAttribute('autofocus','');$('cockpit-entry-dialog').showModal();heading.focus({preventScroll:true});
 if(mode==='point')cockpitPlaceCapture.locate(true);
}
$('cockpit-entry-form').addEventListener('submit',async ev=>{
 ev.preventDefault();const error=$('cockpit-entry-error');error.hidden=true;
 try{
  const e=entries.find(x=>x.id===cockpitEntryTrip&&x.quickActive&&!x.arrive),at=$('cockpit-entry-time').value;
  if(!e)throw Error('Sejladsen er ikke længere i gang.');
  const raw={...e,updatedAt:new Date().toISOString()};
  if(cockpitEntryMode==='point'){
   if(!GraceLog.localDateValid(at)||at<e.depart||at>nowLocal())throw Error('Tidspunktet skal ligge mellem afgang og nu.');
   const location=cockpitPlaceCapture.value();if(!location)throw Error('Indtast et sted, eller hent din aktuelle GPS-position.');
   const name=location.name||'GPS-position · '+portCoordinatesText(location.position,false,'dmm');
   raw.routePoints=[...(e.routePoints??[]),{id:id(),at,...location,name}];
  }else {raw.notes=$('cockpit-entry-note').value.trim();raw.maintenance=$('cockpit-entry-maintenance').value.trim();raw.notesFollowUp=$('cockpit-entry-followup').checked;raw.maintenanceFollowUp=$('cockpit-maintenance-followup').checked;}
  const clean=GraceLog.clean(raw,{imported:true});entries=entries.map(x=>x.id===e.id?clean:x);rememberPlaces([clean]);const saved=await persist();cockpitPlaceCapture.reset();$('cockpit-entry-dialog').close();renderAll();toast(saved?'Registrering gemt.':'Gemt i denne session. Gem en sikkerhedskopi.',!saved);
 }catch(err){error.textContent=err.message;error.hidden=false;}
});
for(const k of ['close','cancel'])$('cockpit-entry-'+k).addEventListener('click',()=>{cockpitPlaceCapture.reset();$('cockpit-entry-dialog').close();});
$('cockpit-wind-add').addEventListener('click',()=>openQuickWind());
$('cockpit-note-add').addEventListener('click',()=>openCockpitEntry('note'));
$('cockpit-point-add').addEventListener('click',()=>openCockpitEntry('point'));
function updateCockpitForecastButton(){
 const open=!$('cockpit-forecast-panel').hidden,button=$('cockpit-forecast-btn');
 button.setAttribute('aria-expanded',String(open));button.textContent=open?'Skjul vejrudsigt':'Vis vejrudsigt';
}
function hideCockpitForecast({returnToButton=false}={}){
 $('cockpit-forecast-panel').hidden=true;updateCockpitForecastButton();
 if(returnToButton){$('cockpit-forecast-btn').scrollIntoView({block:'center',behavior:'auto'});$('cockpit-forecast-btn').focus({preventScroll:true});}
}
$('cockpit-forecast-btn').addEventListener('click',()=>{
 const trip=activeQuickTrip();if(!trip)return;
 const panel=$('cockpit-forecast-panel');if(!panel.hidden){hideCockpitForecast();return;}
 panel.hidden=false;renderCockpitForecast(trip);panel.scrollIntoView({block:'start',behavior:'auto'});$('cockpit-forecast-title').focus({preventScroll:true});
});
$('cockpit-forecast-close').addEventListener('click',()=>hideCockpitForecast({returnToButton:true}));
$('cockpit-finish').addEventListener('click',()=>openQuickTrip(activeQuickTrip()));
$('cockpit-cancel-trip').addEventListener('click',()=>{const trip=activeQuickTrip();$('cockpit-more').open=false;if(trip)deleteTrip(trip);});
document.addEventListener('click',event=>{const menu=$('cockpit-more');if(menu.open&&!menu.contains(event.target))menu.open=false;});
$('cockpit-more').addEventListener('keydown',event=>{if(event.key==='Escape'&&$('cockpit-more').open){event.preventDefault();$('cockpit-more').open=false;$('cockpit-more').querySelector('summary').focus();}});
$('cockpit-edit').addEventListener('click',()=>{const e=activeQuickTrip();if(e){$('cockpit-more').open=false;openForm(e);}});
for(const v of ['safety','log'])$('cockpit-'+v).addEventListener('click',()=>navigate(v));
$('cockpit-trim').addEventListener('click',()=>{
 const {wind,gust,gustFromForecast,windFromForecast,windOrigin}=trimWindUnderway(activeQuickTrip());
 navigate('trim');
 const slider=$('trim-wind');
 if(Number.isFinite(wind))slider.value=String(Math.min(Number(slider.max),wind));
 $('trim-gust').value=Number.isFinite(gust)?String(gust):'';
 $('trim-gust-source').textContent=Number.isFinite(gust)?(gustFromForecast?GraceLog.dmiWindLabels.forecastGust:GraceLog.windLabels.ownGust):'';$('trim-gust-source').hidden=!Number.isFinite(gust);
 slider.dispatchEvent(new Event('input'));
 $('trim-wind-source').textContent=Number.isFinite(wind)?(windFromForecast?GraceLog.dmiWindLabels.forecastMean:windOrigin==='legacy'?'Typisk vind (arkiv)':GraceLog.windLabels.ownWind):'';$('trim-wind-source').hidden=!Number.isFinite(wind);
 if(wind===null)toast('Ingen egen vindstyrke eller aktuel timeprognose. Vælg vindhastighed i Trimguide.');
});
let trimDmiRequest=null,trimDmiRecord=null,trimDmiApplying=false;
const trimDmiPanel=$('trim-dmi-fetch').closest('details');
function fillTrimDmiPlaces(){
 const select=$('trim-dmi-place'),old=select.value||'gps';
 const options=[new Option('Aktuel GPS-position','gps'),...GracePorts.records.filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon)).sort((a,b)=>a.name.localeCompare(b.name,'da')).map(p=>new Option(p.label||p.name,String(p.id)))];
 options[0].dataset.en='Current GPS position';select.replaceChildren(...options);select.value=options.some(o=>o.value===old)?old:'gps';
}
trimDmiPanel.addEventListener('toggle',()=>{if(trimDmiPanel.open)fillTrimDmiPlaces();});
function trimDmiSourceText(reading,location){
 const distance=Number.isFinite(reading.distanceKm)?' · '+unit1(reading.distanceKm,'km')+' fra '+location:' · '+location;
 return (reading.stationName||('DMI-station '+(reading.stationId||'ukendt')))+distance+' · Målt '+GraceDmi.localTime(reading.observedAt);
}
function renderTrimDmiAge(){
 if(!trimDmiRecord||trimDmiRequest)return;
 const age=GraceUX.refreshLabel(trimDmiRecord.fetched,Date.now(),false),where=trimDmiRecord.location,adjusted=trimDmiRecord.meanChanged||trimDmiRecord.gustChanged;
 GraceUX.setText($('trim-dmi-status'),(adjusted?'DMI-værdier hentet for ':'DMI-vind hentet for ')+where+' · '+age[0]+(adjusted?' · Værdier er efterfølgende justeret.':''),(adjusted?'DMI values retrieved for ':'DMI wind retrieved for ')+where+' · '+age[1]+(adjusted?' · Values subsequently adjusted.':''));
}
function manualTrimWind(kind){
 if(trimDmiApplying)return;
 if(trimDmiRequest)trimDmiRequest.abort();
 const source=$(kind==='mean'?'trim-wind-source':'trim-gust-source');source.hidden=true;source.textContent='';
 if(trimDmiRecord){trimDmiRecord[kind==='mean'?'meanChanged':'gustChanged']=true;renderTrimDmiAge();}
}
$('trim-wind').addEventListener('input',()=>manualTrimWind('mean'));
$('trim-gust').addEventListener('input',()=>manualTrimWind('gust'));
$('trim-dmi-fetch').addEventListener('click',async()=>{
 if(trimDmiRequest)return;
 const request=new AbortController();trimDmiRequest=request;let succeeded=false;
 const button=$('trim-dmi-fetch'),select=$('trim-dmi-place'),status=$('trim-dmi-status');button.disabled=select.disabled=true;
 GraceUX.setText(status,'Henter DMI-vind…','Retrieving DMI wind…');
 const timer=setTimeout(()=>request.abort(),25000);
 try{
  let location,pos;
  if(select.value==='gps'){const g=await requestGeneralGps();pos={lat:g.coords.latitude,lon:g.coords.longitude};location='Aktuel GPS-position';}
  else {const p=GracePorts.records.find(p=>String(p.id)===select.value);if(!p)throw Error('Stedet er ikke længere tilgængeligt.');pos={lat:p.lat,lon:p.lon};location=p.name;}
  if(request.signal.aborted)throw Error('Hentningen blev afbrudt.');
  const data=await GraceDmi.observeCurrentWind(pos,request.signal,Date.now(),{direction:false});
  if(request.signal.aborted)throw Error('Hentningen blev afbrudt.');
  const mean=Number.isFinite(data.speed)&&data.speed>=0&&data.speed<=Number($('trim-wind').max)&&Number.isFinite(Date.parse(data.observedAt))&&Number.isFinite(Date.parse(data.fetchedAt));
  const gust=Number.isFinite(data.gust?.value)&&data.gust.value>=0&&data.gust.value<=60&&Number.isFinite(Date.parse(data.gust.observedAt))&&Number.isFinite(Date.parse(data.gust.fetchedAt));
  if(!mean&&!gust)throw Error('Ingen aktuelle målinger inden for indtastningsområdet. Dine værdier er bevaret.');
  trimDmiApplying=true;
  if(mean){$('trim-wind').value=String(data.speed);$('trim-wind').dispatchEvent(new Event('input'));const source=$('trim-wind-source');source.hidden=false;source.textContent=GraceLog.dmiWindLabels.current+' · '+trimDmiSourceText(data,location);}
  if(gust){$('trim-gust').value=String(data.gust.value);$('trim-gust').dispatchEvent(new Event('input'));const source=$('trim-gust-source');source.hidden=false;source.textContent=GraceLog.dmiWindLabels.gust+' · '+trimDmiSourceText(data.gust,location);}
  if(!mean){const source=$('trim-wind-source');source.hidden=false;source.textContent='Ingen ny middelvind; den tidligere vindværdi er bevaret. '+(data.meanReason||'');}
  if(!gust){const source=$('trim-gust-source');source.hidden=false;source.textContent='Ingen nye vindstød; den tidligere indtastning er bevaret.';}
  trimDmiRecord={location,fetched:Date.parse(mean?data.fetchedAt:data.gust.fetchedAt),meanChanged:false,gustChanged:false};succeeded=true;
 }catch(error){GraceUX.setText(status,'DMI-vind blev ikke opdateret. '+(request.signal.aborted?'Hentningen blev afbrudt.':error.message||'Kontrollér GPS og forbindelse.'),'DMI wind was not updated. Check location and connection.');}
 finally{clearTimeout(timer);trimDmiApplying=false;trimDmiRequest=null;button.disabled=select.disabled=false;if(succeeded){status.dataset.failed='false';renderTrimDmiAge();}else status.dataset.failed='true';}
});
window.setInterval(()=>{if(view==='trim'&&trimDmiRecord&&$('trim-dmi-status').dataset.failed!=='true')renderTrimDmiAge();},60000);
$('cockpit-forecast-position').addEventListener('click',()=>refreshCockpitForecast(true));
if(typeof window.setInterval==='function')window.setInterval(()=>{autoCockpitWeatherTick();if(view==='sailing'){const e=activeQuickTrip();if(e){GraceUX.setText($('cockpit-duration'),...GraceUX.elapsedLabel(GraceLog.elapsedHours(e.depart,nowLocal())));renderCockpitWindChart(e);renderCockpitWeatherAutoStatus();GraceUX.updateForecast(cockpitForecastOf(e),{pos:cockpitWeatherAuto.position,at:cockpitWeatherAuto.positionAt},Date.now(),GraceDmi.km,cockpitForecastPlace(cockpitForecastOf(e)));};}},60000);
function appendMetricExplanation(card,label,explanation){
 const info=el('details','metric-explanation'),summary=el('summary','');summary.setAttribute('aria-label','Forklaring: '+label);summary.title='Vis forklaring';
 info.append(summary,typeof explanation==='string'?el('p','',explanation):explanation);card.append(info);return info;
}
function comparisonErrorDetails(m){
 const multiple=m.count>1,rounded=fixed1(Math.abs(m.bias)),zero=rounded==='0,0';
 const signed=(zero?'':m.bias>0?'+':'−')+rounded+' m/s';
 const label=multiple?term('bias'):'Afvigelse med fortegn';
 const direction=zero?(multiple?'Ingen nettoafvigelse efter afrunding.':'Ingen afvigelse efter afrunding.'):(term('forecast')==='DMI-vejrudsigt'?'DMI-vejrudsigten':term('forecast'))+' var '+(multiple?'i gns. ':'')+(m.bias>0?'for høj.':'for lav.');
 const englishDirection=zero?'No net error after rounding.':'The DMI forecast was '+(multiple?'on average ':'')+(m.bias>0?'too high.':'too low.');
 return [
  [multiple?'Fejlens gennemsnitlige størrelse, uanset fortegn.':'Fejlens størrelse i én hel klokketime, uanset fortegn.',multiple?'Average size of the hourly errors, regardless of sign.':'Size of the error in one complete clock hour, regardless of sign.'],
  [label+': '+signed,(multiple?'Mean signed error':'Signed error')+': '+signed,null,'metric-value'],
  [direction+(multiple?' Over- og undervurderinger kan udligne hinanden.':''),englishDirection+(multiple?' Over- and underestimates can cancel out.':'')],
  ...(multiple?[['Gennemsnit af de samme sammenlignede timer:','Averages over the same paired hours:']]:[])
 ];
}
const comparisonRoundingDetail=['Gennemsnittene er afrundet hver for sig.','The averages are rounded separately.'];
function forecastMetricExplanation(key){
 const copy=el('div','forecast-metric-copy'),method=el('p');
 if(key==='gust')method.textContent='For hver klokketime under sejladsen sammenligner appen det højeste målte 3-sekunders vindstød på DMI’s station med det højeste forventede vindstød i DMI-vejrudsigten for samme time. Ved kl. 14.00 dækker begge værdier fx perioden fra kl. 13.00 til 14.00.';
 else{
  method.append(document.createTextNode('DMI-måling · time-middelvind sammenlignes med den forventede vindhastighed i DMI-vejrudsigten ved klokkeslættet '),el('em','','(bemærk, at måleperioderne er forskellige)'),document.createTextNode('.'));
  const periods=el('p','forecast-period-detail');
  periods.append(el('strong','','Eksempel kl. 14.00: '),document.createTextNode('DMI-måling · time-middelvind er den gennemsnitlige vindhastighed fra kl. 13.00 til 14.00 (normalt seks 10-minutters målinger). DMI-vejrudsigten viser derimod den forventede vindhastighed ved kl. 14.00 – ikke gennemsnittet for den foregående time. Hvis vinden ændrer sig i løbet af timen, kan værdierne derfor afvige, selv om udsigten rammer godt ved klokkeslættet.'));
  copy.append(method,periods);
 }
 if(key==='gust')copy.append(method);
 const metrics=el('p');
 metrics.append(el('strong','',term('mae')),document.createTextNode(' er gennemsnittet af afvigelsernes størrelse time for time (uden fortegn). Det er ikke forskellen mellem gennemsnitlig vejrudsigt og gennemsnitlig måling. Jo tættere på 0, jo mindre afvigelse. Begge kildegennemsnit afrundes først til visning, så forskellen mellem de viste værdier kan afvige lidt fra den beregnede afvigelse med fortegn. '),el('strong','',term('bias')),document.createTextNode(' viser gennemsnittet af '),el('em','','vejrudsigt minus måling'),document.createTextNode(' ('),el('strong','','+'),document.createTextNode(' for høj, '),el('strong','','−'),document.createTextNode(' for lav), hvor over- og undervurderinger kan udligne hinanden.'));
 const basis=el('p');basis.append(el('em','','Begge gennemsnit bruger kun hele klokketimer, der ligger helt inden for sejladsen, med både en måling og en udsigt.'));
 copy.append(metrics,basis);return copy;
}
function shortWindHour(at){
 const start=at-3600000;
 const date=new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',day:'2-digit',month:'2-digit',year:'numeric'});
 const clock=new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 return date.format(start)+' · kl. '+clock.format(start)+'–'+(date.format(start)!==date.format(at)?date.format(at)+' kl. ':'')+clock.format(at);
}
function windMetricText(tag,cls,da,en){const node=el(tag,cls,da);if(en)node.dataset.en=en;return node;}
function appendWindMetricCard(kpis,{kind,label,en,value,valueEn,details,explanation,trip,annualLink}){
 const k=el('div','analysis-kpi');k.dataset.kind=kind;k.toggleAttribute('data-missing',value==='Ingen data'||value==='–');
 k.append(windMetricText('span','',label,en),windMetricText('strong','',value,valueEn||(value==='Ingen data'?'No data':null)));
 const folded=el('div','wind-card-folded');
 for(const [da,english,source,style] of details){
  const target=(!['comparison','max-error'].includes(kind)||/^(Fejlens|Over- og|Gennemsnittene|Gennemsnit af de samme)/.test(da))?folded:k;
  if(style==='metric-value'){target.append(windMetricText('strong','comparison-secondary-value',da,english));}
  else if(source){const pair=el('div','analysis-source-pair');pair.append(windMetricText('span','source-value',da,english),windMetricText('span','source-meta',source[0],source[1]));target.append(pair);}
  else target.append(windMetricText('span','analysis-kpi-detail',da,english));
 }
 if(trip){
  const button=el('button','button compact annual-wind-trip-link','Vis vejranalyse');
  button.type='button';button.dataset.tripId=trip.id;button.setAttribute('aria-label','Vis vejranalyse · '+tripDateWithCrew(trip)+' · '+routeText(trip));
  button.addEventListener('click',()=>{const current=entries.find(e=>e.id===trip.id);if(current){showAnalysis(current);if(view==='analysis'){const heading=$('view-analysis').querySelector('h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}window.scrollTo({top:0,left:0,behavior:'instant'});}}});
  k.append(button);
 }
 if(annualLink){
  const link=el('a','button compact annual-forecast-link','Vis på årsoversigten');
  link.href='#annual-forecast-chart';link.dataset.annualForecastLink=annualLink.mode;
  link.setAttribute('aria-label','Vis '+(annualLink.metric==='gust'?term('gust'):term('mean'))+' · '+(annualLink.mode==='absolute'?term('mae'):annualLink.mode==='signed'?term('bias'):term('maxDeviation')+' med fortegn')+' på årsoversigten');
  link.addEventListener('click',event=>{event.preventDefault();showAnnualForecastForAnalysis(annualLink.trip,annualLink.mode,annualLink.metric,annualLink.at);});
  k.append(link);
 }
 appendMetricExplanation(k,label,explanation);const info=k.querySelector('.metric-explanation');if(folded.childNodes.length&&info)info.insertBefore(folded,info.children[1]??null);kpis.append(k);
}
function appendPeriodWindSourceInfo(explanation,metric){
 const info=typeof explanation==='string'?el('div','forecast-metric-copy'):explanation;
 if(typeof explanation==='string')info.append(el('p','',explanation));
 if(metric.stations?.length)info.append(el('p','small','Målestationer: '+metric.stations.join(', ')));
 if(metric.ports?.length)info.append(el('p','small','Vejrudsigtens steder: '+metric.ports.map(routeDisplayName).join(', ')));
 return info;
}
function annualWindRouteDetail(trip,measurementDates=[]){
 const departureDate=trip.depart.slice(0,10),crew=typeof trip.crew==='string'?trip.crew.trim().replace(/\s+/g,' '):'';
 return [[...(!measurementDates.includes(departureDate)?['Afgang: '+dformat(trip.depart)]:[]),...(crew?[crew]:[]),routeText(trip)].join(' · ')];
}
function annualWindHourDates(at){
 return Number.isFinite(at)?[GraceLog.danishLocalTime(at-3600000).slice(0,10),GraceLog.danishLocalTime(at).slice(0,10)]:[];
}
function renderPeriodWindMetrics(host,list,quality,year,scopeLabel=''){
 const o=GraceLog.periodWindObservations(list),section=el('div','analysis-wind-metrics annual-wind-metrics wind-comparison-cards');
 const stationSummary=names=>names.length===1?'Målestation: '+names[0]:names.length?'Målestationer: '+names.length:'Målestationer ikke registreret';
 const timeDetail=at=>[at?dtformat(at):'Målingen har ikke et registreret tidspunkt'];
 const value=record=>record?unit1(record.value,'m/s'):'Ingen data';
 const ownCard=(key,record)=>({kind:'own',label:term(key==='gust'?'ownGust':'ownWind'),en:key==='gust'?'Grace · highest onboard gusts · highest in period':'Grace · true wind speed · highest in period',value:value(record),
  details:[[term('own')+' · '+GraceVessel.name],...(record?[timeDetail(record.observation.at),annualWindRouteDetail(record.trip,record.observation.at?[record.observation.at.slice(0,10)]:[])]:[])],trip:record?.trip,
  explanation:key==='gust'?'Største af egne registrerede vindstød på afsluttede sejladser i perioden.':'Højeste registrerede sande vindhastighed (TWS) på afsluttede sejladser i perioden. Målinger i knob omregnes til m/s. Egne vindstød indgår ikke.'});
 const dmiRecordCard=(kind,label,en,record,period,explanation)=>({kind,label:term(label),en,value:value(record),trip:record?.trip,
   details:[[period],...(record?[[stationSummary([record.trip.windHistory.stationName])],[shortWindHour(Date.parse(record.point.to))],annualWindRouteDetail(record.trip,annualWindHourDates(Date.parse(record.point.to)))]:[['Ingen DMI-målinger i hele klokketimer']])],explanation});
 const dmiCards={
  gust:dmiRecordCard('dmi','dmiGust','DMI observation · gust (hourly max.) · highest',o.dmiGust,'Hele klokketimer','Det højeste registrerede 3-sekunders vindstød på en DMI-målestation i alle hele klokketimer inden for afsluttede sejladser i perioden. Ikke en måling ombord.'),
  wind:dmiRecordCard('dmi','dmiHourMax','Maximum observed DMI hourly mean wind',o.dmiMeanMax,GraceLog.dmiWindLabels.hourly,'Det højeste af DMI-stationernes målte timemidler i alle hele klokketimer inden for afsluttede sejladser i perioden. Ikke gennemsnittet af hele perioden og ikke et vindstød.'),
  peak:dmiRecordCard('dmi-peak','dmiPeak','DMI observation · 10-min mean wind (max.)',o.dmiPeak,'Hele klokketimer','Den højeste 10-minutters middelvind rapporteret af DMI for én hel klokketime inden for afsluttede sejladser i perioden. Klokkeslættet angiver den time, hvor maksimum blev målt, ikke det præcise 10-minutters interval. Ikke vindstød eller timemiddelvind.')
 };
 if($('annual-forecast-chart').hidden)section.append(el('p','small',(scopeLabel||(year?'Hele '+year:'Hele den valgte periode'))+' · '+sejladsCount(o.voyages)+' (afsluttede, grupperet efter afgangstidspunkt).'));
 const names=[...new Set(list.map(t=>t.windHistory?.stationName).filter(Boolean))],ports=[...new Set(list.map(t=>t.departureForecast?.port).filter(Boolean))];
 if($('annual-forecast-chart').hidden){const sources=el('div','wind-comparison-sources');sources.append(el('span','small','Målestationer: '+(names.length?names.join(', '):'Ingen data')),el('span','small','DMI HARMONIE AROME'+(ports.length?' · '+ports.map(routeDisplayName).join(', '):' · Ingen data')));section.append(sources);}
 for(const [key,name] of [['wind',term('mean')],['gust',term('gust')]]){
  const m=GraceLog.periodForecastMetric(quality[key].trips),max=m.maximum,duplicate=key==='wind'&&GraceLog.sameSingleHourlyMean(o,m,max),group=el('section','analysis-wind-metric-group'),kpis=el('div','analysis-kpis');kpis.dataset.metric=key;
  const comparisonDetails=m.count?[
   ...comparisonErrorDetails(m),
   [(key==='gust'?GraceLog.dmiWindLabels.forecastGust:GraceLog.dmiWindLabels.forecastMean)+(m.count===1?': ':' (gns.): ')+unit1(m.predictedMean,'m/s')],
   [(key==='wind'?GraceLog.dmiWindLabels.hourly:GraceLog.dmiWindLabels.gust)+(m.count===1?': ':' (gns.): ')+unit1(m.actualMean,'m/s')],
   ...(duplicate?[[shortWindHour(max.maxAt)],annualWindRouteDetail(max.trip,annualWindHourDates(max.maxAt))]:[]),
   ...(m.count>1?[comparisonRoundingDetail]:[]),
   [m.count+(m.count===1?' sammenlignelig time · ':' sammenlignelige timer · ')+sejladsCount(m.voyages)]
  ]:[['Mangler sammenlignelige data']];
  const maxDetails=max?[
   [forecastBiasText(max.maxError,false),forecastBiasText(max.maxError,false,true)],
   [(key==='gust'?GraceLog.dmiWindLabels.forecastGust:GraceLog.dmiWindLabels.forecastMean)+': '+unit1(max.maxPredicted,'m/s'),null,[routeDisplayName(max.trip.departureForecast.port)]],
   [(key==='wind'?GraceLog.dmiWindLabels.hourly:GraceLog.dmiWindLabels.gust)+': '+unit1(max.maxActual,'m/s'),null,[stationSummary([max.trip.windHistory.stationName])]],
   [shortWindHour(max.maxAt)],annualWindRouteDetail(max.trip,annualWindHourDates(max.maxAt))
  ]:[['Mangler sammenlignelige data']];
  const cards=[...(duplicate?[]:[dmiCards[key]]),...(key==='wind'?[dmiCards.peak]:[]),ownCard(key,key==='gust'?o.ownGust:o.ownWind),
   {kind:'comparison',label:term('forecast')+' vs. '+term('measured'),en:'DMI forecast vs. DMI observation',value:m.count?forecastMeanErrorText(m.mean):'Kan ikke sammenlignes',valueEn:m.count?'Mean absolute error: '+unit1(m.mean,'m/s'):'Cannot compare',details:comparisonDetails,trip:duplicate?o.dmiMeanMax.trip:null,
    explanation:appendPeriodWindSourceInfo(forecastMetricExplanation(key),m)},
   {kind:'max-error',label:term('maxDeviation'),en:'Largest difference: DMI forecast vs. DMI observation',value:unit1(max?.max,'m/s'),details:maxDetails,trip:max?.trip,
    explanation:'Den største absolutte afvigelse i én hel klokketime blandt alle afsluttede sejladser i den valgte periode, uanset om vejrudsigten var for høj eller for lav.'}
  ];
  for(const card of [...cards.filter(c=>['comparison','max-error'].includes(c.kind)),...cards.filter(c=>!['comparison','max-error'].includes(c.kind))])appendWindMetricCard(kpis,card);
  group.append(el('h3','',name),kpis);section.append(group);
 }
 host.replaceChildren(section);
}
function renderAnalysisWindMetrics(host,e,rows,selectedAt=null,showAnnualLinks=true){
 const selected=Number.isFinite(selectedAt),inHour=o=>{const at=GraceLog.danishUtc(o.at);return at!==null&&at>=selectedAt-3600000&&at<selectedAt;};
 const own=GraceLog.ownWindObservations(e).filter(o=>!selected||inHour(o)),gust=own.filter(o=>Number.isFinite(o.gust)).sort((a,b)=>b.gust-a.gust)[0],history=e.windHistory;
 const scoped=selected?{...e,manualMeasurements:own,windHistory:history?{...history,points:history.points.filter(p=>Date.parse(p.to)===selectedAt)}:null}:e;
 const observed=GraceLog.periodWindObservations([scoped]),maxPoint=observed.dmiGust?.point,meanMax=observed.dmiMeanMax,peakMax=observed.dmiPeak;
 const accuracy=forecastAccuracy(e,selected?rows.filter(r=>r.at===selectedAt):rows),ownMax=own.filter(o=>Number.isFinite(GraceLog.observationMs(o))).sort((a,b)=>GraceLog.observationMs(b)-GraceLog.observationMs(a))[0];
 // Hourly history has one fixed station per voyage; never substitute an endpoint observation station.
 const vesselDetail=[term('own')+' · '+GraceVessel.name,'Onboard observations · '+GraceVessel.name];
 const measurements={
  gust:[
   {kind:'dmi',label:term('dmiGust'),en:'DMI observation · gust (hourly max.) · highest',value:maxPoint?unit1(maxPoint.gust,'m/s'):'Ingen data',details:[...(maxPoint?[[shortWindHour(Date.parse(maxPoint.to))]]:[])],explanation:'Det højeste registrerede 3-sekunders vindstød på DMI’s faste station i de hele klokketimer, der ligger helt inden for afgang og ankomst. Delvise timer udelades. Ikke en måling ombord.'},
   {kind:'own',label:term('ownGust'),en:'Grace · highest onboard gusts · highest in period',value:gust?unit1(gust.gust,'m/s'):'Ingen data',details:[vesselDetail,...(gust?.at?[[dtformat(gust.at)]]:[])],explanation:'Det største vindstød blandt dine egne registrerede vindobservationer ombord på '+GraceVessel.name+' under sejladsen. Vises kun, hvis du har registreret vindstød.'}
  ],
  wind:[
   {kind:'dmi',label:term('dmiHourMax'),en:'Maximum observed DMI hourly mean wind',value:meanMax?unit1(meanMax.value,'m/s'):'Ingen data',details:[[GraceLog.dmiWindLabels.hourly,'DMI observation · hourly mean wind'],...(meanMax?[[shortWindHour(Date.parse(meanMax.point.to))]]:[])],explanation:'Det højeste af DMI-stationens timemidler (60 minutter) i de hele klokketimer, der ligger inden for afgang og ankomst. Ikke gennemsnittet af hele sejladsen og ikke et vindstød.'},
   {kind:'dmi-peak',label:term('dmiPeak'),en:'DMI observation · 10-min mean wind (max.)',value:peakMax?unit1(peakMax.value,'m/s'):'Ingen data',details:[['Hele klokketimer','Complete clock hours'],...(peakMax?[[shortWindHour(Date.parse(peakMax.point.to))]]:[])],explanation:'Den højeste 10-minutters middelvind rapporteret af DMI for én hel klokketime inden for afgang og ankomst. Måleperioden viser klokketimen, hvor maksimum forekom, ikke det præcise 10-minutters interval. Det er ikke et vindstød eller et timemiddel.'},
   {kind:'own',label:term('ownWind'),en:'Grace · true wind speed · highest in period',value:ownMax?unit1(GraceLog.observationMs(ownMax),'m/s'):'Ingen data',details:[vesselDetail,...(ownMax?.at?[[dtformat(ownMax.at)]]:[])],explanation:'Højeste registrerede sande vindhastighed (TWS) ombord. Målinger i knob omregnes til m/s. Egne vindstød indgår ikke i dette maksimum.'}
  ]
 };
 const section=el('div','analysis-wind-metrics wind-comparison-cards');
 if(!showAnnualLinks){const source=windGraphSourceInfo(e);section.append(el('p','small',source.measured.title+' · '+source.forecast.title+' · DMI HARMONIE AROME'));}
 if(selected)accuracy.total=1;
 const basis=el('details','analysis-comparison-coverage');
 const period=selected?'Valgt time: '+shortWindHour(selectedAt):'Hele sejladsen';
 const text=accuracy.total?'Sammenlignede timer: vindstød '+accuracy.gust.count+' af '+accuracy.total+' · '+term('mean').toLowerCase()+' '+accuracy.wind.count+' af '+accuracy.total:e.arrive?'Sammenlignede timer: ingen hele klokketimer i sejladsen':'Sammenlignede timer: endnu ikke tilgængelige';
 const periodEn=selected?'Selected hour: '+shortWindHour(selectedAt):'Entire voyage';
 const textEn=accuracy.total?'Comparable hours: gusts '+accuracy.gust.count+' of '+accuracy.total+' · mean wind '+accuracy.wind.count+' of '+accuracy.total:e.arrive?'Comparable hours: no complete clock hours during the voyage':'Comparable hours: not yet available';
 const heading=el('summary','analysis-coverage-heading');
 heading.append(bilingualElement('strong','',period,periodEn),document.createTextNode(' · '),bilingualElement('span','',text,textEn));
 basis.append(heading,bilingualElement('p','small','Hele klokketimer med både den relevante DMI-måling og vejrudsigt i den valgte periode. Delvise timer og manglende værdier indgår ikke. Se Om grafen og datagrundlaget for metode og kilder.','Complete clock hours with both the relevant DMI observation and forecast in the selected period. Partial hours and missing values are excluded. See About the chart and data for method and sources.'));
 section.append(basis);
 for(const [key,title] of [['wind',term('mean')],['gust',term('gust')]]){
  const m=accuracy[key],duplicate=key==='wind'&&GraceLog.sameSingleHourlyMean(observed,m),group=el('section','analysis-wind-metric-group'),kpis=el('div','analysis-kpis');kpis.dataset.metric=key;
  const comparisonDetails=m.count?[
   ...comparisonErrorDetails(m),
   [(key==='gust'?GraceLog.dmiWindLabels.forecastGust:GraceLog.dmiWindLabels.forecastMean)+(m.count===1?': ':' (gns.): ')+unit1(m.predictedMean,'m/s'),((key==='gust'?'DMI forecast · gust (hourly max.)':'DMI forecast · mean wind')+(m.count===1?': ':' (avg.): '))+unit1(m.predictedMean,'m/s')],
   [(key==='wind'?GraceLog.dmiWindLabels.hourly:GraceLog.dmiWindLabels.gust)+(m.count===1?': ':' (gns.): ')+unit1(m.actualMean,'m/s'),(key==='wind'?'DMI observation · hourly mean wind'+(m.count===1?': ':' (avg.): '):('DMI observation · gust (hourly max.)'+(m.count===1?': ':' (avg.): ')))+unit1(m.actualMean,'m/s')],
   ...(duplicate?[[shortWindHour(m.maxAt)]]:[]),
   ...(m.count>1?[comparisonRoundingDetail]:[])
  ]:[['Mangler sammenlignelige data','Missing comparable data']];
  const maxDetails=Number.isFinite(m.maxAt)?[
   [forecastBiasText(m.maxError,false),forecastBiasText(m.maxError,false,true)],
   [(key==='gust'?GraceLog.dmiWindLabels.forecastGust:GraceLog.dmiWindLabels.forecastMean)+': '+unit1(m.maxPredicted,'m/s'),(key==='gust'?'DMI forecast · gust (hourly max.)':'DMI forecast · mean wind')+': '+unit1(m.maxPredicted,'m/s')],
   [(key==='wind'?GraceLog.dmiWindLabels.hourly:GraceLog.dmiWindLabels.gust)+': '+unit1(m.maxActual,'m/s'),(key==='wind'?'DMI observation · hourly mean wind: ':'DMI observation · gust (hourly max.): ')+unit1(m.maxActual,'m/s')],
   [shortWindHour(m.maxAt)]
  ]:[['Mangler sammenlignelige data','Missing comparable data']];
  const cards=[...measurements[key].filter(card=>!duplicate||card.kind!=='dmi'),
   {kind:'comparison',label:term('forecast')+' vs. '+term('measured'),en:'DMI forecast vs. DMI observation',value:m.count?forecastMeanErrorText(m.mean):'Kan ikke sammenlignes',valueEn:m.count?'Mean absolute error: '+unit1(m.mean,'m/s'):'Cannot compare',details:comparisonDetails,explanation:forecastMetricExplanation(key),annualLink:showAnnualLinks&&m.count&&e.arrive?{trip:e,mode:$('analysis-forecast-content').hourlyErrorMode==='absolute'?'absolute':'signed',metric:key,at:selectedAt}:null},
   {kind:'max-error',label:term('maxDeviation'),en:'Largest difference: DMI forecast vs. DMI observation',value:unit1(m.max,'m/s'),details:maxDetails,explanation:'Den største absolutte forskel i en hel klokketime under sejladsen, uanset om vejrudsigten var for høj eller for lav. Klokkeslættet angiver måleperioden, ikke det præcise tidspunkt for et vindstød.',annualLink:showAnnualLinks&&Number.isFinite(m.maxAt)&&e.arrive?{trip:e,mode:'max-signed',metric:key,at:m.maxAt}:null}
  ];
  for(const card of [...cards.filter(c=>['comparison','max-error'].includes(c.kind)),...cards.filter(c=>!['comparison','max-error'].includes(c.kind))])appendWindMetricCard(kpis,card);
  group.append(el('h3','',title),kpis);section.append(group);
 }
 host.append(section);
}
function appendTimedPoints(body,e){
 if(!(e.routePoints??[]).length)return;
 const panel=el('section','panel');panel.append(el('h3','','Steder undervejs'));
 for(const p of e.routePoints){const row=el('div','route-step');row.append(el('strong','',routeDisplayName(p.name)),el('span','small',p.at?dtformat(p.at):'Uden tidspunkt'));panel.append(row);if(p.position)panel.append(el('p','small',portCoordinatesText(p.position)+gpsAccuracyText(p.accuracy)));
  if(p.weather)panel.append(el('p','small','DMI · Observationer · '+(p.weather.stationName??p.weather.gust?.stationName??'Station')+' · '+GraceLog.dmiWindLabels.current+': '+(Number.isFinite(p.weather.speed)?unit(p.weather.speed,'m/s'):'Ingen vindværdi')+(p.weather.gust?' · '+GraceLog.dmiWindLabels.gust+': '+unit(p.weather.gust.value,'m/s')+' ('+GraceDmi.localTime(p.weather.gust.observedAt)+')':'')));
  else if(p.at)panel.append(el('p','small',p.position?'Ingen DMI-måling hentet ved stedet.':'Ingen kendte koordinater.'));
 }
 const button=el('button','button compact','Hent DMI-målinger ved stederne');button.type='button';button.addEventListener('click',async()=>{
  button.disabled=true;const original=entries.find(x=>x.id===e.id);if(!original)return;
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),45000);
  try{
   let count=0;const points=[];for(const p of original.routePoints){const position=p.position??knownPosition(p.name);let weather=p.weather;if(position&&p.at)try{weather=await GraceDmi.observe(position,p.name,p.at,controller.signal);if(weather)count++;}catch{}points.push({...p,position,weather});}
   if(entries.find(x=>x.id===e.id)!==original)throw Error('Turen er ændret under opslaget. Prøv igen.');
   const clean=GraceLog.clean({...original,routePoints:points,updatedAt:new Date().toISOString()},{imported:true});entries=entries.map(x=>x.id===e.id?clean:x);const saved=await persist();renderAll();toast(count+' steder med hentede DMI-observationer.'+(saved?'':' Gem sikkerhedskopi.'),!count||!saved);
  }catch(err){toast(err.message,true);}finally{clearTimeout(timeout);button.disabled=false;}
 });if(e.routePoints.some(p=>p.at))panel.append(button,el('p','small','Målinger fra vejrstationer nær stederne, ikke målinger langs hele sejlruten.'));appendGpsAccuracyInfo(panel,e.routePoints);body.append(panel);
}
let refuelEditing=null;
function openRefuel(r=null){
 refuelEditing=r?.id??null;$('refuel-delete').hidden=!r;clearRefuelPlaceSearch();$('refuel-title').textContent=r?'Redigér optankning':'Registrér optankning';
 for(const [k,v] of [['at',r?.at??nowLocal()],['litres',r?.litres??''],['meter',r?.meter??''],['capacity',r?.capacity??getLogSettings().capacity],['place',r?.place??'']])$('refuel-'+k).value=String(v);
 $('refuel-full').checked=r?.full??false;$('refuel-error').hidden=true;$('refuel-dialog').showModal();
}
async function deleteRefuel(r){if(!confirm('Slet optankningen '+dtformat(r.at)+'? Dieselregnskabet genberegnes.'))return;try{const next=refuels.filter(x=>x.id!==r.id),ledger=recalculateWithRefuels(entries,next);refuels=next;entries=ledger.entries;const saved=await persist();$('refuel-dialog').close();renderAll();toast(saved?'Optankningen er slettet.':'Gem en sikkerhedskopi.',!saved);}catch(err){toast(err.message,true);}}
function refuelExportRows(trips,standalone){
 const records=standalone.map(({at,place,litres,meter,capacity,full})=>({at,sortAt:at,place,litres,meter,capacity,full,kind:'Selvstændig optankning'}));
 for(const trip of trips){
  if(!(trip.fuelAdded>0))continue;
  const before=trip.fuelFillTiming==='before',at=before?trip.depart:trip.arrive;
  records.push({
   at,sortAt:at||trip.depart,place:before?trip.from:trip.arrivalHarbour,
   litres:trip.fuelAdded,meter:before?trip.meterStart:trip.meterEnd,capacity:trip.fuelCapacity,
   full:trip.fuelEndFull,kind:before?'Før afgang':'Efter sejlads'
  });
 }
 return records.sort((a,b)=>a.sortAt.localeCompare(b.sortAt));
}
$('refuel-add').addEventListener('click',()=>openRefuel());
$('refuel-delete').addEventListener('click',()=>{const r=refuels.find(item=>item.id===refuelEditing);if(r)deleteRefuel(r);});
for(const k of ['close','cancel'])$('refuel-'+k).addEventListener('click',()=>$('refuel-dialog').close());
$('refuel-form').addEventListener('submit',async ev=>{
 ev.preventDefault();const error=$('refuel-error');error.hidden=true;
 try{
  const at=$('refuel-at').value;if(at>nowLocal())throw Error('Optankningen må ikke ligge i fremtiden.');
  const number=k=>{const v=$('refuel-'+k).value;if(!String(v).trim())throw Error('Udfyld alle talfelter.');return Number(String(v).replace(',','.'));};
  const r={id:refuelEditing??id(),at,place:$('refuel-place').value,litres:number('litres'),meter:number('meter'),capacity:number('capacity'),full:$('refuel-full').checked};
  const next=GraceLog.cleanRefuels([...refuels.filter(x=>x.id!==r.id),r]),ledger=recalculateWithRefuels(entries,next);refuels=next;entries=ledger.entries;rememberPlaces([], [r]);const saved=await persist();$('refuel-dialog').close();renderAll();toast(saved?'Optankningen er gemt. Dieselregnskabet er opdateret.':'Gem en sikkerhedskopi.',!saved);
 }catch(err){error.textContent=err.message;error.hidden=false;}
});
$('refuel-export').addEventListener('click',()=>{
 const cell=v=>'"'+String(v??'').replace(/^[=+@\-\t]/,"'$&").replace(/"/g,'""')+'"';
 const records=refuelExportRows(entries,refuels);
 if(!records.length)return;
 const decimal=value=>value==null?'':String(value).replace('.',',');
 const rows=[['Dato og tid','Sted','Liter','Motortæller','Tankkapacitet','Fuld tank','Registreret som'],
  ...records.map(r=>[r.at,r.place,decimal(r.litres),decimal(r.meter),decimal(r.capacity),r.full?'Ja':'Nej',r.kind])];
 download(GraceVessel.filename+'-Companion-optankninger-'+csvTimestamp()+'.csv','text/csv;charset=utf-8','\uFEFF'+rows.map(r=>r.map(cell).join(';')).join('\r\n'));
});
function backupTripLabel(trip){return [tripDateWithCrew(trip,trip.depart,dtformat),routeText(trip)].filter(Boolean).join(' · ');}
function backupNeeds(){
 const last=backupMeta.lastConfirmedAt,changes=backupMeta.changes;
 const first=!last&&entries.length>0,needJson=!!changes||first||!storageOk;
 return {needJson,needZip:settingsBackupDirty,first,changes,last};
}
function backupChangeElement(tag,da,en){const n=el(tag,'',da);n.dataset.en=en;return n;}
function renderBackupChanges(){
 const panel=$('backup-change-list'),need=backupNeeds();panel.replaceChildren();if(!$('backup-change-details').open)return;
 if(need.needJson){
  panel.append(backupChangeElement('h3','Logbog · JSON','Logbook · JSON'));
  const trips=new Map(entries.map(trip=>[trip.id,trip])),deleted=new Map(backupMeta.deletedTripLabels),journal=new Map(backupMeta.tripFieldChanges??[]),changes=el('ul');
  for(const [id,status] of backupMeta.tripChanges){
   const trip=trips.get(id),label=trip?backupTripLabel(trip):deleted.get(id)||(pendingTripDeletions.has(id)?backupTripLabel(pendingTripDeletions.get(id).trip):'Rute og dato er ikke registreret.');
   const action=!trip?['Slettet sejlads','Deleted voyage']:status==='new'?['Ny sejlads','New voyage']:['Ændret sejlads','Changed voyage'];
   const item=el('li'),heading=backupChangeElement('span',action[0]+' · '+label,action[1]+' · '+label);item.append(heading);changes.append(item);
   if(trip&&status==='saved'){
    const record=journal.get(id),fields=record?.fields??[],list=el('ul','backup-trip-fields');
    for(const [key] of fields){const [da,en]=Object.hasOwn(backupFieldLabels,key)?backupFieldLabels[key]:['Anden sejladsoplysning','Other voyage information'];list.append(backupChangeElement('li',da,en));}
    if(!record?.complete)list.append(backupChangeElement('li','Tidligere ændringer: felterne blev ikke registreret.','Earlier changes: the fields were not recorded.'));
    if(list.children.length)item.append(list);
   }
  }
  const enAreas={crewNames:'Crew',standaloneNotes:'Standalone notes and technical notes',refuels:'Standalone refuelling',hiddenRecentDestinations:'Hidden route suggestions',boatSpecs:'Technical record',maintenanceBook:'Maintenance log',maintenancePlan:'Maintenance plan',portChanges:'Harbours and places'};
  let described=0;
  for(const [group,count] of backupMeta.otherGroups){
   changes.append(backupChangeElement('li',count+' '+(count===1?'ændring':'ændringer')+' · '+group.split('|').map(k=>backupChangeAreas[k]).join(' og '),count+' '+(count===1?'change':'changes')+' · '+group.split('|').map(k=>enAreas[k]).join(' and ')));described+=count;
  }
  const earlier=backupMeta.otherChanges-described;
  if(earlier>0)changes.append(backupChangeElement('li',earlier+' tidligere ændringer · Typen blev ikke gemt.',earlier+' earlier changes · Type was not recorded.'));
  if(changes.children.length)panel.append(changes);
  else if(need.first)panel.append(backupChangeElement('p','Der er logbogsdata, men ingen bekræftet JSON-kopi på denne enhed.','Logbook data exists, but no confirmed JSON copy on this device.'));
  if(!storageOk)panel.append(backupChangeElement('p','Lokal lagring er ikke tilgængelig. Gem en separat kopi nu.','Local storage is unavailable. Save a separate copy now.'));
 }
 if(need.needZip){
  panel.append(backupChangeElement('h3','Indstillinger · ZIP','Settings · ZIP'));
  const list=el('ul');
  for(const key of settingsBackupChanges){const [da,en]=backupSettingLabels[key];list.append(backupChangeElement('li',da,en));}
  if(!list.children.length)list.append(backupChangeElement('li','Indstillinger er ændret; den tidligere kopi registrerede ikke, hvilke områder.','Settings changed; the earlier copy did not record which areas.'));
  panel.append(list);
 }
}
function renderLocalStorageWarning(){
 const need=backupNeeds(),show=need.needJson||need.needZip;
 $('backup-storage-warning').hidden=!show;$('backup-risk-info').hidden=show;$('backup-reminder').hidden=!show;
 $('backup-reminder-button').hidden=!need.needJson;$('backup-reminder-zip').hidden=!need.needZip;
 if(show)$('backup-risk-info').open=false;
 const heading=$('stage6-storage-warning-heading'),message=$('stage6-storage-warning-message'),en=GracePreferences.get().language==='en';
 heading.dataset.userText='';message.dataset.userText='';
 heading.textContent=!storageOk?(en?'Local storage is unavailable':'Lokal lagring er ikke tilgængelig'):(en?'Backup needs updating':'Sikkerhedskopi bør opdateres');
 const reasons=[];
 if(!storageOk)reasons.push(en?'The browser cannot save the logbook.':'Browseren kan ikke gemme logbogen.');
 if(need.changes)reasons.push(need.changes+(en?(need.changes===1?' change since confirmed JSON copy.':' changes since confirmed JSON copy.'):(need.changes===1?' ændring siden bekræftet JSON-kopi.':' ændringer siden bekræftet JSON-kopi.')));
 else if(need.first)reasons.push(en?'No confirmed JSON copy.':'Ingen bekræftet JSON-kopi.');
 if(need.needZip)reasons.push(en?'Settings changed since confirmed ZIP copy.':'Indstillinger ændret siden bekræftet ZIP-kopi.');
 message.textContent=reasons.join(' ');
 const detail=$('stage6-storage-warning-details');
 if(!storageOk&&detail.dataset.storageFailed!=='true')detail.open=true;
 detail.dataset.storageFailed=String(!storageOk);
 if(!show){detail.open=false;$('backup-change-details').open=false;}
 renderBackupChanges();
 const days=need.last?(Date.now()-Date.parse(need.last))/86400000:Infinity;
 // Page status is always accurate; the navigation reminder only asks
 // for attention after the established 5-change / 30-day threshold.
 const due=need.changes>=5||need.changes>0&&days>=30||need.first||need.needZip||!storageOk;
 $('backup-nav-alert').hidden=!due;$('backup-nav-alert').title=reasons.join(' ');
}
function renderBackupReminder(){
 renderLocalStorageWarning();
 const last=backupMeta.lastConfirmedAt,prepared=backupMeta.lastExportAt;
 $('backup-last').textContent=(prepared?'Seneste JSON klargjort: '+GraceDmi.localTime(prepared):'Ingen JSON klargjort.')+(last?' · Seneste bekræftet JSON: '+GraceDmi.localTime(last):' · Ingen JSON bekræftet.');
 renderBackupReceipt('json');
}
$('backup-change-details').addEventListener('toggle',renderBackupChanges);
$('backup-reminder-button').addEventListener('click',prepareUserJsonBackup);
$('backup-reminder-zip').addEventListener('click',()=>$('project-backup-btn').click());
function planIncomingTrips(changes){
 const next=entries.filter(trip=>trip.quickActive||!changes.has(trip.id));
 const activeIds=new Set(entries.filter(trip=>trip.quickActive).map(trip=>trip.id));
 for(const [id,trip] of changes){
  if(activeIds.has(id)){const issue=Error('En igangværende sejlads findes også online. Afslut eller kontrollér sejladsen, før den synkroniseres.');issue.code='LOCAL_ACTIVE_CONFLICT';throw issue;}
  if(trip)next.push(trip);
 }
 try{return recalculateWithRefuels(GraceLog.chronological(next)).entries;}
 catch(error){const issue=Error('De hentede sejladser passer ikke til det lokale dieselregnskab. Kontrollér selvstændige optankninger og motortællere på begge enheder. Ingen lokale sejladser er erstattet.');issue.code='LOCAL_LEDGER_CONFLICT';throw issue;}
}
const syncSettingKeys={boatProfile:GraceVessel.profileKey,logSettings:logSettingsKey,maintenanceIntervals:maintenanceKey};
function cleanSyncRegister(key,value){
 if(value===null)return null;
 switch(key){
  case 'crewNames':return GraceLog.cleanRoster(value);
  case 'standaloneNotes':return GraceLog.cleanStandaloneNotes(value);
  case 'refuels':return GraceLog.cleanRefuels(value);
  case 'portChanges':return GracePorts.cleanChanges(value);
  case 'hiddenRecentDestinations':return cleanHiddenRecent(value);
  case 'boatSpecs':return cleanBoatSpecs(value);
  case 'maintenanceBook':return GraceMaintenance.clean(value);
  case 'maintenancePlan':return GraceChecklist.clean(value);
  case 'boatProfile':
   if(!projectProfileFields.every(k=>typeof value?.[k]==='string'&&value[k].length<=$('profile-'+k).maxLength)||!value.vessel.trim()||value.call&&!/^[A-Z0-9]{3,12}$/.test(value.call)||value.mmsi&&!/^\d{9}$/.test(value.mmsi))throw Error('Ugyldig online bådprofil.');
   return Object.fromEntries(projectProfileFields.map(k=>[k,value[k]]));
  case 'logSettings':
   if(!validLogSettings(value))throw Error('Ugyldige online logbogsindstillinger.');
   return {capacity:value.capacity,rate:value.rate,home:value.home,windUnit:value.windUnit,positionFormat:value.positionFormat??'dmm',...(value.homeId?{homeId:value.homeId}:{}),...Object.fromEntries(['windAlertMeasured','windAlertForecast','visibilityAlertMeters','kpiTerms','kpiColors','showWindHistoryVerdict'].filter(k=>value[k]!==undefined).map(k=>[k,value[k]]))};
  case 'maintenanceIntervals':
   if(!validMaintenanceRows(value))throw Error('Ugyldige online serviceintervaller.');
   return value;
  default:throw Error('Ukendt privat register.');
 }
}
function syncSettingsSnapshot(){
 const values={};
 for(const [key,storageKey] of Object.entries(syncSettingKeys)){
  const raw=localStorage.getItem(storageKey);
  values[key]=raw===null?null:cleanSyncRegister(key,JSON.parse(raw));
 }
 return values;
}
function fullSyncSnapshot(){
 const base=window.GraceTripSyncStore.snapshot();if(!base)return null;
 const settings=syncSettingsSnapshot(),nonempty=a=>a.length?a:null;
 return {...base,revision:base.revision+'\n'+JSON.stringify(settings),registers:{crewNames:nonempty(crewNames),standaloneNotes:nonempty(standaloneNotes),refuels:nonempty(refuels),portChanges:nonempty(GracePorts.getChanges()),hiddenRecentDestinations:nonempty(hiddenRecentDestinations),boatSpecs,maintenanceBook:Object.keys(maintenanceBook.items).length?maintenanceBook:null,maintenancePlan:GraceChecklist.hasData(maintenancePlan)?maintenancePlan:null,...settings}};
}
function planFullIncoming(revision,tripChanges,registerChanges){
 const current=fullSyncSnapshot();if(!current||current.revision!==revision)return null;
 const values={...current.registers};for(const [key,value] of registerChanges)values[key]=cleanSyncRegister(key,value);
 if(registerChanges.has('maintenancePlan')&&values.maintenancePlan&&!(registerChanges.has('maintenanceBook')&&values.maintenanceBook===null)){const original=values.maintenanceBook??GraceMaintenance.empty(),reconciled=GraceChecklist.reconcileServiceBook(values.maintenancePlan,original);if(JSON.stringify(original)!==JSON.stringify(reconciled))values.maintenanceBook=reconciled;}
 const next=entries.filter(trip=>trip.quickActive||!tripChanges.has(trip.id));
 const activeIds=new Set(entries.filter(trip=>trip.quickActive).map(trip=>trip.id));
 for(const [id,trip] of tripChanges){
  if(activeIds.has(id)){const issue=Error('En igangværende sejlads findes også online. Afslut eller kontrollér sejladsen først.');issue.code='LOCAL_ACTIVE_CONFLICT';throw issue;}
  if(trip)next.push(trip);
 }
 try{return {values,entries:recalculateWithRefuels(GraceLog.chronological(next),values.refuels??[]).entries};}
 catch(error){const issue=Error('Sejladser og selvstændige optankninger passer ikke sammen i dieselregnskabet. Ingen registreringer er erstattet. Kontrollér motortællere og optankninger.');issue.code='LOCAL_LEDGER_CONFLICT';throw issue;}
}
async function applyFullIncoming(revision,tripChanges,registerChanges,acknowledged){
 const plan=planFullIncoming(revision,tripChanges,registerChanges);if(!plan)return false;
 const previous={entries,crewNames,standaloneNotes,refuels,ports:GracePorts.getChanges(),hiddenRecentDestinations,boatSpecs,maintenanceBook,maintenancePlan,pendingTripDeletions},rawSettings=new Map();
 // Settings are restored if their write or the primary commit fails. No
 // destructive local operation is performed before the entire bundle validates.
 const restore=()=>{
  ({entries,crewNames,standaloneNotes,refuels,hiddenRecentDestinations,boatSpecs,maintenanceBook,maintenancePlan,pendingTripDeletions}=previous);
  GracePorts.applyChanges(previous.ports);
  for(const [key,raw] of rawSettings)try{if(raw===null)localStorage.removeItem(key);else localStorage.setItem(key,raw);}catch{}
 };
 try{
  for(const [key,storageKey] of Object.entries(syncSettingKeys))if(registerChanges.has(key)){
   rawSettings.set(storageKey,localStorage.getItem(storageKey));const value=plan.values[key];
   if(value===null)localStorage.removeItem(storageKey);else localStorage.setItem(storageKey,JSON.stringify(value));
  }
  entries=plan.entries;crewNames=plan.values.crewNames??[];standaloneNotes=plan.values.standaloneNotes??[];refuels=plan.values.refuels??[];
  hiddenRecentDestinations=plan.values.hiddenRecentDestinations??[];boatSpecs=plan.values.boatSpecs??null;maintenanceBook=plan.values.maintenanceBook??GraceMaintenance.empty();maintenancePlan=plan.values.maintenancePlan??GraceChecklist.empty();
  GracePorts.applyChanges(plan.values.portChanges??[]);
  pendingTripDeletions=new Map(pendingTripDeletions);for(const id of acknowledged)pendingTripDeletions.delete(id);
  if(!await persist(tripChanges.size>0||registerChanges.size>0,false,true)){restore();return false;}
 }catch(error){restore();throw error;}
 if(registerChanges.has('boatProfile'))window.dispatchEvent(new Event('grace-vessel-profile-restored'));
 if(view==='help'&&!settingsDraftDirty())resetSettingsDraft();if(view==='boat'){renderBoatSpecs();renderMaintenance();}
 if(view==='ports')renderPorts();
 renderAll();return true;
}
// Present the scope reported by the existing sync module as compact grouped
// counts. Authentication and the sync protocol stay entirely unchanged.
function renderSyncScopeLayout(){
 const host=$('trip-sync-scope');if(!host||host.children.length||!host.textContent.trim())return;
 const text=host.textContent.trim(),full=text.startsWith('Omfattet:')||text.startsWith('Included:'),limited=text.startsWith('Kun afsluttede sejladser')||text.startsWith('Only completed voyages');
 const scope=window.GraceTripSyncStore?.scope?.();if(!scope)return;
 host.replaceChildren();
 const section=(title,en,items)=>{const box=el('section'),list=el('dl');box.append(bilingualElement('h3','',title,en));for(const [da,english,count] of items){const row=el('div');row.append(bilingualElement('dt','',da,english));if(Number.isFinite(count))row.append(el('dd','',String(count)));list.append(row);}box.append(list);host.append(box);};
 const voyages=[['Afsluttede sejladser','Completed voyages',scope.completed]];
 const registers=[
  ['Selvstændige optankninger','Standalone refuellings',scope.refuels],['Notater','Notes',scope.notes],['Besætningsmedlemmer','Crew members',scope.crew],
  ['Tilpassede havne og steder','Customised harbours and places',scope.ports],['Skjulte seneste steder','Hidden recent places',scope.hiddenPlaces],
  ['Gemte stamkortoplysninger','Saved technical records',scope.specs],['Serviceintervaller','Service intervals',scope.intervals],['Servicebogens historik','Service book history',scope.serviceRecords],['Billeder i servicebogen','Service book images',scope.servicePhotos],['Historik for egne intervaller','Custom interval history',scope.intervalRecords],
  ['Vedligeholdelsesopgaver','Maintenance tasks',scope.planTasks],['Henvisninger og opslag','References and lookups',scope.planReferences],['Vedligeholdelseshistorik','Maintenance history',scope.planHistory],['Reservedele','Spare parts',scope.parts],['Referencebilleder','Reference images',scope.pictures],['Bådprofil og logbogsstandarder','Vessel profile and logbook defaults']
 ];
 section(full?'Omfattet af synkronisering':limited?'Kun sejladser synkroniseres endnu':'Afventer kontrol af synkronisering',full?'Included in sync':limited?'Only voyages are currently synced':'Awaiting sync check',full?[...voyages,...registers]:voyages);
 if(!full)section('Private registre · afventer kontrol','Private registers · check pending',registers);
 section('Forbliver kun på enheden','Remain on this device',[
  ['Aktive cockpitsejladser','Active cockpit voyages',scope.active],['Åbne kladder','Open drafts',scope.drafts],['Tidligere versioner af sejladser','Previous voyage versions',scope.revisions],['Sprog, visning og menutiming','Language, display and menu timing']
 ]);
 host.append(bilingualElement('p','small sync-scope-note','Antal på denne enhed. Indholdet på andre enheder er ikke kontrolleret her.','Counts on this device. Content on other devices is not verified here.'));
}
const scopeHost=$('trip-sync-scope');
if(scopeHost)new MutationObserver(renderSyncScopeLayout).observe(scopeHost,{childList:true});
window.GraceTripSyncStore={
  fullSnapshot:fullSyncSnapshot,cleanRegister:cleanSyncRegister,
  validateFull(revision,trips,registers){return !!planFullIncoming(revision,trips,registers);},
  applyFull:applyFullIncoming,
  pauseReason(){
    if(settingsDraftDirty())return 'Gem eller forkast de ikke-gemte indstillinger før synkronisering.';
    if(GraceChecklist.hasDraft())return 'Gem eller annullér igangværende redigering i vedligeholdelsesplanen før synkronisering.';
    if(!startupComplete||!recoveryReady||storageWrites)return 'Kontrollerer eller gemmer den lokale logbog.';
    if(recoveryPending)return 'Synkronisering er sat på pause. Kontrollér den lokale gendannelseskopi først.';
    if(!storageOk)return 'Lokal lagring er ikke tilgængelig. Gem en sikkerhedskopi, før du genåbner appen.';
    if(!sameStorageRevision())return 'Logbogen er ændret i en anden fane. Genåbn appen.';
    if(document.querySelector('dialog[open]'))return 'Luk åbne dialoger og vinduer, før du synkroniserer.';
    return '';
  },
  scope(){const planStats=GraceChecklist.stats(maintenancePlan),serviceHistory=Object.values(maintenanceBook.items).flatMap(r=>r.history??[]);return {
   completed:entries.filter(e=>!e.quickActive).length,active:entries.filter(e=>e.quickActive).length,refuels:refuels.length,notes:standaloneNotes.length,
   crew:crewNames.length,ports:GracePorts.getChanges().length,hiddenPlaces:hiddenRecentDestinations.length,specs:boatSpecs?.length??0,
   intervals:maintenanceRows().length,serviceRecords:serviceHistory.length,servicePhotos:serviceHistory.filter(r=>r.photo).length,
   planRows:maintenancePlan.rows.length,planTasks:planStats.tasks,planReferences:planStats.references,planHistory:planStats.history,intervalRecords:maintenanceRows().reduce((n,r)=>n+(r.history?.length??0),0),parts:maintenancePlan.parts.length,pictures:maintenancePlan.pictures.length,
   drafts:localWork.draftCount(),revisions:localWork.history().length
  };},
  snapshot(){
    if(settingsDraftDirty()||!startupComplete||storageWrites||!recoveryReady||recoveryPending||!storageOk||!sameStorageRevision()||document.querySelector('dialog[open]'))return null;
    return {revision:lastStored,trips:entries.filter(e=>!e.quickActive),deletions:new Map(pendingTripDeletions)};
  },
  clean(raw){
    const trip=GraceLog.clean(raw,{imported:true});
    if(trip.quickActive)throw Error('En igangværende tur kan ikke synkroniseres.');
    return trip;
  },
  validate(revision,changes){
    if(settingsDraftDirty()||!startupComplete||storageWrites||!recoveryReady||recoveryPending||!storageOk||revision!==lastStored||!sameStorageRevision()||document.querySelector('dialog[open]'))return false;
    planIncomingTrips(changes);return true;
  },
  async apply(revision,changes,acknowledgedDeletions){
    if(settingsDraftDirty()||!startupComplete||storageWrites||!recoveryReady||recoveryPending||!storageOk||revision!==lastStored||!sameStorageRevision()||document.querySelector('dialog[open]'))return false;
    const previous=entries,previousPorts=changes.size?GracePorts.getChanges():null;
    if(changes.size){entries=planIncomingTrips(changes);rememberPlaces([...changes.values()].filter(Boolean));}
    const previousDeletions=pendingTripDeletions;
    pendingTripDeletions=new Map(previousDeletions);
    for(const id of acknowledgedDeletions)pendingTripDeletions.delete(id);
    if(!await persist(changes.size>0,false)){entries=previous;pendingTripDeletions=previousDeletions;if(previousPorts)GracePorts.applyChanges(previousPorts);return false;}
    if(changes.size)renderAll();return true;
  }
};
setSavingState(true);
// Automatic night mode is a local, temporary display override. It never
// modifies the saved daytime display, voyage data, or ZIP settings digest.
const autoNightSessionKey='Grace.Companion.AutoNightSession.v1';
let nightSession=null,nightFix=null,nightWindow=null,nightGpsPending=false,nightGpsLast=0,nightGpsMessage='',nightGpsDenied=false;
function readNightSession(){
 try{const v=JSON.parse(localStorage.getItem(autoNightSessionKey));if(v&&/^\d{4}-\d{2}-\d{2}$/.test(v.day)&&['asked','yes','no'].includes(v.decision)&&Number.isFinite(v.end)&&Number.isFinite(v.askedAt))return v;}catch{}
 return nightSession;
}
function saveNightSession(v){
 nightSession=v;try{localStorage.setItem(autoNightSessionKey,JSON.stringify(v));}catch{}
}
function nightText(node,da,en){node.dataset.en=en;node.textContent=da;}
function renderAutoNightStatus(){
 const config=readAutoNight(),status=$('auto-night-status'),active=GracePreferences.autoNight();
 $('auto-night-stop').hidden=!active;
 if(!config.enabled){nightText(status,'Automatisk nattilstand er slået fra.','Automatic night mode is off.');return;}
 if(active){nightText(status,'Nattilstand er aktiv automatisk.','Automatic night mode is active.');return;}
 if(GracePreferences.get().display==='night'){nightText(status,'Nattilstand er valgt manuelt.','Night mode is selected manually.');return;}
 if(nightGpsMessage&&!nightPosition()){nightText(status,nightGpsMessage,nightGpsDenied?'Location permission is off. Check the device settings.':'Current position is not available yet. Retrying automatically.');return;}
 if(!nightPosition()){nightText(status,'Afventer aktuel GPS-position.','Waiting for current GPS position.');return;}
 if(!nightWindow){nightText(status,'Ingen beregnelig solnedgang og solopgang ved positionen.','No calculable sunset and sunrise at this position.');return;}
 const time=nightDeviceTime(nightWindow.start),zone=nightDeviceZone();
 const age=Math.max(0,Math.floor((Date.now()-nightPosition().timestamp)/60000));
 nightText(status,'Næste aften: '+time+' · '+zone+' (enhedens tidszone; geografisk tidszone ikke verificeret).'+(age>=5?' Position '+age+' min gammel.':''),'Next evening: '+time+' · '+zone+' (device time zone; geographical zone not verified).'+(age>=5?' Position '+age+' min old.':''));
}
function nightDeviceZone(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'—';}catch{return '—';}}
function nightDeviceTime(ms){return new Intl.DateTimeFormat('da-DK',{dateStyle:'short',timeStyle:'short'}).format(new Date(ms));}
function nightPosition(){
 const fix=freshDevicePosition(15*60000);
 if(fix&&fix.timestamp<=Date.now()&&(!nightFix||fix.timestamp>nightFix.timestamp))return {lat:fix.coords.latitude,lon:fix.coords.longitude,timestamp:fix.timestamp};
 return nightFix&&Date.now()-nightFix.timestamp<=15*60000&&nightFix.timestamp<=Date.now()?nightFix:null;
}
function redrawNightView(){
 if(view==='sailing'){const trip=activeQuickTrip();if(trip)renderCockpitWindChart(trip);}
 else if(view==='analysis')renderWeatherAnalysis();else if(view==='stats')renderStats();
}
function setNightOverlay(active){
 if(GracePreferences.autoNight()===active)return;
 GracePreferences.setAutoNight(active);redrawNightView();
}
function endAutoNight(manual=false){
 const current=readNightSession();
 if(manual&&current&&current.decision!=='no'&&Date.now()<current.end)saveNightSession({...current,decision:'no'});
 $('auto-night-prompt').hidden=true;setNightOverlay(false);renderAutoNightStatus();
}
async function refreshAutoNightPosition(explicit=false){
 if(nightGpsPending)return;
 nightGpsPending=true;nightGpsLast=Date.now();
 try{
  if(!explicit){let state;try{state=(await navigator.permissions?.query({name:'geolocation'}))?.state;}catch{}if(state==='denied'){nightGpsDenied=true;nightFix=null;nightGpsMessage='GPS-adgang er slået fra. Kontrollér enhedens placeringstilladelser.';return;}if(state!=='granted'&&nightGpsDenied)return;}
  const fix=await cockpitGpsPosition();nightFix={...fix.pos,timestamp:fix.timestamp};nightGpsDenied=false;nightGpsMessage='';
 }catch(error){if(error?.code===1){nightGpsDenied=true;nightFix=null;nightGpsMessage='GPS-adgang er slået fra. Kontrollér enhedens placeringstilladelser.';}else{nightGpsMessage='GPS-position kunne ikke hentes endnu. Nyt forsøg sker automatisk.';}}
 finally{nightGpsPending=false;renderAutoNightStatus();}
}
async function autoNightTick({requestPosition=true}={}){
 if(!startupComplete||document.hidden)return;
 const config=readAutoNight(),now=Date.now();
 if(!config.enabled||GracePreferences.get().display==='night'){endAutoNight(false);return;}
 let current=readNightSession(),pos=nightPosition();
 if(requestPosition&&(!pos||now-pos.timestamp>=10*60000)&&now-nightGpsLast>=10*60000&&!nightGpsPending){await refreshAutoNightPosition(false);pos=nightPosition();}
 nightWindow=pos?GraceLog.solarNightWindow(now,pos.lat,pos.lon,config.offset):null;
 current=readNightSession();const inWindow=nightWindow&&now>=nightWindow.start&&now<nightWindow.end;
 if(current?.decision==='yes'&&now<current.end){
  // If a valid new position shows dawn has passed, restore daytime mode;
  // otherwise retain the approved evening and its known sunrise.
  if(pos&&(!inWindow||nightWindow.day!==current.day)){endAutoNight(false);saveNightSession({...current,decision:'no'});}
  else{setNightOverlay(true);$('auto-night-prompt').hidden=true;renderAutoNightStatus();return;}
 }
 if(GracePreferences.autoNight())setNightOverlay(false);
 const prompt=$('auto-night-prompt');
 if(!inWindow){prompt.hidden=true;renderAutoNightStatus();return;}
 current=readNightSession();
 if(current?.day===nightWindow.day){
  if(current.decision!=='asked'||view==='safety'||document.querySelector('dialog[open]'))prompt.hidden=true;
  else if(nightSession?.day===current.day&&nightSession.decision==='asked')prompt.hidden=false;
  renderAutoNightStatus();return;
 }
 // Do not cover an open form or emergency communications. When the
 // operator returns to an ordinary view the same check can offer consent.
 if(view==='safety'||document.querySelector('dialog[open]')){prompt.hidden=true;renderAutoNightStatus();return;}
 saveNightSession({day:nightWindow.day,decision:'asked',end:nightWindow.end,askedAt:now});
 const time=nightDeviceTime(nightWindow.sunset);
 nightText($('auto-night-prompt-text'),'Solnedgang: '+time+' · '+nightDeviceZone()+' (enhedens tidszone). Skift tilbage ved solopgang.','Sunset: '+time+' · '+nightDeviceZone()+' (device time zone). Return to normal display at sunrise.');
 prompt.hidden=false;renderAutoNightStatus();
}
function answerNightPrompt(yes){
 const current=readNightSession(),now=Date.now();
 if(!current||current.decision!=='asked'||now>=current.end||$('auto-night-prompt').hidden)return;
 saveNightSession({...current,decision:yes?'yes':'no'});$('auto-night-prompt').hidden=true;
 if(yes&&readAutoNight().enabled&&GracePreferences.get().display!=='night')setNightOverlay(true);
 renderAutoNightStatus();
}
$('auto-night-no').addEventListener('click',()=>answerNightPrompt(false));
$('auto-night-yes').addEventListener('click',()=>answerNightPrompt(true));
$('auto-night-stop').addEventListener('click',()=>endAutoNight(true));
$('auto-night-position').addEventListener('click',async()=>{const b=$('auto-night-position');b.disabled=true;try{await refreshAutoNightPosition(true);await autoNightTick({requestPosition:false});}finally{b.disabled=false;}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)void autoNightTick();});
window.addEventListener('pageshow',()=>void autoNightTick());
window.addEventListener('storage',e=>{if(e.key===autoNightKey||e.key===autoNightSessionKey)void autoNightTick({requestPosition:false});});
setInterval(()=>void autoNightTick(),60000);
window.GraceAutoNight={check:(requestPosition=false)=>autoNightTick({requestPosition})};
async function bootLogbook(){
 try{
  await initializePrimary();
  const recoveryInitialRaw=lastStored;
  await startRecoveryArchive(recoveryInitialRaw,localReadVerified);
  if(storageOk&&rememberPlaces(entries,refuels))await persist(false,false);
  if(storageOk&&!recoveryPending){const previous=maintenanceBook,next=GraceChecklist.reconcileServiceBook(maintenancePlan,previous);if(JSON.stringify(previous)!==JSON.stringify(next)){maintenanceBook=next;if(!await persist(true,false))maintenanceBook=previous;}}
  startupComplete=true;renderAll();navigate(activeQuickTrip()?'sailing':'log');retryQuickWeather();scheduleArchiveForecasts();void autoNightTick();
  window.dispatchEvent(new Event('grace:trip-storage-changed'));
 }catch(error){warning('Logbogen kunne ikke åbnes sikkert. '+error.message);}
 finally{setSavingState(false);}
}
void bootLogbook();
if(typeof window.addEventListener==='function'){window.addEventListener('online',()=>{retryQuickWeather();archiveState.attempts.clear();archiveState.paused=false;scheduleArchiveForecasts();renderBulkDmiStatus();});window.addEventListener('offline',()=>{renderArchiveStatus();renderBulkDmiStatus();});}
})();

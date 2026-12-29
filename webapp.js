'use strict';

const profileKey = GraceVessel.profileKey;
const fields = ['vessel', 'type', 'call', 'mmsi'];
const get = id => document.getElementById(id);
const alphabet = 'Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu'.split(' ');
const digits = 'Nul En To Tre Fire Fem Seks Syv Otte Nejner'.split(' ');

function spoken(value) {
  return [...value].map(character => /[0-9]/.test(character)
    ? digits[Number(character)]
    : alphabet[character.charCodeAt(0) - 65]).join(' – ');
}

function formatMmsi(value) {
  const d=String(value??'').replace(/\D/g,'').slice(0,9);
  return [d.slice(0,3),d.slice(3,6),d.slice(6,9)].filter(Boolean).join(' ');
}
const callInput=get('profile-call'),mmsiInput=get('profile-mmsi');
// fit the actual text plus native padding, rather than restricting the number of characters.
const profileMeasure=document.createElement('canvas').getContext('2d');
function fitProfileIdentifier(input){
  if(!profileMeasure)return;
  const css=getComputedStyle(input),text=input.value||input.placeholder||'XXXXXXX';
  profileMeasure.font=css.font||[css.fontStyle,css.fontWeight,css.fontSize,css.fontFamily].join(' ');
  const box=['paddingLeft','paddingRight','borderLeftWidth','borderRightWidth'].reduce((sum,key)=>sum+(parseFloat(css[key])||0),0);
  const spacing=(parseFloat(css.letterSpacing)||0)*text.length;
  // A few pixels keep the caret visible at the end of the field.
  input.style.setProperty('--profile-field-width',Math.ceil(profileMeasure.measureText(text).width+box+spacing+5)+'px');
}
function fitProfileIdentifiers(){fitProfileIdentifier(callInput);fitProfileIdentifier(mmsiInput);}
callInput.addEventListener('input',()=>fitProfileIdentifier(callInput));
window.addEventListener('resize',fitProfileIdentifiers);
mmsiInput.addEventListener('input',()=>{
  const digitsBefore=mmsiInput.value.slice(0,mmsiInput.selectionStart??mmsiInput.value.length).replace(/\D/g,'').length;
  const formatted=formatMmsi(mmsiInput.value);
  if(mmsiInput.value!==formatted){
    mmsiInput.value=formatted;
    let caret=0,count=0;
    while(caret<formatted.length&&count<digitsBefore){if(/\d/.test(formatted[caret]))count++;caret++;}
    mmsiInput.setSelectionRange(caret,caret);
  }
  fitProfileIdentifier(mmsiInput);
});
function renderProfile(profile) {
  const vessel = profile.vessel || '___';
  GraceVessel.setName(profile.vessel);
  const displayName = GraceVessel.name;
  document.title = GraceVessel.companion;
  for (const element of document.querySelectorAll('[data-vessel-name]')) {
    element.textContent = element.dataset.vesselName === 'upper' ? displayName.toLocaleUpperCase('da-DK') : displayName;
  }
  get('sidebar-vessel').textContent = displayName.toLocaleUpperCase('da-DK');
  for (const element of document.querySelectorAll('[data-app-name]')) element.textContent = GraceVessel.companion;
  const type = profile.type || '___';
  get('profile-vessel-display').textContent = vessel;
  get('profile-type-display').textContent = type;
  get('safety-profile-guidance').hidden = fields.every(field => Boolean(profile[field]?.trim()));
  get('profile-vessel-mayday').textContent = vessel.toUpperCase();
  for (const element of document.querySelectorAll('.profile-vessel-repeat')) {
    element.textContent = Array(3).fill(vessel.toUpperCase()).join(' – ');
  }
  for (const element of document.querySelectorAll('.profile-vessel-description')) element.textContent = 'og sejler en '+type.replace(/^en\s+/i,'').replace(/[.\s]+$/,'')+'.';
  for (const field of ['call', 'mmsi']) {
    const value = profile[field];
    get('profile-' + field + '-display').textContent = (field==='mmsi'?formatMmsi(value):value) || '___';
    get('profile-' + field + '-panpan').textContent = (field==='mmsi'?formatMmsi(value):value) || '___';
    get('profile-spoken-' + field).textContent = value ? spoken(value) : '___';
  }
}

const profileStatus = get('vessel-profile-status');
function loadVesselProfile(){
try {
  const stored = JSON.parse(localStorage.getItem(profileKey) || '{}');
  const profile = Object.fromEntries(fields.map(field => [field, typeof stored?.[field] === 'string' ? stored[field] : '']));
  if(!window.GraceSettingsDraft?.dirty())for (const field of fields) get('profile-' + field).value = field==='mmsi'?formatMmsi(profile[field]):profile[field];
  fitProfileIdentifiers();
  renderProfile(profile);
} catch {
  profileStatus.textContent = 'De gemte bådoplysninger kunne ikke læses.';
}

}
loadVesselProfile();
window.addEventListener('grace-vessel-profile-restored',loadVesselProfile);

const checkUpdate = get('app-update-check');
const sidebarUpdate = get('sidebar-update');
const applyUpdate = get('app-update-apply');
const updateStatus = get('app-update-status');
const appVersion = get('app-version')?.textContent.trim();
const updateConfirmationKey = 'Grace.Companion.AppUpdate.v1';
const translated=message=>window.GracePreferences?.t(message)??message;
async function refreshReleaseInfo(){
  const latest=get('update-latest'),date=get('update-release-date');
  try{
    const response=await fetch('./release.json?check='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(7000)});
    if(!response.ok)throw Error('Release info unavailable');
    const info=await response.json();
    if(!/^\d+\.\d+\.\d+$/.test(info.version)||!/^\d{4}-\d{2}-\d{2}$/.test(info.released))throw Error('Invalid release info');
    latest.textContent=info.version;date.textContent=info.released.split('-').reverse().join('.');
    return info;
  }catch{latest.textContent='Ikke kontrolleret';date.textContent='–';return null;}
}
document.querySelector('nav [data-view="help"]').addEventListener('click',()=>void refreshReleaseInfo());
const releaseId = new URL(document.currentScript.src).searchParams.get('v');
const appScope = new URL('./', location.href).href;
const serviceWorkers = navigator.serviceWorker;
const canUpdate = Boolean(serviceWorkers && window.isSecureContext && location.protocol !== 'file:');
let applyingUpdate = false;
let awaitingReload = false;
let activationTimer;

function clearPendingUpdate() {
  try { sessionStorage.removeItem(updateConfirmationKey); } catch {}
}

function storePendingUpdate() {
  if (!appVersion) return false;
  try {
    sessionStorage.setItem(updateConfirmationKey, JSON.stringify({from:appVersion, at:Date.now()}));
    return true;
  } catch { return false; }
}

async function showUpdateConfirmation() {
  if (!appVersion) return;
  let update;
  try { update = JSON.parse(sessionStorage.getItem(updateConfirmationKey)); } catch {}
  clearPendingUpdate();
  if (!update && canUpdate && window.caches && releaseId) {
    try {
      // Installations from older releases do not yet save a confirmation in session storage.
      const cache = await caches.open('grace-logbog:' + appScope + ':' + releaseId);
      const url = new URL('app-update-receipt', appScope).href;
      const response = await cache.match(url);
      if (response && await cache.delete(url)) update = await response.json();
    } catch {}
  }
  if (!update || !/^\d+\.\d+\.\d+$/.test(update.from) || update.from === appVersion
      || !Number.isFinite(update.at) || Date.now() - update.at > 5 * 60 * 1000) return;
  get('update-previous-version').textContent = update.from;
  get('update-current-version').textContent = appVersion;
  // Do not restore the scroll position of the update settings page.
  if ('scrollRestoration' in history) history.scrollRestoration='manual';
  const resetScroll=()=>{document.documentElement.scrollTop=0;document.body.scrollTop=0;window.scrollTo({top:0,left:0,behavior:'instant'});};
  resetScroll();get('update-completed').showModal();requestAnimationFrame(resetScroll);
  get('update-completed').addEventListener('close',()=>{resetScroll();requestAnimationFrame(resetScroll);},{once:true});
}
void showUpdateConfirmation();

function reportUpdate(message) {
  updateStatus.hidden = false;
  updateStatus.textContent = message;
}

// Settings are drafts until the common Save settings action commits them.
function blockUpdateForSettings(message = 'Gem dine ændrede indstillinger, før du opdaterer appen.') {
  if (!window.GraceSettingsDraft?.dirty()) return false;
  reportUpdate(message);
  get('settings-save-status').textContent = message;
  const save = get('settings-save-all'), shell = get('app-shell');
  const previousFocus = document.activeElement, deadline = Date.now()+1500;
  // A concurrent local save can temporarily make the shell inert. Wait briefly
  // for it to unlock, but never steal focus from a control the user chose meanwhile.
  const guideToSave = () => {
    if (!window.GraceSettingsDraft?.dirty() || Date.now()>deadline) return;
    if (![previousFocus,document.body,save].includes(document.activeElement)) return;
    if (!shell.inert && !save.disabled) {
      save.scrollIntoView({block:'center', behavior:'instant'});
      save.focus({preventScroll:true});
      if (document.activeElement===save) return;
    }
    requestAnimationFrame(guideToSave);
  };
  guideToSave();
  return true;
}

function reloadInstalledVersion() {
  if ('scrollRestoration' in history) history.scrollRestoration='manual';
  location.reload();
}

function waitForInstallation(worker) {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      worker.removeEventListener('statechange', examine);
      reject(Error('Installation timed out'));
    }, 35000);
    function examine() {
      if (!['installed', 'activating', 'activated', 'redundant'].includes(worker.state)) return;
      clearTimeout(timeout);
      worker.removeEventListener('statechange', examine);
      if (worker.state === 'redundant') reject(Error('Installation failed'));
      else resolve();
    }
    worker.addEventListener('statechange', examine);
    examine();
  });
}

let workerRegistration = canUpdate ? serviceWorkers.register('./sw.js', {updateViaCache:'none'}).catch(() => null) : Promise.resolve(null);

checkUpdate.addEventListener('click', () => void checkForUpdate(false));
sidebarUpdate.addEventListener('click', () => {
  if (blockUpdateForSettings()) return;
  if (!window.confirm(translated('Vil du kontrollere, om der er en ny version, og opdatere appen, hvis der er en?'))) return;
  void checkForUpdate(true);
});

async function checkForUpdate(installWhenReady) {
  if (checkUpdate.disabled || applyingUpdate) return;
  if (installWhenReady && blockUpdateForSettings()) return;
  if (awaitingReload) {
    applyUpdate.hidden = false;
    reportUpdate('En ny version er klar. Vælg Opdatér nu.');
    if (installWhenReady) applyUpdate.click();
    return;
  }
  const finishMessage=message=>{reportUpdate(message);if(installWhenReady)window.alert(translated(message));};
  if (!canUpdate) { finishMessage('Åbn appen på dens webadresse for at søge efter opdateringer.'); return; }
  if (!navigator.onLine) { finishMessage('Opret forbindelse til internettet for at søge efter opdateringer.'); return; }
  sidebarUpdate.disabled = checkUpdate.disabled = true;
  applyUpdate.hidden = true;
  reportUpdate('Søger efter en ny version …');
  try {
    const release=await refreshReleaseInfo();
    let registration = await workerRegistration;
    if (!registration) {
      workerRegistration = serviceWorkers.register('./sw.js', {updateViaCache:'none'}).catch(() => null);
      registration = await workerRegistration;
    }
    if (!registration) throw Error('Service worker registration failed');
    await registration.update();
    if (registration.installing) await waitForInstallation(registration.installing);
    applyUpdate.hidden = !registration.waiting;
    if(registration.waiting)reportUpdate('En ny version er klar. Vælg Opdatér nu.');
    else if(release&&release.version!==appVersion)finishMessage('En ny version er udgivet, men den er endnu ikke klar til installation. Prøv igen om lidt.');
    else finishMessage('Du har den nyeste version.');
  } catch {
    finishMessage('Kunne ikke gennemføre opdateringstjekket. Prøv igen, når du har internet.');
  } finally { sidebarUpdate.disabled = checkUpdate.disabled = false; }
  if (installWhenReady && !applyUpdate.hidden) applyUpdate.click();
}

applyUpdate.addEventListener('click', async () => {
  if (applyingUpdate || blockUpdateForSettings()) return;
  if (awaitingReload) {
    if (document.querySelector('dialog[open]')) {
      reportUpdate('Gem og luk det åbne vindue, før du opdaterer.');
      return;
    }
    reloadInstalledVersion();
    return;
  }
  const registration = await workerRegistration;
  // The registration lookup is asynchronous; an edit could have begun meanwhile.
  if (applyingUpdate || blockUpdateForSettings()) return;
  if (!registration?.waiting) {
    applyUpdate.hidden = true;
    reportUpdate('Tryk Søg efter opdatering for at kontrollere versionen igen.');
    return;
  }
  if (document.querySelector('dialog[open]')) {
    reportUpdate('Gem og luk det åbne vindue, før du opdaterer.');
    return;
  }
  applyingUpdate = true;
  sidebarUpdate.disabled = applyUpdate.disabled = checkUpdate.disabled = true;
  reportUpdate('Opdaterer appen …');
  activationTimer = setTimeout(() => {
    applyingUpdate = false;
    clearPendingUpdate();
    sidebarUpdate.disabled = applyUpdate.disabled = checkUpdate.disabled = false;
    reportUpdate('Opdateringen blev ikke aktiveret. Luk appen helt og åbn den igen.');
  }, 15000);
  registration.waiting.postMessage({type:'GRACE_ACTIVATE_UPDATE', confirmationStored:storePendingUpdate()});
});

if (canUpdate) serviceWorkers.addEventListener('controllerchange', () => {
  if (!applyingUpdate) return;
  applyingUpdate = false;
  clearTimeout(activationTimer);
  // A change made while activation was in flight must not be lost either.
  if (blockUpdateForSettings('Ny version klar. Gem dine ændrede indstillinger, og vælg derefter Opdatér nu.')) {
    awaitingReload = true;
    sidebarUpdate.disabled = applyUpdate.disabled = checkUpdate.disabled = false;
    applyUpdate.hidden = false;
    return;
  }
  reloadInstalledVersion();
});

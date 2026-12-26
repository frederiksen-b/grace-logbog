'use strict';

const profileKey = 'Grace.Companion.VesselProfile.v1';
const fields = ['vessel', 'type', 'call', 'mmsi'];
const get = id => document.getElementById(id);
const alphabet = 'Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu'.split(' ');
const digits = 'Nul En To Tre Fire Fem Seks Syv Otte Nejner'.split(' ');

function spoken(value) {
  return [...value].map(character => /[0-9]/.test(character)
    ? digits[Number(character)]
    : alphabet[character.charCodeAt(0) - 65]).join(' – ');
}

function renderProfile(profile) {
  const vessel = profile.vessel || '___';
  const type = profile.type || '___';
  get('profile-vessel-display').textContent = vessel;
  get('profile-type-display').textContent = type;
  get('profile-vessel-mayday').textContent = vessel.toUpperCase();
  for (const element of document.querySelectorAll('.profile-vessel-repeat')) {
    element.textContent = Array(3).fill(vessel.toUpperCase()).join(' – ');
  }
  for (const element of document.querySelectorAll('.profile-vessel-description')) element.textContent = type;
  for (const field of ['call', 'mmsi']) {
    const value = profile[field];
    get('profile-' + field + '-display').textContent = value || '___';
    get('profile-' + field + '-panpan').textContent = value || '___';
    get('profile-spoken-' + field).textContent = value ? spoken(value) : '___';
  }
}

const profileStatus = get('vessel-profile-status');
try {
  const stored = JSON.parse(localStorage.getItem(profileKey) || '{}');
  const profile = Object.fromEntries(fields.map(field => [field, typeof stored?.[field] === 'string' ? stored[field] : '']));
  for (const field of fields) get('profile-' + field).value = profile[field];
  renderProfile(profile);
} catch {
  profileStatus.textContent = 'De gemte bådoplysninger kunne ikke læses.';
}

get('vessel-profile-form').addEventListener('submit', event => {
  event.preventDefault();
  const profile = Object.fromEntries(fields.map(field => [field, get('profile-' + field).value.trim()]));
  profile.call = profile.call.toUpperCase();
  if (!profile.vessel || (profile.call && !/^[A-Z0-9]{3,12}$/.test(profile.call)) ||
      (profile.mmsi && !/^\d{9}$/.test(profile.mmsi))) {
    profileStatus.textContent = 'Kontrollér bådens navn, kaldesignalet og de ni cifre i MMSI.';
    return;
  }
  try {
    localStorage.setItem(profileKey, JSON.stringify(profile));
    renderProfile(profile);
    profileStatus.textContent = 'Oplysningerne er gemt på denne enhed.';
  } catch {
    profileStatus.textContent = 'Oplysningerne kunne ikke gemmes på denne enhed.';
  }
});

const offlineStatus = get('offline-ready');
if ('serviceWorker' in navigator && window.isSecureContext && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then(() => { offlineStatus.textContent = 'Appfilerne er gemt til brug uden internet.'; })
    .catch(() => { offlineStatus.textContent = 'Offlinefunktionen kunne ikke gøres klar. Prøv at åbne appen igen med internet.'; });
} else {
  offlineStatus.textContent = 'Åbn webappen via dens HTTPS-adresse for at gøre offlinefunktionen klar.';
}

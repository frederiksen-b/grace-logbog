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

const bannerSlots = {
  "log": {
    "selector": "#view-log .section-banner",
    "position": "right 58%"
  },
  "analysis": {
    "selector": "#view-analysis .section-banner",
    "position": "right 64%"
  },
  "stats": {
    "selector": "#view-stats .section-banner",
    "position": ""
  },
  "notes": {
    "selector": "#view-notes .section-banner",
    "position": "right 58%"
  },
  "crew": {
    "selector": "#view-crew .section-banner",
    "position": "right 60%"
  },
  "ports": {
    "selector": "#view-ports .section-banner",
    "position": "right 89%"
  },
  "calendar": {
    "selector": "#view-calendar .section-banner",
    "position": ""
  },
  "boat": {
    "selector": "#view-boat .section-banner",
    "position": ""
  },
  "trim": {
    "selector": "#view-trim .section-banner",
    "position": "right 70%"
  },
  "safety": {
    "selector": "#view-safety .section-banner",
    "position": ""
  },
  "help": {
    "selector": "#view-help .about-hero",
    "position": ""
  },
  "data": {
    "selector": "#view-data .section-banner",
    "position": ""
  }
};
const bannerStatus = get('banner-pack-status');
const bannerPicker = get('pick-banner-pack');
const bannerInput = get('banner-pack-file');
const bannerLimit = 12 * 1024 * 1024;
let activeBanners = [];

function openBannerDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('Grace.Companion.Bannerpakke', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('pictures');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function bannerStorage(update) {
  const database = await openBannerDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction('pictures', update ? 'readwrite' : 'readonly');
      const store = transaction.objectStore('pictures');
      const operation = update ? store.put(update, 'active') : store.get('active');
      transaction.oncomplete = () => resolve(operation.result);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    database.close();
  }
}

function showPrivateBanners(images) {
  const previous = activeBanners;
  activeBanners = [];
  for (const [name, slot] of Object.entries(bannerSlots)) {
    const target = document.querySelector(slot.selector);
    if (!images[name] || !target) continue;
    const image = document.createElement('img');
    const url = URL.createObjectURL(images[name]);
    image.className = name === 'help' ? 'private-banner' : 'section-photo private-banner';
    image.alt = '';
    image.decoding = 'async';
    if (slot.position) image.style.objectPosition = slot.position;
    image.src = url;
    target.prepend(image);
    activeBanners.push({url, image});
  }
  for (const {url, image} of previous) {
    image.remove();
    URL.revokeObjectURL(url);
  }
  bannerStatus.textContent = activeBanners.length + ' private bannere er gemt på denne enhed.';
}

function decodeBannerPack(pack) {
  const keys = Object.keys(bannerSlots);
  if (pack?.type !== 'grace-bannerpakke' || pack.version !== 1 || !pack.images ||
      Object.keys(pack.images).length !== keys.length) throw Error('Vælg Grace-bannerpakke.json.');
  return Object.fromEntries(keys.map(name => {
    const encoded = pack.images[name];
    if (typeof encoded !== 'string' || encoded.length > 3 * 1024 * 1024) throw Error('Et banner mangler eller er for stort.');
    const binary = atob(encoded);
    if (!binary.startsWith('RIFF') || binary.slice(8, 12) !== 'WEBP') throw Error('Billedpakken indeholder et ugyldigt banner.');
    return [name, new Blob([Uint8Array.from(binary, byte => byte.charCodeAt(0))], {type:'image/webp'})];
  }));
}

bannerPicker.disabled = true;
bannerStorage()
  .then(images => {
    if (images) showPrivateBanners(images);
    else bannerStatus.textContent = 'Der er endnu ingen billedpakke på denne enhed.';
  })
  .catch(() => { bannerStatus.textContent = 'De gemte billeder kunne ikke læses.'; })
  .finally(() => { bannerPicker.disabled = false; });

bannerPicker.addEventListener('click', () => bannerInput.click());
bannerInput.addEventListener('change', async () => {
  const file = bannerInput.files[0];
  if (!file) return;
  bannerPicker.disabled = true;
  try {
    if (file.size > bannerLimit) throw Error('Billedpakken er for stor.');
    let images;
    try {
      images = decodeBannerPack(JSON.parse(await file.text()));
    } catch (error) {
      bannerStatus.textContent = error instanceof SyntaxError ? 'Vælg Grace-bannerpakke.json.' : 'Billedpakken kunne ikke læses. Vælg den hentede Grace-bannerpakke.json.';
      return;
    }
    await bannerStorage(images);
    showPrivateBanners(images);
  } catch {
    bannerStatus.textContent = 'Billederne kunne ikke gemmes på denne enhed.';
  } finally {
    bannerInput.value = '';
    bannerPicker.disabled = false;
  }
});

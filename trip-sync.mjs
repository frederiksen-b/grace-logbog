const apiKey = 'AIzaSyDANM0bHB-m3dOKmhlXg6MSDP7o6ATCjqc';
const project = 'grace-logbog';
const sessionKey = 'Grace.Companion.TripSync.Session.v1';
const tripIdPattern = /^[-a-zA-Z0-9_]{1,100}$/;

export function planTrip(local, remote, baseline, deletedVersion) {
  if (local === remote) return 'agree';
  if (local === null && deletedVersion !== undefined) {
    return remote === undefined || remote === baseline || remote === deletedVersion ? 'push' : 'conflict';
  }
  if (baseline === undefined) {
    if (remote === undefined) return 'push';
    if (local === null && remote !== null) return 'pull';
    return 'conflict';
  }
  // A full local restore can remove a trip. Confirm before deleting its online copy.
  if (local === null && remote != null) return 'conflict';
  if (local === baseline && remote !== undefined) return 'pull';
  if (remote === baseline || (remote === undefined && baseline === null)) return 'push';
  return 'conflict';
}

function comparable(trip) {
  const value = {...trip};
  // Automatic carry values depend on this device's previous trips and refuel ledger.
  if (value.meterStartMode === 'auto') {
    delete value.meterStart;
    if (value.meterEnd != null) {
      delete value.engineHours;
      if (value.fuelMode === 'auto') delete value.fuelUsed;
    }
  }
  if (value.fuelStartMode === 'auto') delete value.fuelStart;
  for (const key of ['fuelDeparture','fuelRemaining','fuelPercent','windForce','windLabel']) delete value[key];
  return JSON.stringify(value, (_, obj) => obj && typeof obj === 'object' && !Array.isArray(obj)
    ? Object.fromEntries(Object.keys(obj).sort().map(key => [key, obj[key]])) : obj);
}

export async function tripSignature(trip) {
  if (!trip) return null;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(comparable(trip)));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}

async function request(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const result = await fetch(url, {cache:'no-store', signal:controller.signal, ...options});
    const data = await result.json();
    if (!result.ok) {
      const error = Error(data.error?.message || 'Firebase kunne ikke gennemføre opslaget.');
      error.status = result.status;
      error.firestoreStatus = data.error?.status;
      throw error;
    }
    return data;
  } finally { clearTimeout(timeout); }
}

function packSession(reply) {
  return {
    uid: reply.localId || reply.user_id,
    refresh: reply.refreshToken || reply.refresh_token,
    token: reply.idToken || reply.id_token,
    until: Date.now() + Number(reply.expiresIn || reply.expires_in) * 1000
  };
}

function readStored(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function storeSession(session) {
  localStorage.setItem(sessionKey, JSON.stringify({uid:session.uid, refresh:session.refresh}));
}

export function parseCloudTrip(document, clean) {
  const id = document.name.split('/').at(-1);
  const fields = document.fields;
  if (!tripIdPattern.test(id) || typeof document.updateTime !== 'string'
      || typeof fields?.deleted?.booleanValue !== 'boolean'
      || typeof fields?.payload?.stringValue !== 'string') throw Error('En online sejlads har et ukendt format.');
  const trip = fields.deleted.booleanValue ? null : clean(JSON.parse(fields.payload.stringValue));
  if (trip && id !== trip.id) throw Error('En online sejlads har et ugyldigt tur-ID.');
  return {id, trip, time:document.updateTime};
}

async function listTrips(url, headers, clean) {
  const trips = new Map();
  let next = '';
  do {
    const query = new URLSearchParams({pageSize:'100'});
    if (next) query.set('pageToken', next);
    const page = await request(url + '?' + query, {headers});
    for (const document of page.documents ?? []) {
      const row = parseCloudTrip(document, clean);
      trips.set(row.id, row);
    }
    next = page.nextPageToken || '';
  } while (next);
  return trips;
}

export async function writeTrip(url, headers, id, trip, previous) {
  const payload = trip ? JSON.stringify(trip) : '';
  if (new TextEncoder().encode(payload).length > 500000) throw Error('En af sejladserne er for stor til at synkronisere.');
  const query = previous
    ? new URLSearchParams({'currentDocument.updateTime':previous.time})
    : new URLSearchParams({'currentDocument.exists':'false'});
  return request(url + '/' + encodeURIComponent(id) + '?' + query, {
    method:'PATCH',
    headers:{...headers, 'Content-Type':'application/json'},
    body:JSON.stringify({fields:{deleted:{booleanValue:!trip}, payload:{stringValue:payload}}})
  });
}

function setup(store) {
  const get = id => document.getElementById(id);
  const form = get('trip-sync-login');
  const status = get('trip-sync-status');
  const actions = get('trip-sync-actions');
  const conflictList = get('trip-sync-conflicts');
  const syncButton = get('trip-sync-now');
  const logoutButton = get('trip-sync-logout');
  let session = readStored(sessionKey, null);
  store.deletionOwner = () => session?.uid ?? null;
  let busy = false;
  let timer;

  function note(message) { status.textContent = message; }

  function showState() {
    form.hidden = Boolean(session);
    actions.hidden = !session;
    syncButton.disabled = logoutButton.disabled = busy;
    for (const button of conflictList.querySelectorAll('button')) button.disabled = busy;
  }

  async function credentials() {
    if (session.token && session.until > Date.now() + 60000) return session;
    const reply = await request('https://securetoken.googleapis.com/v1/token?key=' + apiKey, {
      method:'POST',
      headers:{'Content-Type':'application/x-www-form-urlencoded'},
      body:new URLSearchParams({grant_type:'refresh_token', refresh_token:session.refresh})
    });
    const refreshed = packSession(reply);
    if (refreshed.uid !== session.uid) throw Error('Synkroniseringen kunne ikke bekræfte din konto.');
    storeSession(refreshed);
    session = refreshed;
    return session;
  }

  function describe(trip) {
    return trip ? [trip.depart.replace('T',' '), trip.from + ' → ' + trip.to].join(' · ') : 'Turen er slettet eller mangler.';
  }

  function showConflicts(conflicts) {
    conflictList.replaceChildren();
    for (const conflict of conflicts) {
      const details = document.createElement('details');
      const heading = document.createElement('summary');
      heading.textContent = 'Vælg version · ' + describe(conflict.local || conflict.remote);
      details.append(heading);
      for (const [label, trip, side] of [
        [conflict.local ? 'Brug denne enheds version' : 'Slet også online', conflict.local, 'local'],
        [conflict.remote ? 'Brug versionen online' : 'Slet også på denne enhed', conflict.remote, 'remote']
      ]) {
        const row = document.createElement('p');
        row.textContent = describe(trip) + ' ';
        if (trip?.distance != null) row.append(trip.distance.toLocaleString('da-DK') + ' sømil. ');
        if (trip?.updatedAt) row.append('Gemt ' + new Date(trip.updatedAt).toLocaleString('da-DK') + '. ');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'button compact';
        button.textContent = label;
        button.addEventListener('click', () => sync({...conflict, side}));
        row.append(button);
        details.append(row);
      }
      conflictList.append(details);
    }
  }

  async function sync(choice) {
    if (!session || busy) return;
    if (!navigator.onLine) { note('Offline. Sejladser gemmes lokalt og synkroniseres, når appen har internet.'); return; }
    const before = store.snapshot();
    if (!before) { note('Luk eventuelle åbne vinduer i appen, før du synkroniserer.'); return; }
    busy = true;
    showState();
    note('Synkroniserer sejladser …');
    try {
      const auth = await credentials();
      const headers = {Authorization:'Bearer ' + auth.token};
      const url = 'https://firestore.googleapis.com/v1/projects/' + project
        + '/databases/(default)/documents/users/' + encodeURIComponent(auth.uid) + '/trips';
      const key = 'Grace.Companion.TripSync.Baseline.v1.' + auth.uid;
      const baseline = new Map(readStored(key, []));
      const cloud = await listTrips(url, headers, store.clean);
      const local = new Map(before.trips.map(trip => [trip.id, trip]));
      const deletions = new Map([...before.deletions].filter(([id, record]) => record.uid === auth.uid && !local.has(id)));
      const acknowledgedDeletions = new Set();
      const updates = new Map();
      const uploads = [];
      const conflicts = [];
      for (const id of new Set([...local.keys(), ...cloud.keys(), ...baseline.keys(), ...deletions.keys()])) {
        const row = cloud.get(id);
        const here = local.get(id) ?? null;
        const there = row?.trip ?? null;
        const hereSig = await tripSignature(here);
        const thereSig = row ? await tripSignature(there) : undefined;
        const deletion = deletions.get(id);
        if (!here && !row && !deletion) {
          baseline.delete(id);
          continue;
        }
        const deletedVersion = deletion ? await tripSignature(deletion.trip) : undefined;
        let action = planTrip(hereSig, thereSig, baseline.get(id), deletedVersion);
        if (action === 'conflict' && choice?.id === id && choice.hereSig === hereSig
            && choice.thereTime === row?.time) action = choice.side === 'local' ? 'push' : 'pull';
        if (action === 'conflict') {
          conflicts.push({id, local:here, remote:there, hereSig, thereTime:row?.time});
          continue;
        }
        if (deletion) acknowledgedDeletions.add(id);
        if (action === 'pull') updates.set(id, there);
        if (action === 'push') uploads.push({id, trip:here, row});
        baseline.set(id, action === 'pull' ? thereSig : hereSig);
      }
      const current = store.snapshot();
      if (!current || current.revision !== before.revision) {
        note('Logbogen blev ændret under opslaget. Synkroniseringen prøver igen.');
        schedule();
        return;
      }
      for (const {id, trip, row} of uploads) await writeTrip(url, headers, id, trip, row);
      if ((updates.size || acknowledgedDeletions.size) && !store.apply(before.revision, updates, acknowledgedDeletions)) {
        note('Der er lokale ændringer undervejs. Synkroniseringen prøver igen.');
        schedule();
        return;
      }
      localStorage.setItem(key, JSON.stringify([...baseline]));
      showConflicts(conflicts);
      note(conflicts.length
        ? 'Vælg, hvilken version du vil gemme, for ' + (conflicts.length === 1 ? 'én sejlads.' : conflicts.length + ' sejladser.')
        : 'Sejladser synkroniseret kl. ' + new Date().toLocaleTimeString('da-DK', {hour:'2-digit', minute:'2-digit'}) + '.');
    } catch (error) {
      if (error.status === 401 || /TOKEN_EXPIRED|INVALID_REFRESH_TOKEN|USER_DISABLED|USER_NOT_FOUND/.test(error.message)) {
        session = null;
        localStorage.removeItem(sessionKey);
        showConflicts([]);
        note('Log ind igen for at fortsætte synkroniseringen.');
      } else if (error.status === 403) {
        note('Din konto har ikke adgang til den private logbog.');
      } else if (['FAILED_PRECONDITION', 'ABORTED', 'ALREADY_EXISTS'].includes(error.firestoreStatus)) {
        note('Onlineversionen blev ændret under synkroniseringen. Appen kontrollerer den igen.');
        schedule();
      } else {
        note('Synkronisering kunne ikke gennemføres. Lokale sejladser er stadig tilgængelige. Prøv igen.');
      }
    } finally { busy = false; showState(); }
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(() => sync(), 1500);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    const password = get('trip-sync-password');
    const submit = form.querySelector('button');
    busy = true;
    submit.disabled = true;
    note('Logger ind …');
    try {
      const reply = await request('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + apiKey, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({email:get('trip-sync-email').value.trim(), password:password.value, returnSecureToken:true})
      });
      const signedIn = packSession(reply);
      storeSession(signedIn);
      session = signedIn;
      schedule();
    } catch {
      note('Login lykkedes ikke. Kontrollér e-mail, adgangskode og internetforbindelse.');
    } finally {
      password.value = '';
      submit.disabled = false;
      busy = false;
      showState();
    }
  });

  logoutButton.addEventListener('click', () => {
    clearTimeout(timer);
    localStorage.removeItem(sessionKey);
    session = null;
    showConflicts([]);
    showState();
    note('Logget ud. Dine sejladser er stadig gemt på denne enhed.');
  });
  syncButton.addEventListener('click', () => sync());
  window.addEventListener('grace:trip-storage-changed', schedule);
  window.addEventListener('online', schedule);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) schedule(); });
  setInterval(() => { if (session && !document.hidden) sync(); }, 60000);
  get('trip-sync-panel').hidden = false;
  showState();
  if (session) schedule();
}

if (typeof window !== 'undefined' && window.GraceTripSyncStore && window.isSecureContext
    && location.protocol !== 'file:') setup(window.GraceTripSyncStore);

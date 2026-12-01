const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const CAMPUSES = [{ campus: 'Monterrico', district: 'Monterrico' }];
const campusDistrict = campus => 'Monterrico';
const districtList = ['Monterrico'];
const campusList = ['Monterrico'];
const careers = ['Administración', 'Arquitectura', 'Comunicación', 'Derecho', 'Diseño', 'Ingeniería Civil', 'Ingeniería Industrial', 'Ingeniería de Sistemas', 'Marketing', 'Psicología'];
const roomTypes = ['Individual', 'Compartida'];
const lifestyleOptions = ['Tranquilo', 'Sociable', 'Flexible'];
const scheduleOptions = ['Mañana', 'Tarde', 'Noche', 'Variable'];
const habitsOptions = ['Ordenado', 'Madrugador', 'Estudia de noche', 'Cocina en casa', 'Pet friendly', 'No fuma'];
const galleryAssets = {
  z1: 'assets/gallery-zone-1.png',
  z2: 'assets/gallery-zone-2.png',
  z3: 'assets/gallery-zone-3.png',
  z4: 'assets/gallery-zone-4.png',
  r1: 'assets/gallery-room-1.png',
  r2: 'assets/gallery-room-2.png',
  r3: 'assets/gallery-room-3.png',
  r4: 'assets/gallery-room-4.png'
  ,e1: 'assets/gallery-extra-1.webp',e2: 'assets/gallery-extra-2.webp',e3: 'assets/gallery-extra-3.webp',e4: 'assets/gallery-extra-4.webp',e5: 'assets/gallery-extra-5.webp',e6: 'assets/gallery-extra-6.webp'
};
const baseGalleries = {
  Monterrico: [
    { src: galleryAssets.z4, caption: 'Entorno residencial cerca de la sede Monterrico · Surco' },
    { src: galleryAssets.r1, caption: 'Dormitorio individual luminoso' },
    { src: galleryAssets.r3, caption: 'Sala compartida para convivir y estudiar' },
    { src: galleryAssets.r4, caption: 'Cocina equipada para roomies' }
  ],
  'San Isidro': [
    { src: galleryAssets.z3, caption: 'Avenida segura y moderna cerca de la Sede Monterrico' },
    { src: galleryAssets.r1, caption: 'Dormitorio con escritorio y buena iluminación' },
    { src: galleryAssets.r4, caption: 'Cocina moderna con barra' },
    { src: galleryAssets.r3, caption: 'Sala acogedora con áreas comunes' }
  ],
  'San Miguel': [
    { src: galleryAssets.z2, caption: 'Zona universitaria arbolada cerca de la Sede Monterrico' },
    { src: galleryAssets.r2, caption: 'Habitación compartida para dos estudiantes' },
    { src: galleryAssets.r4, caption: 'Cocina funcional y compartida' },
    { src: galleryAssets.r3, caption: 'Área social cómoda y ordenada' }
  ],
  Villa: [
    { src: galleryAssets.z1, caption: 'Calle residencial tranquila cerca de la Sede Monterrico' },
    { src: galleryAssets.r2, caption: 'Dormitorio doble con escritorios' },
    { src: galleryAssets.r1, caption: 'Dormitorio individual con vista urbana' },
    { src: galleryAssets.r4, caption: 'Cocina lista para compartir' }
  ]
};
const profileGalleries = {
  1: [
    { src: galleryAssets.z4, caption: 'Zona residencial tranquila cerca de UPC Monterrico' },
    { src: galleryAssets.r1, caption: 'Habitación privada con luz natural y escritorio' },
    { src: galleryAssets.r3, caption: 'Sala compartida ideal para conversar y estudiar' },
    { src: galleryAssets.r4, caption: 'Cocina funcional lista para compartir' }
    ,{ src: galleryAssets.e1, caption: 'Estudio privado luminoso con vista exterior' }
    ,{ src: galleryAssets.e5, caption: 'Balcón con vista al entorno residencial' }
    ,{ src: galleryAssets.e6, caption: 'Espacio tranquilo para estudiar' }
  ],
  2: [
    { src: galleryAssets.z3, caption: 'Avenida moderna y segura en Monterrico' },
    { src: galleryAssets.r4, caption: 'Cocina contemporánea con barra y acabados modernos' },
    { src: galleryAssets.r1, caption: 'Dormitorio individual ordenado con escritorio' },
    { src: galleryAssets.r3, caption: 'Área común cómoda para relajarse después de clases' }
    ,{ src: galleryAssets.e3, caption: 'Sala luminosa con mobiliario contemporáneo' }
    ,{ src: galleryAssets.e4, caption: 'Cocina abierta y barra para desayunar' }
    ,{ src: galleryAssets.e5, caption: 'Balcón con vista urbana' }
  ],
  3: [
    { src: galleryAssets.z2, caption: 'Entorno universitario arbolado en Monterrico' },
    { src: galleryAssets.r2, caption: 'Habitación compartida juvenil para dos estudiantes' },
    { src: galleryAssets.r3, caption: 'Sala acogedora con buena iluminación' },
    { src: galleryAssets.r4, caption: 'Cocina compartida organizada y luminosa' }
    ,{ src: galleryAssets.e2, caption: 'Dormitorio doble con detalles lavanda' }
    ,{ src: galleryAssets.e6, caption: 'Zona de estudio para estudiantes' }
    ,{ src: galleryAssets.e3, caption: 'Sala compartida muy acogedora' }
  ],
  4: [
    { src: galleryAssets.z1, caption: 'Calle residencial soleada cerca de la Sede Monterrico' },
    { src: galleryAssets.r2, caption: 'Dormitorio doble con escritorios y buena ventilación' },
    { src: galleryAssets.r4, caption: 'Cocina lista para convivencias prácticas' },
    { src: galleryAssets.r1, caption: 'Dormitorio alternativo con vista urbana' }
    ,{ src: galleryAssets.e5, caption: 'Terraza y balcón con espacio para descansar' }
    ,{ src: galleryAssets.e4, caption: 'Cocina equipada y espaciosa' }
    ,{ src: galleryAssets.e6, caption: 'Estación de trabajo junto a la ventana' }
  ],
  5: [
    { src: galleryAssets.z4, caption: 'Calles tranquilas y conectadas cerca de la Sede Monterrico' },
    { src: galleryAssets.r3, caption: 'Sala moderna para estudiar o compartir momentos' },
    { src: galleryAssets.r1, caption: 'Habitación individual cómoda y fotogénica' },
    { src: galleryAssets.r4, caption: 'Cocina equipada para una convivencia práctica' }
    ,{ src: galleryAssets.e3, caption: 'Sala con decoración natural y cálida' }
    ,{ src: galleryAssets.e2, caption: 'Dormitorio compartido con dos camas' }
    ,{ src: galleryAssets.e5, caption: 'Balcón con vegetación y luz natural' }
  ]
};
function seededGallery(seed='Monterrico', campus='Monterrico') {
  const base=(baseGalleries[campus]||baseGalleries.Monterrico).map(x=>({...x}));
  const extras=[
    {src:galleryAssets.e1,caption:'Dormitorio con escritorio y luz natural'},
    {src:galleryAssets.e2,caption:'Habitación compartida con decoración acogedora'},
    {src:galleryAssets.e3,caption:'Sala compartida de estilo contemporáneo'},
    {src:galleryAssets.e4,caption:'Cocina abierta con isla y acabados claros'},
    {src:galleryAssets.e5,caption:'Balcón exterior con vista a la ciudad'},
    {src:galleryAssets.e6,caption:'Área de estudio moderna junto a la ventana'}
  ];
  let n=[...String(seed)].reduce((a,c)=>a+c.charCodeAt(0),0);
  const indices=[n%6,(n+2)%6,(n+4)%6];
  return [base[n%base.length], extras[indices[0]], base[(n+1)%base.length], extras[indices[1]], base[(n+2)%base.length], extras[indices[2]]];
}
const people = [
  { id: 1, name: 'Valeria Torres', age: 21, career: 'Arquitectura', uni: 'UPC', campus: 'Monterrico', zone: 'Monterrico', budget: 950, room: 'Individual', style: 'Tranquilo', habits: ['Ordenado', 'Estudia de noche', 'No fuma'], score: 97, bio: 'Soy estudiante de Arquitectura UPC. Me gustan los espacios bonitos, ordenados y tranquilos para estudiar.', intro: '¡Hola! También busco roomie por la Sede Monterrico 😊 ¿Tú también estudias por aquí?', gallery: profileGalleries[1] },
  { id: 2, name: 'Diego Ramírez', age: 22, career: 'Ingeniería Industrial', uni: 'UPC', campus: 'Monterrico', zone: 'Monterrico', budget: 1200, room: 'Individual', style: 'Sociable', habits: ['Cocina en casa', 'Ordenado', 'No fuma'], score: 94, bio: 'Me organizo bien con los gastos, practico deporte y busco convivencia clara y respetuosa.', intro: '¡Qué tal! ¿Te gustaría conversar sobre presupuesto y convivencia cerca de Monterrico?', gallery: profileGalleries[2] },
  { id: 3, name: 'Camila Flores', age: 20, career: 'Psicología', uni: 'UPC', campus: 'Monterrico', zone: 'Monterrico', budget: 820, room: 'Compartida', style: 'Tranquilo', habits: ['Madrugador', 'Pet friendly', 'Ordenado'], score: 92, bio: 'Busco un depa calmado, con buena energía y horarios compatibles para estudiar y descansar.', intro: '¡Hola! Vi tu perfil y me pareció súper compatible. ¿También buscas algo cerca de Sede Monterrico?', gallery: profileGalleries[3] },
  { id: 4, name: 'Andrés Vega', age: 23, career: 'Administración', uni: 'UPC', campus: 'Monterrico', zone: 'Monterrico', budget: 880, room: 'Compartida', style: 'Sociable', habits: ['Deportista', 'Cocina en casa', 'No fuma'], score: 89, bio: 'Estudio y practico, así que valoro mucho la responsabilidad, la limpieza y la buena comunicación.', intro: 'Hola, ¿sigues buscando roomie cerca de la Sede Monterrico?', gallery: profileGalleries[4] },
  { id: 5, name: 'Lucía Mendoza', age: 21, career: 'Comunicación', uni: 'UPC', campus: 'Monterrico', zone: 'Monterrico', budget: 900, room: 'Individual', style: 'Flexible', habits: ['Pet friendly', 'Cocina en casa', 'Ordenado'], score: 87, bio: 'Me encanta crear contenido, estudiar en espacios cómodos y mantener una convivencia amable y organizada.', intro: '¡Holaa! Vi nuestro match, ¿quieres conversar sobre opciones cerca de Monterrico? ✨', gallery: profileGalleries[5] }
];

const defaultProfile = () => ({
  name: '',
  career: careers[0],
  university: 'UPC',
  campus: 'Monterrico',
  zone: 'Monterrico',
  budget: 900,
  schedule: 'Mañana',
  style: 'Tranquilo',
  habits: ['Ordenado'],
  room: 'Individual',
  photo: '',
  zonePhotos: []
});
const initialState = () => ({
  view: 'login',
  authMode: 'login',
  user: null,
  profile: defaultProfile(),
  onboardStep: 0,
  verified: false,
  filter: { zone: 'Todas', campus: 'Todas', budget: 1300, room: 'Todas', style: 'Todos' },
  saved: [],
  threads: {},
  ratings: [],
  notifications: true,
  privacy: true,
  selectedChat: 1,
  search: '',
  modal: null
});

let state = initialState();
let pendingPhoto = '';
let pendingZonePhotos = [];
let selectedStars = 5;
const replyTimers = new Map();
const ACCOUNTS_KEY = 'roommatch_upc_accounts_v1';
const SESSION_KEY = 'roommatch_upc_session_v1';

const readAccounts = () => { try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '{}'); } catch { return {}; } };
const readSession = () => { try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; } };
const cleanAccountData = () => {
  const { user, authMode, modal, view, ...data } = state;
  return structuredClone(data);
};
function persist() {
  try {
    if (state.user && !state.user.demo) {
      const records = readAccounts();
      const email = state.user.email.toLowerCase();
      if (records[email]) {
        records[email].name = state.user.name;
        records[email].photo = state.profile.photo || records[email].photo;
        records[email].data = cleanAccountData();
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(records));
        localStorage.setItem(SESSION_KEY, JSON.stringify({ email }));
      }
    } else if (!state.user) {
      localStorage.removeItem(SESSION_KEY);
    }
  } catch (e) {
    console.warn('No se pudo guardar la información local', e);
    toast('No se pudo guardar toda la información en este navegador');
  }
}
function restoreSession() {
  const session = readSession();
  const record = session?.email && readAccounts()[session.email];
  if (!record) return;
  state = { ...initialState(), ...(record.data || {}), user: { email: session.email, name: record.name }, view: 'home', modal: null };
  state.profile = { ...defaultProfile(), ...(record.data?.profile || {}), photo: record.photo || record.data?.profile?.photo || '' };
}
restoreSession();

async function passwordDigest(password, salt) {
  const data = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', data.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bytes = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: Uint8Array.from(salt.match(/.{2}/g).map(x => parseInt(x, 16))), iterations: 120000, hash: 'SHA-256' }, key, 256);
  return Array.from(new Uint8Array(bytes)).map(x => x.toString(16).padStart(2, '0')).join('');
}
function makeSalt() { return [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''); }

function compressImage(file, opts = {}) {
  const { width = 360, height = 360, square = false, quality = 0.8 } = opts;
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) return reject(new Error('Selecciona una imagen JPG, PNG o WebP'));
    if (file.size > 12 * 1024 * 1024) return reject(new Error('La fotografía debe pesar menos de 12 MB'));
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (square) {
          const factor = Math.max(width / img.width, height / img.height);
          const sw = width / factor, sh = height / factor;
          ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, 0, 0, width, height);
        } else {
          const factor = Math.min(width / img.width, height / img.height);
          const w = img.width * factor, h = img.height * factor;
          ctx.fillStyle = '#f7f5ff';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
        }
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL('image/jpeg', quality));
      } catch (e) {
        URL.revokeObjectURL(url);
        reject(e);
      }
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('No fue posible abrir la fotografía')); };
    img.src = url;
  });
}

function upcBadge(compact = false) {
  return `<span class="upc-badge ${compact ? 'compact' : ''}"><img src="assets/upc-logo.png" alt="UPC"><b>UPC</b></span>`;
}
function photoChooser(mode = 'register') {
  return `<div class="upload-card"><label for="${mode}Photo" class="upload-select"><span class="upload-preview" id="${mode}Preview">${mode === 'edit' && state.profile.photo ? `<img src="${state.profile.photo}" alt="Tu foto de perfil">` : '📸'}</span><span><strong>${mode === 'register' ? 'Sube tu fotografía de perfil' : 'Actualizar fotografía'}</strong><small>JPG, PNG o WebP · máximo 12 MB</small><span class="upload-cta">Elegir fotografía ↗</span></span></label><input class="photo-file" id="${mode}Photo" type="file" accept="image/jpeg,image/png,image/webp" ${mode === 'register' ? 'required' : ''}></div>`;
}
function zonePhotoChooser(mode = 'onboard') {
  const current = mode === 'edit' ? (state.profile.zonePhotos || []) : pendingZonePhotos;
  return `<div class="upload-card zone-card"><label for="${mode}ZonePhotos" class="upload-select stacked"><span><strong>Fotos de la zona o del depa (opcional)</strong><small>Sube hasta 3 imágenes reales del entorno, habitación o áreas comunes.</small><span class="upload-cta">Agregar fotos ↗</span></span></label><input class="photo-file" id="${mode}ZonePhotos" type="file" accept="image/jpeg,image/png,image/webp" multiple></div><div class="mini-gallery" id="${mode}ZonePreview">${current.length ? current.map(src => `<img src="${src}" alt="Vista de zona o habitación">`).join('') : '<div class="mini-gallery-empty">Sin fotos aún</div>'}</div>`;
}
async function handlePhotoChange(evt) {
  const mode = evt.target.id === 'editPhoto' ? 'edit' : 'register';
  try {
    const photo = await compressImage(evt.target.files[0], { width: 360, height: 360, square: true, quality: 0.78 });
    if (mode === 'register') pendingPhoto = photo;
    else { state.profile.photo = photo; persist(); render(); toast('Fotografía actualizada'); }
    const box = $('#' + mode + 'Preview');
    if (box) box.innerHTML = `<img src="${photo}" alt="Fotografía seleccionada">`;
  } catch (e) {
    evt.target.value = '';
    toast(e.message);
  }
}
async function handleZoneGalleryChange(evt) {
  const mode = evt.target.id.startsWith('edit') ? 'edit' : 'onboard';
  const files = [...evt.target.files].slice(0, 3);
  if (!files.length) return;
  try {
    const images = [];
    for (const file of files) images.push(await compressImage(file, { width: 900, height: 620, square: false, quality: 0.74 }));
    if (mode === 'edit') {
      state.profile.zonePhotos = images;
      persist();
      render();
      toast('Galería de zona actualizada');
    } else {
      pendingZonePhotos = images;
      const box = $('#onboardZonePreview');
      if (box) box.innerHTML = images.map(src => `<img src="${src}" alt="Foto de zona">`).join('');
      toast('Fotos opcionales cargadas');
    }
  } catch (e) {
    evt.target.value = '';
    toast(e.message);
  }
}

async function authenticate(evt) {
  evt.preventDefault();
  const email = $('#authEmail').value.trim().toLowerCase();
  const pass = $('#authPassword').value;
  const reg = state.authMode === 'register';
  if (!/^[^\s@]+@upc\.edu\.pe$/i.test(email)) return toast('Usa tu correo universitario UPC (@upc.edu.pe)');
  if (pass.length < 6) return toast('La contraseña necesita al menos 6 caracteres');
  const records = readAccounts();
  try {
    if (reg) {
      const name = $('#authName').value.trim();
      if (name.length < 3) return toast('Ingresa tu nombre y apellido');
      if (!pendingPhoto) return toast('Debes subir tu fotografía de perfil');
      if (records[email]) return toast('Este correo ya está registrado. Inicia sesión.');
      const salt = makeSalt();
      const hash = await passwordDigest(pass, salt);
      state = initialState();
      state.user = { email, name };
      state.profile = { ...defaultProfile(), name, photo: pendingPhoto, university: 'UPC' };
      records[email] = { name, photo: pendingPhoto, salt, hash, data: cleanAccountData() };
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(records));
      pendingPhoto = '';
      pendingZonePhotos = [];
      go('onboard');
      toast('¡Cuenta UPC creada! Completa tu perfil');
    } else {
      const record = records[email];
      if (!record || await passwordDigest(pass, record.salt) !== record.hash) return toast('Correo o contraseña incorrectos');
      state = { ...initialState(), ...(record.data || {}), user: { email, name: record.name }, view: 'home', modal: null };
      state.profile = { ...defaultProfile(), ...(record.data?.profile || {}), photo: record.photo || '' };
      go('home');
      toast('¡Bienvenido de nuevo, ' + record.name.split(' ')[0] + '!');
    }
  } catch (e) {
    console.error(e);
    toast('No se pudo guardar la cuenta en este navegador');
  }
}

function go(view) { state.view = view; state.modal = null; persist(); render(); $('#screen').scrollTop = 0; }
function toast(msg) { const n = $('#toast'); if (!n) return; n.textContent = msg; n.classList.add('show'); clearTimeout(window.toastTimeout); window.toastTimeout = setTimeout(() => n.classList.remove('show'), 2500); }
function avatar(p, size = '') {
  const i = people.findIndex(x => x.id === p.id);
  const photo = i >= 0 ? `assets/student-${i + 1}.webp` : (p.photo || state.profile.photo || 'assets/student-6.webp');
  return `<div class="avatar photo-avatar ${size}" aria-label="Fotografía de ${esc(p.name || 'estudiante')}"><img loading="lazy" alt="" src="${photo}"></div>`;
}
function header(heading = '', back = null) {
  return `<div class="topbar">${back ? `<button class="top-back" onclick="go('${back}')">←</button>` : `<img class="mark" alt="RoomMatch" src="assets/logo.png">`}${heading ? `<b>${esc(heading)}</b>` : ''}<button class="icon-btn" onclick="go('settings')" aria-label="Configuración">⚙</button></div>`;
}
function tabs() {
  const arr = [['home', '⌂', 'Inicio'], ['matches', '♡', 'Matches'], ['search', '⌕', 'Buscar'], ['chats', '▤', 'Chats'], ['settings', '☷', 'Mi cuenta']];
  return `<nav class="tabbar" aria-label="Navegación principal">${arr.map(([id, ic, label]) => `<button onclick="go('${id}')" class="${(state.view === id || (state.view === 'chat' && id === 'chats')) ? 'active' : ''}"><span class="tabicon">${ic}</span>${label}</button>`).join('')}</nav>`;
}
function floatingControls() {
  return `<div class="floating-stack">${state.user ? `<button class="floating-btn logout-fab" onclick="logout()" title="Cerrar sesión" aria-label="Cerrar sesión"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6"/></svg></button>` : ''}<button class="floating-btn fullscreen-fab" onclick="toggleFullscreen()" title="Pantalla completa" aria-label="Pantalla completa"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5"/></svg></button></div>`;
}
function shell(body, tab = true, extra = '') { return `<main class="page">${body}</main>${tab ? tabs() : ''}${floatingControls()}${extra}`; }
function input(label, id, value = '', type = 'text', attr = '') { return `<label class="field-label" for="${id}">${label}</label><div class="input-wrap"><input id="${id}" type="${type}" value="${esc(value)}" ${attr}></div>`; }
function select(label, id, opts, val, attr='') { return `<label class="field-label" for="${id}">${label}</label><div class="input-wrap"><select id="${id}" ${attr}>${opts.map(x => `<option ${x === val ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></div>`; }
function readonlyField(label, content) { return `<label class="field-label">${label}</label><div class="readonly-field">${content}</div>`; }

function loginPage() {
  const reg = state.authMode === 'register';
  return shell(`<div class="login-cover"><div class="cover-slideshow" aria-hidden="true"><img src="assets/student-4.webp" alt="Estudiante UPC" class="slide s1"><img src="assets/student-1.webp" alt="Estudiante UPC" class="slide s2"><img src="assets/student-2.webp" alt="Estudiante UPC" class="slide s3"><img src="assets/student-5.webp" alt="Estudiante UPC" class="slide s4"></div><div class="login-cover-shade"></div><div class="login-brand"><img src="assets/icon.png" alt="RoomMatch"><span>Room<span class="lav-text">Match</span></span></div><div class="cover-copy"><span class="cover-pill">✦ COMUNIDAD UNIVERSITARIA UPC</span><h1>Tu espacio.<br>Tu gente.<br><em>Tu match.</em></h1><p>Encuentra roomies UPC compatibles cerca de la Sede Monterrico.</p><div class="login-faces"><img src="assets/student-1.webp" alt=""><img src="assets/student-6.webp" alt=""><img src="assets/student-2.webp" alt=""><b>Solo estudiantes de la UPC</b></div></div></div><div class="login-form"><div class="login-heading"><h2>${reg ? 'Crea tu cuenta RoomMatch' : 'Ingresa a RoomMatch'}</h2><p class="muted">Conecta con estudiantes de la Sede Monterrico.</p></div><form id="authForm">${reg ? input('Nombre y apellido', 'authName', '', 'text', 'required minlength="3"') + photoChooser('register') : ''}${input('Correo universitario UPC', 'authEmail', '', 'email', 'placeholder="nombre@upc.edu.pe" required')}${input('Contraseña', 'authPassword', '', 'password', 'required minlength="6"')}<label class="checkline"><input type="checkbox" id="terms" ${!reg ? 'checked' : ''} ${reg ? 'required' : ''}><span>${reg ? 'Acepto los términos y política de privacidad (demo).' : 'Mantener la sesión iniciada'}</span></label><button class="btn primary" type="submit">${reg ? 'Crear mi cuenta' : 'Entrar a RoomMatch'} <span>↗</span></button></form><div class="divider-label">o continúa con</div><button class="btn demo-btn" onclick="demo()">✦ Explorar demo interactiva</button><div class="switch-auth">${reg ? '¿Ya tienes cuenta?' : '¿Eres nuevo aquí?'} <button class="small-link" onclick="state.authMode='${reg ? 'login' : 'register'}';pendingPhoto='';render()">${reg ? 'Iniciar sesión' : 'Crear cuenta'}</button></div><p class="caption-note center">Las cuentas, fotos y zonas se guardan en este navegador. No uses contraseñas personales.</p></div>`, false);
}
function demo() {
  state = initialState();
  state.user = { name: 'Alex UPC', email: 'demo@upc.edu.pe', demo: true };
  state.profile = { ...defaultProfile(), name: 'Alex UPC', career: 'Administración', university: 'UPC', campus: 'Monterrico', zone: 'Monterrico' };
  state.verified = true;
  go('home');
  toast('¡Bienvenido al demo UPC de RoomMatch!');
}

function onboarding() {
  const p = state.profile;
  const s = state.onboardStep;
  const district = campusDistrict(p.campus);
  const content = s === 0 ? `${input('¿Cómo te llamas?', 'prName', p.name, 'text', 'required')}${select('Carrera universitaria', 'prCareer', careers, p.career)}${readonlyField('Universidad', `<b>UPC</b>`)}` :
    s === 1 ? `${readonlyField('Sede UPC', `<b id="campusDistrictBadge">Monterrico</b>`)}${input('Presupuesto mensual máximo (S/)', 'prBudget', p.budget, 'number', 'min="300" max="4000" required')}${select('Horario de clases', 'prSchedule', scheduleOptions, p.schedule)}${select('Tipo de habitación', 'prRoom', roomTypes, p.room)}` :
    s === 2 ? `<p class="muted">Tus hábitos ayudan a encontrar una convivencia más compatible.</p>${select('Tu estilo de vida', 'prStyle', lifestyleOptions, p.style)}<div class="field-label">Selecciona tus hábitos</div><div class="option-grid">${habitsOptions.map(h => `<button type="button" class="choice ${p.habits.includes(h) ? 'chosen' : ''}" onclick="toggleHabit('${h}')">${p.habits.includes(h) ? '✓ ' : ''}${h}</button>`).join('')}</div>${zonePhotoChooser('onboard')}` : `<div class="verify-box"><div class="bigicon">🛡</div><h3>Verificación de identidad</h3><p class="muted" style="font-size:13px;margin:9px 0">En la versión de producción, un proveedor externo validaría identidad y condición de estudiante UPC.</p><div class="safety">Este prototipo no solicita DNI ni documentación real. El botón simula el resultado de verificación.</div>${state.verified ? '<div class="verified-success">✓ Verificación simulada completada</div>' : '<button type="button" class="btn outline" onclick="state.verified=true;persist();render();toast(\'Verificación UPC simulada completada\')">✓ Simular verificación</button>'}</div>`;

  return shell(`<div class="subnav"><button class="top-back" onclick="${s === 0 ? "go('login')" : "state.onboardStep--;render()"}">←</button><span class="eyebrow">Configuración de perfil</span></div><h2>${['Cuéntanos sobre ti', 'Tu sede y espacio ideal', 'Cómo vives', 'Tu confianza importa'][s]}</h2><p class="muted" style="font-size:13px;margin:7px 0">Paso ${s + 1} de 4 · Vamos a encontrar tu mejor match en Monterrico.</p><div class="step-dots">${[0, 1, 2, 3].map(n => `<span class="${n <= s ? 'on' : ''}"></span>`).join('')}</div><form id="onboardForm">${content}<button class="btn primary" style="margin-top:23px" type="submit">${s === 3 ? 'Ir a mi inicio →' : 'Continuar →'}</button></form>`, false);
}
function toggleHabit(h) { const i = state.profile.habits.indexOf(h); i >= 0 ? state.profile.habits.splice(i, 1) : state.profile.habits.push(h); render(); }

function card(p) {
  return `<article class="match-card"><button class="fav-btn ${state.saved.includes(p.id) ? 'saved' : ''}" onclick="saveMatch(${p.id})">${state.saved.includes(p.id) ? '♥' : '♡'}</button><div class="match-photo"><img src="assets/student-${people.indexOf(p) + 1}.webp" alt="${esc(p.name)}"><span class="match-score">${p.score}%</span></div><div class="match-card-content"><div class="name-row"><h3>${p.name}</h3>${upcBadge(true)}</div><p class="muted mini-meta">${p.career} · Sede Monterrico</p><div class="campus-line">📍 ${p.zone}</div><div class="match-details"><span>🏠 ${p.room}</span><strong>S/ ${p.budget}<small>/mes</small></strong></div><div class="tags"><span class="chip">${p.style === 'Tranquilo' ? '☁' : p.style === 'Sociable' ? '⚡' : '✦'} ${p.style}</span><span class="chip">UPC ${p.campus}</span><span class="chip">✓ ${p.habits[0]}</span></div><div class="match-actions"><button class="btn tiny outline" onclick="details(${p.id})">Ver perfil</button><button class="btn tiny" onclick="openChat(${p.id})">Enviar mensaje ↗</button></div></div></article>`;
}

function home() {
  const n = (state.user?.name || 'Alex').split(' ')[0];
  return shell(`${header()}<div class="home-greeting"><div><span class="eyebrow">COMUNIDAD UPC ✦</span><h2>¡Hola, ${esc(n)}! <span>👋</span></h2><p class="muted">Hay nuevas conexiones esperando por ti en Sede Monterrico.</p></div><button class="greeting-icon" onclick="go('settings')" aria-label="Abrir mi cuenta"><img src="${state.profile.photo || 'assets/student-2.webp'}" alt="Tu fotografía"></button></div><div class="hero-card photo-hero"><div class="cover-slideshow hero-slideshow"><img src="assets/student-3.webp" alt="Estudiante universitaria UPC" class="slide s1"><img src="assets/student-2.webp" alt="Estudiante universitario UPC" class="slide s2"><img src="assets/student-1.webp" alt="Estudiante universitaria UPC" class="slide s3"><img src="assets/student-4.webp" alt="Estudiante universitario UPC" class="slide s4"></div><div class="hero-overlay"></div><div class="hero-inner"><span class="cover-pill">✦ TU COMUNIDAD, TU MATCH</span><h1>Un depa.<br><em>Mil posibilidades.</em></h1><p>Descubre personas que encajan con tu ritmo y presupuesto.</p><button class="btn" onclick="go('matches')">Conocer mis matches <span>↗</span></button></div></div><div class="trust-strip"><span>✦ Matches compatibles</span><span>⌂ Sede Monterrico</span><span>💬 Chat demo</span></div><div class="stats"><div class="stat"><strong>${people.length.toString().padStart(2, '0')}</strong><span>Perfiles UPC</span></div><div class="stat"><strong>97<span>%</span></strong><span>Compatibilidad</span></div><div class="stat"><strong>${Object.keys(state.threads).length.toString().padStart(2, '0')}</strong><span>Conversaciones</span></div></div><div class="section-heading"><h3>🔥 Matches para ti</h3><button onclick="go('matches')">Ver todos ↗</button></div><div class="featured-scroll">${people.slice(0, 4).map(p => `<button class="featured-card" onclick="details(${p.id})"><img src="assets/student-${people.indexOf(p) + 1}.webp" alt="${esc(p.name)}"><span class="featured-shade"></span><span class="featured-score">${p.score}%</span><span class="featured-title">${p.name.split(' ')[0]}<small>Sede Monterrico · ${p.zone}</small></span></button>`).join('')}</div><div class="section-heading"><h3>💬 Tus conversaciones</h3><button onclick="go('chats')">Abrir chats ↗</button></div><div class="panel">${Object.keys(state.threads).length ? conversations(true).slice(0, 1).join('') : `<div class="empty"><span style="font-size:36px">✉</span><strong>Aún no tienes mensajes</strong>Rompe el hielo con un match UPC.<br><button class="btn tiny" style="margin-top:12px" onclick="go('matches')">Ver matches</button></div>`}</div>`);
}
function matches() { return shell(`${header('Tus matches')}<h2>Personas que hacen match contigo ✨</h2><p class="muted">Perfiles compatibles, verificados en demo y alineados a tu estilo en Sede Monterrico.</p><div>${people.map(card).join('')}</div>`); }
function filtered() {
  return people.filter(p => (state.filter.zone === 'Todas' || p.zone === state.filter.zone) && (state.filter.campus === 'Todas' || p.campus === state.filter.campus) && p.budget <= state.filter.budget && (state.filter.room === 'Todas' || p.room === state.filter.room) && (state.filter.style === 'Todos' || p.style === state.filter.style) && [p.name, p.career, p.uni, p.zone, p.campus].join(' ').toLowerCase().includes(state.search.toLowerCase()));
}
function searchPage() {
  const r = filtered();
  return shell(`${header('Explorar')}<h2>Tu próximo espacio está aquí ⌕</h2><p class="muted">Filtra por presupuesto, habitación y estilo de vida.</p><div class="input-wrap" style="margin:15px 0"><input aria-label="Buscar" placeholder="⌕  Nombre, carrera o habitación..." id="searchInput" value="${esc(state.search)}" oninput="state.search=this.value;updateResults()"></div><div class="panel"><h3>Personaliza tu búsqueda</h3>${select('Zona', 'filterZone', ['Todas', ...districtList], state.filter.zone)}<label class="field-label">Presupuesto máximo</label><div class="slider-row"><input type="range" id="filterBudget" min="500" max="1600" step="50" value="${state.filter.budget}" oninput="state.filter.budget=Number(this.value);document.getElementById('budgetValue').innerText='S/ '+this.value;updateResults()"><strong id="budgetValue" style="white-space:nowrap">S/ ${state.filter.budget}</strong></div><div class="form-grid">${select('Habitación', 'filterRoom', ['Todas', ...roomTypes], state.filter.room)}${select('Estilo', 'filterStyle', ['Todos', ...lifestyleOptions], state.filter.style)}</div><button class="small-link" onclick="resetFilters()">↺ Limpiar filtros</button></div><div class="section-heading"><h3>Resultados</h3><span class="result-count" id="resultCount">${r.length} perfiles</span></div><div id="results">${r.length ? r.map(card).join('') : `<div class="empty">⌕ <strong>Sin coincidencias</strong>Prueba otros filtros para descubrir perfiles en Monterrico.</div>`}</div>`);
}
function updateResults() { const r = filtered(); const box = $('#results'); if (box) { box.innerHTML = r.length ? r.map(card).join('') : `<div class="empty">⌕ <strong>Sin coincidencias</strong>Prueba otros filtros para descubrir perfiles en Monterrico.</div>`; $('#resultCount').textContent = r.length + ' perfiles'; } }
function resetFilters() { state.filter = { zone: 'Todas', campus: 'Todas', budget: 1300, room: 'Todas', style: 'Todos' }; state.search = ''; persist(); render(); }
function conversations(compact = false) {
  const ids = Object.keys(state.threads);
  return ids.map(id => {
    const p = people.find(p => p.id == id);
    const t = state.threads[id];
    return `<div class="convo" onclick="openChat(${id})">${avatar(p, 'small')}<div style="min-width:0;flex:1"><div class="name-row"><b>${p.name}</b>${upcBadge(true)}</div><p>${esc(t[t.length - 1]?.text || p.intro)}</p></div><span class="subtle">›</span></div>`;
  });
}
function chats() {
  return shell(`${header('Mensajes')}<h2>Tus conversaciones 💬</h2><p class="muted">Conecta de forma segura con tus matches de Sede Monterrico.</p><div class="panel" style="margin-top:18px">${Object.keys(state.threads).length ? conversations().join('') : `<div class="empty"><span style="font-size:36px">✉</span><strong>Sin mensajes todavía</strong>¡Tus futuros roomies de Monterrico te están esperando!<br><button class="btn tiny" style="margin-top:12px" onclick="go('matches')">Descubrir personas</button></div>`}</div><div class="safety">🛡 No compartas contraseñas, documentos ni dinero con personas que aún no conoces.</div>`);
}
function openChat(id) { const p = people.find(p => p.id === Number(id)); if (!state.threads[id]) state.threads[id] = [{ mine: false, text: p.intro, time: '10:24' }]; state.selectedChat = Number(id); go('chat'); }
function chatTimestamp() { const d = new Date(); return d.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }); }
function demoReply(text, person) {
  const t = text.toLowerCase();
  if (/hola|buenas|hey|qué tal|que tal/.test(t)) return `¡Hola! 😊 Soy ${person.name.split(' ')[0]}. Qué bueno saludarte. ¿Buscas roomie cerca de la sede ${person.campus}?`;
  if (/presupuesto|cu[aá]nto|s\/|precio/.test(t)) return `Mi rango ideal está por S/ ${person.budget}. También puedo conversar si el depa y la zona valen la pena.`;
  if (/sede|campus|universidad|upc/.test(t)) return `Yo estoy más cerca de ${person.campus} en ${person.zone}. Me ayuda vivir en una zona conectada con la Sede Monterrico.`;
  if (/h[aá]bitos|orden|limpi/.test(t)) return `Para mí es importante mantener orden, respetar horarios y comunicarnos bien. ${person.habits[0]} es súper importante para mí.`;
  if (/romper|hielo/.test(t)) return `¡Rompo el hielo feliz! ☕ Podemos empezar contando nuestros horarios, presupuesto y qué ambiente buscamos en casa.`;
  const options = [
    '¡Qué buena idea! 😊 Cuéntame qué es lo más importante para ti al compartir un departamento.',
    'Me parece interesante. ¿Prefieres una habitación individual o compartida?',
    '¡Gracias por escribirme! 💜 ¿Qué presupuesto y zona de Monterrico tienes en mente?',
    '¡Suena bien! Me gustaría conversar sobre horarios y hábitos antes de decidir.'
  ];
  return options[(t.length + person.id) % options.length];
}
function addMessage(text) {
  const id = state.selectedChat;
  const person = people.find(p => p.id === Number(id));
  if (!person) return;
  if (!state.threads[id]) state.threads[id] = [];
  state.threads[id].push({ mine: true, text, time: chatTimestamp() });
  persist();
  render();
  if (replyTimers.has(id)) clearTimeout(replyTimers.get(id));
  const typing = document.querySelector('#typingIndicator');
  if (typing) typing.hidden = false;
  replyTimers.set(id, setTimeout(() => {
    replyTimers.delete(id);
    if (!state.user || !state.threads[id]) return;
    state.threads[id].push({ mine: false, text: demoReply(text, person), time: chatTimestamp() });
    persist();
    if (state.view === 'chat' && Number(state.selectedChat) === Number(id)) render();
  }, 1300));
}
function chat() {
  const p = people.find(x => x.id === Number(state.selectedChat));
  const thread = state.threads[state.selectedChat] || [];
  return shell(`${header('Chat', 'chats')}<div class="chat-head">${avatar(p, 'small')}<div><b>${p.name}</b><div class="muted small">${upcBadge(true)} · Sede Monterrico</div></div></div><div class="icebreakers"><button class="chip" onclick="quickMessage('¡Hola! ¿Sigues buscando roomie?')">Romper el hielo</button><button class="chip" onclick="quickMessage('¿Qué presupuesto manejas?')">Presupuesto</button><button class="chip" onclick="quickMessage('¿Buscas algo por Monterrico?')">Monterrico</button></div><div class="message-scroll" id="messageScroll">${thread.map(m => `<div class="msg ${m.mine ? 'mine' : ''}"><div class="bubble">${esc(m.text)}</div><small>${m.time}</small></div>`).join('')}<div class="typing" id="typingIndicator" hidden>Está escribiendo…</div></div><form id="chatForm" class="chat-form"><input id="messageInput" placeholder="Escribe tu mensaje"><button class="btn tiny" type="submit">Enviar</button></form>`);
}
function quickMessage(text) { addMessage(text); }

function saveMatch(id) { state.saved.includes(id) ? state.saved = state.saved.filter(x => x !== id) : state.saved.push(id); persist(); render(); toast(state.saved.includes(id) ? 'Match guardado en favoritos ♡' : 'Eliminado de favoritos'); }
function details(id) { state.modal = { type: 'details', id }; renderModal(); }
let gallerySequence=0;
const galleryStore = new Map();
function profileGallery(items) {
  const galleryId='gallery-'+(++gallerySequence);
  galleryStore.set(galleryId,items);
  if(galleryStore.size>40) galleryStore.delete(galleryStore.keys().next().value);
  return `<div class="v9-gallery" id="${galleryId}" aria-label="Galería deslizante de imágenes">
    <div class="v9-gallery-track" id="${galleryId}-track" onscroll="updateGalleryCount('${galleryId}')">
      ${items.map((item,i)=>`<button type="button" class="v9-gallery-slide" onclick="openLightbox('${galleryId}',${i})" aria-label="Ampliar foto ${i+1}: ${esc(item.caption)}"><img src="${item.src}" alt="${esc(item.caption)}" loading="lazy"><span class="v9-gallery-caption">${esc(item.caption)}</span><span class="v9-zoom">⤢</span></button>`).join('')}
    </div>
    <button type="button" class="v9-gallery-nav prev" onclick="moveGallery('${galleryId}',-1)" aria-label="Foto anterior">‹</button>
    <button type="button" class="v9-gallery-nav next" onclick="moveGallery('${galleryId}',1)" aria-label="Foto siguiente">›</button>
    <div class="v9-gallery-controls"><span id="${galleryId}-counter">1 / ${items.length}</span><div class="v9-gallery-dots" id="${galleryId}-dots">${items.map((_,i)=>`<button aria-label="Ir a foto ${i+1}" class="${i===0?'active':''}" onclick="goGalleryIndex('${galleryId}',${i})"></button>`).join('')}</div><span>Desliza para explorar</span></div>
  </div>`;
}
function galleryIndex(id) {
  const track=document.getElementById(id+'-track');
  if(!track)return 0;
  return Math.min(Math.max(Math.round(track.scrollLeft/Math.max(track.clientWidth,1)),0),Math.max((galleryStore.get(id)||[]).length-1,0));
}
function updateGalleryCount(id) {
  const idx=galleryIndex(id),length=(galleryStore.get(id)||[]).length;
  const count=document.getElementById(id+'-counter');if(count)count.textContent=(idx+1)+' / '+length;
  document.querySelectorAll('#'+id+'-dots button').forEach((n,i)=>n.classList.toggle('active',i===idx));
}
function goGalleryIndex(id,i) {
  const track=document.getElementById(id+'-track'); if(!track)return;
  const length=(galleryStore.get(id)||[]).length;
  const idx=(i+length)%length;
  track.scrollTo({left:idx*track.clientWidth,behavior:'smooth'});
  setTimeout(()=>updateGalleryCount(id),300);
}
function moveGallery(id,d) {goGalleryIndex(id,galleryIndex(id)+d);}
let lightboxState=null, lightboxTouchX=null;
function openLightbox(id,index) {
  const items=galleryStore.get(id);if(!items?.length)return;
  closeLightbox();lightboxState={id,index,items};
  const div=document.createElement('div');div.className='v9-lightbox';div.id='v9-lightbox';
  div.setAttribute('role','dialog');div.setAttribute('aria-modal','true');div.setAttribute('aria-label','Imagen ampliada');
  div.innerHTML=`<div class="v9-lightbox-top"><span id="v9-lightbox-index"></span><button type="button" onclick="closeLightbox()" aria-label="Cerrar imagen">✕</button></div><button type="button" class="v9-lightbox-arrow left" onclick="stepLightbox(-1)" aria-label="Anterior">‹</button><img id="v9-lightbox-img" alt=""><button type="button" class="v9-lightbox-arrow right" onclick="stepLightbox(1)" aria-label="Siguiente">›</button><div class="v9-lightbox-caption" id="v9-lightbox-caption"></div>`;
  div.addEventListener('click',e=>{if(e.target===div)closeLightbox()});
  div.addEventListener('touchstart',e=>{lightboxTouchX=e.touches[0].clientX},{passive:true});
  div.addEventListener('touchend',e=>{if(lightboxTouchX===null)return;const dx=e.changedTouches[0].clientX-lightboxTouchX;lightboxTouchX=null;if(Math.abs(dx)>45)stepLightbox(dx<0?1:-1)},{passive:true});
  document.querySelector('.phone-shell').appendChild(div);showLightboxImage();
}
function showLightboxImage() {
  if(!lightboxState)return;const {items,index}=lightboxState;
  const img=document.getElementById('v9-lightbox-img');if(!img)return;
  img.src=items[index].src;img.alt=items[index].caption;
  document.getElementById('v9-lightbox-index').textContent=(index+1)+' / '+items.length;
  document.getElementById('v9-lightbox-caption').textContent=items[index].caption;
}
function stepLightbox(delta) {
  if(!lightboxState)return;
  lightboxState.index=(lightboxState.index+delta+lightboxState.items.length)%lightboxState.items.length;
  showLightboxImage();
}
function closeLightbox() {document.getElementById('v9-lightbox')?.remove();lightboxState=null;}
document.addEventListener('keydown',e=>{
  if(!lightboxState)return;
  if(e.key==='Escape')closeLightbox();
  if(e.key==='ArrowLeft')stepLightbox(-1);
  if(e.key==='ArrowRight')stepLightbox(1);
});
function settings() {
  const p = state.profile;
  const gallery = (p.zonePhotos || []).length ? p.zonePhotos.map((src,i) => ({ src, caption: `Foto subida por el usuario ${i+1}` })) : seededGallery((p.name||state.user?.name||'UPC') + '-' + (p.campus||'Monterrico'), p.campus || 'Monterrico');
  return shell(`${header('Mi cuenta')}<div class="profile-banner">${avatar({ name: p.name || state.user.name, photo: p.photo }, 'large')}<h2>${esc(p.name || state.user.name)}</h2><p class="muted">${esc(p.career || 'Estudiante universitario')} · UPC · Sede Monterrico</p><div class="upc-banner-row">${upcBadge()}<span class="chip gold">${state.verified ? '✦ Verificación UPC demo' : '○ Pendiente de verificación'}</span></div></div><div class="section-heading"><h3>Mi perfil</h3><button onclick="state.onboardStep=0;go('onboard')">Editar →</button></div><div class="panel"><p>🏫 UPC · Sede Monterrico</p><p>⌖ ${esc(p.zone)} · S/ ${esc(p.budget)}/mes</p><p>◷ ${esc(p.schedule)} · ${esc(p.style)}</p><p>⌂ Habitación ${esc(p.room.toLowerCase())}</p></div>${photoChooser('edit')}<div class="panel"><h3 style="margin-bottom:10px">Fotos opcionales de zona / habitación</h3>${zonePhotoChooser('edit')}</div><div class="section-heading"><h3>Galería visual</h3><span class="result-count">${gallery.length} fotos</span></div>${gallery.length ? profileGallery(gallery) : '<div class="empty">Sin fotos todavía</div>'}<h3 style="margin:18px 0 10px">Seguridad y configuración</h3><div class="settings-row"><span>🛡</span><div><b>Verificación de identidad</b><small>${state.verified ? 'Verificado solo en el demo' : 'Completar proceso'}</small></div><button class="small-link" onclick="state.modal={type:'verify'};renderModal()">Ver</button></div><div class="settings-row"><span>🔔</span><div><b>Notificaciones</b><small>Alertas de nuevos matches</small></div><button class="toggle ${state.notifications ? 'on' : ''}" aria-label="Activar notificaciones" onclick="state.notifications=!state.notifications;persist();render()"></button></div><div class="settings-row"><span>🔐</span><div><b>Privacidad del perfil</b><small>Mostrar perfil a otros estudiantes de Monterrico</small></div><button class="toggle ${state.privacy ? 'on' : ''}" aria-label="Visibilidad del perfil" onclick="state.privacy=!state.privacy;persist();render()"></button></div><button class="settings-row" onclick="state.modal={type:'safety'};renderModal()"><span>⚑</span><div><b>Centro de seguridad</b><small>Consejos, reportes y convivencia</small></div><b>›</b></button><button class="settings-row" onclick="state.modal={type:'ratings'};renderModal()"><span>★</span><div><b>Calificaciones y reseñas</b><small>${state.ratings.length} reseñas de demostración</small></div><b>›</b></button><p class="caption-note center">RoomMatch · Experiencia demo V11</p>`);
}
function logout() { for (const timer of replyTimers.values()) clearTimeout(timer); replyTimers.clear(); if (state.user && !state.user.demo) persist(); localStorage.removeItem(SESSION_KEY); state = initialState(); pendingPhoto = ''; pendingZonePhotos = []; render(); toast('Sesión cerrada. Tu cuenta sigue guardada'); }
function isIOSDevice() {
  return /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
}
function isInstalledWebApp() {
  return Boolean(navigator.standalone) ||
    (typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)').matches);
}
function applyImmersiveMode(enabled) {
  document.body.classList.toggle('pseudo-fullscreen', enabled);
  document.querySelector('.phone-shell')?.classList.toggle('pseudo-fullscreen-shell', enabled);
  const button = document.querySelector('.fullscreen-fab');
  if (button) {
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute('title', enabled ? 'Salir de vista ampliada' : 'Pantalla completa');
  }
}
function closeIPhoneHelp() {
  document.querySelector('#iosFullscreenHelp')?.remove();
}
function showIPhoneHelp() {
  closeIPhoneHelp();
  const wrapper = document.createElement('div');
  wrapper.id = 'iosFullscreenHelp';
  wrapper.className = 'ios-install-backdrop';
  wrapper.setAttribute('role', 'presentation');
  wrapper.innerHTML = `<div class="ios-install-panel" role="dialog" aria-modal="true" aria-labelledby="iosInstallTitle">
    <button type="button" class="ios-install-close" onclick="closeIPhoneHelp()" aria-label="Cerrar">×</button>
    <div class="ios-install-icon" aria-hidden="true">⌗</div>
    <h2 id="iosInstallTitle">RoomMatch en pantalla completa</h2>
    <p>En iPhone, Safari no puede ocultar sus barras mediante un botón web. Para abrir RoomMatch como una aplicación:</p>
    <ol><li>Abre esta página en <strong>Safari</strong>.</li>
    <li>Presiona <strong>Compartir</strong> <span aria-hidden="true">⇧</span>.</li>
    <li>Elige <strong>Agregar a pantalla de inicio</strong>.</li>
    <li>Activa <strong>Abrir como app</strong> si aparece y pulsa <strong>Agregar</strong>.</li>
    <li>Abre <strong>RoomMatch</strong> desde su icono en tu iPhone.</li></ol>
    <button type="button" class="ios-install-primary" onclick="applyImmersiveMode(true);closeIPhoneHelp();toast('Vista adaptada activada')">Usar vista ampliada en Safari</button>
    <button type="button" class="ios-install-secondary" onclick="closeIPhoneHelp()">Cerrar</button>
    <p class="ios-install-note">La vista ampliada ocupa el espacio disponible, pero solo el acceso como app evita las barras habituales de Safari.</p>
  </div>`;
  wrapper.addEventListener('click', e => { if (e.target === wrapper) closeIPhoneHelp(); });
  document.body.appendChild(wrapper);
}
function toggleFullscreen() {
  if (isIOSDevice()) {
    if (isInstalledWebApp()) {
      // Standalone iOS already removes Safari navigation chrome.
      const enable = !document.body.classList.contains('pseudo-fullscreen');
      applyImmersiveMode(enable);
      toast(enable ? 'Vista ampliada activada' : 'Vista ampliada desactivada');
    } else if (document.body.classList.contains('pseudo-fullscreen')) {
      applyImmersiveMode(false);
      toast('Vista ampliada desactivada');
    } else {
      showIPhoneHelp();
    }
    return;
  }
  if (document.fullscreenElement) {
    document.exitFullscreen?.().catch(() => {
      applyImmersiveMode(false);
    });
  } else if (document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen().catch(() => {
      applyImmersiveMode(true);
      toast('Vista ampliada activada');
    });
  } else {
    const enable = !document.body.classList.contains('pseudo-fullscreen');
    applyImmersiveMode(enable);
    toast(enable ? 'Vista ampliada activada' : 'Vista ampliada desactivada');
  }
}

function renderModal() {
  const m = state.modal;
  if (!m) { $('#modalRoot')?.remove(); return; }
  let root = $('#modalRoot'); if (root) root.remove();
  const div = document.createElement('div');
  div.id = 'modalRoot';
  div.className = 'modal-back';
  div.onclick = e => { if (e.target === div) closeModal(); };
  let body = '';
  if (m.type === 'details') {
    const p = people.find(x => x.id === m.id);
    body = `<div style="text-align:center"><div class="profile-detail-photo"><img src="assets/student-${people.indexOf(p) + 1}.webp" alt="Retrato de ${esc(p.name)}"></div><h2 style="margin:12px 0 3px">${p.name}, ${p.age}</h2><p class="muted">${p.career} · ${p.uni}</p><div class="upc-modal-row">${upcBadge()}<span class="verified" style="display:inline-block;margin:10px">✓ Perfil de ejemplo · ${p.score}% compatible</span></div></div><p style="margin:10px 0">${p.bio}</p><div class="panel"><b>Tu compatibilidad</b><div class="progress"><i style="width:${p.score}%"></i></div><div class="tags">${p.habits.map(h => `<span class="chip">${h}</span>`).join('')}</div><p>🏫 Sede ${p.campus}</p><p>⌖ ${p.zone} · S/ ${p.budget}/mes · ${p.room}</p></div><div class="section-heading"><h3>Galería de zona y habitación</h3><span class="result-count">${p.gallery.length} fotos</span></div>${profileGallery(p.gallery)}<button class="btn primary" onclick="closeModal();openChat(${p.id})">✉ Enviar mensaje</button><button class="btn outline" style="width:100%;margin-top:8px" onclick="state.modal={type:'rate',id:${p.id}};renderModal()">★ Calificar convivencia (demo)</button>`;
  } else if (m.type === 'verify') {
    body = `<h2>🛡 Tu identidad importa</h2><p class="muted" style="margin:12px 0">La plataforma real integraría un proveedor externo de verificación para comprobar identidad y estado universitario UPC, con consentimiento y medidas de privacidad.</p><div class="safety">En este prototipo no se almacena ni procesa documentación personal real.</div><button class="btn primary" onclick="state.verified=true;persist();closeModal();render();toast('Estado de demo verificado')">${state.verified ? '✓ Verificación simulada activa' : 'Simular verificación'}</button>`;
  } else if (m.type === 'safety') {
    body = `<h2>Centro de seguridad</h2><p class="muted">Comparte vivienda con más tranquilidad.</p><div class="panel"><b>✓ Identidad primero</b><p class="subtle">Verifica el perfil antes de aceptar una convivencia.</p></div><div class="panel"><b>✓ Habla dentro de RoomMatch</b><p class="subtle">Evita enviar documentos, contraseñas o pagos adelantados.</p></div><div class="panel"><b>✓ Encuentros seguros</b><p class="subtle">Visita inmuebles con compañía y verifica condiciones por escrito.</p></div><button class="btn primary" onclick="closeModal();toast('Canal de reportes: función prevista para producción')">Reportar un incidente (demo)</button>`;
  } else if (m.type === 'ratings') {
    body = `<h2>Reseñas de convivencia</h2><p class="muted">Una experiencia confiable también se construye con opiniones.</p>${state.ratings.length ? state.ratings.map(r => `<div class="panel"><b>${esc(r.name)} · ${'★'.repeat(r.stars)}</b><p>${esc(r.text)}</p></div>`).join('') : '<div class="empty">Todavía no hay reseñas. Puedes simular una desde el perfil de un match.</div>'}`;
  } else if (m.type === 'rate') {
    const p = people.find(x => x.id === m.id);
    body = `<h2>Califica tu convivencia</h2><p class="muted">Reseña de demostración para ${p.name}. En producción se habilitaría después de una convivencia confirmada.</p><div class="rating-stars" id="ratingStars">${[1, 2, 3, 4, 5].map(x => `<button onclick="setStars(${x})" data-star="${x}" class="${x <= 5 ? 'on' : ''}">★</button>`).join('')}</div><label class="field-label">Tu comentario</label><div class="input-wrap"><textarea id="reviewText" placeholder="¿Cómo fue compartir un espacio?" maxlength="250"></textarea></div><button class="btn primary" style="margin-top:13px" onclick="submitReview(${p.id})">Publicar reseña de demo</button>`;
  }
  div.innerHTML = `<div class="modal"><button class="modal-close" onclick="closeModal()">×</button>${body}</div>`;
  $('.phone-shell').append(div);
}
function setStars(n) { selectedStars = n; document.querySelectorAll('[data-star]').forEach(e => e.classList.toggle('on', +e.dataset.star <= n)); }
function submitReview(id) { const txt = $('#reviewText').value.trim(); if (!txt) return toast('Escribe un comentario para continuar'); state.ratings.push({ name: people.find(x => x.id === id).name, stars: selectedStars, text: txt }); persist(); closeModal(); toast('Reseña de demostración publicada'); }
function closeModal() { closeLightbox(); state.modal = null; $('#modalRoot')?.remove(); }
function render() {
  const page = state.view;
  const html = !state.user ? loginPage() : page === 'onboard' ? onboarding() : page === 'home' ? home() : page === 'matches' ? matches() : page === 'search' ? searchPage() : page === 'chats' ? chats() : page === 'chat' ? chat() : settings();
  $('#screen').innerHTML = html;
  if (state.modal) renderModal();
  bind();
  if (page === 'chat') { const box = $('#messageScroll'); if (box) box.scrollTop = box.scrollHeight; }
}
function bind() {
  const auth = $('#authForm'); if (auth) auth.onsubmit = authenticate;
  ['registerPhoto', 'editPhoto'].forEach(id => { const el = $('#' + id); if (el) el.onchange = handlePhotoChange; });
  ['onboardZonePhotos', 'editZonePhotos'].forEach(id => { const el = $('#' + id); if (el) el.onchange = handleZoneGalleryChange; });
  const form = $('#onboardForm');
  if (form) form.onsubmit = e => {
    e.preventDefault();
    const s = state.onboardStep;
    const p = state.profile;
    if (s === 0) {
      p.name = $('#prName').value.trim();
      state.user.name = p.name;
      p.career = $('#prCareer').value;
      p.university = 'UPC';
    } else if (s === 1) {
      p.campus = 'Monterrico';
      p.zone = 'Monterrico';
      p.budget = Number($('#prBudget').value);
      p.schedule = $('#prSchedule').value;
      p.room = $('#prRoom').value;
    } else if (s === 2) {
      p.style = $('#prStyle').value;
      p.zonePhotos = pendingZonePhotos.slice();
    }
    if (s === 3) { go('home'); toast('¡Tu perfil está listo!'); }
    else { state.onboardStep++; persist(); render(); }
  };
  ['Campus', 'Zone', 'Room', 'Style'].forEach(k => {
    const el = $('#filter' + k);
    if (el) el.onchange = () => { state.filter[k.toLowerCase()] = el.value; persist(); updateResults(); };
  });
  const chatForm = $('#chatForm');
  if (chatForm) chatForm.onsubmit = e => { e.preventDefault(); const el = $('#messageInput'); const txt = el.value.trim(); if (txt) { addMessage(txt); el.value = ''; } };
}
render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('service-worker.js').catch(() => {});

// Customize names, dates, venue, vows, music, and the footer here.
const CONFIG = {
  couple: { bride: 'Bably', groom: 'Nitesh' },
  families: {
    brideParents: 'BRIDE\nD/o Shri Vinod Mehta & Mrs Uma Devi\nBrothers: Pawan Kumar Mehta & Prakash Kumar Mehta\nDidi-Jija: Lovely Verma & Shashikant Mehta',
    groomParents: 'GROOM\nS/o Narad Prasad & Sushma Devi\nDidi-Jija: Pooja Kumari & Omprakash Mehta\nDeepa Kumari & Pawan Kumar Mehta',
    brideAddress: 'Shahpur Akhada, Aurangabad, Bihar',
    groomAddress: 'Sudna Mauryanagar, Daltonganj, Palamu, Jharkhand',
    signoff: 'The Mehta & Kumar Families'
  },
  venue: {
    name: 'Kalash Resort',
    address: 'Aurangabad, Bihar',
    directions: 'Kalash Resort, Aurangabad, Bihar'
  },
  brand: 'Nitesh & Bably Wedding',
  // Put an audio file such as "assets/wedding-instrumental.mp3" here.
  musicSrc: '',
  events: {
    ganesh: { title: 'Subh Tilak', date: '2027-01-15', day: 'FRIDAY', number: '15', month: 'JANUARY 2027', time: '6:00 PM onwards', start: '2027-01-15T18:00', durationHours: 3 },
    haldi: { title: 'Haldi', date: '2027-01-16', day: 'SATURDAY', number: '16', month: 'JANUARY 2027', time: '10:00 AM onwards', start: '2027-01-16T10:00', durationHours: 3 },
    sangeet: { title: 'Mandwa', date: '2027-01-18', day: 'MONDAY', number: '18', month: 'JANUARY 2027', time: '6:00 PM onwards', start: '2027-01-18T18:00', durationHours: 4 },
    wedding: { title: 'Barat Prasthan & Shubh Vivaah', date: '2027-01-19', displayDate: '19th January 2027', day: 'TUESDAY', number: '19', month: 'JANUARY 2027', time: '4:00 PM onwards', start: '2027-01-19T16:00', durationHours: 6 },
    blessings: { title: 'Blessings & Dinner', date: '2027-01-19', day: 'TUESDAY', number: '19', month: 'JANUARY 2027', time: '8:00 PM onwards', start: '2027-01-19T20:00', durationHours: 3 }
  },
  rituals: [
    { name: 'Baraat', time: '4:00 PM', icon: '♬', description: 'The groom and baraat arrive with music, dancing and joyous celebration.' },
    { name: 'Milni', time: '4:30 PM', icon: '❀', description: 'A warm meeting of the two families, exchanging garlands and blessings as our loved ones come together.' },
    { name: 'Varmala', time: '5:00 PM', icon: '♡', description: 'Nitesh and Bably exchange flower garlands, choosing one another before all the people they love.' },
    { name: 'Mangal Phere', time: '7:30 PM', icon: '♨', description: 'Together around the sacred fire, the couple takes seven steps and makes promises for a lifetime.' },
    { name: 'Dinner', time: '8:00 PM', icon: '✦', description: 'Please stay, share a meal, and enjoy an evening of good food and happy company.' },
    { name: 'Ashirwad', time: '10:00 PM', icon: '❧', description: 'The newly married couple receives the blessings and warm wishes of family and guests.' }
  ],
  vows: [
    { title: 'The First Step', text: 'To nourish and provide for each other, sharing every meal and every blessing.' },
    { title: 'The Second Step', text: 'To grow strong together, in body, mind and spirit, through every season of life.' },
    { title: 'The Third Step', text: 'To build a life of prosperity with honest work, shared dreams and generous hearts.' },
    { title: 'The Fourth Step', text: 'To bring joy and harmony into our home, cherishing laughter and understanding.' },
    { title: 'The Fifth Step', text: 'To care for our family and nurture the bonds that make us feel we belong.' },
    { title: 'The Sixth Step', text: 'To stand by each other in every change, with patience, health and unwavering love.' },
    { title: 'The Seventh Step', text: 'To remain lifelong friends and companions, faithful in love and united in spirit.' }
  ]
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let toastTimer;

function bindText() {
  $$('[data-bind]').forEach((element) => {
    const value = element.dataset.bind.split('.').reduce((object, key) => object?.[key], CONFIG);
    if (value) {
      if (element.dataset.bind === 'families.brideParents' || element.dataset.bind === 'families.groomParents') {
        element.innerHTML = String(value).split('\n').map((line, index) => index === 0
          ? `<strong class="family-label">${line}</strong>`
          : `<span>${line}</span>`).join('<br>');
      } else {
        element.textContent = value;
      }
    }
  });
  $$('[data-event-title]').forEach((element) => {
    const event = CONFIG.events[element.dataset.eventTitle];
    if (event) element.textContent = event.title;
  });
  $$('[data-event-details]').forEach((element) => {
    const event = CONFIG.events[element.dataset.eventDetails];
    if (!event) return;
    const [month, year] = event.month.split(' ');
    const [time, onward] = event.time.split(' onwards');
    element.innerHTML = `<span class="date-month">${month}</span><div class="date-row"><span class="date-day">${event.day}</span><strong class="date-number">${event.number}</strong><span class="date-time">${time}${onward === undefined ? '' : '<small>ONWARDS</small>'}</span></div><span class="date-year">${year || ''}</span>`;
  });
  const date = $('[data-bind="events.wedding.displayDate"]');
  if (date) date.textContent = CONFIG.events.wedding.displayDate;
  const footerBrand = $('[data-bind="brand"]');
  if (footerBrand) footerBrand.textContent = CONFIG.brand;
  document.title = `${CONFIG.couple.bride} & ${CONFIG.couple.groom} — A Wedding Invitation`;
  const map = $('.map-arch iframe');
  const mapQuery = encodeURIComponent(`${CONFIG.venue.name}, ${CONFIG.venue.address}`);
  map.src = `https://maps.google.com/maps?q=${mapQuery}&output=embed`;
  const directions = $('.map-link');
  directions.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONFIG.venue.directions)}`;
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3000);
}

function makePetals() {
  const screen = $('.petal-field');
  for (let i = 0; i < 13; i += 1) {
    const petal = document.createElement('i');
    petal.className = 'petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty('--duration', `${8 + Math.random() * 8}s`);
    petal.style.setProperty('--delay', `${-Math.random() * 12}s`);
    petal.style.setProperty('--drift', `${Math.random() * 90 - 45}px`);
    screen.append(petal);
  }
  $$('.hero-section, .haldi-section, .wedding-section, .venue-section, .rsvp-section').forEach((section) => {
    const field = document.createElement('div');
    field.className = 'section-particles';
    field.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 6; i += 1) {
      const petal = document.createElement('i');
      petal.className = 'petal';
      petal.style.left = `${Math.random() * 95}%`;
      petal.style.setProperty('--duration', `${9 + Math.random() * 7}s`);
      petal.style.setProperty('--delay', `${-Math.random() * 10}s`);
      petal.style.setProperty('--drift', `${Math.random() * 70 - 35}px`);
      field.append(petal);
    }
    section.prepend(field);
  });
}

function setupReveal() {
  const sections = $$('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sections.forEach((section) => section.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  sections.forEach((section) => observer.observe(section));
}

function burstConfetti(count = 85) {
  const colors = ['#c9a24b', '#f4b63f', '#df887e', '#f8ead2', '#a8b88b'];
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('i');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty('--x', `${Math.random() * 180 - 90}px`);
    piece.style.animationDelay = `${Math.random() * 0.7}s`;
    document.body.append(piece);
    setTimeout(() => piece.remove(), 3300);
  }
}

function setupEnvelope() {
  $('#openInvite').addEventListener('click', () => {
    $('#envelope').classList.add('is-opening');
    burstConfetti(45);
    setTimeout(() => {
      $('#envelopeScreen').classList.add('is-open');
      $('#welcome').classList.add('is-visible');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (CONFIG.musicSrc) playMusic();
    }, 1100);
  }, { once: true });
}

function setupScratchCard() {
  const canvas = $('#scratchCanvas');
  const card = $('#scratchCard');
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return;
  const resize = () => {
    const bounds = card.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(bounds.width * ratio);
    canvas.height = Math.round(bounds.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const gradient = context.createLinearGradient(0, 0, bounds.width, bounds.height);
    gradient.addColorStop(0, '#d6ad66');
    gradient.addColorStop(.48, '#c99445');
    gradient.addColorStop(1, '#e2c47f');
    context.globalCompositeOperation = 'source-over';
    context.fillStyle = gradient;
    context.fillRect(0, 0, bounds.width, bounds.height);
    context.fillStyle = '#fff2d6';
    context.font = '10px Georgia';
    context.textAlign = 'center';
    context.fillText('✦  ✧  ✦  ✧  ✦  ✧  ✦  ✧  ✦', bounds.width / 2, 20);
    context.fillText('✧  ✦  ✧  ✦  ✧  ✦  ✧  ✦  ✧', bounds.width / 2, bounds.height - 15);
    context.globalCompositeOperation = 'destination-out';
  };
  resize();
  let scratching = false;
  let revealed = false;
  const scratch = (event) => {
    if (!scratching || revealed) return;
    const bounds = canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    context.beginPath();
    context.arc(x, y, 18, 0, Math.PI * 2);
    context.fill();
    if (Math.random() < .18) {
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      for (let i = 3; i < pixels.length; i += 4) if (pixels[i] < 30) transparent += 1;
      if (transparent / (pixels.length / 4) > .36) {
        revealed = true;
        card.classList.add('is-revealed');
        burstConfetti(70);
      }
    }
  };
  canvas.addEventListener('pointerdown', (event) => { scratching = true; canvas.setPointerCapture(event.pointerId); scratch(event); });
  canvas.addEventListener('pointermove', scratch);
  canvas.addEventListener('pointerup', () => { scratching = false; });
  canvas.addEventListener('pointercancel', () => { scratching = false; });
  window.addEventListener('resize', () => { if (!revealed) resize(); });
}

function setupCountdown() {
  const target = new Date(`${CONFIG.events.wedding.date}T17:00:00`).getTime();
  const update = () => {
    const remaining = Math.max(0, target - Date.now());
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    $('#days').textContent = String(days).padStart(3, '0');
    $('#hours').textContent = String(hours).padStart(2, '0');
    $('#minutes').textContent = String(minutes).padStart(2, '0');
    $('#seconds').textContent = String(seconds).padStart(2, '0');
  };
  update();
  setInterval(update, 1000);
}

function escapeIcs(value) {
  return String(value).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}
function toIcsDate(value) {
  return value.replace(/[-:]/g, '') + '00';
}
function buildEvent(event) {
  const start = new Date(event.start);
  const end = new Date(start.getTime() + event.durationHours * 3600000);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const description = `${CONFIG.couple.bride} & ${CONFIG.couple.groom}\n${event.title}\n${CONFIG.venue.name}, ${CONFIG.venue.address}`;
  return [
    'BEGIN:VEVENT', `UID:${event.key}-${event.date}@wedding-invitation.local`, `DTSTAMP:${stamp}`,
    `DTSTART:${toIcsDate(event.start)}`, `DTEND:${toIcsDate(`${end.getFullYear()}-${String(end.getMonth() + 1).padStart(2, '0')}-${String(end.getDate()).padStart(2, '0')}T${String(end.getHours()).padStart(2, '0')}:${String(end.getMinutes()).padStart(2, '0')}`)}`,
    `SUMMARY:${escapeIcs(`${CONFIG.couple.bride} & ${CONFIG.couple.groom}: ${event.title}`)}`,
    `LOCATION:${escapeIcs(`${CONFIG.venue.name}, ${CONFIG.venue.address}`)}`, `DESCRIPTION:${escapeIcs(description)}`,
    'END:VEVENT'
  ].join('\r\n');
}
function downloadCalendar(keys, filename) {
  const events = keys.map((key) => ({ ...CONFIG.events[key], key }));
  const content = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//Bably and Nitesh//EN', 'CALSCALE:GREGORIAN', ...events.map(buildEvent), 'END:VCALENDAR'].join('\r\n');
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast(events.length === 1 ? 'Calendar event downloaded' : 'All celebration dates downloaded');
}
function setupCalendars() {
  $$('[data-calendar]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.calendar;
      downloadCalendar([key], `${key}-invitation.ics`);
    });
  });
  $('#saveAll').addEventListener('click', () => downloadCalendar(Object.keys(CONFIG.events), 'bably-and-nitesh-wedding.ics'));
}

function setupRituals() {
  const grid = $('#ritualGrid');
  const modal = $('#ritualModal');
  CONFIG.rituals.forEach((ritual) => {
    const button = document.createElement('button');
    button.className = 'ritual-card';
    button.type = 'button';
    button.innerHTML = `<span class="ritual-icon" aria-hidden="true">${ritual.icon}</span><strong>${ritual.name}</strong><small>${ritual.time}</small>`;
    button.addEventListener('click', () => {
      $('#modalTime').textContent = ritual.time;
      $('#modalTitle').textContent = ritual.name;
      $('#modalDescription').textContent = ritual.description;
      modal.hidden = false;
      $('#closeModal').focus();
    });
    grid.append(button);
  });
  const closeModal = () => { modal.hidden = true; };
  $('#closeModal').addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !modal.hidden) closeModal(); });
}

function setupVows() {
  const circle = $('#diyaCircle');
  const arc = document.createElement('div');
  arc.className = 'diya-arc';
  circle.append(arc);
  const buttons = CONFIG.vows.map((_, index) => {
    const button = document.createElement('button');
    const angle = (index / CONFIG.vows.length) * Math.PI * 2 - Math.PI / 2;
    const radius = 117;
    button.type = 'button';
    button.className = 'vow-diya';
    button.setAttribute('aria-label', `Show ${CONFIG.vows[index].title}`);
    button.style.left = `calc(50% + ${Math.cos(angle) * radius}px)`;
    button.style.top = `calc(50% + ${Math.sin(angle) * radius}px)`;
    button.addEventListener('click', () => setVow(index));
    circle.append(button);
    return button;
  });
  const dots = $('#vowDots');
  CONFIG.vows.forEach((_, index) => {
    const dot = document.createElement('i');
    dot.className = 'vow-dot';
    dot.dataset.index = String(index);
    dots.append(dot);
  });
  let current = 0;
  function setVow(index) {
    current = (index + CONFIG.vows.length) % CONFIG.vows.length;
    $('#vowNumber').textContent = CONFIG.vows[current].title;
    $('#vowText').textContent = CONFIG.vows[current].text;
    buttons.forEach((button, i) => button.classList.toggle('is-lit', i === current));
    $$('.vow-dot', dots).forEach((dot, i) => dot.classList.toggle('active', i === current));
    arc.style.transform = `rotate(${current * (360 / CONFIG.vows.length)}deg)`;
  }
  $('#prevVow').addEventListener('click', () => setVow(current - 1));
  $('#nextVow').addEventListener('click', () => setVow(current + 1));
  setVow(0);
  let lastWheel = 0;
  document.addEventListener('wheel', (event) => {
    const rect = $('#saptapadi').getBoundingClientRect();
    if (rect.top < window.innerHeight * .65 && rect.bottom > window.innerHeight * .35 && Date.now() - lastWheel > 850) {
      lastWheel = Date.now();
      setVow(current + (event.deltaY > 0 ? 1 : -1));
    }
  }, { passive: true });
}

let music;
async function playMusic() {
  if (!CONFIG.musicSrc) return false;
  if (!music) {
    music = new Audio(CONFIG.musicSrc);
    music.loop = true;
    music.volume = .35;
  }
  try {
    await music.play();
    $('#musicToggle').classList.add('is-playing');
    $('#musicToggle').setAttribute('aria-pressed', 'true');
    $('#musicToggle').setAttribute('aria-label', 'Turn wedding music off');
    return true;
  } catch {
    showToast('Add your music file path in app.js to enable the soundtrack');
    return false;
  }
}
function setupMusic() {
  $('#musicToggle').addEventListener('click', async () => {
    if (!CONFIG.musicSrc) {
      showToast('Add a music file path in app.js to enable the soundtrack');
      return;
    }
    if (music && !music.paused) {
      music.pause();
      $('#musicToggle').classList.remove('is-playing');
      $('#musicToggle').setAttribute('aria-pressed', 'false');
      $('#musicToggle').setAttribute('aria-label', 'Turn wedding music on');
    } else await playMusic();
  });
}

function setupDarkMusicButton() {
  if (!('IntersectionObserver' in window)) return;
  const darkSections = $$('.sangeet-section, .vows-section, .blessings-section');
  const visibleSections = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleSections.add(entry.target);
      else visibleSections.delete(entry.target);
    });
    $('#musicToggle').classList.toggle('is-dark', visibleSections.size > 0);
  }, { threshold: 0.55 });
  darkSections.forEach((section) => observer.observe(section));
}

async function shareInvitation() {
  const shareData = { title: document.title, text: `Join ${CONFIG.couple.bride} & ${CONFIG.couple.groom} to celebrate their wedding!`, url: window.location.href };
  if (navigator.share) {
    try { await navigator.share(shareData); } catch (error) { if (error.name !== 'AbortError') showToast('Sharing was unavailable'); }
    return;
  }
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast('Invitation link copied');
  } catch {
    showToast('Copy this invitation link from your browser address bar');
  }
}

bindText();
makePetals();
setupReveal();
setupEnvelope();
setupScratchCard();
setupCountdown();
setupCalendars();
setupRituals();
setupVows();
setupMusic();
setupDarkMusicButton();
$('#shareInvite').addEventListener('click', shareInvitation);

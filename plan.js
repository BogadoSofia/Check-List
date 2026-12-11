// Plan semanal de Sofi. Para cambiar una actividad, editá estas listas.
// Índices: 0 = lunes ... 4 = viernes.
const INICIO = { y: 2026, m: 12, d: 14 }; // primer lunes del horario

const EJERCICIO = ['Full body', 'Tren inferior', 'Tren superior', 'Full body', null]; // viernes alterna
const MATE = ['Khan Academy: Álgebra 1', 'Baldor', 'Khan Academy: Álgebra 1', 'Baldor', 'Problemas de olimpíada'];
const PROYECTO = [
  { t: 'Web de API', d: 'Proyecto para API Marketing' },
  { t: 'Coderhouse', d: 'Curso de diseño web' },
  { t: 'R.O.B.E.R.T.O.', d: 'Robot' },
  { t: 'Coderhouse', d: 'Curso de diseño web' },
  { t: 'Física', d: 'Física conceptual, con ejercicios' }
];
const LIBRO = ['Hábitos atómicos', 'Física conceptual', 'Make: Electronics', 'Física conceptual', 'Novela, premio de la semana'];

function semanaDesdeInicio(fecha) {
  const base = Date.UTC(INICIO.y, INICIO.m - 1, INICIO.d);
  const f = Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
  return Math.floor((f - base) / (7 * 864e5));
}

function ejercicioViernes(semana) {
  return ((semana % 2) + 2) % 2 === 0 ? 'Tren inferior' : 'Tren superior';
}

// Devuelve los bloques de un día (vacío sábado y domingo).
function bloquesDe(fecha) {
  const wd = fecha.getDay();
  if (wd === 0 || wd === 6) return [];
  const i = wd - 1;
  const ex = EJERCICIO[i] || ejercicioViernes(semanaDesdeInicio(fecha));
  return [
    { s: '08:00', e: '08:30', t: 'Desayuno', d: 'Sin celular', k: 'rutina' },
    { s: '08:30', e: '09:00', t: 'Ejercicio', d: ex, k: 'tarea' },
    { s: '09:15', e: '09:35', t: 'Chino', d: i === 4 ? 'Lóngmén + repaso de la semana' : 'Lóngmén', k: 'tarea' },
    { s: '09:45', e: '10:45', t: 'Matemática', d: MATE[i], k: 'tarea' },
    { s: '10:45', e: '11:00', t: 'Pausa', d: 'Agua y estirar', k: 'rutina' },
    { s: '11:00', e: '12:15', t: PROYECTO[i].t, d: PROYECTO[i].d, k: 'tarea' },
    { s: '12:15', e: '16:00', t: 'Almuerzo y descanso', d: 'Libre', k: 'libre' },
    { s: '16:00', e: '17:00', t: 'Vertex', d: 'Marca y portfolio', k: 'tarea' },
    { s: '17:15', e: '17:45', t: 'Lectura', d: LIBRO[i], k: 'tarea' },
    { s: '17:45', e: '22:30', t: 'Tiempo libre', d: '', k: 'libre' },
    { s: '22:30', e: '23:30', t: 'Fuera pantallas', d: 'Algo tranquilo', k: 'rutina' },
    { s: '23:30', e: '23:59', t: 'A dormir', d: 'Mañana se arranca 8:00', k: 'rutina' }
  ];
}

// Archivo de calendario (.ics) con todo el horario repitiéndose cada semana.
// Versión simple: hora local (sin zona), sin alarmas propias; los avisos los pone el calendario.
function crearICS() {
  const BYDAY = ['MO', 'TU', 'WE', 'TH', 'FR'];
  const pad = n => String(n).padStart(2, '0');
  const esc = s => s.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Sofi//Mi dia//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  let uid = 0;
  const evento = (fecha, b, rrule) => {
    const dia = `${fecha.getFullYear()}${pad(fecha.getMonth() + 1)}${pad(fecha.getDate())}`;
    const titulo = b.d ? `${b.t}: ${b.d}` : b.t;
    L.push('BEGIN:VEVENT', `UID:midia-${++uid}-${dia}@sofi`, 'DTSTAMP:' + stamp,
      `DTSTART:${dia}T${b.s.replace(':', '')}00`,
      `DTEND:${dia}T${b.e.replace(':', '')}00`,
      'RRULE:' + rrule, 'SUMMARY:' + esc(titulo), 'END:VEVENT');
  };
  for (let i = 0; i < 5; i++) {
    const fecha = new Date(INICIO.y, INICIO.m - 1, INICIO.d + i);
    bloquesDe(fecha).forEach(b => {
      if (b.k === 'libre') return;
      if (i === 4 && b.t === 'Ejercicio') {
        evento(fecha, { ...b, d: 'Tren inferior' }, 'FREQ=WEEKLY;INTERVAL=2;BYDAY=FR');
        evento(new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate() + 7), { ...b, d: 'Tren superior' }, 'FREQ=WEEKLY;INTERVAL=2;BYDAY=FR');
        return;
      }
      evento(fecha, b, 'FREQ=WEEKLY;BYDAY=' + BYDAY[i]);
    });
  }
  L.push('END:VCALENDAR');
  // plegar líneas largas (máx. 75 bytes) como pide el estándar
  const fold = line => {
    const enc = new TextEncoder(); if (enc.encode(line).length <= 75) return line;
    const out = []; let cur = '';
    for (const ch of line) {
      if (enc.encode(cur + ch).length > (out.length ? 74 : 75)) { out.push(cur); cur = ''; }
      cur += ch;
    }
    out.push(cur); return out.join('\r\n ');
  };
  return L.map(fold).join('\r\n') + '\r\n';
}

if (typeof module !== 'undefined') module.exports = { bloquesDe, crearICS };

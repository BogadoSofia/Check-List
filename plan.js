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
  { t: 'Física', d: 'Khan Academy: física' }
];
const LIBRO = ['Pasa a la acción', 'Libro de ajedrez', 'Pasa a la acción', 'Libro de ajedrez', 'Pasa a la acción'];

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
    { s: '17:15', e: '17:45', t: 'Lectura', d: LIBRO[i] + ' · anotá 3 líneas al cerrar', k: 'tarea' },
    { s: '17:45', e: '22:30', t: 'Tiempo libre', d: '', k: 'libre' },
    { s: '22:30', e: '23:30', t: 'Fuera pantallas', d: 'Algo tranquilo', k: 'rutina' },
    { s: '23:30', e: '23:59', t: 'A dormir', d: 'Mañana se arranca 8:00', k: 'rutina' }
  ];
}

if (typeof module !== 'undefined') module.exports = { bloquesDe };

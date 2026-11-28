// Configuración persistida del jugador: dificultad, ajustes y récords personales.
// Todo se guarda en localStorage con validación defensiva (en modo privado funciona con los valores por defecto).

const CLAVE_AJUSTES = 'operacionJuguetes_ajustes';
const CLAVE_RECORDS = 'operacionJuguetes_records';

export const DIFICULTADES = {
  facil: {
    clave: 'facil',
    nombre: 'Fácil',
    icono: '😊',
    velocidad: 0.85,
    vision: 0.85,
    oido: 0.85,
    esperaWalkie: 12,
  },
  normal: {
    clave: 'normal',
    nombre: 'Normal',
    icono: '🎯',
    velocidad: 1,
    vision: 1,
    oido: 1,
    esperaWalkie: 20,
  },
  dificil: {
    clave: 'dificil',
    nombre: 'Difícil',
    icono: '💀',
    velocidad: 1.15,
    vision: 1.18,
    oido: 1.18,
    esperaWalkie: 30,
  },
};

export const AJUSTES_DEFECTO = {
  dificultad: 'normal',
  sensibilidad: 1,
  volumen: 1,
  musica: 1,
  fov: 75,
  bordes: true,
};

const limitar = (valor, min, max, defecto) => {
  const n = Number(valor);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : defecto;
};

function leerJSON(clave) {
  try {
    const crudo = localStorage.getItem(clave);
    return crudo ? JSON.parse(crudo) : null;
  } catch {
    return null;
  }
}

function guardarJSON(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    // Modo privado o almacenamiento lleno: el juego sigue funcionando sin persistir.
  }
}

export function cargarAjustes() {
  const guardado = leerJSON(CLAVE_AJUSTES);
  if (!guardado || typeof guardado !== 'object') return { ...AJUSTES_DEFECTO };
  return {
    dificultad: guardado.dificultad in DIFICULTADES ? guardado.dificultad : AJUSTES_DEFECTO.dificultad,
    sensibilidad: limitar(guardado.sensibilidad, 0.3, 2, AJUSTES_DEFECTO.sensibilidad),
    volumen: limitar(guardado.volumen, 0, 1, AJUSTES_DEFECTO.volumen),
    musica: limitar(guardado.musica, 0, 1, AJUSTES_DEFECTO.musica),
    fov: limitar(guardado.fov, 65, 95, AJUSTES_DEFECTO.fov),
    bordes: typeof guardado.bordes === 'boolean' ? guardado.bordes : AJUSTES_DEFECTO.bordes,
  };
}

export function guardarAjustes(ajustes) {
  guardarJSON(CLAVE_AJUSTES, ajustes);
}

export function cargarRecords() {
  const base = {
    jugadas: 0,
    ganadas: 0,
    mejoresTiempos: { facil: null, normal: null, dificil: null },
  };
  const guardado = leerJSON(CLAVE_RECORDS);
  if (!guardado || typeof guardado !== 'object') return base;
  const tiempos = guardado.mejoresTiempos && typeof guardado.mejoresTiempos === 'object' ? guardado.mejoresTiempos : {};
  return {
    jugadas: Math.max(0, Math.floor(Number(guardado.jugadas) || 0)),
    ganadas: Math.max(0, Math.floor(Number(guardado.ganadas) || 0)),
    mejoresTiempos: {
      facil: Number.isFinite(tiempos.facil) && tiempos.facil > 0 ? tiempos.facil : null,
      normal: Number.isFinite(tiempos.normal) && tiempos.normal > 0 ? tiempos.normal : null,
      dificil: Number.isFinite(tiempos.dificil) && tiempos.dificil > 0 ? tiempos.dificil : null,
    },
  };
}

export function registrarVictoria(dificultad, segundos) {
  const clave = dificultad in DIFICULTADES ? dificultad : 'normal';
  const records = cargarRecords();
  records.jugadas += 1;
  records.ganadas += 1;
  const anterior = records.mejoresTiempos[clave];
  const esNuevoRecord = anterior === null || segundos < anterior;
  if (esNuevoRecord) records.mejoresTiempos[clave] = segundos;
  guardarJSON(CLAVE_RECORDS, records);
  return {
    records,
    esNuevoRecord,
    mejorTiempo: records.mejoresTiempos[clave],
    mejorAnterior: anterior,
  };
}

export function registrarDerrota() {
  const records = cargarRecords();
  records.jugadas += 1;
  guardarJSON(CLAVE_RECORDS, records);
  return records;
}

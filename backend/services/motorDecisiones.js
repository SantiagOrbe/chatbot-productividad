// backend/services/motorDecisiones.js

// 1. Definición de Patrones e Intenciones (Intents)
const INTENTS = [
  {
    nombre: 'SALUDO',
    evaluar: (txt, palabras) => {
      const saludos = ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches', 'que tal', 'inicio'];
      return palabras.length <= 3 && saludos.some(s => txt.includes(s));
    }
  },
  {
    nombre: 'DESPEDIDA',
    evaluar: (txt) => {
      const despedidas = ['chao', 'adios', 'hasta luego', 'nos vemos', 'bye', 'gracias', 'listo', 'terminado', 'acabe'];
      return despedidas.some(d => txt.includes(d));
    }
  },
  {
    nombre: 'DEFINIR_TAREA',
    evaluar: (txt) => {
      const patronesTarea = [
        'voy a', 'podria', 'tengo que', 'debo', 'empezar a', 'hacer', 'crear',
        'diagrama', 'disenar', 'programar', 'escribir', 'redactar', 'revisar',
        'desarrollar', 'entidad relacion', 'codigo', 'login', 'modulo', 'avance'
      ];
      return patronesTarea.some(p => txt.includes(p));
    }
  },
  {
    nombre: 'PROCRASTINACION',
    evaluar: (txt) => {
      const patrones = ['pereza', 'flojera', 'postergar', 'luego', 'manana', 'miedo', 'bloquead', 'no quiero', 'sin ganas'];
      return patrones.some(p => txt.includes(p));
    }
  },
  {
    nombre: 'DISTRACCION',
    evaluar: (txt) => {
      const patrones = ['celular', 'telefono', 'redes', 'tiktok', 'instagram', 'youtube', 'distraigo', 'me distraje', 'pestanas'];
      return patrones.some(p => txt.includes(p));
    }
  }
];

// 2. Función principal de procesamiento
function procesarEstrategia(mensaje, estadoActual = 'INICIO') {
  if (!mensaje || typeof mensaje !== 'string') {
    return {
      nuevoEstado: estadoActual,
      respuesta: "¿En qué tarea te gustaría enfocarte ahora mismo?"
    };
  }

  // Normalización de texto (quita tildes y puntuación)
  const textoLimpio = mensaje
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "");

  const palabras = textoLimpio.trim().split(/\s+/);

  // Clasificar Intent
  let intentDetectado = 'GENERAL';
  for (const intent of INTENTS) {
    if (intent.evaluar(textoLimpio, palabras)) {
      intentDetectado = intent.nombre;
      break;
    }
  }

  // --- REGLAS SEGÚN INTENT Y ESTADO CONTINUO ---

  // Si venimos de pedir una tarea O el usuario nombra una acción técnica (ej. "diagramas entidad relación")
  if (intentDetectado === 'DEFINIR_TAREA' || estadoActual === 'DESGLOSE_TAREAS') {
    return {
      intent: 'DEFINIR_TAREA',
      nuevoEstado: 'EN_PROCESO',
      respuesta: "¡Excelente objetivo! Ejecutar esa tarea de inmediato es la clave. Pon un temporizador de 20 minutos ahora mismo y enfócate en avanzar este primer bloque sin distracciones."
    };
  }

  if (intentDetectado === 'SALUDO') {
    return {
      intent: 'SALUDO',
      nuevoEstado: 'INICIO',
      respuesta: "¡Hola! Soy Focusly, tu coach de ejecución. Dime, ¿en qué te estás trabando hoy o qué proyecto necesitas poner en marcha?"
    };
  }

  if (intentDetectado === 'DISTRACCION') {
    return {
      intent: 'DISTRACCION',
      nuevoEstado: 'SOLUCION_ENFOQUE',
      respuesta: "Aplica control de entorno: guarda el teléfono fuera de vista o cierra las pestañas secundarias. Bloquea los próximos 15 minutos solo para tu tarea."
    };
  }

  if (intentDetectado === 'PROCRASTINACION') {
    return {
      intent: 'PROCRASTINACION',
      nuevoEstado: 'DESGLOSE_TAREAS',
      respuesta: "La parálisis se rompe achicando la tarea. ¿Cuál es el paso técnico o físico más pequeñito que podrías completar en los próximos 5 minutos?"
    };
  }

  if (intentDetectado === 'DESPEDIDA') {
    return {
      intent: 'DESPEDIDA',
      nuevoEstado: 'INICIO',
      respuesta: "¡Gran trabajo manteniendo el enfoque! Nos vemos en tu próxima sesión de ejecución."
    };
  }

  // Fallback continuo
  return {
    intent: 'FALLBACK',
    nuevoEstado: 'DESGLOSE_TAREAS',
    respuesta: "Entendido. Para avanzar sin rodeos: ¿cuál es la primera acción concreta o tarea técnica que vas a realizar en este momento?"
  };
}

module.exports = { procesarEstrategia };
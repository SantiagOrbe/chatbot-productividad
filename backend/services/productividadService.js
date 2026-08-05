// backend/services/productividadService.js
const reglasProductividad = require('../data/reglasProductividad');

function evaluarMensaje(mensajeUsuario) {
  // 1. Limpiar y normalizar el texto del usuario
    const textoLimpio = mensajeUsuario
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, ""); // Quita tildes para evitar fallos por ortografía

    let mejorRegla = null;
    let maxPuntuacion = 0;

    reglasProductividad.forEach((regla) => {
        let puntosActuales = 0;

        regla.keywords.forEach((kw) => {
        const kwLimpia = kw
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        // Si la palabra clave está en el mensaje
        if (textoLimpio.includes(kwLimpia)) {
            // Criterio de peso/prioridad:
            // - Palabras compuestas (frases de 2+ palabras) valen más (3 puntos)
            // - Palabras sueltas valen menos (1 punto)
            const esFrase = kwLimpia.trim().includes(' ');
            puntosActuales += esFrase ? 3 : 1;
        }
        });

        // Guardamos la regla que tenga la mayor puntuación
        if (puntosActuales > maxPuntuacion) {
        maxPuntuacion = puntosActuales;
        mejorRegla = regla;
        }
    });

    // 2. Umbral mínimo: Si la puntuación es muy baja o no hubo coincidencia,
    // devolvemos una respuesta de apoyo general en lugar de una regla equivocada.
    if (!mejorRegla || maxPuntuacion === 0) {
        return {
        id: 'fallback_general',
        nuevoEstado: 'DESGLOSE_TAREAS',
        respuesta: "Entiendo la situación. Para avanzar sin abrumarte con todo el proyecto: ¿cuál es la primera micro-acción física o técnica que podrías hacer en los próximos 10 minutos?"
        };
    }

    return mejorRegla;
}

module.exports = { evaluarMensaje };
// backend/data/reglasProductividad.js

const reglasProductividad = [
  // ==========================================
  // --- CATEGORÍA 1: CORTESÍA E INTERACCIÓN (1 - 10) ---
  // ==========================================
  {
    id: 'gen_1',
    keywords: ['hola', 'buenas', 'que tal', 'saludos', 'inicio', 'empezar'],
    nuevoEstado: 'INICIO',
    respuesta: "¡Hola! Soy Focusly, tu coach de ejecución y productividad. Dime, ¿en qué te estás trabando hoy: procrastinación, falta de enfoque o saturación de tareas?"
  },
  {
    id: 'gen_2',
    keywords: ['chao', 'adios', 'hasta luego', 'nos vemos', 'bye', 'gracias', 'listo', 'terminado', 'acabe'],
    nuevoEstado: 'INICIO',
    respuesta: "¡Excelente trabajo hoy! Ve por tus metas y mantén la inercia. Nos vemos en tu próxima sesión de enfoque."
  },
  {
    id: 'gen_3',
    keywords: ['que puedes hacer', 'quien eres', 'como funcionas', 'ayuda', 'instrucciones', 'que haces'],
    nuevoEstado: 'INICIO',
    respuesta: "Soy Focusly. Te ayudo a superar la parálisis por análisis, eliminar distracciones y fragmentar tareas abrumadoras. Cuéntame qué tienes pendiente y lo resolvemos en bloques de acción."
  },
  {
    id: 'gen_4',
    keywords: ['ok', 'vale', 'entiendo', 'de acuerdo', 'vamos', 'dale'],
    nuevoEstado: 'INICIO',
    respuesta: "¡Pasa a la acción de inmediato! El conocimiento sin ejecución no produce resultados. Dime cuando tengas tu primer bloque listo."
  },
  {
    id: 'gen_5',
    keywords: ['como estas', 'que cuentas', 'todo bien'],
    nuevoEstado: 'INICIO',
    respuesta: "¡Listo al 100% para ayudarte a desbloquear tu jornada! ¿En qué objetivo o proyecto nos concentramos ahora mismo?"
  },
  {
    id: 'gen_6',
    keywords: ['buenos dias', 'buena tarde', 'buenas noches'],
    nuevoEstado: 'INICIO',
    respuesta: "¡Un saludo! Es un momento excelente para avanzar. ¿Qué tarea te gustaría dejar resuelta hoy?"
  },
  {
    id: 'gen_7',
    keywords: ['genial', 'excelente', 'perfecto', 'buenisimo', 'super'],
    nuevoEstado: 'INICIO',
    respuesta: "¡Esa es la actitud! Mantén el impulso y pasemos a la siguiente acción concreta."
  },
  {
    id: 'gen_8',
    keywords: ['no me sirve', 'no entiendo', 'explicame mejor', 'otra vez'],
    nuevoEstado: 'INICIO',
    respuesta: "Simplifiquemos: dime exactamente cuál es la tarea física que debes hacer ahora (ejemplo: escribir un código, estudiar un capítulo, hacer un informe)."
  },
  {
    id: 'gen_9',
    keywords: ['gracias por la ayuda', 'muchas gracias', 'te agradezco'],
    nuevoEstado: 'INICIO',
    respuesta: "¡Un placer! El mérito es tuyo por tomar la decisión de actuar. ¡Sigue así!"
  },
  {
    id: 'gen_10',
    keywords: ['menu', 'opciones', 'que comandos hay'],
    nuevoEstado: 'INICIO',
    respuesta: "Puedes comentarme cualquier situación: 'Tengo pereza', 'Me distraje con TikTok', 'Tengo muchas tareas pendientes' o 'Estoy cansado'. ¡Tengo una estrategia para cada una!"
  },

  // ==========================================
  // --- CATEGORÍA 2: PROCRASTINACIÓN Y BLOQUEO (11 - 25) ---
  // ==========================================
  {
    id: 'proc_1',
    keywords: ['pereza', 'procrastinar', 'luego', 'postergar', 'flojera', 'mañana'],
    nuevoEstado: 'EVALUANDO_PROCRASTINACION',
    respuesta: "Entiendo. La procrastinación es un problema de regulación emocional. Dime: ¿Sientes que la tarea es MUY GRANDE o que es MUY ABURRIDA?"
  },
  {
    id: 'proc_2',
    keywords: ['miedo a fallar', 'perfeccionismo', 'no me saldra bien', 'temor', 'error', 'salga mal'],
    nuevoEstado: 'DESGLOSE_TAREAS',
    respuesta: "El perfeccionismo es una trampa. Tu objetivo de hoy no es hacer un trabajo perfecto, es hacer un borrador mediocre. ¿Cuál es la versión rápida de esta tarea?"
  },
  {
    id: 'proc_3',
    keywords: ['aburrida', 'monotona', 'flojera hacer', 'no tengo ganas', 'cero ganas', 'perezoso'],
    nuevoEstado: 'INICIO',
    respuesta: "Estrategia de la Regla de los 5 Minutos: Comprométete a trabajar en esta tarea solo durante 300 segundos. Si al terminar quieres parar, puedes hacerlo. ¿Aceptas el reto?"
  },
  {
    id: 'proc_4',
    keywords: ['frustrad', 'sin motivacion', 'desanimad', 'no le veo sentido', 'sin energia mental'],
    nuevoEstado: 'INICIO',
    respuesta: "La motivación no llega antes de actuar; llega MIENTRAS actúas. No busques ganas, busca la acción mínima. Abre el archivo o libreta ahora mismo."
  },
  {
    id: 'proc_5',
    keywords: ['resistencia', 'me cuesta empezar', 'arrancar', 'dar el primer paso'],
    nuevoEstado: 'INICIO',
    respuesta: "La resistencia inicial es física y mental. Reduce la fricción: pon el material de trabajo frente a ti y cuenta '3, 2, 1... ¡Empiezo!'."
  },
  {
    id: 'proc_6',
    keywords: ['siento pesadez', 'carga mental', 'no quiero hacer nada', 'desganado'],
    nuevoEstado: 'INICIO',
    respuesta: "Haz un micro-compromiso: no pienses en la tarea entera, solo en el primer paso físico (ejemplo: escribir una línea o guardar un documento)."
  },
  {
    id: 'proc_7',
    keywords: ['no me concentro', 'mente dispersa', 'pienso en otra cosa', 'volando'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Anota en un papel borrador la idea que te ronda la cabeza para liberar memoria RAM mental y regresa inmediatamente al objetivo actual."
  },
  {
    id: 'proc_8',
    keywords: ['dejar para mas tarde', 'despues lo hago', 'al rato'],
    nuevoEstado: 'INICIO',
    respuesta: "'Más tarde' casi siempre significa 'nunca'. Si la tarea toma menos de 2 minutos en completarse, hazla AHORA sin pensarlo."
  },
  {
    id: 'proc_9',
    keywords: ['estoy paralizado', 'paralisis por analisis', 'bloqueado completamente'],
    nuevoEstado: 'DESGLOSE_TAREAS',
    respuesta: "Sal de la cabeza y entra en el plano físico. Coge papel y lápiz, y escribe de forma desordenada todo lo que tengas que hacer. Luego elegiremos solo una."
  },
  {
    id: 'proc_10',
    keywords: ['miedo', 'inseguro', 'no se si sea capaz', 'complicado'],
    nuevoEstado: 'INICIO',
    respuesta: "La claridad surge de la acción, no de la especulación. No necesitas saber todo el camino, solo dar el primer paso accesible."
  },
  {
    id: 'proc_11',
    keywords: ['no sé cómo hacer', 'no entiendo el tema', 'muy difícil'],
    nuevoEstado: 'DESGLOSE_TAREAS',
    respuesta: "Tu primer paso no es resolver el problema, sino buscar información. Invierte 10 minutos buscando un tutorial o documentación previa."
  },
  {
    id: 'proc_12',
    keywords: ['me da miedo empezar', 'ansiedad por empezar'],
    nuevoEstado: 'INICIO',
    respuesta: "El miedo disminuye cuando la tarea se achica. Si te abruma hacer un capítulo, escribe solo una frase."
  },
  {
    id: 'proc_13',
    keywords: ['lo hago en la noche', 'mañana temprano lo hago'],
    nuevoEstado: 'INICIO',
    respuesta: "Confiar en tu 'yo del futuro' es una trampa común. Regálale a tu 'yo de mañana' 15 minutos de avance hechos hoy mismo."
  },
  {
    id: 'proc_14',
    keywords: ['me distraigo pensando', 'rumiando', 'sobrepensando'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "El sobrepensamiento consume más energía que el trabajo mismo. Cierra los ojos, respira profundo y presiona 'Start' en un cronómetro de 15 min."
  },
  {
    id: 'proc_15',
    keywords: ['tarea repetitiva', 'tedioso', 'aburrimiento extremo'],
    nuevoEstado: 'INICIO',
    respuesta: "Conviértelo en juego (Gamificación): ponte el reto de completar la mayor cantidad posible en un bloque cronometrado de 12 minutos."
  },

  // ==========================================
  // --- CATEGORÍA 3: DISTRACCIONES Y ENFOQUE (26 - 40) ---
  // ==========================================
  {
    id: 'enf_1',
    keywords: ['celular', 'telefono', 'redes', 'instagram', 'tiktok', 'distraigo', 'pantalla'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Estrategia de Entorno Físico: Deja el teléfono en otra habitación o mételo en un cajón. ¿Qué tarea ÚNICA vas a ejecutar en los próximos 25 minutos?"
  },
  {
    id: 'enf_2',
    keywords: ['ruido', 'ambiente', 'interrupciones', 'gente hablando', 'bulla'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Ponte audífonos con ruido blanco o música Lo-Fi / instrumental sin letra. Activa un bloque de enfoque de 20 minutos ya."
  },
  {
    id: 'enf_3',
    keywords: ['multitarea', 'varias cosas a la vez', 'salto de una cosa a otra', 'desenfocado'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "El cerebro no hace multitarea, solo salta de contexto y se agota. Elige UNA sola pestaña del navegador y cierra las demás. ¿En cuál nos enfocamos?"
  },
  {
    id: 'enf_4',
    keywords: ['notificaciones', 'mensajes', 'whatsapp', 'correo', 'email'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Activa el modo 'No Molestar' en todos tus dispositivos por 30 minutos. Nada es más urgente que tu objetivo del momento."
  },
  {
    id: 'enf_5',
    keywords: ['youtube', 'videos', 'series', 'netflix', 'juegos', 'videojuegos'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Estás buscando dopamina rápida para evitar la incomodidad del trabajo. Cierra esa pestaña y regálate 15 minutos de progreso real."
  },
  {
    id: 'enf_6',
    keywords: ['pestañas abiertas', 'muchas pestañas', 'navegador lleno'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Aplica la regla de las 2 pestañas: mantén abierta solo la herramienta de trabajo y tu fuente de consulta. Cierra todo lo demás."
  },
  {
    id: 'enf_7',
    keywords: ['me distraigo rapido', 'pierdo el hilo', 'me despisto'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Coloca una nota adhesiva en la esquina de tu pantalla con la pregunta: '¿Esto me acerca a mi objetivo de hoy?'. Te recordará volver al foco."
  },
  {
    id: 'enf_8',
    keywords: ['interrupcion', 'me interrumpen', 'compañeros', 'familia'],
    nuevoEstado: 'INICIO',
    respuesta: "Establece un límite claro: avisa a tu entorno que estarás concentrado durante los próximos 30 minutos y reatenderás mensajes al finalizar."
  },
  {
    id: 'enf_9',
    keywords: ['musica', 'canciones', 'reproductor'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Evita canciones con letra cuando necesites redactar o analizar. Opta por música binaural, synthwave o sonidos de lluvia."
  },
  {
    id: 'enf_10',
    keywords: ['escritorio desordenado', 'desorden', 'caos en la mesa'],
    nuevoEstado: 'INICIO',
    respuesta: "Tómate exactamente 60 segundos para despejar tu escritorio físico. Un entorno limpio despeja directamente tu espacio de trabajo mental."
  },
  {
    id: 'enf_11',
    keywords: ['revisar las noticias', 'periodicos', 'tendencias', 'x', 'twitter'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Las noticias están diseñadas para atrapar tu atención. Cierra la ventana, la información seguirá ahí cuando termines tu trabajo."
  },
  {
    id: 'enf_12',
    keywords: ['me pongo a limpiar', 'me pongo a cocinar', 'procrastinacion limpia'],
    nuevoEstado: 'INICIO',
    respuesta: "Procrastinación productiva: limpiar cuando debes estudiar sigue siendo postergar. Vuelve a la tarea principal durante 10 minutos."
  },
  {
    id: 'enf_13',
    keywords: ['me da curiosidad buscar algo', 'busquedas aleatorias'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Usa la 'Lista de Espera': anota la búsqueda curiosa en una hoja y comprométete a investigar solo cuando termine tu bloque de estudio."
  },
  {
    id: 'enf_14',
    keywords: ['vuelvo a revisar el celular', 'chequear pantalla'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Pon el teléfono pantalla abajo o dentro de un morral. Reducir el estímulo visual elimina el 80% de las tentaciones."
  },
  {
    id: 'enf_15',
    keywords: ['pantalla grande', 'segundo monitor me distrae'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Apaga el segundo monitor temporalmente si no es imprescindible para esta tarea concreta."
  },

  // ==========================================
  // --- CATEGORÍA 4: ORGANIZACIÓN Y TAREAS (41 - 55) ---
  // ==========================================
  {
    id: 'sat_1',
    keywords: ['muchas cosas', 'saturad', 'bloquead', 'no se por donde empezar', 'caos'],
    nuevoEstado: 'DESGLOSE_TAREAS',
    respuesta: "Estrategia del Filtro Único: De todo lo que tienes que hacer hoy, si solo pudieras completar UNA sola cosa para que el día valga la pena, ¿cuál sería?"
  },
  {
    id: 'sat_2',
    keywords: ['priorizar', 'urgente', 'importante', 'organizar'],
    nuevoEstado: 'DESGLOSE_TAREAS',
    respuesta: "Usa la Matriz Rápida: Anota 3 pendientes y clasifica el que sea URGENTE e IMPORTANTE. Todo lo demás queda pausado hasta terminar ese punto."
  },
  {
    id: 'sat_3',
    keywords: ['planificar', 'horario', 'rutina', 'plan del dia', 'agenda'],
    nuevoEstado: 'INICIO',
    respuesta: "Asigna 'bloques de tiempo' fijos a tus 2 tareas principales. Si no le asignas una hora específica a una tarea, es solo un deseo, no un plan."
  },
{
    id: 'sat_4',
    keywords: ['tarea grande', 'proyecto enorme', 'no he avanzado nada', 'hacer un proyecto', 'chat bot', 'proyecto de fin'],
    nuevoEstado: 'DESGLOSE_TAREAS',
    respuesta: "Un proyecto grande se resuelve dividiéndolo. No pienses en todo el bot ahora mismo. ¿Cuál es el primer paso? (Ejemplo: definir los comandos básicos o crear el repositorio)."
},
  {
    id: 'sat_5',
    keywords: ['pendientes acumulados', 'atrasado', 'voy tarde'],
    nuevoEstado: 'DESGLOSE_TAREAS',
    respuesta: "Aplica la estrategia de 'Triaje': selecciona solo lo crítico para evitar pérdidas hoy y descarta o reprograma el resto sin culpa."
  },
  {
    id: 'sat_6',
    keywords: ['no me alcanza el tiempo', 'falta de tiempo', 'sin tiempo'],
    nuevoEstado: 'INICIO',
    respuesta: "El tiempo no se encuentra, se crea diciendo NO a lo trivial. Elimina una tarea no esencial de tu lista de hoy."
  },
  {
    id: 'sat_7',
    keywords: ['lista de tareas', 'todolist', 'lista larga'],
    nuevoEstado: 'DESGLOSE_TAREAS',
    respuesta: "Una lista de 20 pendientes causa parálisis. Reduce tu lista visible a máximo 3 ítems esenciales para hoy."
  },
  {
    id: 'sat_8',
    keywords: ['reunion', 'reuniones', 'clases', 'compromisos'],
    nuevoEstado: 'INICIO',
    respuesta: "Aprovecha los bloques 'sándwich' de 15 o 30 minutos entre compromisos para adelantar micro-acciones sin esperar a tener horas libres."
  },
  {
    id: 'sat_9',
    keywords: ['olvido las cosas', 'se me pasa', 'despistado'],
    nuevoEstado: 'INICIO',
    respuesta: "No confíes en la memoria humana. Anota todo de inmediato en un único sistema o notas rápidas para vaciar la cabeza."
  },
  {
    id: 'sat_10',
    keywords: ['estudiar', 'examen', 'deberes', 'universidad', 'colegio', 'instituto', 'tesis', 'proyecto de titulacion'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Aplica repaso activo: lee 15 minutos e intenta explicar la lección en voz alta con tus propias palabras sin mirar el texto."
  },
  {
    id: 'sat_11',
    keywords: ['programar', 'codigo', 'bug', 'error de codigo', 'backend', 'frontend'],
    nuevoEstado: 'DESGLOSE_TAREAS',
    respuesta: "Si estás atascado en código, no sigas escribiendo a ciegas. Explica el problema en voz alta línea por línea (Rubber Duck Debugging) o aíslalo en una prueba pequeña."
  },
  {
    id: 'sat_12',
    keywords: ['documentar', 'redactar informe', 'ensayo', 'escribir texto'],
    nuevoEstado: 'INICIO',
    respuesta: "Separa la fase de borrador de la fase de edición. Escribe todo lo que se te ocurra sin corregir ortografía ni estilo; luego pules el texto."
  },
  {
    id: 'sat_13',
    keywords: ['organizar carpetas', 'archivos desordenados'],
    nuevoEstado: 'INICIO',
    respuesta: "No pierdas tiempo creando estructuras perfectas de carpetas ahora. Mueve todo a una carpeta 'Por Clasificar' y enfócate en tu tarea actual."
  },
  {
    id: 'sat_14',
    keywords: ['muchos proyectos a la vez', 'demasiados trabajos'],
    nuevoEstado: 'DESGLOSE_TAREAS',
    respuesta: "Define un 'Proyecto Principal' para la mañana y un 'Proyecto Secundario' para la tarde. Cambiar constantemente destruye el enfoque."
  },
  {
    id: 'sat_15',
    keywords: ['no sé cómo priorizar', 'todo es importante'],
    nuevoEstado: 'DESGLOSE_TAREAS',
    respuesta: "Si todo es importante, nada es importante. Pregúntate: '¿Qué tarea si no la hago hoy me traerá peores consecuencias?' Esa es la #1."
  },

  // ==========================================
  // --- CATEGORÍA 5: ENERGÍA Y DESCANSO (56 - 70) ---
  // ==========================================
  {
    id: 'ene_1',
    keywords: ['cansado', 'sueño', 'fatiga', 'agotado', 'exhausto'],
    nuevoEstado: 'INICIO',
    respuesta: "Tu cerebro sin energía no ejecutará bien. Haz una pausa activa de 10 minutos: bebe un vaso grande de agua, camina o lávate la cara antes de continuar."
  },
  {
    id: 'ene_2',
    keywords: ['descanso', 'pausa', 'pomodoro', 'break'],
    nuevoEstado: 'INICIO',
    respuesta: "Tómate 5 minutos de descanso real. Desconéctate de pantallas: estírate, mira por la ventana y regresa a trabajar cuando suene la alarma."
  },
  {
    id: 'ene_3',
    keywords: ['estres', 'ansiedad', 'presion', 'siento presion'],
    nuevoEstado: 'INICIO',
    respuesta: "Respira profundo (inhalar en 4s, sostener 4s, exhalar en 4s). La ansiedad nace de pensar en el resultado final; enfócate solo en la acción del minuto presente."
  },
  {
    id: 'ene_4',
    keywords: ['dolor de cabeza', 'vista cansada', 'ojos cansados'],
    nuevoEstado: 'INICIO',
    respuesta: "Aplica la regla 20-20-20: cada 20 minutos, mira a un punto a 6 metros de distancia durante 20 segundos para relajar el enfoque ocular."
  },
  {
    id: 'ene_5',
    keywords: ['burnout', 'quemado', 'no doy mas', 'saturacion mental'],
    nuevoEstado: 'INICIO',
    respuesta: "Detén la jornada por hoy si es posible. Trabajar quemado solo genera errores que tendrás que corregir mañana. Descansa con intención."
  },
  {
    id: 'ene_6',
    keywords: ['cafe', 'energizante', 'tomar cafe'],
    nuevoEstado: 'INICIO',
    respuesta: "El café enmascara el cansancio, no lo elimina. Acompáñalo siempre con un vaso lleno de agua para mantener la hidratación cerebral."
  },
  {
    id: 'ene_7',
    keywords: ['postprandial', 'marea alcalina', 'despues de comer', 'pesado'],
    nuevoEstado: 'INICIO',
    respuesta: "Caminar 10 minutos al aire libre después de comer reduce el pico de glucosa y combate la somnolencia de la tarde."
  },
  {
    id: 'ene_8',
    keywords: ['dormir mal', 'insomnio', 'dormi poco'],
    nuevoEstado: 'INICIO',
    respuesta: "Con pocas horas de sueño tu voluntad bajará. Reduce tus objetivos del día a lo strictly indispensable y automatiza/delega el resto."
  },
  {
    id: 'ene_9',
    keywords: ['estoy agotado mentalmente', 'no me entran las cosas'],
    nuevoEstado: 'INICIO',
    respuesta: "Llegaste a tu límite de asimilación. Cambia a una tarea mecánica (como ordenar tu espacio o estructurar archivos) durante 20 minutos."
  },
  {
    id: 'ene_10',
    keywords: ['necesito aire', 'encerrado', 'sofocado'],
    nuevoEstado: 'INICIO',
    respuesta: "Abre la ventana o sal al balcón/patio 3 minutos. El cambio de temperatura y la luz solar restablecen tu nivel de alerta."
  },
  {
    id: 'ene_11',
    keywords: ['me duele la espalda', 'mala postura', 'cuello tenso'],
    nuevoEstado: 'INICIO',
    respuesta: "Ponte de pie ahora mismo. Estira los brazos hacia el techo durante 10 segundos y ajusta la altura de tu silla antes de seguir."
  },
  {
    id: 'ene_12',
    keywords: ['tengo hambre', 'picotear', 'antojo'],
    nuevoEstado: 'INICIO',
    respuesta: "Si es hambre real, come un snack saludable (frutos secos, fruta). Si es aburrimiento, bebe un vaso de agua antes de decidir."
  },
  {
    id: 'ene_13',
    keywords: ['mucha cafeina', 'tembloroso', 'acelerado'],
    nuevoEstado: 'INICIO',
    respuesta: "Detén el consumo de estimulantes. Camina a paso ligero y bebe agua para metabolizar el exceso de cafeína."
  },
  {
    id: 'ene_14',
    keywords: ['sin energia en la mañana', 'tarde para arrancar'],
    nuevoEstado: 'INICIO',
    respuesta: "Exponte a la luz natural del sol durante los primeros 15 minutos del día para sincronizar tu ritmo circadiano."
  },
  {
    id: 'ene_15',
    keywords: ['bloqueo nocturno', 'trabajando de noche', 'desvelo'],
    nuevoEstado: 'INICIO',
    respuesta: "El rendimiento nocturno cae exponencialmente. Si estás estancado, deja una nota con lo que harás mañana y ve a dormir."
  },

  // ==========================================
  // --- CATEGORÍA 6: MENTALIDAD Y ACTITUD (71 - 85) ---
  // ==========================================
  {
    id: 'men_1',
    keywords: ['impostor', 'no soy capaz', 'no puedo', 'imposible'],
    nuevoEstado: 'INICIO',
    respuesta: "Esa es la voz de la resistencia hablando. No necesitas sentirte seguro para actuar. Avanza 2 minutos y demuestra que sí es posible."
  },
  {
    id: 'men_2',
    keywords: ['habito', 'constancia', 'disciplina', 'crear habito'],
    nuevoEstado: 'INICIO',
    respuesta: "Usa el apilamiento de hábitos: vincula la nueva acción a un hábito que ya realices a diario (ejemplo: 'Después de tomar café, escribiré 5 minutos')."
  },
  {
    id: 'men_3',
    keywords: ['motivacion', 'inspiracion', 'ganas'],
    nuevoEstado: 'INICIO',
    respuesta: "La disciplina supera a la motivación. La motivación viene y va, pero la rutina te mantiene avanzando todos los días."
  },
  {
    id: 'men_4',
    keywords: ['fracase', 'no cumpli', 'falle hoy'],
    nuevoEstado: 'INICIO',
    respuesta: "Un fallo es solo un dato, no una sentencia. Ajusta la dificultad para mañana y concéntrate en no romper la cadena dos días seguidos."
  },
  {
    id: 'men_5',
    keywords: ['premio', 'recompensa', 'celebrar'],
    nuevoEstado: 'INICIO',
    respuesta: "Planea un premio concreto para el final de tu sesión de enfoque (un snack, un episodio de serie o salir a caminar). ¡Te servirá de estímulo!"
  },
  {
    id: 'men_6',
    keywords: ['ambiente', 'lugar de trabajo', 'espacio'],
    nuevoEstado: 'INICIO',
    respuesta: "Diseña tu espacio a favor de tus metas: pon las herramientas de trabajo al alcance fácil y esconde las fuentes de tentación."
  },
  {
    id: 'men_7',
    keywords: ['progreso', 'avance', 'como voy'],
    nuevoEstado: 'INICIO',
    respuesta: "Mide tu éxito por la cantidad de bloques de enfoque completados sin distracciones hoy. ¡Cada bloque cuenta!"
  },
  {
    id: 'men_8',
    keywords: ['comparo con otros', 'los demas avanzan mas'],
    nuevoEstado: 'INICIO',
    respuesta: "No compares tu Capítulo 1 con el Capítulo 20 de alguien más. Tu única métrica es ser mejor que tu versión de ayer."
  },
  {
    id: 'men_9',
    keywords: ['me siento lento', 'trabajo despacio'],
    nuevoEstado: 'INICIO',
    respuesta: "Avanzar despacio sigue siendo avanzar. La velocidad aumenta sola con la práctica constante."
  },
  {
    id: 'men_10',
    keywords: ['no me siento satisfecho', 'inconformista'],
    nuevoEstado: 'INICIO',
    respuesta: "Reconoce los micro-avances del día antes de exigir el 100%. Celebrar pequeños logros mantiene la motivación activa."
  },
  {
    id: 'men_11',
    keywords: ['miedo a la critica', 'que diran'],
    nuevoEstado: 'INICIO',
    respuesta: "Crea para ti o para tu cliente, no para los espectadores. Lanza la versión funcional primero."
  },
  {
    id: 'men_12',
    keywords: ['perder el tiempo', 'siento que perdi el dia'],
    nuevoEstado: 'INICIO',
    respuesta: "Aún te quedan horas o minutos hoy. Salva el día completando una sola tarea clave en este momento."
  },
  {
    id: 'men_13',
    keywords: ['exigente conmigo', 'autoexigencia'],
    nuevoEstado: 'INICIO',
    respuesta: "Sé un coach firme pero amable contigo mismo. La culpa no genera productividad, la acción sí."
  },
  {
    id: 'men_14',
    keywords: ['negatividad', 'pensamiento negativo'],
    nuevoEstado: 'INICIO',
    respuesta: "Cambia la frase 'Tengo que hacer esta tarea' por 'Elijo hacer esta tarea para lograr mi objetivo'."
  },
  {
    id: 'men_15',
    keywords: ['perder el control', 'desbordado'],
    nuevoEstado: 'INICIO',
    respuesta: "Enfócate en tu círculo de control: no puedes controlar todo el proyecto, pero sí los próximos 15 minutos."
  },

  // ==========================================
  // --- CATEGORÍA 7: TÉCNICAS Y HERRAMIENTAS (86 - 95) ---
  // ==========================================
  {
    id: 'tec_1',
    keywords: ['pomodoro', 'temporizador', 'reloj', 'cronometro'],
    nuevoEstado: 'INICIO',
    respuesta: "Técnica Pomodoro: 25 minutos de trabajo absoluto + 5 minutos de descanso. Después de 4 ciclos, tómate una pausa larga de 20 minutos."
  },
  {
    id: 'tec_2',
    keywords: ['eisenhower', 'matriz urgente importante'],
    nuevoEstado: 'INICIO',
    respuesta: "Matriz Eisenhower: 1. Haz ya lo importante y urgente. 2. Agenda lo importante pero no urgente. 3. Delega lo urgente no importante. 4. Elimina lo demás."
  },
  {
    id: 'tec_3',
    keywords: ['regla de los 2 minutos', 'dos minutos'],
    nuevoEstado: 'INICIO',
    respuesta: "Si una acción toma menos de 120 segundos (responder un correo, guardar un archivo, ordenar algo), hazla inmediatamente."
  },
  {
    id: 'tec_4',
    keywords: ['comerse la rana', 'eat that frog', 'tarea mas fea'],
    nuevoEstado: 'INICIO',
    respuesta: "Haz la tarea más difícil o desagradable en la primera hora de tu jornada. Tendrás el resto del día libre de esa carga."
  },

  {
    id: 'tec_5',
    keywords: ['timeblocking', 'bloques de tiempo'],
    nuevoEstado: 'INICIO',
    respuesta: "Asigna bloques temáticos a tu día: ejemplo de 9:00 a 11:00 para trabajo profundo, 11:00 a 12:00 para comunicación y correo."
  },
  {
    id: 'tec_6',
    keywords: ['kanban', 'trello', 'columnas'],
    nuevoEstado: 'INICIO',
    respuesta: "Organiza tu flujo visual en 3 columnas simples: 'Por hacer', 'En proceso' (máximo 2 cosas) y 'Hecho'."
  },
  {
    id: 'tec_7',
    keywords: ['feynman', 'tecnica feynman'],
    nuevoEstado: 'INICIO',
    respuesta: "Para aprender algo difícil: intenta explicárselo a un niño de 10 años en lenguaje sencillo. Identifica las lagunas donde te trabes y repásalas."
  },
  {
    id: 'tec_8',
    keywords: ['gtd', 'getting things done'],
    nuevoEstado: 'INICIO',
    respuesta: "GTD básico: Captura todo fuera de tu mente, procesa qué requiere acción, organízalo por contexto y ejecuta."
  },
  {
    id: 'tec_9',
    keywords: ['pareto', '80 20', 'regla 80 20'],
    nuevoEstado: 'INICIO',
    respuesta: "Principio de Pareto: el 20% de tus esfuerzos produce el 80% de tus resultados. Identifica cuál es ese 20% en tu tarea actual."
  },
{
    id: 'sat_10',
    keywords: ['estudiar para examen', 'repasar leccion', 'memorizar tema', 'repaso activo'],
    nuevoEstado: 'SOLUCION_ENFOQUE',
    respuesta: "Aplica repaso activo: lee 15 minutos e intenta explicar la lección en voz alta con tus propias palabras sin mirar el texto."
},

  // ==========================================
  // --- CATEGORÍA 8: CASOS ESPECÍFICOS Y CIERRE (96 - 100) ---
  // ==========================================
  {
    id: 'esp_1',
    keywords: ['fin de semana', 'trabajar en domingo', 'sabado'],
    nuevoEstado: 'INICIO',
    respuesta: "Si trabajas en fin de semana, delimita un bloque corto (ejemplo: 2 horas) para no comprometer tu descanso semanal necesario."
  },
  {
    id: 'esp_2',
    keywords: ['trabajo remoto', 'teletrabajo', 'casa'],
    nuevoEstado: 'INICIO',
    respuesta: "Establece un ritual de inicio (ejemplo: cambiarte de ropa o preparar té) para indicarle a tu cerebro que la jornada laboral empezó."
  },
  {
    id: 'esp_3',
    keywords: ['grupo de estudio', 'trabajo en equipo', 'parejas'],
    nuevoEstado: 'INICIO',
    respuesta: "En trabajos grupales, define claramente el responsable de cada parte y una fecha límite interna previa a la entrega final."
  },
  {
    id: 'esp_4',
    keywords: ['imprevisto', 'surgio algo nuevo', 'emergencia de trabajo'],
    nuevoEstado: 'INICIO',
    respuesta: "Pausa tu plan actual, atiende el imprevisto sin frustrarte y reevalúa el tiempo restante del día."
  },
  {
    id: 'esp_5',
    keywords: ['focusly ayuda', 'listo para empezar', 'vamos a trabajar', 'actuar'],
    nuevoEstado: 'INICIO',
    respuesta: "¡Perfecto! Se acabaron las excusas y la teoría. Minimiza esta ventana, pon tu temporizador y ejecútalo ahora mismo. ¡Tú puedes!"
  }
];

module.exports = reglasProductividad;
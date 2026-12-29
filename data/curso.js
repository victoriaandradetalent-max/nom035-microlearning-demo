/* Course content: NOM-035-STPS-2018 microlearning demo (Spanish, Mexico).
   Covers awareness/information for workers only. It does not replace the
   risk identification and evaluation process required by the standard. */
window.CURSO = {
  titulo: "NOM-035 en 10 minutos",
  pase: 80,
  unidades: [
    { id: "U0", titulo: "Diagnóstico inicial", pre: true, pantallas: [
      { tipo: "concepto", icono: "🧭", texto: "Empecemos con 3 preguntas rápidas. No califican: solo nos dicen qué tanto sabes hoy." },
      { tipo: "opcion_multiple", id: "d1", tema: "norma",
        pregunta: "¿Para qué sirve la NOM-035-STPS-2018?",
        opciones: [
          { t: "Para calcular el pago de las horas extra", f: "Eso lo regula la Ley Federal del Trabajo, no esta norma." },
          { t: "Para identificar, analizar y prevenir los factores de riesgo psicosocial y promover un entorno organizacional favorable", ok: true, f: "Así es: busca cuidar la salud mental y el ambiente de trabajo." },
          { t: "Para definir los uniformes del personal", f: "No tiene que ver con uniformes. Se enfoca en riesgos psicosociales." },
          { t: "Para sustituir las prestaciones del IMSS", f: "No sustituye ninguna prestación. Es una norma de prevención en el trabajo." }
        ] },
      { tipo: "verdadero_falso", id: "d2", tema: "factores",
        pregunta: "Las cargas de trabajo excesivas y las jornadas muy largas pueden ser factores de riesgo psicosocial.",
        correcta: true,
        f_ok: "Correcto. Pueden provocar estrés y afectar tu salud.",
        f_mal: "Sí pueden serlo: las cargas excesivas y las jornadas largas sin descanso afectan la salud." },
      { tipo: "opcion_multiple", id: "d3", tema: "violencia",
        pregunta: "Un jefe grita y humilla a una persona frente a todo el equipo. Esto es…",
        opciones: [
          { t: "Un estilo de liderazgo exigente, normal en el trabajo", f: "Exigir resultados no justifica humillar. Eso es maltrato." },
          { t: "Maltrato que puede ser violencia laboral", ok: true, f: "Correcto. Los malos tratos son una forma de violencia laboral." },
          { t: "Un asunto personal que no le importa a la empresa", f: "A la empresa sí le importa: debe prevenirlo y atenderlo." },
          { t: "Algo aceptable si se cumplen las metas", f: "Las metas no justifican el maltrato." }
        ] },
      { tipo: "concepto", icono: "✅", texto: "Gracias. Ahora sí: empieza el curso. Cada acierto te da XP." }
    ]},
    { id: "U1", titulo: "¿Qué es la NOM-035 y por qué me importa?", insignia: "Base de la norma", pantallas: [
      { tipo: "concepto", icono: "📘", texto: "La NOM-035 es una norma de la Secretaría del Trabajo. Busca prevenir los riesgos psicosociales y promover un entorno de trabajo favorable." },
      { tipo: "opcion_multiple", id: "u1a", tema: "norma",
        pregunta: "¿Quién tiene la obligación de difundir información sobre la NOM-035 en el centro de trabajo?",
        opciones: [
          { t: "Solo cada trabajador, por su cuenta", f: "Los trabajadores participan, pero informar y difundir es obligación del patrón." },
          { t: "El patrón o la empresa", ok: true, f: "Correcto. La empresa debe difundir la política y dar información a su personal." },
          { t: "Únicamente el sindicato", f: "El sindicato puede apoyar, pero la obligación es de la empresa." }
        ] },
      { tipo: "concepto", icono: "⚠️", texto: "Un factor de riesgo psicosocial es una condición del trabajo que puede causar estrés, ansiedad o problemas de sueño. Ejemplos: cargas excesivas, jornadas largas, falta de control, liderazgo y relaciones negativas." },
      { tipo: "clasificar", id: "u1b", tema: "factores",
        pregunta: "¿Es un factor de riesgo o una buena práctica?",
        grupos: ["Factor de riesgo", "Buena práctica"],
        items: [
          { t: "Jornadas que se alargan cada día sin descanso adecuado", g: 0, f: "Las jornadas excesivas son un factor de riesgo." },
          { t: "Metas imposibles de cumplir y sin recursos", g: 0, f: "Una carga de trabajo desproporcionada es un factor de riesgo." },
          { t: "Un jefe que ignora y excluye a una persona del equipo", g: 0, f: "Es una relación negativa en el trabajo: factor de riesgo." },
          { t: "Capacitación clara sobre lo que tienes que hacer en tu puesto", g: 1, f: "Saber qué se espera de ti protege tu bienestar." },
          { t: "Un canal confidencial para presentar quejas", g: 1, f: "Contar con un canal seguro es una buena práctica." }
        ] },
      { tipo: "concepto", icono: "🤝", texto: "Tu parte: participar, cuidar el entorno de trabajo e informar si ves actos de violencia laboral o prácticas que dañan el ambiente." },
      { tipo: "escenario", id: "u1c", tema: "reporte",
        situacion: "Miguel trabaja por turnos. Su supervisor le pide quedarse doble turno casi cada semana. Miguel duerme poco y anda irritable. Tú eres su compañera de equipo. ¿Qué haces?",
        decisiones: [
          { t: "Le digo que aguante: así es el trabajo", ok: false, r: "Normalizar la sobrecarga deja el problema sin resolver y Miguel puede enfermarse." },
          { t: "Le sugiero plantear la carga de trabajo en {{CLIENTE_CANAL}}", ok: true, r: "Bien. Hablarlo por el canal correcto permite que la empresa revise la carga y actúe." },
          { t: "Cubro sus turnos sin avisar a nadie", ok: false, r: "Ayudas hoy, pero nadie se entera del problema y seguirá igual." }
        ] },
      { tipo: "resumen", ideas: [
        "La NOM-035 previene riesgos psicosociales y promueve un entorno favorable.",
        "La empresa debe difundir la información; tú participas y avisas.",
        "Cargas excesivas, jornadas largas y malas relaciones afectan tu salud."
      ] }
    ]},
    { id: "U2", titulo: "Violencia laboral: identifícala y repórtala", insignia: "Voz contra la violencia", pantallas: [
      { tipo: "concepto", icono: "🛑", texto: "La violencia laboral incluye el hostigamiento, el acoso y los malos tratos. Puede dañar tu salud y tu integridad. Nadie tiene por qué aguantarla." },
      { tipo: "clasificar", id: "u2a", tema: "violencia",
        pregunta: "¿Es violencia laboral o no?",
        grupos: ["Es violencia laboral", "No lo es"],
        items: [
          { t: "Gritos y humillaciones frente al equipo", g: 0, f: "Los gritos y las humillaciones son malos tratos." },
          { t: "Burlas constantes sobre el cuerpo o la forma de ser de una persona", g: 0, f: "Las burlas repetidas son hostigamiento." },
          { t: "Comentarios sexuales que la persona no quiere", g: 0, f: "Es acoso. Nadie debe soportarlo." },
          { t: "Tu jefe te da retroalimentación respetuosa sobre un error", g: 1, f: "La retroalimentación respetuosa ayuda a mejorar. No es violencia." },
          { t: "Un desacuerdo puntual sobre cómo hacer una tarea, hablado con respeto", g: 1, f: "Un desacuerdo respetuoso es parte normal del trabajo." }
        ] },
      { tipo: "verdadero_falso", id: "u2b", tema: "violencia",
        pregunta: "Si alguien te cuenta que sufre maltrato en el trabajo, lo mejor es decirle que no lo tome en serio.",
        correcta: false,
        f_ok: "Correcto. Escucha sin juzgar y anímale a pedir ayuda.",
        f_mal: "Minimizarlo hace que la persona se sienta sola. Lo mejor es escucharla sin juzgar y orientarla al canal de quejas." },
      { tipo: "concepto", icono: "📝", texto: "Si reportas, ve con hechos: qué pasó, cuándo, dónde y quién lo vio. No hace falta que tengas todas las pruebas para pedir ayuda." },
      { tipo: "ordenar", id: "u2c", tema: "reporte",
        pregunta: "Ordena los pasos para reportar una situación de violencia laboral.",
        pasos: [
          "Anota qué pasó, cuándo, dónde y quién lo vio",
          "Acude a {{CLIENTE_CANAL}}",
          "Cuenta los hechos tal como ocurrieron, sin suposiciones",
          "Da seguimiento a tu caso con {{CLIENTE_RH}}"
        ],
        mostrar: [2, 0, 3, 1] },
      { tipo: "escenario", id: "u2d", tema: "reporte",
        situacion: "Daniela, analista, ve que su jefe se burla de Rosa frente a los clientes casi todos los días. Rosa se ve muy afectada. ¿Qué hace Daniela?",
        decisiones: [
          { t: "Se ríe para no meterse en problemas", ok: false, r: "Reírte refuerza el maltrato y deja sola a Rosa." },
          { t: "Le pregunta a Rosa cómo está, le ofrece acompañarla a reportar en {{CLIENTE_CANAL}} y anota lo que vio", ok: true, r: "Muy bien. Acompañas sin presionar y aportas hechos concretos." },
          { t: "Lo comenta en el chat del grupo", ok: false, r: "Exponer a Rosa en el chat puede empeorar las cosas. Mejor usa el canal confidencial." }
        ] },
      { tipo: "resumen", ideas: [
        "Gritos, burlas repetidas y acoso son violencia laboral.",
        "Escucha sin juzgar y orienta al canal de quejas.",
        "Reporta con hechos: qué, cuándo, dónde y quién lo vio."
      ], apoyo: "Si tú o alguien más está en crisis emocional, busca apoyo profesional. En México puedes llamar a la Línea de la Vida: 800 911 2000." }
    ]},
    { id: "U3", titulo: "Reto final", final: true, pantallas: [
      { tipo: "concepto", icono: "🏁", texto: "Reto final: 5 preguntas y 3 corazones. Cada error cuesta un corazón. Necesitas 80% para aprobar." },
      { tipo: "opcion_multiple", id: "f1", tema: "norma",
        pregunta: "¿Cuál es el objetivo de la NOM-035?",
        opciones: [
          { t: "Aumentar la productividad a cualquier costo", f: "El objetivo es cuidar la salud y el entorno de trabajo, no la productividad a cualquier costo." },
          { t: "Prevenir riesgos psicosociales y promover un entorno organizacional favorable", ok: true, f: "Correcto." },
          { t: "Establecer el salario mínimo", f: "El salario mínimo se define por otra vía." }
        ] },
      { tipo: "opcion_multiple", id: "f2", tema: "factores",
        pregunta: "Un equipo tiene metas imposibles, sin recursos y sin descansos. ¿Qué factor de riesgo es más claro?",
        opciones: [
          { t: "Carga de trabajo excesiva", ok: true, f: "Correcto: la carga excesiva es un factor de riesgo psicosocial." },
          { t: "Buen liderazgo", f: "El liderazgo no describe esta situación." },
          { t: "Capacitación adecuada", f: "La capacitación adecuada protege; aquí falta equilibrio de carga." }
        ] },
      { tipo: "escenario", id: "f3", tema: "violencia",
        situacion: "Miguel recibe mensajes ofensivos de un compañero en el chat de trabajo, casi a diario. ¿Qué es lo mejor que puede hacer?",
        decisiones: [
          { t: "Borrar los mensajes y no decir nada", ok: false, r: "Sin registro será más difícil que la empresa actúe." },
          { t: "Guardar capturas y reportarlo en {{CLIENTE_CANAL}}", ok: true, r: "Correcto. Conservas evidencia y usas el canal indicado." },
          { t: "Responder con insultos", ok: false, r: "Responder con violencia puede empeorar la situación." }
        ] },
      { tipo: "opcion_multiple", id: "f4", tema: "reporte",
        pregunta: "Una persona presenta una queja por maltrato. ¿Cómo debe tratarse el caso?",
        opciones: [
          { t: "Con confidencialidad y sin represalias contra quien reporta", ok: true, f: "Correcto. Proteger a quien reporta es esencial." },
          { t: "Contándolo al equipo para que opinen", f: "La confidencialidad es clave. No se comenta con el equipo." },
          { t: "Ignorándola hasta que haya más quejas", f: "Cada queja merece atención." }
        ] },
      { tipo: "verdadero_falso", id: "f5", tema: "reporte",
        pregunta: "Informar sobre actos de violencia laboral forma parte de tu participación para tener un entorno favorable.",
        correcta: true,
        f_ok: "Correcto. Tu aviso ayuda a que la empresa actúe.",
        f_mal: "Sí es parte de tu participación: avisar ayuda a prevenir y atender." }
    ]}
  ]
};

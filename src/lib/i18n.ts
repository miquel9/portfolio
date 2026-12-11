// Textos del portfolio en tres idiomas. Las imágenes, tecnologías y enlaces están en site.ts.
export const langs = ["es", "en", "va"] as const;
export type Lang = (typeof langs)[number];

export const htmlLang: Record<Lang, string> = { es: "es", en: "en", va: "ca-valencia" };
export const langLabel: Record<Lang, { code: string; name: string }> = {
  es: { code: "ES", name: "Español" },
  en: { code: "EN", name: "English" },
  va: { code: "VA", name: "Valencià" },
};

type Item = { title: string; status: string; kind: string; summary: string; detail: string };

const es = {
  meta: {
    title: "Miquel Navarrete | Visión por computador, IA y aplicaciones a medida",
    description:
      "Estudiante de Ingeniería Informática en la UPV. Construyo sistemas de visión por computador, automatizaciones con IA y aplicaciones para negocios reales.",
  },
  skip: "Saltar al contenido",
  nav: {
    main: "Principal",
    projects: "Proyectos",
    what: "Qué hago",
    about: "Sobre mí",
    contact: "Escríbeme",
    toLight: "Cambiar a tema claro",
    toDark: "Cambiar a tema oscuro",
    language: "Idioma",
  },
  hero: {
    eyebrow: "Miquel Navarrete, estudiante de Ingeniería Informática en la UPV",
    lines: ["Hago que las", "máquinas vean", "y se muevan."],
    sub: "Visión por computador, automatización con IA y aplicaciones a medida.",
    primary: "Escríbeme",
    secondary: "Ver proyectos",
  },
  stage: {
    tablist: "Proyectos destacados",
    medidor: "Medidor, ve",
    kinema: "Kinema Nexus, se mueve",
    kinemaAlt:
      "Un operador con los brazos levantados; la cámara marca hombros, codos y muñecas y muestra los ángulos 73,1 y 80,9 grados",
    joints: { k: "Articulaciones detectadas", v: "Hombros, codos y muñecas" },
    angles: { k: "Ángulo de cada codo", v: "73,1° y 80,9°" },
  },
  lens: {
    alt: "Una tarjeta bancaria y una pieza roja sobre una mesa de madera",
    ref: { k: "Referencia", v: "Tarjeta ID-1, 85,60 x 53,98 mm" },
    piece: { k: "Medida de la pieza", v: "44,1 x 28,6 mm, ± 1,0" },
  },
  work: {
    heading: "Lo que he construido",
    screens: "Pantallas",
    appTheme: "Tema de la aplicación",
    light: "Claro",
    dark: "Oscuro",
    reference: "referencia",
  },
  kinema: {
    title: "Kinema Nexus",
    status: "DAIDALONIC, en desarrollo y en equipo",
    kind: "Teleoperación de un brazo UR5 con visión por computador",
    summary:
      "Una cámara sigue el brazo del operador y el robot repite el movimiento. Detecto las articulaciones con YOLO Pose y calculo ángulos de hombro y codo.",
    detail:
      "El sistema valida cada posición antes de enviarla: limita el recorrido para que el efector nunca atraviese la mesa de trabajo. Lo validamos primero en simulación con RoboDK, a lo largo de 21 fases documentadas.",
    tabs: { live: "En vivo", calib: "Calibración" },
    alts: {
      calib: "Pantalla de calibración con las indicaciones para colocarse frente a la cámara",
    },
  } satisfies Item & { tabs: Record<string, string>; alts: Record<string, string> },
  medidor: {
    title: "Medidor",
    status: "Prototipo en desarrollo",
    kind: "App Android que mide objetos con la cámara",
    summary:
      "Pones una tarjeta de tamaño normalizado junto al objeto y la app calcula sus medidas reales, con el margen de error incluido en el resultado.",
    detail:
      "En la foto de ejemplo detecta la tarjeta como referencia y mide la pieza roja: 44,1 por 28,6 mm. Todavía estoy afinando la precisión con fotos reales y preparando el reconocimiento con ML.",
    alt: "Una tarjeta bancaria y una pieza roja sobre una mesa de madera, antes de medir",
  },
  running: {
    title: "Running la Safor",
    status: "Proyecto de la UPV, en Java",
    kind: "App de escritorio para corredores",
    summary:
      "Importa rutas GPX, las dibuja sobre un mapa y calcula ritmo, desnivel y calorías. Incluye un resumen mensual con objetivos, anotaciones sobre el mapa y tema claro u oscuro.",
    tabs: { summary: "Resumen", route: "Ruta", maps: "Mapas", login: "Acceso" },
    alts: {
      summary: "Resumen mensual con distancia, tiempo, desnivel, calorías y objetivo",
      route: "Ruta GPX dibujada sobre el mapa con velocidad, desnivel y perfil de altitud",
      maps: "Gestión de mapas descargados para usar sin conexión",
      login: "Pantalla de inicio de sesión de la aplicación",
    },
  },
  arcade: {
    title: "Mesa arcade",
    status: "Primer premio, Feria Tecnológica UPV 2024",
    kind: "Hardware con Arduino y C++",
    summary:
      "Una mesa de juegos con una matriz de LEDs RGB y pantalla LCD. Modelé la carcasa en SketchUp, simulé el circuito en Tinkercad y la programé en C++ sobre Arduino: Snake y Tetris.",
    detail: "Proyecto de Bachillerato en el IES La Patacona, curso 2023/24.",
    tabs: { model: "Modelado 3D", circuit: "Circuito", result: "Resultado" },
    alts: {
      model: "Modelo 3D de la mesa arcade hecho en SketchUp, visto desde varios lados",
      circuit: "Esquema del circuito, tira de LEDs, pantalla LCD y cableado montado",
      result: "Cuatro fotos de la mesa arcade terminada: pegatinas, botones laterales y pantalla de juego",
    },
  },
  f1gest: {
    title: "F1Gest",
    status: "Proyecto de prácticas, UPV",
    kind: "Aplicación de escritorio en C# para gestionar un campeonato de F1",
    summary:
      "Un panel de control de carrera: da de alta pilotos, los contrata en una escudería, los añade a la carrera y anota los incidentes de pista. Los comisarios los investigan y aplican la sanción que corresponda.",
    detail:
      "La lógica está separada de la interfaz en una librería de clases con Entity Framework sobre SQL Server, y la cubren pruebas de diseño de objetos para cada entidad.",
    tabs: { admin: "Administrador" },
    alts: {
      admin:
        "Panel de administración de F1Gest con las acciones laterales y la tabla de pilotos penalizados en la carrera",
    },
  },
  more: {
    heading: "Más trabajo",
    sub: "Herramientas pequeñas que alguien usa de verdad.",
    presupuestos: {
      title: "Presupuestos para una carpintería de aluminio",
      status: "Navarrete Hnos Aluminio",
      summary:
        "Calcula el precio de ventanas, correderas y persianas según las medidas, guarda clientes y saca presupuestos y facturas en PDF.",
      alt: "Pantalla de un presupuesto generado con líneas de producto, medidas e importes",
    },
    noticias: {
      title: "Resumen de prensa en Telegram",
      status: "Cada día a las 08:00",
      summary:
        "Un flujo de n8n lee varios periódicos por RSS, elimina duplicados, pide a Gemini un resumen por temas y lo envía a mi Telegram.",
      alt: "Diagrama del flujo de n8n con nodos RSS, filtrado, Gemini y Telegram",
    },
  },
  marquee: "Tecnologías con las que trabajo",
  caps: {
    heading: "En qué puedo ayudarte",
    used: "Lo he usado en",
    items: [
      {
        title: "Visión por computador",
        text: "Detectar personas, objetos y medidas en imágenes o vídeo, y convertir lo que ve la cámara en datos que un programa o un robot pueda usar.",
        proof: "Kinema Nexus, Medidor",
        alt: "Tarjeta de referencia y pieza medida por visión por computador",
      },
      {
        title: "Automatización con IA",
        text: "Flujos que trabajan solos: recogen información, la limpian, la resumen con un modelo de lenguaje y la entregan donde la necesites.",
        proof: "Resumen de prensa en Telegram",
        alt: "Flujo de n8n con nodos de RSS, Gemini y Telegram",
      },
      {
        title: "Aplicaciones a medida",
        text: "Herramientas web y de escritorio para resolver un trabajo concreto de un negocio, desde la idea hasta que se usa cada día.",
        proof: "Presupuestos, Running la Safor, F1Gest",
        alt: "Resumen mensual de la aplicación de escritorio Running la Safor",
      },
    ],
  },
  about: {
    statement:
      "Me interesa lo que pasa cuando el software sale de la pantalla: una cámara que entiende lo que ve, un robot que repite un gesto, un flujo que trabaja solo. Y también las herramientas pequeñas que un negocio usa todos los días.",
    facts: [
      { title: "Ingeniería Informática, UPV", text: "Grado en curso en la Universitat Politècnica de València." },
      {
        title: "Primer premio, Feria Tecnológica UPV 2024",
        text: "Una mesa arcade con Arduino y C++: Snake, Tetris y matriz de LEDs RGB, con la carcasa modelada en 3D.",
      },
      {
        title: "DAIDALONIC, Kinema Nexus",
        text: "Parte del equipo de robótica y visión que teleopera un brazo industrial UR5.",
      },
    ],
  },
  contact: {
    heading: "¿Tienes algo en mente?",
    sub: "Cuéntame qué necesitas y te respondo.",
    copy: "Copiar correo",
    copied: "Copiado",
    legend: "Sobre qué quieres hablar",
    topics: ["Proyecto de software", "Automatización con IA", "Visión o robótica", "Prácticas o trabajo"],
    nameLabel: "Tu nombre",
    namePh: "Cómo te llamas",
    msgLabel: "Mensaje",
    msgPh: "Qué necesitas y para cuándo",
    help: "Se abrirá tu aplicación de correo con el mensaje listo para enviar.",
    error: "Cuéntame un poco más, con unas pocas frases basta.",
    send: "Enviar mensaje",
  },
  footer: { rights: "Todos los derechos reservados" },
  notFound: { title: "Esta página no existe", back: "Volver al inicio" },
};

export type Dict = typeof es;

const en: Dict = {
  meta: {
    title: "Miquel Navarrete | Computer vision, AI and custom software",
    description:
      "Computer Engineering student at UPV. I build computer vision systems, AI automations and applications for real businesses.",
  },
  skip: "Skip to content",
  nav: {
    main: "Main",
    projects: "Projects",
    what: "What I do",
    about: "About me",
    contact: "Contact me",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    language: "Language",
  },
  hero: {
    eyebrow: "Miquel Navarrete, Computer Engineering student at UPV",
    lines: ["I make machines", "see and move."],
    sub: "Computer vision, AI automation and custom software.",
    primary: "Contact me",
    secondary: "See projects",
  },
  stage: {
    tablist: "Featured projects",
    medidor: "Medidor, it sees",
    kinema: "Kinema Nexus, it moves",
    kinemaAlt:
      "An operator with raised arms; the camera marks shoulders, elbows and wrists and shows the angles 73.1 and 80.9 degrees",
    joints: { k: "Detected joints", v: "Shoulders, elbows and wrists" },
    angles: { k: "Angle of each elbow", v: "73.1° and 80.9°" },
  },
  lens: {
    alt: "A bank card and a red piece on a wooden table",
    ref: { k: "Reference", v: "ID-1 card, 85.60 x 53.98 mm" },
    piece: { k: "Measured piece", v: "44.1 x 28.6 mm, ± 1.0" },
  },
  work: {
    heading: "What I have built",
    screens: "Screens",
    appTheme: "Application theme",
    light: "Light",
    dark: "Dark",
    reference: "reference",
  },
  kinema: {
    title: "Kinema Nexus",
    status: "DAIDALONIC, in development, team project",
    kind: "Teleoperation of a UR5 arm with computer vision",
    summary:
      "A camera follows the operator's arm and the robot repeats the movement. I detect the joints with YOLO Pose and calculate shoulder and elbow angles.",
    detail:
      "The system checks every position before sending it: it limits the range so the end effector never crosses the work table. We first validated it in simulation with RoboDK, across 21 documented phases.",
    tabs: { live: "Live", calib: "Calibration" },
    alts: { calib: "Calibration screen with instructions on how to stand in front of the camera" },
  },
  medidor: {
    title: "Medidor",
    status: "Prototype in development",
    kind: "Android app that measures objects with the camera",
    summary:
      "You place a standard-size card next to the object and the app calculates its real dimensions, with the margin of error included in the result.",
    detail:
      "In the sample photo it detects the card as the reference and measures the red piece: 44.1 by 28.6 mm. I am still tuning the precision with real photos and preparing ML-based recognition.",
    alt: "A bank card and a red piece on a wooden table, before measuring",
  },
  running: {
    title: "Running la Safor",
    status: "UPV project, in Java",
    kind: "Desktop app for runners",
    summary:
      "It imports GPX routes, draws them on a map and calculates pace, elevation and calories. It includes a monthly summary with goals, annotations on the map, and a light or dark theme.",
    tabs: { summary: "Summary", route: "Route", maps: "Maps", login: "Sign in" },
    alts: {
      summary: "Monthly summary with distance, time, elevation, calories and goal",
      route: "GPX route drawn on the map with speed, elevation and altitude profile",
      maps: "Management of downloaded maps for offline use",
      login: "The application's sign-in screen",
    },
  },
  arcade: {
    title: "Arcade table",
    status: "First prize, UPV Technology Fair 2024",
    kind: "Hardware with Arduino and C++",
    summary:
      "A game table with an RGB LED matrix and an LCD screen. I modelled the case in SketchUp, simulated the circuit in Tinkercad and programmed it in C++ on Arduino: Snake and Tetris.",
    detail: "Baccalaureate project at IES La Patacona, school year 2023/24.",
    tabs: { model: "3D model", circuit: "Circuit", result: "Result" },
    alts: {
      model: "3D model of the arcade table made in SketchUp, seen from several sides",
      circuit: "Circuit diagram, LED strip, LCD screen and assembled wiring",
      result: "Four photos of the finished arcade table: stickers, side buttons and game screen",
    },
  },
  f1gest: {
    title: "F1Gest",
    status: "Internship project, UPV",
    kind: "C# desktop app to manage an F1 championship",
    summary:
      "A race control panel: it registers drivers, signs them to a team, adds them to a race and logs track incidents. Stewards investigate them and apply the right penalty.",
    detail:
      "The logic is separated from the interface in a class library using Entity Framework on SQL Server, and object-design tests cover every entity.",
    tabs: { admin: "Administrator" },
    alts: {
      admin: "F1Gest administration panel with the side actions and the table of penalised drivers in the race",
    },
  },
  more: {
    heading: "More work",
    sub: "Small tools that someone really uses.",
    presupuestos: {
      title: "Quotes for an aluminium joinery shop",
      status: "Navarrete Hnos Aluminio",
      summary:
        "It calculates the price of windows, sliding doors and shutters from their measurements, stores customers and produces quotes and invoices as PDF.",
      alt: "Screen of a generated quote with product lines, measurements and amounts",
    },
    noticias: {
      title: "News digest on Telegram",
      status: "Every day at 08:00",
      summary:
        "An n8n flow reads several newspapers through RSS, removes duplicates, asks Gemini for a summary by topic and sends it to my Telegram.",
      alt: "Diagram of the n8n flow with RSS, filtering, Gemini and Telegram nodes",
    },
  },
  marquee: "Technologies I work with",
  caps: {
    heading: "How I can help",
    used: "I have used it in",
    items: [
      {
        title: "Computer vision",
        text: "Detecting people, objects and measurements in images or video, and turning what the camera sees into data that a program or a robot can use.",
        proof: "Kinema Nexus, Medidor",
        alt: "Reference card and piece measured by computer vision",
      },
      {
        title: "AI automation",
        text: "Flows that work on their own: they collect information, clean it, summarise it with a language model and deliver it wherever you need it.",
        proof: "News digest on Telegram",
        alt: "n8n flow with RSS, Gemini and Telegram nodes",
      },
      {
        title: "Custom software",
        text: "Web and desktop tools that solve one concrete job for a business, from the idea to the day it is used every day.",
        proof: "Quotes, Running la Safor, F1Gest",
        alt: "Monthly summary of the Running la Safor desktop application",
      },
    ],
  },
  about: {
    statement:
      "I am interested in what happens when software leaves the screen: a camera that understands what it sees, a robot that repeats a gesture, a flow that works on its own. And also the small tools a business uses every day.",
    facts: [
      { title: "Computer Engineering, UPV", text: "Ongoing degree at the Universitat Politècnica de València." },
      {
        title: "First prize, UPV Technology Fair 2024",
        text: "An arcade table with Arduino and C++: Snake, Tetris and an RGB LED matrix, with the case modelled in 3D.",
      },
      {
        title: "DAIDALONIC, Kinema Nexus",
        text: "Part of the robotics and vision team that teleoperates an industrial UR5 arm.",
      },
    ],
  },
  contact: {
    heading: "Got something in mind?",
    sub: "Tell me what you need and I will get back to you.",
    copy: "Copy email",
    copied: "Copied",
    legend: "What would you like to talk about",
    topics: ["Software project", "AI automation", "Vision or robotics", "Internship or job"],
    nameLabel: "Your name",
    namePh: "What should I call you",
    msgLabel: "Message",
    msgPh: "What you need and by when",
    help: "Your email app will open with the message ready to send.",
    error: "Tell me a bit more, a few sentences are enough.",
    send: "Send message",
  },
  footer: { rights: "All rights reserved" },
  notFound: { title: "This page does not exist", back: "Back to the home page" },
};

const va: Dict = {
  meta: {
    title: "Miquel Navarrete | Visió per computador, IA i aplicacions a mida",
    description:
      "Estudiant d'Enginyeria Informàtica a la UPV. Construïsc sistemes de visió per computador, automatitzacions amb IA i aplicacions per a negocis reals.",
  },
  skip: "Saltar al contingut",
  nav: {
    main: "Principal",
    projects: "Projectes",
    what: "Què faig",
    about: "Sobre mi",
    contact: "Escriu-me",
    toLight: "Canviar a tema clar",
    toDark: "Canviar a tema fosc",
    language: "Idioma",
  },
  hero: {
    eyebrow: "Miquel Navarrete, estudiant d'Enginyeria Informàtica a la UPV",
    lines: ["Faig que les", "màquines vegen", "i es moguen."],
    sub: "Visió per computador, automatització amb IA i aplicacions a mida.",
    primary: "Escriu-me",
    secondary: "Veure projectes",
  },
  stage: {
    tablist: "Projectes destacats",
    medidor: "Medidor, veu",
    kinema: "Kinema Nexus, es mou",
    kinemaAlt:
      "Un operador amb els braços alçats; la càmera marca muscles, colzes i canells i mostra els angles 73,1 i 80,9 graus",
    joints: { k: "Articulacions detectades", v: "Muscles, colzes i canells" },
    angles: { k: "Angle de cada colze", v: "73,1° i 80,9°" },
  },
  lens: {
    alt: "Una targeta bancària i una peça roja sobre una taula de fusta",
    ref: { k: "Referència", v: "Targeta ID-1, 85,60 x 53,98 mm" },
    piece: { k: "Mesura de la peça", v: "44,1 x 28,6 mm, ± 1,0" },
  },
  work: {
    heading: "El que he construït",
    screens: "Pantalles",
    appTheme: "Tema de l'aplicació",
    light: "Clar",
    dark: "Fosc",
    reference: "referència",
  },
  kinema: {
    title: "Kinema Nexus",
    status: "DAIDALONIC, en desenvolupament i en equip",
    kind: "Teleoperació d'un braç UR5 amb visió per computador",
    summary:
      "Una càmera segueix el braç de l'operador i el robot repeteix el moviment. Detecte les articulacions amb YOLO Pose i calcule angles d'espatlla i colze.",
    detail:
      "El sistema valida cada posició abans d'enviar-la: limita el recorregut perquè l'efector mai travesse la taula de treball. El vam validar primer en simulació amb RoboDK, al llarg de 21 fases documentades.",
    tabs: { live: "En directe", calib: "Calibratge" },
    alts: { calib: "Pantalla de calibratge amb les indicacions per a col·locar-se davant de la càmera" },
  },
  medidor: {
    title: "Medidor",
    status: "Prototip en desenvolupament",
    kind: "App Android que mesura objectes amb la càmera",
    summary:
      "Poses una targeta de grandària normalitzada al costat de l'objecte i l'app calcula les seues mesures reals, amb el marge d'error inclòs en el resultat.",
    detail:
      "A la foto d'exemple detecta la targeta com a referència i mesura la peça roja: 44,1 per 28,6 mm. Encara estic afinant la precisió amb fotos reals i preparant el reconeixement amb ML.",
    alt: "Una targeta bancària i una peça roja sobre una taula de fusta, abans de mesurar",
  },
  running: {
    title: "Running la Safor",
    status: "Projecte de la UPV, en Java",
    kind: "App d'escriptori per a corredors",
    summary:
      "Importa rutes GPX, les dibuixa sobre un mapa i calcula ritme, desnivell i calories. Inclou un resum mensual amb objectius, anotacions sobre el mapa i tema clar o fosc.",
    tabs: { summary: "Resum", route: "Ruta", maps: "Mapes", login: "Accés" },
    alts: {
      summary: "Resum mensual amb distància, temps, desnivell, calories i objectiu",
      route: "Ruta GPX dibuixada sobre el mapa amb velocitat, desnivell i perfil d'altitud",
      maps: "Gestió de mapes descarregats per a usar sense connexió",
      login: "Pantalla d'inici de sessió de l'aplicació",
    },
  },
  arcade: {
    title: "Taula d'arcade",
    status: "Primer premi, Fira Tecnològica UPV 2024",
    kind: "Maquinari amb Arduino i C++",
    summary:
      "Una taula de jocs amb una matriu de LED RGB i pantalla LCD. Vaig modelar la carcassa amb SketchUp, vaig simular el circuit amb Tinkercad i la vaig programar en C++ sobre Arduino: Snake i Tetris.",
    detail: "Projecte de Batxillerat a l'IES La Patacona, curs 2023/24.",
    tabs: { model: "Modelatge 3D", circuit: "Circuit", result: "Resultat" },
    alts: {
      model: "Model 3D de la taula d'arcade fet amb SketchUp, vist des de diversos costats",
      circuit: "Esquema del circuit, tira de LED, pantalla LCD i cablejat muntat",
      result: "Quatre fotos de la taula d'arcade acabada: enganxines, botons laterals i pantalla de joc",
    },
  },
  f1gest: {
    title: "F1Gest",
    status: "Projecte de pràctiques, UPV",
    kind: "Aplicació d'escriptori en C# per a gestionar un campionat de F1",
    summary:
      "Un panell de control de carrera: dona d'alta pilots, els contracta en una escuderia, els afig a la carrera i anota els incidents de pista. Els comissaris els investiguen i apliquen la sanció que corresponga.",
    detail:
      "La lògica està separada de la interfície en una llibreria de classes amb Entity Framework sobre SQL Server, i la cobreixen proves de disseny d'objectes per a cada entitat.",
    tabs: { admin: "Administrador" },
    alts: {
      admin:
        "Panell d'administració de F1Gest amb les accions laterals i la taula de pilots penalitzats a la carrera",
    },
  },
  more: {
    heading: "Més treball",
    sub: "Eines xicotetes que algú usa de debò.",
    presupuestos: {
      title: "Pressupostos per a una fusteria d'alumini",
      status: "Navarrete Hnos Aluminio",
      summary:
        "Calcula el preu de finestres, corredisses i persianes segons les mesures, guarda clients i fa pressupostos i factures en PDF.",
      alt: "Pantalla d'un pressupost generat amb línies de producte, mesures i imports",
    },
    noticias: {
      title: "Resum de premsa a Telegram",
      status: "Cada dia a les 08:00",
      summary:
        "Un flux de n8n llig diversos diaris per RSS, elimina duplicats, demana a Gemini un resum per temes i l'envia al meu Telegram.",
      alt: "Diagrama del flux de n8n amb nodes RSS, filtratge, Gemini i Telegram",
    },
  },
  marquee: "Tecnologies amb què treballe",
  caps: {
    heading: "En què et puc ajudar",
    used: "L'he usat en",
    items: [
      {
        title: "Visió per computador",
        text: "Detectar persones, objectes i mesures en imatges o vídeo, i convertir el que veu la càmera en dades que un programa o un robot puga usar.",
        proof: "Kinema Nexus, Medidor",
        alt: "Targeta de referència i peça mesurada per visió per computador",
      },
      {
        title: "Automatització amb IA",
        text: "Fluxos que treballen sols: arrepleguen informació, la netegen, la resumeixen amb un model de llenguatge i la lliuren on la necessites.",
        proof: "Resum de premsa a Telegram",
        alt: "Flux de n8n amb nodes de RSS, Gemini i Telegram",
      },
      {
        title: "Aplicacions a mida",
        text: "Eines web i d'escriptori per a resoldre una feina concreta d'un negoci, des de la idea fins que s'usa cada dia.",
        proof: "Pressupostos, Running la Safor, F1Gest",
        alt: "Resum mensual de l'aplicació d'escriptori Running la Safor",
      },
    ],
  },
  about: {
    statement:
      "M'interessa el que passa quan el programari ix de la pantalla: una càmera que entén el que veu, un robot que repeteix un gest, un flux que treballa sol. I també les eines xicotetes que un negoci usa cada dia.",
    facts: [
      { title: "Enginyeria Informàtica, UPV", text: "Grau en curs a la Universitat Politècnica de València." },
      {
        title: "Primer premi, Fira Tecnològica UPV 2024",
        text: "Una taula d'arcade amb Arduino i C++: Snake, Tetris i matriu de LED RGB, amb la carcassa modelada en 3D.",
      },
      {
        title: "DAIDALONIC, Kinema Nexus",
        text: "Part de l'equip de robòtica i visió que teleopera un braç industrial UR5.",
      },
    ],
  },
  contact: {
    heading: "Tens alguna cosa al cap?",
    sub: "Conta'm què necessites i et responc.",
    copy: "Copiar correu",
    copied: "Copiat",
    legend: "De què vols parlar",
    topics: ["Projecte de programari", "Automatització amb IA", "Visió o robòtica", "Pràctiques o treball"],
    nameLabel: "El teu nom",
    namePh: "Com et diuen",
    msgLabel: "Missatge",
    msgPh: "Què necessites i per a quan",
    help: "S'obrirà la teua aplicació de correu amb el missatge a punt per a enviar.",
    error: "Conta'm una mica més, amb unes poques frases n'hi ha prou.",
    send: "Enviar missatge",
  },
  footer: { rights: "Tots els drets reservats" },
  notFound: { title: "Aquesta pàgina no existeix", back: "Tornar a l'inici" },
};

export const dict: Record<Lang, Dict> = { es, en, va };

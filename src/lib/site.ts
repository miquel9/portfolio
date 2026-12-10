// Datos editables del portfolio. Cambia aquí el contacto y los enlaces.
export const site = {
  name: "Miquel Navarrete",
  fullName: "Miquel Navarrete de Lanuza",
  email: "miquelndl@gmail.com",
  github: "", // ej. "https://github.com/tu-usuario" (si está vacío no se muestra)
  linkedin: "", // ej. "https://www.linkedin.com/in/tu-perfil"
  url: "https://miquelnavarrete.vercel.app",
};

export type Project = {
  id: string;
  title: string;
  kind: string;
  status: string;
  summary: string;
  detail: string;
  stack: string[];
  image: string;
  imageAlt: string;
  fit?: "cover" | "contain";
  position?: string;
  href?: string;
};

export const featured: Project[] = [
  {
    id: "kinema",
    title: "Kinema Nexus",
    kind: "Teleoperación de un brazo UR5 con visión por computador",
    status: "En desarrollo, en equipo, UPV",
    summary:
      "Una cámara sigue el brazo del operador y el robot repite el movimiento. Detecto las articulaciones con YOLO Pose y calculo ángulos de hombro y codo.",
    detail:
      "El sistema valida cada posición antes de enviarla: limita el recorrido para que el efector nunca atraviese la mesa de trabajo. Lo validamos primero en simulación con RoboDK, a lo largo de 21 fases documentadas.",
    stack: ["Python", "OpenCV", "YOLO Pose", "RoboDK"],
    image: "/img/kinema.png",
    imageAlt:
      "Pantalla de calibración con un operador con los brazos levantados y las articulaciones marcadas con puntos azules",
    fit: "cover",
    position: "center 40%",
  },
  {
    id: "medidor",
    title: "Medidor",
    kind: "App Android que mide objetos con la cámara",
    status: "Fase 6 de 7 completada",
    summary:
      "Colocas una moneda o una tarjeta junto al objeto y la app calcula su tamaño real, con el margen de error incluido en el resultado.",
    detail:
      "En un dataset sintético de 288 fotos el error medio fue de 0,35 mm. El núcleo de visión se valida en Python y se ejecuta en el propio móvil. Falta capturar el dataset real y añadir reconocimiento con ML.",
    stack: ["Python", "Flutter", "OpenCV", "Calibración"],
    image: "/img/medidor.jpg",
    imageAlt:
      "Moneda de un euro detectada, con una circunferencia azul y la etiqueta de la referencia sobre ella",
    fit: "cover",
    position: "center 42%",
  },
];

export const more: Project[] = [
  {
    id: "presupuestos",
    title: "Presupuestos para una carpintería de aluminio",
    kind: "Aplicación web en uso real",
    status: "Navarrete Hnos Aluminio",
    summary:
      "Calcula el precio de ventanas, correderas y persianas según las medidas, guarda clientes y saca presupuestos y facturas en PDF.",
    detail: "",
    stack: ["React", "TypeScript", "Tailwind", "PDF"],
    image: "/img/navarrete-presupuesto.png",
    imageAlt: "Pantalla de un presupuesto generado con líneas de producto, medidas e importes",
    fit: "contain",
    position: "center",
  },
  {
    id: "noticias",
    title: "Resumen de prensa en Telegram",
    kind: "Automatización con IA",
    status: "Cada día a las 08:00",
    summary:
      "Un flujo de n8n lee varios periódicos por RSS, elimina duplicados, pide a Gemini un resumen por temas y lo envía a mi Telegram.",
    detail: "",
    stack: ["n8n", "Gemini", "Telegram", "JavaScript"],
    image: "/img/n8n-workflow.png",
    imageAlt: "Diagrama del flujo de n8n con nodos RSS, filtrado, Gemini y Telegram",
    fit: "contain",
    position: "center",
  },
  {
    id: "running",
    title: "Running la Safor",
    kind: "App de escritorio para corredores",
    status: "Proyecto de la UPV",
    summary:
      "Importa rutas GPX, las dibuja sobre un mapa y calcula ritmo, desnivel y calorías con un panel de estadísticas.",
    detail: "",
    stack: ["Java", "JavaFX", "GPX"],
    image: "/img/running-dashboard.jpg",
    imageAlt: "Panel con distancia total, tiempo, desnivel y objetivo mensual de un corredor",
    fit: "cover",
    position: "center top",
  },
];

export const capabilities = [
  {
    title: "Visión por computador",
    text: "Detectar personas, objetos y medidas en imágenes o vídeo, y convertir lo que ve la cámara en datos que un programa o un robot pueda usar.",
    proof: "Kinema Nexus, Medidor",
    tools: ["Python", "OpenCV", "YOLO"],
    image: "/img/medidor.jpg",
    alt: "Moneda detectada por visión por computador",
    fit: "cover" as const,
    pos: "center 40%",
  },
  {
    title: "Automatización con IA",
    text: "Flujos que trabajan solos: recogen información, la limpian, la resumen con un modelo de lenguaje y la entregan donde la necesites.",
    proof: "Resumen de prensa en Telegram",
    tools: ["n8n", "Gemini", "APIs"],
    image: "/img/n8n-workflow.png",
    alt: "Flujo de n8n con nodos de RSS, Gemini y Telegram",
    fit: "contain" as const,
    pos: "center",
  },
  {
    title: "Aplicaciones a medida",
    text: "Herramientas web y de escritorio para resolver un trabajo concreto de un negocio, desde la idea hasta que se usa cada día.",
    proof: "Presupuestos, Running la Safor",
    tools: ["React", "TypeScript", "Java"],
    image: "/img/running-dashboard.jpg",
    alt: "Panel de estadísticas de una aplicación de escritorio",
    fit: "cover" as const,
    pos: "center top",
  },
];

export const logos = [
  { name: "Python", file: "python" },
  { name: "Java", file: "openjdk" },
  { name: "TypeScript", file: "typescript" },
  { name: "JavaScript", file: "javascript" },
  { name: "React", file: "react" },
  { name: "Next.js", file: "nextdotjs" },
  { name: "Tailwind CSS", file: "tailwindcss" },
  { name: "OpenCV", file: "opencv" },
  { name: "n8n", file: "n8n" },
  { name: "Gemini", file: "googlegemini" },
  { name: "Telegram", file: "telegram" },
  { name: "Flutter", file: "flutter" },
  { name: ".NET", file: "csharp" },
  { name: "C++", file: "cplusplus" },
  { name: "Git", file: "git" },
  { name: "GitHub", file: "github" },
  { name: "Linux", file: "linux" },
];

export const topics = [
  "Proyecto de software",
  "Automatización con IA",
  "Visión o robótica",
  "Prácticas o trabajo",
];

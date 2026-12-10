// Datos editables del portfolio. Cambia aquí el contacto y los enlaces.
export const site = {
  name: "Miquel Navarrete",
  fullName: "Miquel Navarrete de Lanuza",
  email: "miquelndl@gmail.com",
  github: "https://github.com/miquel9",
  linkedin: "https://www.linkedin.com/in/navarretedelanuza",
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
};

export const featured: Project[] = [
  {
    id: "kinema",
    title: "Kinema Nexus",
    kind: "Teleoperación de un brazo UR5 con visión por computador",
    status: "DAIDALONIC, en desarrollo y en equipo",
    summary:
      "Una cámara sigue el brazo del operador y el robot repite el movimiento. Detecto las articulaciones con YOLO Pose y calculo ángulos de hombro y codo.",
    detail:
      "El sistema valida cada posición antes de enviarla: limita el recorrido para que el efector nunca atraviese la mesa de trabajo. Lo validamos primero en simulación con RoboDK, a lo largo de 21 fases documentadas.",
    stack: ["Python", "OpenCV", "YOLO Pose", "RoboDK"],
    image: "/img/kinema.png",
    imageAlt:
      "Pantalla de calibración con un operador con los brazos levantados y las articulaciones marcadas con puntos azules",
  },
  {
    id: "medidor",
    title: "Medidor",
    kind: "App Android que mide objetos con la cámara",
    status: "Prototipo en desarrollo",
    summary:
      "Pones una tarjeta de tamaño normalizado junto al objeto y la app calcula sus medidas reales, con el margen de error incluido en el resultado.",
    detail:
      "En la foto de ejemplo detecta la tarjeta como referencia y mide la pieza roja: 44,1 por 28,6 mm. Todavía estoy afinando la precisión con fotos reales y preparando el reconocimiento con ML.",
    stack: ["Python", "Flutter", "OpenCV", "Calibración"],
    image: "/img/medida-raw.jpg",
    imageAlt:
      "Una tarjeta bancaria y una pieza roja sobre una mesa de madera, antes de medir",
  },
];

export const running = {
  title: "Running la Safor",
  kind: "App de escritorio para corredores",
  status: "Proyecto de la UPV, en Java",
  summary:
    "Importa rutas GPX, las dibuja sobre un mapa y calcula ritmo, desnivel y calorías. Incluye un resumen mensual con objetivos, anotaciones sobre el mapa y tema claro u oscuro.",
  stack: ["Java", "JavaFX", "Scene Builder", "GPX"],
};

export const f1gest = {
  title: "F1Gest",
  kind: "Aplicación de escritorio en C# para gestionar un campeonato de F1",
  status: "Proyecto de prácticas, UPV",
  summary:
    "Un panel de control de carrera: da de alta pilotos, los contrata en una escudería, los añade a la carrera y anota los incidentes de pista. Los comisarios los investigan y aplican la sanción que corresponda.",
  detail:
    "La lógica está separada de la interfaz en una librería de clases con Entity Framework sobre SQL Server, y la cubren pruebas de diseño de objetos para cada entidad.",
  stack: ["C#", ".NET Framework", "Windows Forms", "Entity Framework", "SQL Server"],
};

export const arcade = {
  title: "Mesa arcade",
  kind: "Hardware con Arduino y C++",
  status: "1er premio, Feria Tecnológica UPV 2024",
  summary:
    "Una mesa de juegos con una matriz de LEDs RGB y pantalla LCD. Modelé la carcasa en SketchUp, simulé el circuito en Tinkercad y la programé en C++ sobre Arduino: Snake y Tetris.",
  detail: "Proyecto de Bachillerato en el IES La Patacona, curso 2023/24.",
  stack: ["Arduino", "C++", "SketchUp", "Tinkercad"],
};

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
];

export const capabilities = [
  {
    title: "Visión por computador",
    text: "Detectar personas, objetos y medidas en imágenes o vídeo, y convertir lo que ve la cámara en datos que un programa o un robot pueda usar.",
    proof: "Kinema Nexus, Medidor",
    tools: ["Python", "OpenCV", "YOLO"],
    image: "/img/medida-anotada.jpg",
    alt: "Tarjeta de referencia y pieza medida por visión por computador",
    fit: "cover" as const,
    pos: "50% 52%",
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
    image: "/img/running/resumen-oscuro.jpg",
    alt: "Resumen mensual de la aplicación de escritorio Running la Safor",
    fit: "cover" as const,
    pos: "center",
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

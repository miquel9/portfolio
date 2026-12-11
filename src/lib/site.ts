// Datos fijos del portfolio: contacto, enlaces, imágenes y tecnologías.
// Los textos están en i18n.ts, en tres idiomas.
export const site = {
  name: "Miquel Navarrete",
  fullName: "Miquel Navarrete de Lanuza",
  email: "miquelndl@gmail.com",
  github: "https://github.com/miquel9",
  linkedin: "https://www.linkedin.com/in/navarretedelanuza",
  url: "https://miquelnavarrete.vercel.app",
};

export const stacks = {
  kinema: ["Python", "OpenCV", "YOLO Pose", "RoboDK"],
  medidor: ["Python", "Flutter", "OpenCV", "Calibración"],
  running: ["Java", "JavaFX", "Scene Builder", "GPX"],
  arcade: ["Arduino", "C++", "SketchUp", "Tinkercad"],
  f1gest: ["C#", ".NET Framework", "Windows Forms", "Entity Framework", "SQL Server"],
  presupuestos: ["React", "TypeScript", "Tailwind", "PDF"],
  noticias: ["n8n", "Gemini", "Telegram", "JavaScript"],
};

export const medidorImage = "/img/medida-raw.jpg";

export const moreMedia = [
  { id: "presupuestos" as const, image: "/img/navarrete-presupuesto.png" },
  { id: "noticias" as const, image: "/img/n8n-workflow.png" },
];

export const capabilityMedia = [
  { image: "/img/medida-anotada.jpg", fit: "cover" as const, pos: "50% 52%", tools: ["Python", "OpenCV", "YOLO"] },
  { image: "/img/n8n-workflow.png", fit: "contain" as const, pos: "center", tools: ["n8n", "Gemini", "APIs"] },
  { image: "/img/running/resumen-oscuro.jpg", fit: "cover" as const, pos: "center", tools: ["React", "TypeScript", "Java", "C#"] },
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

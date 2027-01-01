export const projects = [
  {
    slug: "pixx",
    title: "Pixx",
    description: "An Android app for sharing files phone to phone. Connect two phones by hotspot, shake, and send photos, videos and audio without WhatsApp's loss of quality.",
    tags: ["Flutter", "Dart", "Kotlin", "Android"],
    image: "/projects/pixx.png",
    liveUrl: "https://drive.google.com/file/d/1SbasdZBqIrNOWFzT3Kk91ijwoOSNbJZz/view?usp=drive_link",
    liveLabel: "Download APK",
    githubUrl: "",
    features: [
      "Shake the phone to send",
      "Choose up to 5 photos or videos at a time, or add audio",
      "Finds nearby devices automatically using UDP broadcast",
      "Direct transfer over HTTP between the two phones",
    ],
  },
  {
    slug: "dokks",
    title: "Dokks",
    description: "A simple AI document assistant. Upload a spreadsheet, CSV, Word, PowerPoint, PDF or image, then ask for a summary or find a specific point in it.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Gemini API", "Recharts"],
    image: "/projects/dokks.png",
    liveUrl: "https://dokks-nez.vercel.app",
    githubUrl: "",
    features: [
      "Ask questions about CSV, Excel, Word, PowerPoint and PDF files",
      "Read text from photos and images",
      "Charts when they help explain an answer",
      "Answers in English, French or Spanish",
      "Separate saved chat for each document",
    ],
  },
  {
    slug: "absu-csc-portal",
    title: "ABSU Computer Science Department",
    description: "A simple website showcasing information about ABSU's Computer Science department - courses, lecturers, etc.",
    tags: ["Next.js", "TypeScript", "ShadCN UI", "TailwindCSS"],
    image: "/projects/absu-csc-portal.png",
    liveUrl: "https://absu-csc-portal.vercel.app",
    githubUrl: "",
    features: [
      "Browse department courses and curriculum",
      "View lecturer profiles",
      "Responsive, fast-loading pages",
    ],
  },
  {
    slug: "greatness-montessori-academy",
    title: "Greatness Montessori Academy",
    description: "A simple site for Greatness Montessori Academy containing information about how to apply for admission into the school and other details.",
    tags: ["React", "Next.js", "Supabase", "Resend", "ShadCN UI", "TailwindCSS", "Cloudinary"],
    image: "/projects/greatness-montessori-academy.png",
    liveUrl: "https://greatnessmontessoriacademy.com.ng",
    githubUrl: "",
    features: [
      "Admission application information",
      "Contact form with email notifications via Resend",
      "School information pages",
    ],
  },
  {
    slug: "alien-sprint",
    title: "Alien Killer",
    description: "A simple sci-fi game with aliens and an astronaut.",
    tags: ["React", "Next.js", "Javascript"],
    image: "/projects/alien-sprint.png",
    liveUrl: "https://alien-sprint.vercel.app",
    githubUrl: "",
    features: [
      "Playable browser-based game",
      "Sci-fi themed characters and levels",
    ],
  },
  {
  slug: "greatness-learning-app",
  title: "Greatness Learning App",
  description: "A fully functional web app where pupils and students of various ages and classes can learn and study with diverse learning materials and tests to keep them ahead in their classes or exams.",
  tags: ["Next.js", "TypeScript", "Tailwind CSS", "ShadCN UI", "Resend", "Supabase"],
  image: "/projects/greatness-learning-app.png",
  liveUrl: "https://greatness-learning-app.vercel.app",
  githubUrl: "",
  features: [
    "Learning materials organized by age group and class level",
    "Tests to help students track progress and stay exam-ready",
    "Built with a fullstack Next.js and Supabase backend",
  ],
},
];

export const services = [
  {
    title: "Web App Development",
    description: "Full-stack web applications built with modern frameworks, from database to deployment.",
    price: "Starting at $X,XXX",
  },
  {
    title: "Frontend Development",
    description: "Fast, responsive, accessible interfaces built with React/Next.js and Tailwind.",
    price: "Starting at $X,XXX",
  },
  {
    title: "API & Backend Development",
    description: "REST/GraphQL APIs, database design, auth, and third-party integrations.",
    price: "Starting at $X,XXX",
  },
];

export const testimonials = [
  {
    name: "Client Name",
    role: "Founder, Company",
    quote: "Placeholder testimonial text — replace with a real client quote once you have one.",
  },
];

export const techStack = [
  { name: "Next.js", category: "Framework" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "React", category: "Library" },
  { name: "Node.js", category: "Runtime" },
  { name: "ShadCN UI", category: "UI Component Library" },
  { name: "JavaScript", category: "Language" },
  { name: "Kotlin", category: "Language" },
  { name: "Vite.js", category: "Build Tool" },
  { name: "Material UI", category: "UI Component Library" },
  { name: "PostgreSQL", category: "Database" },
];

export const tools = [
  {
    name: "VS Code",
    logo: "/tools/vscode.png",
    description: "My primary code editor for daily development.",
  },
  {
    name: "Git Bash",
    logo: "/tools/gitbash.png",
    description: "Command-line terminal for running Git and dev commands.",
  },
  {
    name: "GitHub",
    logo: "/tools/github.png",
    description: "Hosting repositories and managing version control.",
  },
  {
    name: "Vercel",
    logo: "/tools/vercel.png",
    description: "Deploying and hosting projects with zero-config CI/CD.",
  },
  {
    name: "Resend",
    logo: "/tools/resend.jpg",
    description: "Sending transactional emails from contact forms and apps.",
  },
  {
    name: "Supabase",
    logo: "/tools/supabase.jpg",
    description: "Database, auth, and backend infrastructure for projects.",
  },
  {
    name: "Cloudinary",
    logo: "/tools/cloudinary.jpg",
    description: "Storing, optimizing, and delivering images and media.",
  },
  {
    name: "WhoGoHost",
    logo: "/tools/whogohost.png",
    description: "Web hosting for projects that need a dedicated server.",
  },
  {
    name: "NameCheap",
    logo: "/tools/namecheap.jpg",
    description: "Registering and managing domain names.",
  },
  {
  name: "Postman",
  logo: "/tools/postman.png",
  description: "Testing and debugging APIs during development.",
  },
];

export const certificates = [
  {
    title: "Backend Development Training - Cohort II",
    issuer: "Skillup Imo (Imo State Government)",
    year: "2025",
    image: "/certificates/skillup-imo-backend.jpg",
    link: "https://www.imodigitalcity.com/skillup",
  },
];
export interface ProjectItem {
  id: string;
  title: string;
  badge?: string;
  description: string;
  longDescription: string;
  highlights: string[];
  tags: string[];
  icon: "shield" | "crochet" | "laptop";
  githubUrl: string;
}

export interface SkillItem {
  name: string;
  iconKey:
    | "python"
    | "pytorch"
    | "tensorflow"
    | "cpp"
    | "opencv"
    | "numpy"
    | "pandas"
    | "sql";
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  description: string;
  current?: boolean;
}

export const PROFILE = {
  initials: "SAK",
  name: "Syed Areeb Kareem",
  badge: "BSIT 7A • Bahria University • 3.55 CGPA",
  roleSubtitle: "AI & Full-Stack Software Developer",
  heroBio:
    "I'm a BSIT 7th-semester student at Bahria University (3.55 CGPA), currently working on my Final Year Project in DeepFake Detection and building meaningful AI and web solutions.",
  github: "https://github.com/syedareebkareem",
  linkedin: "https://www.linkedin.com/in/syed-areeb-kareem-581053456/",
  email: "syedareebkareem@gmail.com",
  mailtoUrl:
    "mailto:syedareebkareem@gmail.com?subject=Connecting%20from%20your%20Portfolio",
  whatsappNumber: "03215725113",
  whatsappUrl:
    "https://wa.me/923215725113?text=Hi%20Syed%20Areeb%20Kareem%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!",
  education: {
    degree: "B.S. in Information Technology (BSIT 7A)",
    school: "Bahria University • 7th Semester",
    cgpa: "CGPA: 3.55",
    prior: [
      { level: "A-Levels", school: "Roots Ivy" },
      { level: "O-Levels", school: "Beaconhouse" },
    ],
    bio: "Passionate about deepfake detection, computer vision, and building clean, user-centered web applications.",
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "deepfake-detection-fyp",
    title: "DeepFake Detection",
    badge: "Final Year Project",
    description:
      "AI-powered deepfake video detection & forensic analysis system for my Final Year Project.",
    longDescription:
      "Final Year Project at Bahria University focused on detecting manipulated videos using spatial-temporal deep learning and forensic visual analysis.",
    highlights: [
      "Frame-level facial artifact extraction and forensic analysis with PyTorch & OpenCV",
      "Temporal consistency modeling designed for cross-dataset generalization",
      "Automated confidence scoring pipeline built for real-world media verification",
    ],
    tags: ["Python", "PyTorch", "Computer Vision"],
    icon: "shield",
    githubUrl: "https://github.com/syedareebkareem/deep-trace",
  },
  {
    id: "girah-crochet",
    title: "Girah",
    badge: "Web Project",
    description:
      "A handcrafted crochet brand and e-commerce website featuring clean product browsing and warm UI.",
    longDescription:
      "Girah is a modern crochet storefront designed to showcase handmade artisan pieces with intuitive category filtering, product details, and smooth responsive shopping flows.",
    highlights: [
      "Warm, craft-focused product showcase and responsive storefront layout",
      "Interactive product browsing with clean cards and smooth UI transitions",
      "Built with modular React components and Tailwind CSS styling",
    ],
    tags: ["Next.js", "Tailwind CSS", "React"],
    icon: "crochet",
    githubUrl: "https://github.com/syedareebkareem",
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    description:
      "A modern, animated personal portfolio built with Next.js, Tailwind CSS, and smooth motion.",
    longDescription:
      "A responsive single-page developer portfolio engineered with Next.js static export, Tailwind CSS, and IntersectionObserver scroll-reveal choreography.",
    highlights: [
      "Clean hero composition with layered radial backdrops and subtle motion",
      "Scroll-triggered reveals across projects, skills, education, and experience",
      "Static export deployed seamlessly via GitHub Pages",
    ],
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    icon: "laptop",
    githubUrl: "https://github.com/syedareebkareem/portfolio",
  },
];

export const SKILLS: SkillItem[] = [
  { name: "Python", iconKey: "python" },
  { name: "PyTorch", iconKey: "pytorch" },
  { name: "TensorFlow", iconKey: "tensorflow" },
  { name: "C++", iconKey: "cpp" },
  { name: "OpenCV", iconKey: "opencv" },
  { name: "NumPy", iconKey: "numpy" },
  { name: "Pandas", iconKey: "pandas" },
  { name: "SQL", iconKey: "sql" },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Final Year Project — DeepFake Detection",
    organization: "Bahria University (BSIT 7A)",
    period: "7th Semester • Ongoing",
    description:
      "Researching and building an AI-powered deepfake video detection and forensic analysis system.",
    current: true,
  },
  {
    role: "Intern",
    organization: "WWF",
    period: "Internship",
    description:
      "Contributed to technology, data organization, and sustainability initiatives during my internship at WWF.",
  },
];

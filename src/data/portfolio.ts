export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  highlights: string[];
  tags: string[];
  icon: "shield" | "laptop" | "chart";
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
}

export const PROFILE = {
  initials: "AL",
  name: "Alex Lee",
  badge: "Computer Science Student",
  roleSubtitle: "Aspiring Software Engineer",
  heroBio:
    "I'm a CS student who loves building meaningful software, exploring new technologies, and turning ideas into real-world solutions.",
  email: "alex.lee@ucsd.edu",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  education: {
    degree: "B.Sc. in Computer Science",
    school: "University of California, San Diego",
    period: "Sep 2022 – Jun 2026 (Expected)",
    bio: "I'm passionate about AI, computer vision, and building innovative solutions.",
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "deepfake-detector",
    title: "DeepFake Detector",
    description:
      "A tool to detect deepfake videos using advanced deep learning techniques.",
    longDescription:
      "An end-to-end forensic video analysis pipeline combining spatial frame-level artifact extraction with temporal consistency modeling to flag manipulated media with high confidence.",
    highlights: [
      "Frame-by-frame face alignment and artifact heatmaps using OpenCV & PyTorch",
      "Temporal transformer aggregation across video sequences for robust generalization",
      "Clean inference pipeline reporting calibrated authenticity scores",
    ],
    tags: ["Python", "PyTorch", "Computer Vision"],
    icon: "shield",
    githubUrl: "https://github.com",
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    description:
      "A modern and minimal portfolio website built with clean UI and smooth UX.",
    longDescription:
      "A responsive personal portfolio engineered with Next.js static export, Tailwind CSS utility design tokens, and subtle interactive components focused on readability and visual clarity.",
    highlights: [
      "Designed with crisp typography, layered navy accents, and soft radial backdrops",
      "Responsive 3-column project showcase, skill matrix, and experience timeline",
      "Static export optimized for zero-latency global edge delivery",
    ],
    tags: ["Next.js", "Tailwind CSS", "React"],
    icon: "laptop",
    githubUrl: "https://github.com",
  },
  {
    id: "studysync",
    title: "StudySync",
    description:
      "An intelligent study platform with personalized learning tools.",
    longDescription:
      "A smart study assistant that analyzes quiz performance and pacing patterns to schedule spaced-repetition sessions and generate tailored review summaries.",
    highlights: [
      "Adaptive spaced-repetition engine backed by ML retention modeling",
      "Interactive progress analytics tracking mastery across course topics",
      "Automated study deck generation from lecture notes and syllabus milestones",
    ],
    tags: ["Python", "Machine Learning", "Data Science"],
    icon: "chart",
    githubUrl: "https://github.com",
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
    role: "Software Engineering Intern",
    organization: "TechCorp",
    period: "Jun 2024 – Sep 2024",
    description:
      "Built features and improved workflow using React and Node.js.",
  },
  {
    role: "Undergraduate Research Assistant",
    organization: "UC San Diego",
    period: "Jan 2024 – Jun 2024",
    description:
      "Worked on environmental data analysis and machine learning models.",
  },
];

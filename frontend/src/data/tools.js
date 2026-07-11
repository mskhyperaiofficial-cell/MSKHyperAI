import {
  Stethoscope,
  GraduationCap,
  FileText,
  Sparkles,
  Zap,
  Gift,
  Smartphone,
  Rocket,
} from "lucide-react";

export const TOOLS = [
  {
    id: "ai-doctor-study",
    name: "AI Doctor Study",
    status: "Live Now",
    icon: Stethoscope,
    glow: "0,240,255",
    accent: "#00F0FF",
    description:
      "The ultimate AI-powered medical study platform. Flashcards, spaced repetition, lecture summariser, exam prep, clinical simulations and more.",
    url: "https://aidoctor.study/",
  },
  {
    id: "studevo-ai",
    name: "Studevo AI",
    status: "Live Now",
    icon: GraduationCap,
    glow: "138,43,226",
    accent: "#8A2BE2",
    description:
      "AI-powered general study assistant. Generate notes, summaries, flashcards and quizzes from any subject instantly.",
    url: "https://studevo.netlify.app/",
  },
  {
    id: "ai-cv-craft",
    name: "AI CV Craft",
    status: "Live Now",
    icon: FileText,
    glow: "255,0,127",
    accent: "#FF007F",
    description:
      "AI-powered CV and resume builder. Create professional, ATS-friendly CVs and cover letters in minutes.",
    url: "https://aicvcraft.ai/",
  },
];

export const FEATURES = [
  { icon: Sparkles, label: "AI-Powered" },
  { icon: Gift, label: "Free to Use" },
  { icon: Smartphone, label: "Mobile First" },
  { icon: Zap, label: "Instant Results" },
];

export const ROCKET = Rocket;

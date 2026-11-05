import { 
  SiReact, SiNodedotjs, SiExpress, SiMongodb, 
  SiTailwindcss, SiJavascript, SiTypescript,
  SiNextdotjs, SiNestjs, SiPostgresql, SiMysql,
  SiRedis, SiFlutter, SiDart,
  SiGithub, SiVercel, SiRender 
} from 'react-icons/si';
import { Smartphone } from 'lucide-react';
import CloudinaryIcon from '../components/ui/icons/CloudinaryIcon';

export const techStack = [
  { name: "React", icon: SiReact, color: "#61DAFB", description: "Frontend Library" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000", description: "React Framework" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", description: "Typed JavaScript" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", description: "Programming Language" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", description: "CSS Framework" },
  { name: "React Native", icon: SiReact, color: "#61DAFB", description: "Mobile Framework" },
  { name: "Flutter", icon: SiFlutter, color: "#02569B", description: "Mobile Framework" },
  { name: "Dart", icon: SiDart, color: "#0175C2", description: "Mobile Language" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933", description: "Runtime" },
  { name: "Express", icon: SiExpress, color: "#000000", description: "Backend Framework" },
  { name: "NestJS", icon: SiNestjs, color: "#E0234E", description: "Backend Framework" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248", description: "NoSQL Database" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", description: "SQL Database" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1", description: "SQL Database" },
  { name: "Redis", icon: SiRedis, color: "#DC382D", description: "Caching" },
  { name: "Cloudinary", icon: CloudinaryIcon, color: "#3448C5", description: "Media Management" },
  { name: "GitHub", icon: SiGithub, color: "#181717", description: "Version Control" },
  { name: "Vercel", icon: SiVercel, color: "#000000", description: "Deployment" },
  { name: "Render", icon: SiRender, color: "#46E3B7", description: "Cloud Hosting" }
];
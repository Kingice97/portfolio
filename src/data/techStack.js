import { 
  SiReact, SiNodedotjs, SiExpress, SiMongodb, 
  SiTailwindcss, SiJavascript,
  SiGithub, SiVercel, SiRender 
} from 'react-icons/si';
import CloudinaryIcon from '../components/ui/icons/CloudinaryIcon';

export const techStack = [
  {
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
    description: "Frontend Framework"
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "#339933",
    description: "Runtime Environment"
  },
  {
    name: "Express",
    icon: SiExpress,
    color: "#000000",
    description: "Backend Framework"
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "#47A248",
    description: "Database"
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
    description: "CSS Framework"
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
    description: "Programming Language"
  },
  {
    name: "Cloudinary",
    icon: CloudinaryIcon,  // Custom SVG icon
    color: "#3448C5",
    description: "Media Management"
  },
  {
    name: "GitHub",
    icon: SiGithub,
    color: "#181717",
    description: "Version Control"
  },
  {
    name: "Vercel",
    icon: SiVercel,
    color: "#000000",
    description: "Deployment"
  },
  {
    name: "Render",
    icon: SiRender,
    color: "#46E3B7",
    description: "Cloud Hosting"
  }
];
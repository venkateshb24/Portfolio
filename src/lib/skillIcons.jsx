import {
  Box,
  Braces,
  Database,
  GitBranch,
  Network,
  Shield,
} from 'lucide-react'
import { FaJava } from 'react-icons/fa6'
import { TbBrandVscode } from 'react-icons/tb'
import {
  SiC,
  SiCanva,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostman,
  SiReact,
} from 'react-icons/si'

const brand = (Icon, color) => ({ Icon, color })

const concept = (Icon) => ({ Icon, color: '#a1a1aa' })

export const skillIconMap = {
  C: brand(SiC, '#A8B9CC'),
  'C++': brand(SiCplusplus, '#00599C'),
  Java: brand(FaJava, '#ED8B00'),
  'Data Structures': concept(GitBranch),
  OOP: concept(Box),
  DBMS: concept(Database),
  'REST APIs': concept(Network),
  'JWT Authentication': concept(Shield),
  HTML: brand(SiHtml5, '#E34F26'),
  CSS: brand(SiCss, '#1572B6'),
  JavaScript: brand(SiJavascript, '#F7DF1E'),
  'React.js': brand(SiReact, '#61DAFB'),
  'Node.js': brand(SiNodedotjs, '#339933'),
  'Express.js': brand(SiExpress, '#FFFFFF'),
  MySQL: brand(SiMysql, '#4479A1'),
  MongoDB: brand(SiMongodb, '#47A248'),
  Git: brand(SiGit, '#F05032'),
  GitHub: brand(SiGithub, '#FFFFFF'),
  Postman: brand(SiPostman, '#FF6C37'),
  'VS Code': brand(TbBrandVscode, '#007ACC'),
  Canva: brand(SiCanva, '#00C4CC'),
}

export function getSkillIcon(name) {
  return skillIconMap[name] ?? concept(Braces)
}

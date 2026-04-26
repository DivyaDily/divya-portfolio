import {
  FaCss3Alt,
  FaFigma,
  FaGitAlt,
  FaHtml5,
  FaJava,
  FaJsSquare,
  FaPython,
} from 'react-icons/fa'
import { SiCanva, SiMongodb, SiMysql } from 'react-icons/si'

export const profile = {
  name: 'Divya P',
  role: 'Software Engineer',
  tagline: 'Building intelligent and impactful digital experiences.',
  phone: '+91 9443674966',
  location: 'Shevapet, Salem',
  email: 'divyadily2903@gmail.com',
  linkedin: 'https://www.linkedin.com/in/divya-p-314282272',
  github: 'https://github.com/DivyaDily',
}

export const education = [
  {
    title: 'B.Tech Information Technology',
    school: 'K S Rangasamy College of Technology, Tiruchengode',
    period: 'Nov 2022 - Apr 2026',
    score: 'CGPA: 8.51 (up to 7th sem)',
  },
  {
    title: 'HSC - 2022',
    school: "Jayarani Girl's Higher Secondary School, Nethimedu",
    period: 'Jun 2021 - Mar 2022',
    score: 'Percentage: 82.6',
  },
  {
    title: 'SSLC - 2020',
    school: "Jayarani Girl's Higher Secondary School, Nethimedu",
    period: 'Jun 2019 - Mar 2020',
    score: 'Percentage: 70',
  },
]

export const skills = [
  { name: 'Python', icon: FaPython, level: 90 },
  { name: 'Java (Core)', icon: FaJava, level: 82 },
  { name: 'JavaScript', icon: FaJsSquare, level: 84 },
  { name: 'HTML5', icon: FaHtml5, level: 90 },
  { name: 'CSS3', icon: FaCss3Alt, level: 86 },
  { name: 'SQL', icon: SiMysql, level: 80 },
  { name: 'MongoDB', icon: SiMongodb, level: 78 },
  { name: 'Figma', icon: FaFigma, level: 81 },
  { name: 'Canva', icon: SiCanva, level: 80 },
  { name: 'GitHub', icon: FaGitAlt, level: 83 },
]

export const experience = [
  {
    title: 'Technical Trainer',
    company: 'Livewire Salem, Tamil Nadu',
    period: 'Starting Jan 2026',
    points: [
      'Selected after clearing a technical coding test and a teaching presentation.',
      'Demonstrated technical communication and subject delivery skills in HR rounds.',
    ],
  },
  {
    title: 'Web Development Intern',
    company: 'TechVedhu Salem, Tamil Nadu',
    period: 'Sep 2025 - Oct 2026',
    points: [
      'Developed "MatchMind", an AI-driven recruitment web portal.',
      'Implemented with Python, React, Node.js, and MongoDB.',
    ],
  },
  {
    title: 'Pragti Intern',
    company: 'Infosys Offline (In-Person)',
    period: 'Mar 2025',
    points: [
      'Completed a 5-day immersive internship focused on global IT practices.',
      'Learned corporate workflow standards and project collaboration fundamentals.',
    ],
  },
]

export const projects = [
  {
    title: 'FitPulse Tracker',
    description:
      'Interactive fitness tracking platform to monitor health metrics and progress insights.',
    stack: ['Python', 'Streamlit'],
    github: 'https://github.com/DivyaDily',
  },
  {
    title: 'Travellers World',
    description:
      'End-to-end trip booking platform for destination discovery and payment processing.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    github: 'https://github.com/DivyaDily',
  },
  {
    title: 'MatchMind',
    description:
      'AI-powered recruitment portal for matching candidates and opportunities efficiently.',
    stack: ['Python', 'React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/DivyaDily',
  },
]

export const achievements = [
  {
    title: 'Women Empowerment Hackathon - 1st Prize',
    date: 'Mar 2024',
  },
]

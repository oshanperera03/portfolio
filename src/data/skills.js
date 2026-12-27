import { FaCode, FaServer, FaDatabase, FaMicrochip, FaJava, FaShieldAlt } from 'react-icons/fa';
import {
    SiBootstrap,
    SiCss3,
    SiArduino,
    SiCplusplus,
    SiDjango,
    SiFirebase,
    SiHtml5,
    SiJavascript,
    SiLaravel,
    SiMysql,
    SiPhp,
    SiPostgresql,
    SiPython,
    SiReact,
    SiSupabase,
    SiTailwindcss,
    SiTypescript,
} from 'react-icons/si';

export const skillCategories = [
    {
        id: 'frontend',
        title: 'Frontend Engineering',
        eyebrow: '01 / Interface',
        summary: 'Responsive, accessible, component-driven interfaces built with modern JavaScript frameworks and utility-first styling.',
        icon: FaCode,
        skills: [
            { name: 'React.js', icon: SiReact, color: '#0284C7', level: 'Core', dots: 3 },
            { name: 'JavaScript', icon: SiJavascript, color: '#CA8A04', level: 'Core', dots: 3 },
            { name: 'TypeScript', icon: SiTypescript, color: '#2563EB', level: 'Proficient', dots: 2 },
            { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#0891B2', level: 'Core', dots: 3 },
            { name: 'HTML5', icon: SiHtml5, color: '#EA580C', level: 'Core', dots: 3 },
            { name: 'CSS3', icon: SiCss3, color: '#2563EB', level: 'Core', dots: 3 },
            { name: 'Bootstrap', icon: SiBootstrap, color: '#6D28D9', level: 'Proficient', dots: 2 },
        ],
    },
    {
        id: 'backend',
        title: 'Backend & APIs',
        eyebrow: '02 / Systems',
        summary: 'Structured server-side applications, authentication flows, and RESTful APIs designed for clarity and maintainability.',
        icon: FaServer,
        skills: [
            { name: 'Laravel', icon: SiLaravel, color: '#DC2626', level: 'Core', dots: 3 },
            { name: 'PHP', icon: SiPhp, color: '#4F46E5', level: 'Core', dots: 3 },
            { name: 'Python', icon: SiPython, color: '#1D4ED8', level: 'Proficient', dots: 2 },
            { name: 'Django', icon: SiDjango, color: '#0F5132', level: 'Proficient', dots: 2 },
            { name: 'Java', icon: FaJava, color: '#C2410C', level: 'Proficient', dots: 2 },
            { name: 'REST APIs', icon: FaShieldAlt, color: '#0F172A', level: 'Proficient', dots: 2 },
        ],
    },
    {
        id: 'database',
        title: 'Database & Cloud',
        eyebrow: '03 / Data',
        summary: 'Relational schema design, real-time cloud document storage, row-level security, and role-based authentication services.',
        icon: FaDatabase,
        skills: [
            { name: 'Supabase', icon: SiSupabase, color: '#15803D', level: 'Core', dots: 3 },
            { name: 'MySQL', icon: SiMysql, color: '#0369A1', level: 'Core', dots: 3 },
            { name: 'PostgreSQL', icon: SiPostgresql, color: '#1D4ED8', level: 'Proficient', dots: 2 },
            { name: 'Firebase Firestore', icon: SiFirebase, color: '#D97706', level: 'Proficient', dots: 2 },
            { name: 'Firebase Auth', icon: SiFirebase, color: '#EA580C', level: 'Proficient', dots: 2 },
        ],
    },
    {
        id: 'iot',
        title: 'IoT & Embedded Systems',
        eyebrow: '04 / Hardware',
        summary: 'Hardware-to-web integration connecting microcontrollers, RFID readers, and sensors with live web dashboards.',
        icon: FaMicrochip,
        skills: [
            { name: 'C++', icon: SiCplusplus, color: '#1D4ED8', level: 'Proficient', dots: 2 },
            { name: 'Arduino', icon: SiArduino, color: '#0F766E', level: 'Proficient', dots: 2 },
            { name: 'ESP32', icon: FaMicrochip, color: '#334155', level: 'Proficient', dots: 2 },
            { name: 'RFID RC522', icon: FaMicrochip, color: '#0369A1', level: 'Working', dots: 2 },
            { name: 'FSR Sensors', icon: FaMicrochip, color: '#475569', level: 'Working', dots: 2 },
            { name: 'I2C LCD', icon: FaMicrochip, color: '#64748B', level: 'Working', dots: 2 },
        ],
    },
];

export const marqueeSkillsRowOne = [
    { name: 'React.js', icon: SiReact, color: '#0284C7' },
    { name: 'Supabase', icon: SiSupabase, color: '#15803D' },
    { name: 'TypeScript', icon: SiTypescript, color: '#2563EB' },
    { name: 'JavaScript', icon: SiJavascript, color: '#CA8A04' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#0891B2' },
    { name: 'HTML5', icon: SiHtml5, color: '#EA580C' },
    { name: 'CSS3', icon: SiCss3, color: '#2563EB' },
    { name: 'Bootstrap', icon: SiBootstrap, color: '#6D28D9' },
    { name: 'Firebase', icon: SiFirebase, color: '#D97706' },
];

export const marqueeSkillsRowTwo = [
    { name: 'Laravel', icon: SiLaravel, color: '#DC2626' },
    { name: 'PHP', icon: SiPhp, color: '#4F46E5' },
    { name: 'Python', icon: SiPython, color: '#1D4ED8' },
    { name: 'Django', icon: SiDjango, color: '#0F5132' },
    { name: 'Java', icon: FaJava, color: '#C2410C' },
    { name: 'MySQL', icon: SiMysql, color: '#0369A1' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#1D4ED8' },
    { name: 'C++', icon: SiCplusplus, color: '#1D4ED8' },
    { name: 'Arduino', icon: SiArduino, color: '#0F766E' },
];

export const totalUniqueSkills = 18;

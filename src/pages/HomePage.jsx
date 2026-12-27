import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import {
    HiArrowRight,
    HiArrowDown,
    HiOutlineLocationMarker,
    HiOutlineAcademicCap,
    HiOutlineShieldCheck,
    HiOutlineCode,
    HiCheckCircle,
    HiOutlineMail,
} from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import Section from '../components/Section';
import ProjectCard from '../components/ProjectCard';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import Footer from '../components/Footer';
import { SplitScrollHeading, SlideText, ScrollKineticBand } from '../components/ScrollText';
import {
    ScrollProgressBar,
    ChapterNavRail,
    StoryTimeline,
    StoryProjectRow,
    AnimatedStatCounter,
} from '../components/StoryChrome';

import { projects } from '../data/projects';
import {
    skillCategories,
    marqueeSkillsRowOne,
    marqueeSkillsRowTwo,
    totalUniqueSkills,
} from '../data/skills';
import profileImage from '../assets/profile.jpeg';

const STORY_CHAPTERS = [
    { id: 'home', num: '00', label: 'Prologue' },
    { id: 'about', num: '01', label: 'Origin' },
    { id: 'skills', num: '02', label: 'Toolkit' },
    { id: 'projects', num: '03', label: 'Craft' },
    { id: 'contact', num: '04', label: 'Next' },
];

const FILTER_TABS = [
    { id: 'all', label: 'All Disciplines' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'database', label: 'Database & Cloud' },
    { id: 'iot', label: 'IoT & Embedded' },
];

const ORIGIN_MILESTONES = [
    {
        step: 'Chapter 1.1',
        icon: HiOutlineAcademicCap,
        title: 'The Foundation at SLIIT',
        subtitle: 'BSc (Hons) in Information Technology',
        detail: 'First-year IT undergraduate building strong fundamentals across software engineering, databases, networking, and structured problem-solving.',
    },
    {
        step: 'Chapter 1.2',
        icon: HiOutlineCode,
        title: 'From Concepts to Real Products',
        subtitle: 'React · Supabase · Firebase · Laravel · ESP32',
        detail: 'Turning real student and business problems into full-stack applications—like Boardmate for campus housing and Smart Library System with live RFID hardware.',
    },
    {
        step: 'Chapter 1.3',
        icon: HiOutlineShieldCheck,
        title: 'The Road Toward Cybersecurity',
        subtitle: 'Secure-by-Design Mindset',
        detail: 'Preparing for a cybersecurity career by practicing authentication, role-based access control, row-level security, and resilient system architecture.',
    },
];

export default function HomePage() {
    const [result, setResult] = useState({ message: '', type: '' });
    const [submitting, setSubmitting] = useState(false);
    const [activeSkillTab, setActiveSkillTab] = useState('all');
    const location = useLocation();

    // Scroll-linked parallax & left/right choreography for the Prologue hero
    const heroRef = useRef(null);
    const { scrollYProgress: heroProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });
    const heroLeftX = useSpring(useTransform(heroProgress, [0, 1], [0, -80]), {
        stiffness: 120,
        damping: 26,
    });
    const heroRightX = useSpring(useTransform(heroProgress, [0, 1], [0, 80]), {
        stiffness: 120,
        damping: 26,
    });
    const heroPortraitY = useSpring(useTransform(heroProgress, [0, 1], [0, -45]), {
        stiffness: 100,
        damping: 26,
    });
    const heroPortraitScale = useSpring(useTransform(heroProgress, [0, 1], [1, 0.94]), {
        stiffness: 100,
        damping: 26,
    });

    const getExperience = () => {
        const startDate = new Date('2025-03-01');
        const currentDate = new Date();
        const totalMonths =
            (currentDate.getFullYear() - startDate.getFullYear()) * 12 +
            (currentDate.getMonth() - startDate.getMonth());

        if (totalMonths < 12) {
            return { value: Math.max(totalMonths, 1), suffix: '+', label: 'Months Building' };
        }
        const years = Math.floor(totalMonths / 12);
        return { value: years, suffix: '+', label: `Year${years > 1 ? 's' : ''} Building` };
    };

    const experience = getExperience();

    const filteredCategories =
        activeSkillTab === 'all'
            ? skillCategories
            : skillCategories.filter((cat) => cat.id === activeSkillTab);

    const storyProjects = projects.slice(0, 3);
    const moreProjects = projects.slice(3);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    useEffect(() => {
        if (location.hash) {
            const id = location.hash.replace('#', '');
            setTimeout(() => scrollToSection(id), 100);
        }
    }, [location]);

    const onSubmit = async (event) => {
        event.preventDefault();
        setSubmitting(true);
        setResult({ message: 'Sending your message...', type: 'pending' });
        const formData = new FormData(event.target);
        formData.append('access_key', '8a96b123-f490-469d-9196-bf72bc72abe1');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
            });
            const data = await response.json();
            if (data.success) {
                setResult({
                    message: 'Message sent successfully. I will get back to you soon.',
                    type: 'success',
                });
                event.target.reset();
            } else {
                setResult({
                    message: data.message || 'Unable to send message. Please try again.',
                    type: 'error',
                });
            }
        } catch {
            setResult({
                message: 'Network error. Please try again in a moment.',
                type: 'error',
            });
        } finally {
            setSubmitting(false);
        }

        setTimeout(() => setResult({ message: '', type: '' }), 6000);
    };

    return (
        <>
            <SEO description="Portfolio of Oshan Perera — Full-Stack Developer and IT undergraduate at SLIIT building reliable web applications, IoT systems, and secure digital solutions." />

            {/* Live Reading Progress & Chapter Navigation */}
            <ScrollProgressBar />
            <ChapterNavRail chapters={STORY_CHAPTERS} />

            {/* ── PROLOGUE / HERO ──────────────────────────────────────── */}
            <section
                id="home"
                ref={heroRef}
                className="relative w-full min-h-screen pt-28 pb-16 sm:pt-32 sm:pb-20 flex items-center bg-[#FAFBFD] dark:bg-[#0B1120] overflow-x-clip"
            >
                <div className="absolute inset-0 bg-architectural-grid opacity-70 pointer-events-none" aria-hidden="true" />
                <div
                    className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-[#FAFBFD] dark:to-[#0B1120]"
                    aria-hidden="true"
                />

                <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                        {/* Left Column — Story Prologue */}
                        <div className="lg:col-span-7 text-center lg:text-left">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                className="inline-flex items-center gap-2.5 mb-5"
                            >
                                <span className="h-px w-8 bg-blue-700 dark:bg-blue-400" aria-hidden="true" />
                                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
                                    Chapter 00 · The Prologue
                                </span>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                                className="text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-extrabold tracking-[-0.035em] leading-[1.06] text-slate-900 dark:text-white"
                            >
                                <motion.span style={{ x: heroLeftX, willChange: 'transform' }} className="block">
                                    Oshan Perera
                                </motion.span>
                                <motion.span
                                    style={{ x: heroRightX, willChange: 'transform' }}
                                    className="block mt-2.5 text-2xl sm:text-3xl md:text-4xl xl:text-[2.5rem] font-bold tracking-[-0.025em] text-slate-500 dark:text-slate-400"
                                >
                                    Turning ideas into{' '}
                                    <span className="text-blue-700 dark:text-blue-400">
                                        secure, real-world software.
                                    </span>
                                </motion.span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                                className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0"
                            >
                                Every project starts with a real problem. Scroll through the chapters below to see
                                how I combine full-stack web engineering, connected IoT hardware, and a growing
                                cybersecurity mindset to build software that lasts.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                                className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3.5"
                            >
                                <button
                                    type="button"
                                    onClick={() => scrollToSection('about')}
                                    className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold shadow-[0_10px_24px_rgba(15,23,42,0.18)] hover:bg-blue-700 dark:hover:bg-blue-500 dark:hover:text-white transition-all duration-200 cursor-pointer"
                                >
                                    <span>Start the Story</span>
                                    <HiArrowDown className="text-base transition-transform duration-200 group-hover:translate-y-0.5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => scrollToSection('projects')}
                                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold shadow-[0_4px_16px_rgba(15,23,42,0.06)] hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer"
                                >
                                    <span>Jump to Projects</span>
                                    <HiArrowRight className="text-base" />
                                </button>
                            </motion.div>

                            {/* Metadata & Social Bar */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.55, delay: 0.34 }}
                                className="mt-10 pt-7 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-500 dark:text-slate-400"
                            >
                                <div className="inline-flex items-center gap-1.5">
                                    <HiOutlineLocationMarker className="text-blue-700 dark:text-blue-400 text-base" />
                                    <span>Sri Lanka</span>
                                </div>
                                <div className="inline-flex items-center gap-1.5">
                                    <HiOutlineAcademicCap className="text-blue-700 dark:text-blue-400 text-base" />
                                    <span>SLIIT Undergraduate</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <a
                                        href="https://github.com/oshanperera03"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="GitHub"
                                        className="h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_2px_8px_rgba(15,23,42,0.05)] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 transition-colors"
                                    >
                                        <FaGithub size={16} />
                                    </a>
                                    <a
                                        href="https://www.linkedin.com/in/oshanperera03/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="LinkedIn"
                                        className="h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_2px_8px_rgba(15,23,42,0.05)] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-200 transition-colors"
                                    >
                                        <FaLinkedin size={16} />
                                    </a>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Column — Parallax Portrait Frame */}
                        <motion.div
                            initial={{ opacity: 0, x: 36 }}
                            animate={{ opacity: 1, x: 0 }}
                            style={{ y: heroPortraitY, scale: heroPortraitScale, willChange: 'transform' }}
                            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                            className="lg:col-span-5 flex justify-center lg:justify-end"
                        >
                            <div className="relative w-full max-w-[360px] sm:max-w-[395px]">
                                <div
                                    className="hidden sm:block absolute -inset-3 rounded-[2rem] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 shadow-[0_12px_36px_rgba(15,23,42,0.06)] -z-10"
                                    aria-hidden="true"
                                />

                                <div className="relative rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_28px_70px_rgba(15,23,42,0.14)] dark:shadow-[0_28px_70px_rgba(0,0,0,0.5)] aspect-[4/5]">
                                    <img
                                        src={profileImage}
                                        alt="Oshan Perera — Full-Stack Developer"
                                        className="w-full h-full object-cover object-top"
                                    />
                                </div>

                                <div className="absolute -bottom-5 left-4 right-4 sm:right-auto sm:left-[-26px] rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_16px_38px_rgba(15,23,42,0.12)] px-4 py-3 flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                                        <HiOutlineCode className="text-xl" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                                            {projects.length} Shipped Projects
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            Web, Full-Stack &amp; IoT Systems
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Story Scroll Indicator */}
                    <div className="mt-16 hidden sm:flex justify-center">
                        <button
                            type="button"
                            onClick={() => scrollToSection('about')}
                            aria-label="Scroll to Chapter 01"
                            className="inline-flex flex-col items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer"
                        >
                            <span>Scroll to read Chapter 01</span>
                            <motion.span
                                animate={{ y: [0, 5, 0] }}
                                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                            >
                                <HiArrowDown className="text-base" />
                            </motion.span>
                        </button>
                    </div>
                </div>
            </section>

            {/* ── KINETIC RIBBON #1 (LEFT ↔ RIGHT ON SCROLL) ───────────── */}
            <ScrollKineticBand />

            {/* ── CHAPTER 01 · THE ORIGIN ──────────────────────────────── */}
            <Section id="about" className="bg-white dark:bg-[#0B1120]">
                <div className="max-w-7xl w-full mx-auto">
                    <SplitScrollHeading
                        eyebrow="Chapter 01 · The Origin"
                        lineOne="How curiosity turned"
                        lineTwo="into real engineering."
                        className="mb-14"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
                        {/* Left Column — Story Narrative + Animated Counters */}
                        <div className="lg:col-span-5 space-y-7 lg:sticky lg:top-28">
                            <SlideText direction="left" distance={55}>
                                <p className="text-lg text-slate-800 dark:text-slate-200 leading-relaxed">
                                    I'm <strong className="font-bold text-slate-900 dark:text-white">Oshan Perera</strong>, a first-year{' '}
                                    <strong className="font-bold text-slate-900 dark:text-white">Information Technology undergraduate at SLIIT</strong> focused
                                    on building software that solves practical problems cleanly and securely.
                                </p>
                            </SlideText>
                            <SlideText direction="right" distance={55}>
                                <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                                    I learn best by shipping. Each project taught me a new layer of the stack—from
                                    relational schemas and Supabase row-level security to real-time Firestore sync
                                    and ESP32 hardware integration.
                                </p>
                            </SlideText>

                            {/* Animated Counters Card */}
                            <Reveal direction="up" delay={0.1}>
                                <div className="grid grid-cols-2 gap-4 pt-2">
                                    {[
                                        { value: projects.length, suffix: '', label: 'Projects Built' },
                                        { value: experience.value, suffix: experience.suffix, label: experience.label },
                                        { value: totalUniqueSkills, suffix: '+', label: 'Technologies' },
                                        { value: 4, suffix: '', label: 'Core Domains' },
                                    ].map((stat) => (
                                        <div
                                            key={stat.label}
                                            className="p-5 rounded-2xl bg-[#FAFBFD] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_8px_24px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_32px_rgba(15,23,42,0.10)] transition-shadow"
                                        >
                                            <p className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-slate-900 dark:text-white">
                                                <AnimatedStatCounter value={stat.value} suffix={stat.suffix} />
                                            </p>
                                            <p className="mt-1 text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                                                {stat.label}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </Reveal>
                        </div>

                        {/* Right Column — Scroll-Drawn Vertical Story Timeline */}
                        <div className="lg:col-span-7">
                            <StoryTimeline milestones={ORIGIN_MILESTONES} />
                        </div>
                    </div>
                </div>
            </Section>

            {/* ── CHAPTER 02 · THE TOOLKIT ─────────────────────────────── */}
            <Section
                id="skills"
                className="bg-[#F4F6FA] dark:bg-slate-950/60 border-y border-slate-200/80 dark:border-slate-800/80"
            >
                <div className="max-w-7xl w-full mx-auto">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
                        <SplitScrollHeading
                            eyebrow="Chapter 02 · The Toolkit"
                            lineOne="Every story needs"
                            lineTwo="the right instruments."
                            description="The languages, frameworks, cloud platforms, and embedded hardware tools I rely on to take ideas from blank editor to deployed product."
                        />

                        {/* Filter Legend */}
                        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 shrink-0 font-mono">
                            <span className="inline-flex items-center gap-1.5">
                                <span className="flex gap-0.5">
                                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                </span>
                                Core
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <span className="flex gap-0.5">
                                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                                </span>
                                Proficient
                            </span>
                        </div>
                    </div>

                    {/* Interactive Category Filter Tabs */}
                    <div
                        className="flex flex-wrap gap-2 mb-10"
                        role="tablist"
                        aria-label="Filter skills by category"
                    >
                        {FILTER_TABS.map((tab) => {
                            const isActive = activeSkillTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveSkillTab(tab.id)}
                                    className={`relative px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                                        isActive
                                            ? 'text-white dark:text-slate-900'
                                            : 'text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:border-slate-300 dark:hover:border-slate-700'
                                    }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="skill-filter-pill"
                                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                            className="absolute inset-0 rounded-xl bg-slate-900 dark:bg-white shadow-md"
                                        />
                                    )}
                                    <span className="relative z-10">{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Competency Cards Grid */}
                    <div
                        className={`grid grid-cols-1 gap-6 ${
                            filteredCategories.length === 1 ? 'max-w-3xl' : 'md:grid-cols-2'
                        }`}
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredCategories.map((category, idx) => {
                                const Icon = category.icon;
                                return (
                                    <motion.div
                                        key={category.id}
                                        layout
                                        initial={{ opacity: 0, x: idx % 2 === 0 ? -36 : 36 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.97 }}
                                        viewport={{ once: false, amount: 0.15 }}
                                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                        className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-[0_8px_30px_rgba(15,23,42,0.07)] hover:shadow-[0_20px_46px_rgba(15,23,42,0.12)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)] dark:hover:shadow-[0_20px_46px_rgba(0,0,0,0.5)] hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 flex flex-col"
                                    >
                                        <div className="flex items-start justify-between gap-4 mb-5">
                                            <div>
                                                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-400 mb-1.5">
                                                    {category.eyebrow}
                                                </p>
                                                <h3 className="text-xl font-bold tracking-[-0.015em] text-slate-900 dark:text-white">
                                                    {category.title}
                                                </h3>
                                            </div>
                                            <div className="h-11 w-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/60 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                                                <Icon className="text-lg" />
                                            </div>
                                        </div>

                                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                                            {category.summary}
                                        </p>

                                        <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                            {category.skills.map((skill) => {
                                                const SkillIcon = skill.icon;
                                                return (
                                                    <div
                                                        key={skill.name}
                                                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#FAFBFD] dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 shadow-[0_2px_8px_rgba(15,23,42,0.04)] hover:shadow-[0_6px_16px_rgba(15,23,42,0.08)] hover:border-blue-200 dark:hover:border-blue-800/70 transition-all"
                                                    >
                                                        <div className="flex items-center gap-2.5 min-w-0">
                                                            <SkillIcon
                                                                className="text-lg shrink-0"
                                                                style={{ color: skill.color }}
                                                                aria-hidden="true"
                                                            />
                                                            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                                                                {skill.name}
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center gap-1 shrink-0"
                                                            title={skill.level}
                                                            aria-label={`${skill.name} proficiency: ${skill.level}`}
                                                        >
                                                            {[1, 2, 3].map((dot) => (
                                                                <span
                                                                    key={dot}
                                                                    className={`h-1.5 w-1.5 rounded-full ${
                                                                        dot <= skill.dots
                                                                            ? 'bg-blue-600 dark:bg-blue-400'
                                                                            : 'bg-slate-200 dark:bg-slate-700'
                                                                    }`}
                                                                />
                                                            ))}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>

                    {/* Dual-Direction Technology Logo Strip */}
                    <div className="mt-14 space-y-4">
                        <div className="skills-marquee" role="region" aria-label="Frontend and cloud technologies">
                            <div className="skills-marquee-track">
                                {[0, 1].map((copy) => (
                                    <div
                                        key={`row1-${copy}`}
                                        className="skills-marquee-group"
                                        aria-hidden={copy === 1 ? 'true' : undefined}
                                    >
                                        {marqueeSkillsRowOne.map(({ name, icon, color }) => {
                                            const Icon = icon;
                                            return (
                                                <div
                                                    key={`r1-${copy}-${name}`}
                                                    className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_4px_14px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_14px_rgba(0,0,0,0.3)]"
                                                >
                                                    <Icon className="text-xl shrink-0" style={{ color }} aria-hidden="true" />
                                                    <span className="whitespace-nowrap text-sm font-semibold text-slate-700 dark:text-slate-200">
                                                        {name}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="skills-marquee" role="region" aria-label="Backend, database, and embedded technologies">
                            <div className="skills-marquee-track-reverse">
                                {[0, 1].map((copy) => (
                                    <div
                                        key={`row2-${copy}`}
                                        className="skills-marquee-group"
                                        aria-hidden={copy === 1 ? 'true' : undefined}
                                    >
                                        {marqueeSkillsRowTwo.map(({ name, icon, color }) => {
                                            const Icon = icon;
                                            return (
                                                <div
                                                    key={`r2-${copy}-${name}`}
                                                    className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_4px_14px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_14px_rgba(0,0,0,0.3)]"
                                                >
                                                    <Icon className="text-xl shrink-0" style={{ color }} aria-hidden="true" />
                                                    <span className="whitespace-nowrap text-sm font-semibold text-slate-700 dark:text-slate-200">
                                                        {name}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* ── CHAPTER 03 · THE CRAFT (STORY PROJECT SHOWCASE) ──────── */}
            <Section id="projects" className="bg-white dark:bg-[#0B1120]">
                <div className="max-w-7xl w-full mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                        <SplitScrollHeading
                            eyebrow="Chapter 03 · The Craft"
                            lineOne="Real problems solved"
                            lineTwo="through working software."
                            description="Scroll through the flagship builds—from campus housing discovery to live RFID-powered library operations."
                        />
                        <Link
                            to="/projects"
                            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAFBFD] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_4px_14px_rgba(15,23,42,0.05)] text-sm font-semibold text-slate-900 dark:text-white hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-700 dark:hover:text-blue-400 transition-colors shrink-0 self-start md:self-auto"
                        >
                            <span>Explore Full Archive ({projects.length})</span>
                            <HiArrowRight className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>

                    {/* Alternating Parallax Story Rows for Top 3 Flagship Builds */}
                    <div className="space-y-20 sm:space-y-28">
                        {storyProjects.map((project, i) => (
                            <StoryProjectRow
                                key={project.id}
                                project={project}
                                index={i}
                                reversed={i % 2 === 1}
                            />
                        ))}
                    </div>

                    {/* More Builds Row */}
                    {moreProjects.length > 0 && (
                        <div className="mt-24 pt-16 border-t border-slate-200/80 dark:border-slate-800">
                            <SlideText direction="left" distance={40} className="mb-10">
                                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                                    <div>
                                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-400 mb-2">
                                            More From the Archive
                                        </p>
                                        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white">
                                            Earlier &amp; Supporting Builds
                                        </h3>
                                    </div>
                                    <Link
                                        to="/projects"
                                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-800"
                                    >
                                        <span>View All Projects</span>
                                        <HiArrowRight className="transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </SlideText>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                                {moreProjects.map((project, i) => (
                                    <Reveal
                                        key={project.id}
                                        direction={i === 0 ? 'left' : i === 2 ? 'right' : 'up'}
                                        delay={i * 0.08}
                                        distance={40}
                                    >
                                        <ProjectCard project={project} index={storyProjects.length + i} />
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </Section>

            {/* ── KINETIC RIBBON #2 ────────────────────────────────────── */}
            <ScrollKineticBand
                topItems={['SOFTWARE ENGINEERING', 'FULL-STACK PROJECTS', 'CLEAN CODE', 'MODERN WEB APPS']}
                bottomItems={['SECURITY MINDSET', 'PROBLEM SOLVER', 'CONTINUOUS LEARNING', 'IOT INTEGRATION']}
            />

            {/* ── CHAPTER 04 · WHAT'S NEXT (CONTACT) ───────────────────── */}
            <Section id="contact" className="bg-[#FAFBFD] dark:bg-[#0B1120]">
                <div className="max-w-7xl w-full mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        {/* Left Column */}
                        <div className="lg:col-span-5 space-y-8">
                            <SplitScrollHeading
                                eyebrow="Chapter 04 · What's Next"
                                lineOne="Let's write the"
                                lineTwo="next chapter together."
                                description="Have a project idea, collaboration, or technical question? Send a message and let's start a conversation."
                            />

                            <SlideText direction="left" distance={40}>
                                <div className="space-y-4 pt-2">
                                    <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_6px_22px_rgba(15,23,42,0.06)] flex items-center gap-3.5">
                                        <div className="h-10 w-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                                            <HiOutlineMail className="text-xl" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                                                Direct Response
                                            </p>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                Usually replies within 24 hours
                                            </p>
                                        </div>
                                    </div>

                                    <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_6px_22px_rgba(15,23,42,0.06)] flex items-center gap-3.5">
                                        <div className="h-10 w-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0">
                                            <HiOutlineLocationMarker className="text-xl" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                                                Based In
                                            </p>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                Sri Lanka (Remote Friendly)
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </SlideText>

                            <Reveal direction="left" delay={0.1} distance={30}>
                                <div>
                                    <p className="text-xs font-mono uppercase tracking-[0.16em] text-slate-400 mb-3">
                                        Connect Elsewhere
                                    </p>
                                    <div className="flex flex-wrap gap-2.5">
                                        {[
                                            { label: 'GitHub', href: 'https://github.com/oshanperera03', icon: FaGithub },
                                            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/oshanperera03/', icon: FaLinkedin },
                                            { label: 'Instagram', href: 'https://www.instagram.com/oshanperera03/', icon: FaInstagram },
                                            { label: 'Facebook', href: 'https://web.facebook.com/oshanperera03', icon: FaFacebook },
                                        ].map(({ label, href, icon }) => {
                                            const Icon = icon;
                                            return (
                                                <a
                                                    key={label}
                                                    href={href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_3px_10px_rgba(15,23,42,0.04)] text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                                                >
                                                    <Icon className="text-sm" />
                                                    <span>{label}</span>
                                                </a>
                                            );
                                        })}
                                    </div>
                                </div>
                            </Reveal>
                        </div>

                        {/* Right Column: Clean Contact Form */}
                        <div className="lg:col-span-7">
                            <Reveal direction="right" distance={44}>
                                <form
                                    onSubmit={onSubmit}
                                    className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_18px_50px_rgba(15,23,42,0.09)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.45)] space-y-5"
                                >
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label
                                                htmlFor="contact-name"
                                                className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                                            >
                                                Your Name
                                            </label>
                                            <input
                                                id="contact-name"
                                                required
                                                type="text"
                                                name="name"
                                                placeholder="John Doe"
                                                className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all text-sm"
                                            />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="contact-email"
                                                className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                                            >
                                                Email Address
                                            </label>
                                            <input
                                                id="contact-email"
                                                required
                                                type="email"
                                                name="email"
                                                placeholder="you@company.com"
                                                className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all text-sm"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact-message"
                                            className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                                        >
                                            Message
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            required
                                            name="message"
                                            rows={5}
                                            placeholder="Tell me about your project, role, or inquiry..."
                                            className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all text-sm resize-y"
                                        />
                                    </div>

                                    {result.message && (
                                        <div
                                            role="status"
                                            className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium border ${
                                                result.type === 'success'
                                                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                                                    : result.type === 'error'
                                                    ? 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800'
                                                    : 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800'
                                            }`}
                                        >
                                            {result.type === 'success' && (
                                                <HiCheckCircle className="text-lg shrink-0" />
                                            )}
                                            <span>{result.message}</span>
                                        </div>
                                    )}

                                    <motion.button
                                        whileHover={{ scale: 1.01 }}
                                        whileTap={{ scale: 0.99 }}
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full py-3.5 px-6 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold hover:bg-blue-700 dark:hover:bg-blue-500 dark:hover:text-white disabled:opacity-60 transition-colors duration-200 shadow-[0_8px_20px_rgba(15,23,42,0.16)] flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                                        {!submitting && <HiArrowRight />}
                                    </motion.button>
                                </form>
                            </Reveal>
                        </div>
                    </div>
                </div>
            </Section>

            <Footer />
        </>
    );
}

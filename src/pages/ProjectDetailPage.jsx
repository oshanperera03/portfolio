import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    HiArrowLeft,
    HiArrowRight,
    HiExternalLink,
    HiChevronLeft,
    HiChevronRight,
    HiCheckCircle,
} from 'react-icons/hi';
import { FaGithub, FaMicrochip } from 'react-icons/fa';
import { projects } from '../data/projects';
import SEO from '../components/SEO';
import Footer from '../components/Footer';
import { SlideText } from '../components/ScrollText';

export default function ProjectDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const projectIndex = projects.findIndex((p) => p.id === id);
    const project = projectIndex >= 0 ? projects[projectIndex] : null;
    const prevProject = projectIndex >= 0 ? projects[(projectIndex - 1 + projects.length) % projects.length] : null;
    const nextProject = projectIndex >= 0 ? projects[(projectIndex + 1) % projects.length] : null;

    const [imageState, setImageState] = useState({ projectId: id, index: 0 });
    const activeImageIndex = imageState.projectId === id ? imageState.index : 0;

    useEffect(() => {
        window.scrollTo(0, 0);
        if (!project) {
            navigate('/projects');
        }
    }, [project, navigate]);

    if (!project) return null;

    const setActiveImageIndex = (nextIdx) => {
        setImageState({ projectId: id, index: nextIdx });
    };

    const nextImage = () => {
        setActiveImageIndex((activeImageIndex + 1) % project.images.length);
    };

    const prevImage = () => {
        setActiveImageIndex((activeImageIndex - 1 + project.images.length) % project.images.length);
    };

    return (
        <>
            <SEO
                title={project.title}
                description={project.description}
                image={project.image}
                url={`project/${project.id}`}
                type="article"
            />

            {/* ── Centered Editorial Hero Header ──────────────────────── */}
            <section className="relative pt-32 pb-14 bg-white dark:bg-[#0B1120] border-b border-slate-200/80 dark:border-slate-800 overflow-x-clip">
                <div className="absolute inset-0 bg-architectural-grid opacity-50 pointer-events-none" aria-hidden="true" />
                <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
                    {/* Breadcrumb */}
                    <nav aria-label="Breadcrumb" className="mb-8 inline-flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                        <Link to="/" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                            Home
                        </Link>
                        <span>/</span>
                        <Link to="/projects" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                            Projects
                        </Link>
                        <span>/</span>
                        <span className="text-slate-900 dark:text-white font-semibold">{project.title}</span>
                    </nav>

                    {/* Status & Index */}
                    <div className="flex flex-wrap items-center justify-center gap-2.5 mb-5">
                        <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            Case Study {String(projectIndex + 1).padStart(2, '0')}
                        </span>
                        {project.inProgress ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                                In Progress
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                Completed
                            </span>
                        )}
                    </div>

                    <motion.h1
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.035em] leading-[1.06] text-slate-900 dark:text-white"
                    >
                        {project.title}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.08 }}
                        className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto"
                    >
                        {project.description}
                    </motion.p>

                    {/* Primary Action Buttons */}
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        {project.link && (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold hover:bg-blue-700 dark:hover:bg-blue-500 dark:hover:text-white transition-colors shadow-[0_8px_22px_rgba(15,23,42,0.18)]"
                            >
                                <span>Open Live Demo</span>
                                <HiExternalLink />
                            </a>
                        )}
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-sm font-semibold shadow-[0_4px_14px_rgba(15,23,42,0.06)] hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                            <FaGithub />
                            <span>View Source Code</span>
                        </a>
                    </div>

                    {/* Metadata Strip */}
                    <div className="mt-10 pt-8 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto text-center">
                        <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">Primary Stack</p>
                            <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{project.tags[0]}</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">Status</p>
                            <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                                {project.inProgress ? 'In Development' : 'Shipped'}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">Technologies</p>
                            <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{project.technologies.length} Tools</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">Key Features</p>
                            <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{project.features.length} Highlights</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Full-Width Cinema Showcase Gallery ───────────────────── */}
            <section className="py-12 sm:py-16 bg-[#F4F6FA] dark:bg-slate-950/60 overflow-x-clip">
                <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 space-y-5">
                    {project.video && (
                        <video
                            className="w-full aspect-video rounded-3xl bg-slate-900 shadow-[0_24px_60px_rgba(15,23,42,0.14)] border border-slate-200/80 dark:border-slate-800"
                            controls
                            preload="metadata"
                            src={project.video}
                        >
                            Your browser does not support video playback.
                        </video>
                    )}

                    {project.images.length > 0 ? (
                        <>
                            <div className="relative group rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_24px_60px_rgba(15,23,42,0.12)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
                                <div className="h-9 px-5 flex items-center justify-between bg-slate-50 dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
                                    <div className="flex items-center gap-1.5">
                                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                                        <span className="ml-3 text-[11px] font-mono text-slate-400">
                                            {project.id} / preview-{String(activeImageIndex + 1).padStart(2, '0')}
                                        </span>
                                    </div>
                                    <span className="text-[11px] font-mono font-semibold text-slate-500">
                                        {activeImageIndex + 1} / {project.images.length}
                                    </span>
                                </div>

                                <div className="relative aspect-video bg-slate-100 dark:bg-slate-950 overflow-hidden">
                                    <AnimatePresence mode="wait">
                                        <motion.img
                                            key={activeImageIndex}
                                            src={project.images[activeImageIndex]}
                                            alt={`${project.title} screenshot ${activeImageIndex + 1}`}
                                            initial={{ opacity: 0, x: 24 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -24 }}
                                            transition={{ duration: 0.32 }}
                                            className="w-full h-full object-cover object-top"
                                        />
                                    </AnimatePresence>

                                    {project.images.length > 1 && (
                                        <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-6 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                            <button
                                                type="button"
                                                onClick={prevImage}
                                                aria-label="Previous screenshot"
                                                className="h-11 w-11 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white flex items-center justify-center shadow-[0_8px_20px_rgba(15,23,42,0.18)] hover:bg-white transition-colors cursor-pointer"
                                            >
                                                <HiChevronLeft size={22} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={nextImage}
                                                aria-label="Next screenshot"
                                                className="h-11 w-11 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white flex items-center justify-center shadow-[0_8px_20px_rgba(15,23,42,0.18)] hover:bg-white transition-colors cursor-pointer"
                                            >
                                                <HiChevronRight size={22} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {project.images.length > 1 && (
                                <div className="flex justify-center gap-3 overflow-x-auto py-2 scrollbar-hide">
                                    {project.images.map((img, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => setActiveImageIndex(idx)}
                                            aria-label={`View screenshot ${idx + 1}`}
                                            className={`relative shrink-0 w-24 sm:w-28 aspect-video rounded-xl overflow-hidden border-2 transition-all cursor-pointer shadow-sm ${
                                                activeImageIndex === idx
                                                    ? 'border-blue-600 shadow-[0_6px_16px_rgba(29,78,216,0.22)] opacity-100 scale-[1.03]'
                                                    : 'border-slate-200 dark:border-slate-800 opacity-65 hover:opacity-100'
                                            }`}
                                        >
                                            <img src={img} alt="" className="w-full h-full object-cover object-top" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        !project.video && (
                            <div className="relative aspect-video rounded-3xl bg-slate-900 border border-slate-800 shadow-[0_24px_60px_rgba(15,23,42,0.18)] flex flex-col items-center justify-center p-10 text-center text-white overflow-hidden">
                                <div
                                    className="absolute inset-0 opacity-20"
                                    style={{
                                        backgroundImage:
                                            'linear-gradient(to right, rgba(148,163,184,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.25) 1px, transparent 1px)',
                                        backgroundSize: '36px 36px',
                                    }}
                                    aria-hidden="true"
                                />
                                <div className="relative z-10 h-16 w-16 rounded-2xl bg-blue-600/20 border border-blue-400/30 text-blue-400 flex items-center justify-center mb-4">
                                    <FaMicrochip className="text-3xl" />
                                </div>
                                <p className="relative z-10 text-2xl font-bold">{project.title}</p>
                                <p className="relative z-10 mt-1 text-sm text-slate-400 font-mono">
                                    Hardware &amp; application screenshots coming soon
                                </p>
                            </div>
                        )
                    )}
                </div>
            </section>

            {/* ── Structured Case Study Narrative ─────────────────────── */}
            <section className="py-16 sm:py-20 bg-white dark:bg-[#0B1120] overflow-x-clip">
                <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                        {/* Main Narrative */}
                        <div className="lg:col-span-8 space-y-12">
                            <SlideText direction="left" distance={40}>
                                <div className="p-7 sm:p-9 rounded-3xl bg-[#FAFBFD] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
                                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-400 mb-2">
                                        01 / Overview
                                    </p>
                                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white mb-5">
                                        About this build
                                    </h2>
                                    <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                                        {project.fullDescription}
                                    </p>
                                </div>
                            </SlideText>

                            <div>
                                <SlideText direction="right" distance={40}>
                                    <div className="mb-6">
                                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-400 mb-2">
                                            02 / Capabilities
                                        </p>
                                        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white">
                                            Key Technical Features
                                        </h2>
                                    </div>
                                </SlideText>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {project.features.map((feature, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: false, amount: 0.2 }}
                                            transition={{ duration: 0.45, delay: index * 0.05 }}
                                            className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_6px_22px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_30px_rgba(15,23,42,0.10)] transition-shadow flex items-start gap-3.5"
                                        >
                                            <div className="h-8 w-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                                                <HiCheckCircle className="text-lg" />
                                            </div>
                                            <div>
                                                <span className="font-mono text-[11px] font-semibold text-slate-400">
                                                    FEATURE {String(index + 1).padStart(2, '0')}
                                                </span>
                                                <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                                                    {feature}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Sticky Sidebar */}
                        <div className="lg:col-span-4 space-y-6">
                            <div className="sticky top-28 space-y-6">
                                <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_8px_28px_rgba(15,23,42,0.07)]">
                                    <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-400 mb-4">
                                        Technologies Used
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1.5 bg-[#FAFBFD] dark:bg-slate-800 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700 shadow-[0_2px_6px_rgba(15,23,42,0.03)]"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_8px_28px_rgba(15,23,42,0.07)]">
                                    <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-400 mb-3">
                                        Project Tags
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="p-7 rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-[0_16px_40px_rgba(15,23,42,0.22)]">
                                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-blue-400 mb-2">
                                        Next Step
                                    </p>
                                    <h3 className="text-xl font-bold mb-3">
                                        Interested in similar work?
                                    </h3>
                                    <p className="text-sm text-slate-300 leading-relaxed mb-6">
                                        Reach out to discuss software engineering roles, collaborations, or custom web projects.
                                    </p>
                                    <Link
                                        to="/#contact"
                                        className="w-full py-3 px-4 rounded-xl bg-white text-slate-900 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors"
                                    >
                                        <span>Get in Touch</span>
                                        <HiArrowRight />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── Prev / Next Case Study Navigation ──────────── */}
                    {prevProject && nextProject && (
                        <div className="mt-16 pt-10 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <Link
                                to={`/project/${prevProject.id}`}
                                className="group p-6 rounded-2xl bg-[#FAFBFD] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_6px_22px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.11)] hover:border-blue-200 dark:hover:border-blue-800 transition-all"
                            >
                                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-slate-400 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                                    <HiArrowLeft className="transition-transform group-hover:-translate-x-1" />
                                    Previous Project
                                </span>
                                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                                    {prevProject.title}
                                </p>
                            </Link>

                            <Link
                                to={`/project/${nextProject.id}`}
                                className="group p-6 rounded-2xl bg-[#FAFBFD] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_6px_22px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.11)] hover:border-blue-200 dark:hover:border-blue-800 transition-all text-left sm:text-right"
                            >
                                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-slate-400 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                                    Next Project
                                    <HiArrowRight className="transition-transform group-hover:translate-x-1" />
                                </span>
                                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                                    {nextProject.title}
                                </p>
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </>
    );
}

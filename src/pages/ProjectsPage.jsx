import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    HiArrowLeft,
    HiArrowRight,
    HiExternalLink,
    HiOutlineViewGrid,
    HiOutlineViewList,
} from 'react-icons/hi';
import { FaGithub, FaMicrochip } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';
import SEO from '../components/SEO';
import Footer from '../components/Footer';
import { SplitScrollHeading } from '../components/ScrollText';

export default function ProjectsPage() {
    const [activeTag, setActiveTag] = useState('All');
    const [viewMode, setViewMode] = useState('grid');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const tags = useMemo(() => {
        const unique = new Set();
        projects.forEach((p) => p.tags.forEach((t) => unique.add(t)));
        return ['All', ...Array.from(unique)];
    }, []);

    const stats = useMemo(() => {
        const completed = projects.filter((p) => !p.inProgress).length;
        const inProgress = projects.filter((p) => p.inProgress).length;
        return { total: projects.length, completed, inProgress };
    }, []);

    const filteredProjects = useMemo(() => {
        if (activeTag === 'All') return projects;
        return projects.filter((p) => p.tags.includes(activeTag));
    }, [activeTag]);

    const showSpotlight = activeTag === 'All' && filteredProjects.length > 0;
    // Spotlight the first project with screenshots if available, otherwise the first project
    const spotlightProject = useMemo(() => {
        if (!showSpotlight) return null;
        return filteredProjects.find((p) => p.image) || filteredProjects[0];
    }, [showSpotlight, filteredProjects]);

    const listProjects = useMemo(() => {
        if (!spotlightProject) return filteredProjects;
        return filteredProjects.filter((p) => p.id !== spotlightProject.id);
    }, [filteredProjects, spotlightProject]);

    return (
        <>
            <SEO
                title="All Projects"
                description="Browse the complete list of projects developed by Oshan Perera, ranging from web apps to full-stack and IoT systems."
                url="projects"
            />

            {/* ── Archive Header Band ──────────────────────────────────── */}
            <section className="relative pt-32 pb-16 bg-white dark:bg-[#0B1120] border-b border-slate-200/80 dark:border-slate-800 overflow-x-clip">
                <div className="absolute inset-0 bg-architectural-grid opacity-50 pointer-events-none" aria-hidden="true" />
                <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                    <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                        <Link to="/" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors inline-flex items-center gap-1.5">
                            <HiArrowLeft />
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-slate-900 dark:text-white font-semibold">Projects</span>
                    </nav>

                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
                        <SplitScrollHeading
                            eyebrow="Project Archive"
                            lineOne="Every project,"
                            lineTwo="built end to end."
                            description="A complete catalog of my full-stack web applications, campus platforms, and ESP32 hardware integrations—with detailed breakdowns for each build."
                        />

                        {/* Archive Stats Card */}
                        <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-slate-800 rounded-2xl bg-[#FAFBFD] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_8px_28px_rgba(15,23,42,0.06)] shrink-0">
                            {[
                                { value: stats.total, label: 'Total' },
                                { value: stats.completed, label: 'Completed' },
                                { value: stats.inProgress, label: 'In Progress' },
                            ].map((item) => (
                                <div key={item.label} className="px-5 sm:px-6 py-4 text-center">
                                    <p className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-slate-900 dark:text-white">
                                        {String(item.value).padStart(2, '0')}
                                    </p>
                                    <p className="mt-0.5 text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                        {item.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Main Content Band ────────────────────────────────────── */}
            <section className="py-16 sm:py-20 bg-[#F4F6FA] dark:bg-slate-950/60 min-h-[60vh] overflow-x-clip">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
                    {/* Spotlight Featured Build */}
                    {spotlightProject && (
                        <motion.article
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                            className="group grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_18px_50px_rgba(15,23,42,0.10)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
                        >
                            {/* Left: Large Preview */}
                            <Link
                                to={`/project/${spotlightProject.id}`}
                                className="lg:col-span-7 block relative bg-slate-100 dark:bg-slate-950 border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-slate-800 overflow-hidden"
                            >
                                {spotlightProject.image ? (
                                    <div className="flex flex-col h-full">
                                        <div className="h-8 px-4 flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200/70 dark:border-slate-800">
                                            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                                            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                                            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                                            <span className="ml-2 text-[11px] font-mono text-slate-400 truncate">
                                                featured / {spotlightProject.id}
                                            </span>
                                        </div>
                                        <div className="relative flex-grow aspect-[16/10] lg:aspect-auto min-h-[280px] overflow-hidden">
                                            <img
                                                src={spotlightProject.image}
                                                alt={spotlightProject.title}
                                                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="h-full min-h-[300px] bg-slate-900 flex flex-col items-center justify-center p-10 text-center text-white">
                                        <div className="h-14 w-14 rounded-2xl bg-blue-600/20 border border-blue-400/30 text-blue-400 flex items-center justify-center mb-4">
                                            <FaMicrochip className="text-2xl" />
                                        </div>
                                        <p className="text-xl font-bold">{spotlightProject.title}</p>
                                    </div>
                                )}
                            </Link>

                            {/* Right: Editorial Details */}
                            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
                                <div>
                                    <div className="flex flex-wrap items-center gap-2.5 mb-5">
                                        <span className="px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-400 border border-blue-200/80 dark:border-blue-800/70 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                                            Featured Spotlight
                                        </span>
                                        {spotlightProject.inProgress ? (
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/70">
                                                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                                                In Progress
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70">
                                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                                Completed
                                            </span>
                                        )}
                                    </div>

                                    <Link to={`/project/${spotlightProject.id}`}>
                                        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                                            {spotlightProject.title}
                                        </h2>
                                    </Link>
                                    <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                                        {spotlightProject.description}
                                    </p>

                                    <div className="mt-6 flex flex-wrap gap-2">
                                        {spotlightProject.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
                                    <Link
                                        to={`/project/${spotlightProject.id}`}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold hover:bg-blue-700 dark:hover:bg-blue-500 dark:hover:text-white transition-colors shadow-sm"
                                    >
                                        <span>Read Case Study</span>
                                        <HiArrowRight />
                                    </Link>
                                    <a
                                        href={spotlightProject.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:border-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                    >
                                        <FaGithub />
                                        <span>Code</span>
                                    </a>
                                    {spotlightProject.link && (
                                        <a
                                            href={spotlightProject.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="h-10 w-10 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-200 transition-colors"
                                            aria-label={`${spotlightProject.title} live demo`}
                                        >
                                            <HiExternalLink size={18} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.article>
                    )}

                    {/* Filter & View Switcher Toolbar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
                        <div className="flex flex-wrap gap-2">
                            {tags.map((tag) => {
                                const isActive = activeTag === tag;
                                return (
                                    <button
                                        key={tag}
                                        type="button"
                                        onClick={() => setActiveTag(tag)}
                                        className={`relative px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-colors cursor-pointer ${
                                            isActive
                                                ? 'text-white dark:text-slate-900'
                                                : 'text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_2px_8px_rgba(15,23,42,0.04)] hover:border-slate-300 dark:hover:border-slate-700'
                                        }`}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="projects-filter-pill"
                                                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                                className="absolute inset-0 rounded-xl bg-slate-900 dark:bg-white shadow-sm"
                                            />
                                        )}
                                        <span className="relative z-10">{tag}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="inline-flex items-center p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_2px_10px_rgba(15,23,42,0.05)] self-start sm:self-auto">
                            <button
                                type="button"
                                onClick={() => setViewMode('grid')}
                                aria-label="Grid view"
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                                    viewMode === 'grid'
                                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                }`}
                            >
                                <HiOutlineViewGrid className="text-sm" />
                                <span>Grid</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setViewMode('list')}
                                aria-label="List view"
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                                    viewMode === 'list'
                                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                }`}
                            >
                                <HiOutlineViewList className="text-sm" />
                                <span>List</span>
                            </button>
                        </div>
                    </div>

                    {/* Grid OR List Projects View */}
                    {viewMode === 'grid' ? (
                        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <AnimatePresence mode="popLayout">
                                {listProjects.map((project, index) => (
                                    <motion.div
                                        key={project.id}
                                        layout
                                        initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.96 }}
                                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        <ProjectCard project={project} index={index} />
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    ) : (
                        <motion.div layout className="space-y-4">
                            <AnimatePresence mode="popLayout">
                                {filteredProjects.map((project, index) => (
                                    <motion.article
                                        key={project.id}
                                        layout
                                        initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.98 }}
                                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                        className="group grid grid-cols-1 md:grid-cols-12 gap-5 items-center p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_6px_24px_rgba(15,23,42,0.06)] hover:shadow-[0_16px_38px_rgba(15,23,42,0.11)] hover:border-slate-300 dark:hover:border-slate-700 transition-all"
                                    >
                                        {/* Thumbnail */}
                                        <Link
                                            to={`/project/${project.id}`}
                                            className="md:col-span-3 block aspect-[16/10] rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-950"
                                        >
                                            {project.image ? (
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center text-white">
                                                    <FaMicrochip className="text-xl text-blue-400 mb-1" />
                                                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                                                        IoT System
                                                    </span>
                                                </div>
                                            )}
                                        </Link>

                                        {/* Info */}
                                        <div className="md:col-span-6 space-y-2">
                                            <div className="flex flex-wrap items-center gap-2.5">
                                                <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                                                    {String(index + 1).padStart(2, '0')}
                                                </span>
                                                <Link to={`/project/${project.id}`}>
                                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                                                        {project.title}
                                                    </h3>
                                                </Link>
                                                {project.inProgress ? (
                                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                                                        In Progress
                                                    </span>
                                                ) : (
                                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                                                        Completed
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                                                {project.description}
                                            </p>
                                            <div className="flex flex-wrap gap-1.5 pt-1">
                                                {project.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="md:col-span-3 flex md:justify-end items-center gap-2">
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${project.title} GitHub`}
                                                className="h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                            >
                                                <FaGithub size={15} />
                                            </a>
                                            {project.link && (
                                                <a
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`${project.title} live demo`}
                                                    className="h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-blue-50/70 dark:hover:bg-slate-800 transition-colors"
                                                >
                                                    <HiExternalLink size={16} />
                                                </a>
                                            )}
                                            <Link
                                                to={`/project/${project.id}`}
                                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:bg-blue-700 dark:hover:bg-blue-500 dark:hover:text-white transition-colors"
                                            >
                                                <span>Details</span>
                                                <HiArrowRight />
                                            </Link>
                                        </div>
                                    </motion.article>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    )}
                </div>
            </section>

            <Footer />
        </>
    );
}

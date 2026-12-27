import React, { useEffect, useRef, useState } from 'react';
import {
    motion,
    useScroll,
    useSpring,
    useTransform,
    useInView,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiExternalLink, HiCheck } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';

/**
 * Razor-thin cobalt reading progress bar anchored beneath the fixed navbar.
 */
export function ScrollProgressBar() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 160,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <motion.div
            aria-hidden="true"
            style={{ scaleX, transformOrigin: '0% 50%' }}
            className="fixed top-20 left-0 right-0 h-[3px] bg-gradient-to-r from-slate-900 via-blue-700 to-blue-500 dark:from-blue-600 dark:via-blue-400 dark:to-cyan-400 z-40 pointer-events-none"
        />
    );
}

/**
 * Right-edge chapter navigation rail that highlights the active story chapter
 * and lets visitors jump smoothly between chapters on large screens.
 */
export function ChapterNavRail({ chapters }) {
    const [activeId, setActiveId] = useState(chapters[0]?.id || 'home');

    useEffect(() => {
        const handleScroll = () => {
            const trigger = window.scrollY + window.innerHeight * 0.38;
            let current = chapters[0]?.id || 'home';
            for (const chapter of chapters) {
                const el = document.getElementById(chapter.id);
                if (el && el.offsetTop <= trigger) {
                    current = chapter.id;
                }
            }
            setActiveId(current);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [chapters]);

    const jumpTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <aside
            aria-label="Story chapters"
            className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
        >
            {chapters.map((chapter) => {
                const isActive = activeId === chapter.id;
                return (
                    <button
                        key={chapter.id}
                        type="button"
                        onClick={() => jumpTo(chapter.id)}
                        className="group flex items-center gap-3 cursor-pointer"
                        aria-label={`Jump to ${chapter.label}`}
                        aria-current={isActive ? 'true' : undefined}
                    >
                        <span
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border transition-all duration-200 ${
                                isActive
                                    ? 'opacity-100 translate-x-0 bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-md'
                                    : 'opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 shadow-sm'
                            }`}
                        >
                            {chapter.num} · {chapter.label}
                        </span>
                        <span
                            className={`block rounded-full transition-all duration-300 ${
                                isActive
                                    ? 'h-3 w-3 bg-blue-700 dark:bg-blue-400 ring-4 ring-blue-600/20'
                                    : 'h-2 w-2 bg-slate-300 dark:bg-slate-700 group-hover:bg-blue-500'
                            }`}
                        />
                    </button>
                );
            })}
        </aside>
    );
}

/**
 * Scroll-triggered number counter that animates smoothly from 0 to target.
 */
export function AnimatedStatCounter({ value, suffix = '' }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.4 });
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        if (!isInView) return;
        const target = Number(value) || 0;
        const duration = 900;
        const startTime = performance.now();
        let rafId;

        const tick = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Smooth easeOutCubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(target * eased));
            if (progress < 1) {
                rafId = requestAnimationFrame(tick);
            }
        };

        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, [isInView, value]);

    return (
        <span ref={ref}>
            {display}
            {suffix}
        </span>
    );
}

/**
 * Scroll-drawn vertical narrative timeline where the cobalt progress spine
 * grows downward as the user scrolls, revealing milestones from left and right.
 */
export function StoryTimeline({ milestones }) {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start 75%', 'end 55%'],
    });
    const spineScaleY = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 24,
        mass: 0.3,
    });

    return (
        <div ref={containerRef} className="relative pl-8 sm:pl-10 space-y-6">
            {/* Static background spine */}
            <div
                aria-hidden="true"
                className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] rounded-full bg-slate-200 dark:bg-slate-800"
            />
            {/* Animated scroll-drawn cobalt spine */}
            <motion.div
                aria-hidden="true"
                style={{ scaleY: spineScaleY, transformOrigin: '50% 0%' }}
                className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-blue-600 via-blue-700 to-slate-900 dark:from-blue-400 dark:to-cyan-400"
            />

            {milestones.map((item, idx) => {
                const Icon = item.icon;
                const fromLeft = idx % 2 === 0;
                return (
                    <motion.div
                        key={item.step}
                        initial={{ opacity: 0, x: fromLeft ? -36 : 36 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        className="relative"
                    >
                        {/* Timeline Node */}
                        <span
                            aria-hidden="true"
                            className="absolute -left-8 sm:-left-10 top-6 h-6 w-6 rounded-full bg-white dark:bg-slate-900 border-2 border-blue-600 dark:border-blue-400 shadow-[0_0_0_4px_rgba(37,99,235,0.12)] flex items-center justify-center"
                        >
                            <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                        </span>

                        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_10px_30px_rgba(15,23,42,0.07)] hover:shadow-[0_18px_42px_rgba(15,23,42,0.12)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.35)] hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300">
                            <div className="flex items-start gap-4">
                                <div className="h-11 w-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/60 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                                    <Icon className="text-xl" />
                                </div>
                                <div>
                                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-400">
                                        {item.step} · {item.subtitle}
                                    </span>
                                    <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white tracking-[-0.015em]">
                                        {item.title}
                                    </h3>
                                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                        {item.detail}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}

/**
 * Interactive scroll-linked storytelling showcase row for featured projects.
 * Image and narrative glide gently from opposite sides with parallax depth.
 */
export function StoryProjectRow({ project, index, reversed = false }) {
    const rowRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: rowRef,
        offset: ['start end', 'end start'],
    });

    const mediaXRaw = useTransform(
        scrollYProgress,
        [0, 0.35, 0.7, 1],
        [reversed ? 56 : -56, 0, 0, reversed ? -24 : 24]
    );
    const mediaYRaw = useTransform(scrollYProgress, [0, 1], [28, -28]);
    const mediaScaleRaw = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [0.95, 1, 1, 0.98]);

    const textXRaw = useTransform(
        scrollYProgress,
        [0, 0.35, 0.7, 1],
        [reversed ? -56 : 56, 0, 0, reversed ? 20 : -20]
    );
    const fadeRaw = useTransform(scrollYProgress, [0, 0.24, 0.8, 1], [0.15, 1, 1, 0.35]);

    const mediaX = useSpring(mediaXRaw, { stiffness: 110, damping: 26, mass: 0.35 });
    const mediaY = useSpring(mediaYRaw, { stiffness: 90, damping: 26, mass: 0.35 });
    const mediaScale = useSpring(mediaScaleRaw, { stiffness: 110, damping: 26, mass: 0.35 });
    const textX = useSpring(textXRaw, { stiffness: 110, damping: 26, mass: 0.35 });
    const opacity = useSpring(fadeRaw, { stiffness: 110, damping: 26, mass: 0.35 });

    return (
        <article
            ref={rowRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center overflow-x-clip py-4"
        >
            {/* Visual Showcase */}
            <motion.div
                style={{ x: mediaX, y: mediaY, scale: mediaScale, opacity, willChange: 'transform, opacity' }}
                className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
            >
                <Link
                    to={`/project/${project.id}`}
                    className="group block rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_22px_55px_rgba(15,23,42,0.12)] hover:shadow-[0_30px_70px_rgba(15,23,42,0.18)] dark:shadow-[0_22px_55px_rgba(0,0,0,0.45)] transition-shadow duration-300"
                >
                    <div className="h-8 px-4 flex items-center justify-between bg-slate-50 dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
                        <div className="flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                            <span className="ml-2 text-[11px] font-mono text-slate-400 truncate">
                                {project.id}
                            </span>
                        </div>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-700 dark:text-blue-400">
                            {project.images?.length || 1} Views
                        </span>
                    </div>
                    <div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-950 overflow-hidden">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                    </div>
                </Link>
            </motion.div>

            {/* Narrative Panel */}
            <motion.div
                style={{ x: textX, opacity, willChange: 'transform, opacity' }}
                className={`lg:col-span-5 space-y-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
            >
                <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/70 border border-blue-200/80 dark:border-blue-800 font-mono text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                        BUILD {String(index + 1).padStart(2, '0')}
                    </span>
                    {project.inProgress ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                            In Progress
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Completed
                        </span>
                    )}
                </div>

                <div>
                    {project.storyChapter && (
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400 mb-1.5">
                            {project.storyChapter}
                        </p>
                    )}
                    <h3 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-slate-900 dark:text-white">
                        {project.title}
                    </h3>
                </div>

                <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.storyHighlight || project.description}
                </p>

                {/* Top 3 highlights */}
                <ul className="space-y-2 pt-1">
                    {project.features.slice(0, 3).map((feat) => (
                        <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                        >
                            <span className="mt-0.5 h-5 w-5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                                <HiCheck className="text-xs" />
                            </span>
                            <span className="leading-snug">{feat}</span>
                        </li>
                    ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-[0_2px_8px_rgba(15,23,42,0.04)]"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-3">
                    <Link
                        to={`/project/${project.id}`}
                        className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold shadow-[0_8px_20px_rgba(15,23,42,0.16)] hover:bg-blue-700 dark:hover:bg-blue-500 dark:hover:text-white transition-colors"
                    >
                        <span>Read Case Study</span>
                        <HiArrowRight className="transition-transform group-hover:translate-x-1" />
                    </Link>
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 shadow-[0_4px_14px_rgba(15,23,42,0.06)] hover:border-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                        <FaGithub />
                        <span>Code</span>
                    </a>
                    {project.link && (
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="h-10 w-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 shadow-[0_4px_14px_rgba(15,23,42,0.06)] hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-200 transition-colors"
                        >
                            <HiExternalLink size={17} />
                        </a>
                    )}
                </div>
            </motion.div>
        </article>
    );
}

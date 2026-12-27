import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaMicrochip } from 'react-icons/fa';
import { HiExternalLink, HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project, index }) => {
    const number = typeof index === 'number' ? String(index + 1).padStart(2, '0') : null;

    return (
        <motion.article
            whileHover={{ y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-[0_8px_30px_rgba(15,23,42,0.08)] hover:shadow-[0_24px_50px_rgba(15,23,42,0.14)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)] dark:hover:shadow-[0_24px_50px_rgba(0,0,0,0.55)] hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 h-full flex flex-col"
        >
            {/* Preview Media */}
            <Link
                to={`/project/${project.id}`}
                className="block relative aspect-[16/10] overflow-hidden border-b border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/60"
            >
                {project.image ? (
                    <>
                        {/* Subtle minimal browser frame */}
                        <div className="h-7 px-3 flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200/70 dark:border-slate-800">
                            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                            <span className="ml-2 text-[10px] font-mono text-slate-400 dark:text-slate-500 truncate">
                                {project.id}
                            </span>
                        </div>
                        <div className="relative h-[calc(100%-1.75rem)] w-full overflow-hidden">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            />
                        </div>
                    </>
                ) : (
                    /* Architectural blueprint placeholder for IoT / hardware projects without screenshots */
                    <div className="relative w-full h-full bg-slate-900 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                        <div
                            className="absolute inset-0 opacity-20"
                            style={{
                                backgroundImage:
                                    'linear-gradient(to right, rgba(148,163,184,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.25) 1px, transparent 1px)',
                                backgroundSize: '28px 28px',
                            }}
                            aria-hidden="true"
                        />
                        <div className="relative z-10 h-12 w-12 rounded-xl bg-blue-600/20 border border-blue-400/30 text-blue-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform duration-300">
                            <FaMicrochip className="text-xl" />
                        </div>
                        <p className="relative z-10 text-base font-bold text-white tracking-tight">
                            {project.title}
                        </p>
                        <p className="relative z-10 mt-1 text-[11px] font-mono uppercase tracking-widest text-slate-400">
                            Hardware + Web Platform
                        </p>
                    </div>
                )}

                {number && (
                    <span className="absolute top-10 left-3 px-2 py-0.5 rounded-md bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border border-slate-200/80 dark:border-slate-700 font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                        {number}
                    </span>
                )}
            </Link>

            {/* Body */}
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="space-y-1.5 min-w-0">
                        <Link to={`/project/${project.id}`}>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-[-0.01em] group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                                {project.title}
                            </h3>
                        </Link>
                        <div>
                            {project.inProgress ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/70">
                                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                                    In Progress
                                </span>
                            ) : (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                    Completed
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                        <a
                            href={project.github || 'https://github.com/oshanperera03?tab=repositories'}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} source code on GitHub`}
                            className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                            <FaGithub size={15} />
                        </a>
                        {project.link && (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} live demo`}
                                className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-200 hover:bg-blue-50/70 dark:hover:bg-slate-800 transition-colors"
                            >
                                <HiExternalLink size={16} />
                            </a>
                        )}
                    </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5 line-clamp-2">
                    {project.description}
                </p>

                <div className="mt-auto space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <Link
                        to={`/project/${project.id}`}
                        className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors"
                    >
                        <span>View Case Study</span>
                        <HiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>
        </motion.article>
    );
};

export default ProjectCard;

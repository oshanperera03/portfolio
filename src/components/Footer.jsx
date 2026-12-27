import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from 'react-icons/fa';
import logo from '../assets/oshanlogo.png';

const SOCIALS = [
    { name: 'GitHub', href: 'https://github.com/oshanperera03', icon: FaGithub },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/oshanperera03/', icon: FaLinkedin },
    { name: 'Instagram', href: 'https://www.instagram.com/oshanperera03/', icon: FaInstagram },
    { name: 'Facebook', href: 'https://web.facebook.com/oshanperera03', icon: FaFacebook },
];

export default function Footer() {
    return (
        <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <div className="flex items-center gap-3">
                        <span className="h-9 w-9 rounded-lg bg-slate-900 dark:bg-slate-800 border border-slate-800 flex items-center justify-center p-1.5">
                            <img src={logo} alt="Oshan Perera logo" className="h-full w-full object-contain" />
                        </span>
                        <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Oshan Perera</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                Full-Stack Developer &amp; IT Undergraduate at SLIIT
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
                        <Link to="/#about" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">About</Link>
                        <Link to="/#skills" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">Skills</Link>
                        <Link to="/projects" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">Projects</Link>
                        <Link to="/#contact" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">Contact</Link>
                    </div>

                    <div className="flex items-center gap-2">
                        {SOCIALS.map(({ name, href, icon }) => {
                            const Icon = icon;
                            return (
                                <a
                                    key={name}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={name}
                                    className="h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <p>© 2026 Oshan Perera. All rights reserved.</p>
                    <p className="font-mono">Designed &amp; built with React, Tailwind CSS &amp; Framer Motion</p>
                </div>
            </div>
        </footer>
    );
}

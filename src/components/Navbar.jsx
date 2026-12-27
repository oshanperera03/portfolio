import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { HiMoon, HiSun, HiMenu, HiX } from 'react-icons/hi';
import logo from '../assets/oshanlogo.png';

const NAV_ITEMS = [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
];

const Navbar = ({ darkMode, toggleTheme }) => {
    const location = useLocation();
    const isHomePage = location.pathname === '/';
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);

            if (isHomePage) {
                const sectionIds = ['home', 'about', 'skills', 'projects', 'contact'];
                let current = 'home';
                for (const id of sectionIds) {
                    const el = document.getElementById(id);
                    if (el) {
                        const rect = el.getBoundingClientRect();
                        if (rect.top <= 160) {
                            current = id;
                        }
                    }
                }
                setActiveSection(current);
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHomePage]);

    const scrollToSection = (id) => {
        setMobileOpen(false);
        if (isHomePage) {
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'bg-white/90 dark:bg-[#0B1120]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-[0_1px_16px_rgba(15,23,42,0.05)]'
                    : 'bg-[#FAFBFD]/80 dark:bg-[#0B1120]/80 backdrop-blur-sm border-b border-transparent'
            }`}
        >
            <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
                {/* Brand */}
                <Link
                    to="/"
                    onClick={() => scrollToSection('home')}
                    className="flex items-center gap-3 group shrink-0"
                >
                    <span className="h-9 w-9 rounded-lg bg-slate-900 dark:bg-slate-800 border border-slate-800 dark:border-slate-700 flex items-center justify-center p-1.5 shadow-sm group-hover:bg-blue-700 group-hover:border-blue-700 transition-colors duration-300">
                        <img src={logo} alt="Oshan Perera logo" className="h-full w-full object-contain" />
                    </span>
                    <div className="leading-tight">
                        <span className="block text-sm font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
                            Oshan Perera
                        </span>
                        <span className="block text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            Software & Security
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_ITEMS.map((item) => {
                        const isActive = isHomePage && activeSection === item.id;
                        return (
                            <Link
                                key={item.id}
                                to={`/#${item.id}`}
                                onClick={() => scrollToSection(item.id)}
                                className={`relative text-sm font-medium transition-colors duration-200 py-1 ${
                                    isActive
                                        ? 'text-blue-700 dark:text-blue-400'
                                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                                }`}
                            >
                                {item.label}
                                {isActive && (
                                    <motion.span
                                        layoutId="nav-active-underline"
                                        className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-blue-600 dark:bg-blue-400"
                                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2.5 sm:gap-3">
                    <button
                        onClick={toggleTheme}
                        className="h-9 w-9 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
                        aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                        title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        {darkMode ? <HiSun className="text-lg" /> : <HiMoon className="text-lg" />}
                    </button>

                    <Link
                        to="/#contact"
                        onClick={() => scrollToSection('contact')}
                        className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold hover:bg-blue-700 dark:hover:bg-blue-500 dark:hover:text-white transition-colors duration-200 shadow-sm"
                    >
                        Let's Talk
                    </Link>

                    <button
                        onClick={() => setMobileOpen((prev) => !prev)}
                        className="md:hidden h-9 w-9 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
                        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? <HiX className="text-xl" /> : <HiMenu className="text-xl" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="md:hidden overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120]"
                    >
                        <div className="px-5 py-4 space-y-1">
                            {NAV_ITEMS.map((item) => {
                                const isActive = isHomePage && activeSection === item.id;
                                return (
                                    <Link
                                        key={item.id}
                                        to={`/#${item.id}`}
                                        onClick={() => scrollToSection(item.id)}
                                        className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                            isActive
                                                ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400'
                                                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                            <Link
                                to="/projects"
                                onClick={() => setMobileOpen(false)}
                                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
                            >
                                All Projects
                            </Link>
                            <div className="pt-2">
                                <Link
                                    to="/#contact"
                                    onClick={() => scrollToSection('contact')}
                                    className="block w-full text-center px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold hover:bg-blue-700 transition-colors"
                                >
                                    Let's Talk
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;

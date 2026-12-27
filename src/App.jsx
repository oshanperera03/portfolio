import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';

export default function App() {
  // Default to crisp, professional light theme
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <Router>
          <div className="min-h-screen bg-[#FAFBFD] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-blue-600 selection:text-white overflow-x-clip">
            <Navbar darkMode={darkMode} toggleTheme={() => setDarkMode((prev) => !prev)} />

            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/project/:id" element={<ProjectDetailPage />} />
              </Routes>
            </main>
          </div>
        </Router>
      </MotionConfig>
    </HelmetProvider>
  );
}

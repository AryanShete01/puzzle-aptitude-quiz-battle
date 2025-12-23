
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const NavLink: React.FC<{ children: React.ReactNode; href: string; }> = ({ children, href }) => {
    const [isHovered, setIsHovered] = useState(false);
    return (
        <a 
            href={href} 
            className="relative px-3 py-2 text-sm font-medium transition-colors"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {children}
            {isHovered && (
                <motion.div
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-accent"
                    layoutId="underline"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                />
            )}
        </a>
    );
};

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user, logout } = useAuth();
    const [theme, setTheme] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('theme') || 'dark';
        }
        return 'dark';
    });

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'));
    };

    const navLinks = [
        { name: "Battle", href: "#dashboard" },
        { name: "Practice", href: "#practice" },
        { name: "Leaderboard", href: "#" }
    ];

    return (
        <>
            <header className="sticky top-0 z-50 w-full bg-light-surface/80 dark:bg-dark-surface/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
                <nav className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between h-16">
                        <a href="#home" className="font-bold text-xl text-accent">QuizBattle</a>
                        <div className="hidden md:flex items-center space-x-4">
                            {user && <NavLink href="#dashboard">Dashboard</NavLink>}
                            {navLinks.map(link => <NavLink key={link.name} href={link.href}>{link.name}</NavLink>)}
                        </div>
                        <div className="flex items-center space-x-4">
                            <button 
                                onClick={toggleTheme} 
                                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                            >
                                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                            </button>
                            {user ? (
                                <button onClick={logout} className="hidden md:block bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors">Logout</button>
                            ) : (
                                <a href="#login" className="hidden md:block bg-accent text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-500 transition-colors">Login</a>
                            )}
                            <div className="md:hidden">
                                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md" aria-label="Open menu">
                                    <MenuIcon />
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>
            </header>
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-light-bg dark:bg-dark-bg p-4 md:hidden"
                    >
                        <div className="flex justify-between items-center mb-8">
                            <a href="#home" className="font-bold text-xl text-accent">QuizBattle</a>
                            <button onClick={() => setIsMenuOpen(false)} className="p-2" aria-label="Close menu">
                                <CloseIcon />
                            </button>
                        </div>
                        <div className="flex flex-col items-center space-y-6 text-xl">
                           {user && <a href="#dashboard" className="hover:text-accent">Dashboard</a>}
                           {navLinks.map(link => <a key={link.name} href={link.href} className="hover:text-accent">{link.name}</a>)}
                           {user ? (
                                <button onClick={logout} className="bg-red-600 text-white px-6 py-3 rounded-md font-medium hover:bg-red-700 transition-colors">Logout</button>
                           ) : (
                                <a href="#login" className="bg-accent text-white px-6 py-3 rounded-md font-medium hover:bg-blue-500 transition-colors">Login</a>
                           )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;

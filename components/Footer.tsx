
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="w-full bg-light-surface dark:bg-dark-surface border-t border-gray-200 dark:border-gray-800 text-light-text-secondary dark:text-dark-text-secondary">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
                <div className="flex flex-col md:flex-row items-center justify-between text-sm">
                    <div className="flex space-x-6 mb-4 md:mb-0">
                        <a href="#" className="hover:text-accent transition-colors">About</a>
                        <a href="#" className="hover:text-accent transition-colors">Contact</a>
                        <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
                    </div>
                    <div>
                        <p>&copy; {new Date().getFullYear()} Puzzle & Aptitude Quiz Battle. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
   
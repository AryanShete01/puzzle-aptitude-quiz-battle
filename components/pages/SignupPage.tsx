
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const SignupPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signup, signInWithGoogle } = useAuth();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            return setError("Passwords do not match.");
        }
        setError('');
        setLoading(true);
        try {
            await signup(email, password);
            // Redirect is handled by App.tsx
        } catch (err: any) {
            setError(err.message || 'Failed to create an account.');
        }
        setLoading(false);
    };

    const handleGoogleSignIn = async () => {
        setError('');
        try {
            await signInWithGoogle();
        } catch (err: any) {
            setError(err.message || 'Failed to sign in with Google.');
        }
    };

    return (
        <div className="flex items-center justify-center py-12 px-4">
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md p-8 space-y-8 bg-light-surface dark:bg-dark-surface rounded-xl shadow-lg"
            >
                <div className="text-center">
                    <h2 className="text-3xl font-bold">Create an Account</h2>
                    <p className="mt-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">Join the battle and prove your skills!</p>
                </div>
                <form className="space-y-6" onSubmit={handleSignup}>
                    <input type="email" placeholder="Email Address" required value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-light-bg dark:bg-dark-bg focus:outline-none focus:ring-2 focus:ring-accent" aria-label="Email Address" aria-invalid={!!error} />
                    <input type="password" placeholder="Password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-light-bg dark:bg-dark-bg focus:outline-none focus:ring-2 focus:ring-accent" aria-label="Password" aria-invalid={!!error} />
                    <input type="password" placeholder="Confirm Password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-light-bg dark:bg-dark-bg focus:outline-none focus:ring-2 focus:ring-accent" aria-label="Confirm Password" aria-invalid={!!error} />
                    {error && <p className="text-sm text-red-500" role="alert" aria-live="polite">{error}</p>}
                    <button type="submit" disabled={loading} className="w-full py-2 px-4 bg-accent text-white font-semibold rounded-md hover:bg-blue-500 disabled:bg-blue-300 transition-colors" aria-busy={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>
                 <div className="relative">
                    <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-300 dark:border-gray-600"></span></div>
                    <div className="relative flex justify-center text-sm"><span className="px-2 bg-light-surface dark:bg-dark-surface text-light-text-secondary dark:text-dark-text-secondary">Or sign up with</span></div>
                </div>
                <div>
                    <button onClick={handleGoogleSignIn} className="w-full py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md flex items-center justify-center space-x-2 hover:bg-gray-50 dark:hover:bg-gray-800">
                        {/* Fake Google Icon */}
                        <svg className="w-5 h-5" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path><path fill="#FF3D00" d="m6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.222 0-9.519-3.487-11.181-8.264l-6.522 5.025C9.505 39.556 16.227 44 24 44z"></path><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.023 35.596 44 30.138 44 24c0-1.341-.138-2.65-.389-3.917z"></path></svg>
                        <span>Sign up with Google</span>
                    </button>
                </div>
                <p className="text-center text-sm">
                    Already have an account? <a href="#login" className="font-medium text-accent hover:underline">Log in</a>
                </p>
            </motion.div>
        </div>
    );
};

export default SignupPage;

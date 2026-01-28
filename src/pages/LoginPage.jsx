import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const LoginPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen flex bg-white text-[#0F172A]">
            {/* Left Side (Visual) */}
            <div className="hidden lg:flex w-[60%] bg-[#0F172A] relative items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A]" />
                <div className="absolute top-0 right-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

                {/* Animated 3D-ish Composition */}
                <div className="relative z-10 w-[500px] h-[500px]">
                    <motion.div
                        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-0 bg-gradient-to-tr from-primary to-accent-purple rounded-[3rem] opacity-20 blur-2xl"
                    />
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="relative z-20 bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] shadow-2xl text-white transform -rotate-6"
                    >
                        <div className="flex justify-between items-center mb-8">
                            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold">JD</div>
                            <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold">Active</div>
                        </div>
                        <div className="space-y-4 mb-8">
                            <div className="h-2 w-3/4 bg-white/10 rounded-full" />
                            <div className="h-2 w-1/2 bg-white/10 rounded-full" />
                        </div>
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-gray-400 text-sm">Monthly Spend</p>
                                <p className="text-3xl font-bold">$1,420.50</p>
                            </div>
                            <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center text-primary-dark font-bold">
                                Use
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Right Side (Form) */}
            <div className="w-full lg:w-[40%] flex flex-col justify-center px-8 sm:px-12 lg:px-24 py-12">
                <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary mb-12 w-fit transition-colors">
                    <ArrowLeft size={18} /> Back to Home
                </Link>

                <div className="mb-8">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-6">
                        <span className="text-2xl font-display font-bold text-white">T</span>
                    </div>
                    <h2 className="text-3xl font-display font-bold mb-2 text-[#0F172A]">Welcome back!</h2>
                    <p className="text-gray-500">Log in to manage your payments.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="email"
                                required
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                placeholder="name@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                required
                                className="w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="w-4 h-4 rounded text-primary focus:ring-primary border-gray-300" />
                            <span className="text-sm text-gray-600">Remember me</span>
                        </label>
                        <a href="#" className="text-sm font-medium text-primary hover:text-primary-dark">Forgot password?</a>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 bg-gradient-to-r from-primary to-accent-purple text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
                    >
                        Log In
                    </button>
                </form>

                <div className="mt-8">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
                        <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">Or continue with</span></div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                        <button className="flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-medium text-gray-700">
                            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" /> Google
                        </button>
                        <button className="flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-medium text-gray-700">
                            <img src="https://www.svgrepo.com/show/511330/apple-173.svg" className="w-5 h-5" alt="Apple" /> Apple
                        </button>
                    </div>
                </div>

                <p className="text-center mt-8 text-gray-600">
                    Don't have an account? <Link to="/signup" className="font-bold text-primary hover:text-primary-dark">Sign up</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SignupPage = () => {
    const [step, setStep] = useState(1);
    const totalSteps = 3;
    const navigate = useNavigate();

    const handleNext = (e) => {
        e.preventDefault();
        if (step < totalSteps) {
            setStep(step + 1);
        } else {
            navigate('/dashboard');
        }
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4 selection:bg-primary selection:text-white">
            <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">

                {/* Left Panel (Instructions/Benefits) */}
                <div className="w-full md:w-1/3 bg-[#0F172A] p-8 text-white flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-dark to-[#1E293B] z-0" />
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />

                    <div className="relative z-10">
                        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors text-sm">
                            <ArrowLeft size={16} /> Back
                        </Link>
                        <h2 className="text-2xl font-bold mb-6">Why join Turtlpay?</h2>
                        <ul className="space-y-6">
                            {[
                                "Split payments into 4 interest-free installments",
                                "No hidden fees or surprises",
                                "Instant approval decision",
                                "Build credit while you shop"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                                    <div className="mt-0.5 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                        <Check size={12} className="text-primary" />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-gray-600 border-2 border-[#0F172A]" />)}
                            </div>
                            <span className="text-xs text-gray-400 font-medium">Join 2M+ users</span>
                        </div>
                    </div>
                </div>

                {/* Right Panel (Form Wizard) */}
                <div className="w-full md:w-2/3 p-8 md:p-12 flex flex-col">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl font-bold text-[#0F172A]">Create Account</h2>
                        <div className="flex gap-2">
                            {[1, 2, 3].map(i => (
                                <div
                                    key={i}
                                    className={`w-2.5 h-2.5 rounded-full transition-colors ${i <= step ? 'bg-primary' : 'bg-gray-200'}`}
                                />
                            ))}
                        </div>
                    </div>

                    <form onSubmit={handleNext} className="flex-1 flex flex-col">
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div
                                    key={1}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-4 flex-1"
                                >
                                    <h3 className="text-lg font-medium text-gray-500 mb-4">Account Information</h3>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                        <input type="email" required className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Create Password</label>
                                        <input type="password" required className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
                                        <div className="flex gap-1 mt-2">
                                            <div className="h-1 flex-1 bg-green-500 rounded-full" />
                                            <div className="h-1 flex-1 bg-green-500 rounded-full" />
                                            <div className="h-1 flex-1 bg-gray-200 rounded-full" />
                                        </div>
                                        <p className="text-xs text-gray-500 mt-1">Strength: Medium</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                                        <input type="password" required className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key={2}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-4 flex-1"
                                >
                                    <h3 className="text-lg font-medium text-gray-500 mb-4">Personal Details</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                            <input type="text" required className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                            <input type="text" required className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                        <input type="tel" required className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                                        <input type="date" required className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    key={3}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6 flex-1 text-center"
                                >
                                    <h3 className="text-lg font-medium text-gray-500 mb-4">Verification</h3>
                                    <p className="text-sm text-gray-600">Enter the 6-digit code sent to your phone.</p>

                                    <div className="flex justify-center gap-2">
                                        {[1, 2, 3, 4, 5, 6].map(i => (
                                            <input key={i} type="text" maxLength="1" className="w-12 h-14 text-center text-xl font-bold bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm" />
                                        ))}
                                    </div>

                                    <div className="bg-gray-50 p-4 rounded-xl text-left border border-gray-100 mt-4">
                                        <label className="flex items-start gap-3 cursor-pointer">
                                            <input type="checkbox" required className="mt-1 w-4 h-4 text-primary focus:ring-primary border-gray-300 rounded" />
                                            <span className="text-sm text-gray-600">I agree to the <a href="#" className="text-primary font-bold hover:underline">Terms of Service</a> and <a href="#" className="text-primary font-bold hover:underline">Privacy Policy</a>.</span>
                                        </label>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="mt-8 flex gap-4 pt-6 border-t border-gray-100">
                            {step > 1 && (
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    className="px-6 py-3 border border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-colors"
                                >
                                    Back
                                </button>
                            )}
                            <button
                                type="submit"
                                className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-accent-purple text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                            >
                                {step === totalSteps ? 'Create Account' : 'Continue'}
                                {step !== totalSteps && <ArrowRight size={18} />}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <p className="mt-8 text-sm text-gray-500">
                Already have an account? <Link to="/login" className="font-bold text-primary hover:text-primary-dark">Log in</Link>
            </p>
        </div>
    );
};

export default SignupPage;

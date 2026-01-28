import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
    ShoppingBag, CheckCircle, ShieldCheck, TrendingUp,
    Clock, ArrowRight, Star, CreditCard, RefreshCw, Smartphone, Globe, Zap, Menu, X, Coffee
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LandingPage = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
    const y2 = useTransform(scrollY, [0, 1000], [0, -150]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    // Mouse parallax effect for hero
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth - 0.5) * 20,
                y: (e.clientY / window.innerHeight - 0.5) * 20
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="min-h-screen bg-navy text-white overflow-hidden relative">
            {/* Aurora Background Background */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]" />
                <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[40%] bg-accent/10 rounded-full blur-[150px]" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
            </div>

            <Navbar />

            {/* 1. HERO SECTION */}
            <section className="relative min-h-[110vh] flex items-center pt-20">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 border-secondary/20">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                            </span>
                            <span className="text-sm font-medium tracking-wide uppercase text-gray-300">The Future of Payments</span>
                        </div>

                        <h1 className="text-7xl md:text-[5.5rem] lg:text-[7rem] font-display font-medium leading-[0.95] tracking-tight mb-8">
                            Buy Now.<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-white to-accent animate-gradient-x">InstallPay.</span>
                        </h1>

                        <p className="text-xl text-gray-400 mb-12 max-w-xl leading-relaxed font-light">
                            Experience the next evolution of shopping. Split any purchase into 4 interest-free installments. Zero fees. Zero stress.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6">
                            <button className="group relative px-8 py-4 bg-white text-navy font-bold text-lg rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
                                <span className="relative z-10 flex items-center gap-2">
                                    Get Started Free <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                                </span>
                            </button>
                            <button className="px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 text-white font-medium text-lg transition-all backdrop-blur-sm">
                                View Demo
                            </button>
                        </div>

                        <div className="mt-16 flex items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                            <p className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-1 block w-full absolute -top-6">Trusted By</p>
                            {['Nike', 'Apple', 'Sony', 'Zara'].map((brand, i) => (
                                <span key={i} className="text-xl font-display font-bold">{brand}</span>
                            ))}
                        </div>
                    </motion.div>

                    <div className="relative h-[800px] hidden lg:block perspective-1000">
                        {/* Dynamic Floating Cards with Parallax */}
                        <motion.div
                            style={{
                                x: mousePosition.x,
                                y: mousePosition.y,
                                rotateX: mousePosition.y * 0.5,
                                rotateY: mousePosition.x * 0.5
                            }}
                            className="relative w-full h-full flex items-center justify-center transform-style-3d"
                        >
                            {/* Main Card */}
                            <div className="absolute z-20 w-[380px] h-[580px] rounded-[3rem] bg-[#0F172A] border-4 border-gray-800 shadow-2xl overflow-hidden ring-1 ring-white/20 transform rotate-[-5deg] hover:rotate-0 transition-all duration-700">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/5" />
                                <div className="p-8 flex flex-col h-full relative z-10">
                                    <div className="flex justify-between items-center mb-10">
                                        <span className="font-display font-bold text-xl">InstallPay</span>
                                        <Menu className="text-gray-400" />
                                    </div>

                                    <div className="glass-panel p-6 rounded-3xl mb-6 relative overflow-hidden group">
                                        <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        <p className="text-sm text-gray-400 mb-1">Available Limit</p>
                                        <h3 className="text-4xl font-display font-bold text-white mb-4">$2,450</h3>
                                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full w-3/4 bg-gradient-to-r from-secondary to-primary" />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        {[
                                            { icon: ShoppingBag, title: "Apple Store", date: "Today", price: "-$129.00" },
                                            { icon: Coffee, title: "Starbucks", date: "Yesterday", price: "-$14.50" },
                                            { icon: Zap, title: "Tesla", date: "Oct 24", price: "-$140.00" },
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer">
                                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-secondary">
                                                    <item.icon size={18} />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="font-bold text-sm">{item.title}</p>
                                                    <p className="text-xs text-gray-500">{item.date}</p>
                                                </div>
                                                <span className="font-mono font-bold text-sm">{item.price}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <button className="mt-auto w-full py-4 bg-white text-navy font-bold rounded-2xl hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-shadow">
                                        Pay Now
                                    </button>
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <motion.div
                                initial={{ x: 100, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="absolute top-20 -right-4 z-30 glass-panel p-5 rounded-2xl flex items-center gap-4 w-64 border-l-4 border-secondary"
                            >
                                <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                                    <CheckCircle size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">Status</p>
                                    <p className="font-bold text-lg">Purchase Approved</p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ x: -100, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                className="absolute bottom-40 -left-12 z-30 glass-panel p-5 rounded-2xl flex items-center gap-4 w-64 border-l-4 border-accent"
                            >
                                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                                    <Clock size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">Reminder</p>
                                    <p className="font-bold text-lg">Payment Due: TMRW</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2. VALUE PROPOSITION (Scroll Horizontal) */}
            <section className="py-32 relative z-10">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Split in 4", desc: "Pay 25% today, the rest over 6 weeks.", color: "from-secondary to-blue-500" },
                            { title: "No Interest", desc: "We make money from merchants, not you.", color: "from-purple-500 to-pink-500" },
                            { title: "Instant", desc: "Decision in seconds. No impact on credit score.", color: "from-orange-400 to-red-500" }
                        ].map((item, i) => (
                            <div key={i} className="group relative p-1 rounded-3xl bg-transparent hover:bg-gradient-to-b hover:from-white/10 hover:to-transparent transition-all duration-500">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-500" />
                                <div className="relative p-8 h-full flex flex-col justify-between">
                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} mb-8 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-500`}>
                                        <span className="font-display font-bold text-2xl text-white">{i + 1}</span>
                                    </div>
                                    <div>
                                        <h3 className="text-3xl font-display font-bold mb-4">{item.title}</h3>
                                        <p className="text-gray-400 text-lg leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. MARQUEE */}
            <div className="py-20 border-y border-white/5 bg-black/20 overflow-hidden relative">
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-navy to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-navy to-transparent z-10" />
                <div className="flex w-max animate-marquee">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="flex items-center gap-16 px-8 opacity-50 hover:opacity-100 transition-opacity duration-300">
                            <span className="text-4xl font-display font-bold text-white">NIKE</span>
                            <span className="text-4xl font-display font-bold text-white">ADIDAS</span>
                            <span className="text-4xl font-display font-bold text-white">SAMSUNG</span>
                            <span className="text-4xl font-display font-bold text-white">APPLE</span>
                            <span className="text-4xl font-display font-bold text-white">SEPHORA</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* 4. PAYMENT CALCULATOR */}
            <section className="py-32 relative overflow-hidden">
                <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">See how little you pay.</h2>
                    <p className="text-xl text-gray-400 mb-16">No calculator needed, but it helps visualize the savings.</p>

                    <div className="glass-panel p-12 rounded-[3rem] text-left relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 uppercase tracking-widest mb-4">Purchase Amount</label>
                                <input
                                    type="range"
                                    className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-secondary"
                                    min="50" max="1000"
                                />
                                <div className="mt-8">
                                    <span className="text-6xl font-display font-bold text-white">$400</span>
                                </div>
                            </div>

                            <div className="bg-navy/50 p-6 rounded-2xl border border-white/5">
                                <div className="flex justify-between items-center mb-6 pb-6 border-b border-white/5">
                                    <span className="text-gray-400">Due Today</span>
                                    <span className="text-2xl font-bold text-secondary">$100.00</span>
                                </div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-gray-400">2 Weeks</span>
                                    <span className="font-bold">$100.00</span>
                                </div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-gray-400">4 Weeks</span>
                                    <span className="font-bold">$100.00</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-400">6 Weeks</span>
                                    <span className="font-bold">$100.00</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. CTA */}
            <section className="py-32 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent pointer-events-none" />
                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <h2 className="text-5xl md:text-7xl font-display font-medium mb-8">Ready to <span className="text-secondary italic">InstallPay</span>?</h2>
                    <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
                        Join 500,000+ smart shoppers who have switched to the future of payments.
                    </p>
                    <button className="px-12 py-6 bg-white text-navy font-bold text-xl rounded-full hover:scale-105 transition-transform shadow-[0_0_50px_rgba(255,255,255,0.2)]">
                        Get the App
                    </button>
                    <div className="mt-8 flex justify-center gap-6">
                        <span className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle size={14} className="text-secondary" /> No credit hit</span>
                        <span className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle size={14} className="text-secondary" /> Instant approval</span>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default LandingPage;

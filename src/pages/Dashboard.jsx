import React from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, CreditCard, ShoppingBag, Clock, AlertCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Mon', amount: 120 },
    { name: 'Tue', amount: 200 },
    { name: 'Wed', amount: 150 },
    { name: 'Thu', amount: 300 },
    { name: 'Fri', amount: 250 },
    { name: 'Sat', amount: 400 },
    { name: 'Sun', amount: 180 },
];

const Dashboard = () => {
    return (
        <DashboardLayout>
            <div className="max-w-6xl mx-auto space-y-8">

                {/* 1. Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <CreditCard size={80} className="text-primary" />
                        </div>
                        <p className="text-gray-500 text-sm font-medium mb-2">Available to Spend</p>
                        <h3 className="text-3xl font-display font-bold text-[#0F172A]">$1,250.00</h3>
                        <div className="mt-4 w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                            <div className="bg-primary h-full rounded-full" style={{ width: '60%' }} />
                        </div>
                        <p className="text-xs text-gray-400 mt-2">$3,000 Limit</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 text-sm font-medium mb-2">Next Payment</p>
                                <h3 className="text-3xl font-display font-bold text-[#0F172A]">$84.50</h3>
                            </div>
                            <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                                <Clock size={20} />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                            <span className="font-bold text-orange-600">Due Tomorrow</span>
                            <span className="text-gray-300">|</span>
                            <span>Nike Store</span>
                        </div>
                        <button className="w-full mt-4 py-2 bg-[#0F172A] text-white text-sm font-bold rounded-lg hover:bg-opacity-90 transition-colors">
                            Pay Now
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
                    >
                        <p className="text-gray-500 text-sm font-medium mb-2">Total Spent (Oct)</p>
                        <h3 className="text-3xl font-display font-bold text-[#0F172A]">$452.90</h3>
                        <div className="h-24 mt-2 -mx-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorSplit" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                    <Area type="monotone" dataKey="amount" stroke="#8B5CF6" strokeWidth={2} fill="url(#colorSplit)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>

                {/* 2. Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Timeline & Activity */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Upcoming Timeline */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-lg">Upcoming Payments</h3>
                                <a href="#" className="text-primary text-sm font-medium hover:underline">View Calendar</a>
                            </div>

                            <div className="space-y-6 relative">
                                {/* Vertical Line */}
                                <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-gray-100" />

                                {[
                                    { date: "Tomorrow", amount: "$84.50", store: "Nike", status: "Due Soon", color: "orange" },
                                    { date: "Oct 24", amount: "$120.00", store: "Apple", status: "Scheduled", color: "blue" },
                                    { date: "Nov 01", amount: "$45.00", store: "Sephora", status: "Scheduled", color: "blue" },
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 relative">
                                        <div className={`w-12 h-12 rounded-full border-4 border-white shadow-sm flex items-center justify-center shrink-0 z-10 ${i === 0 ? 'bg-orange-100 text-orange-600' : 'bg-gray-50 text-gray-500'}`}>
                                            <Calendar size={18} />
                                        </div>
                                        <div className="flex-1 bg-gray-50 rounded-xl p-4 flex justify-between items-center hover:bg-gray-100 transition-colors">
                                            <div>
                                                <p className="font-bold text-[#0F172A]">{item.store}</p>
                                                <p className="text-sm text-gray-500">{item.amount} • {item.date}</p>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                {i === 0 && (
                                                    <span className="flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded">
                                                        <AlertCircle size={12} /> Due Soon
                                                    </span>
                                                )}
                                                <button className="text-sm font-medium text-gray-500 hover:text-[#0F172A]">Pay Early</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Activity List */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h3 className="font-bold text-lg mb-6">Recent Activity</h3>
                            <div className="space-y-4">
                                {[
                                    { store: "Zara", date: "Oct 10, 2025", amount: "$180.00", installments: "2/4 paid", icon: ShoppingBag },
                                    { store: "Playstation", date: "Oct 05, 2025", amount: "$500.00", installments: "1/4 paid", icon: ShoppingBag },
                                    { store: "Uber", date: "Oct 01, 2025", amount: "$24.50", installments: "Paid off", icon: CheckCircle, done: true }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.done ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                                                <item.icon size={20} />
                                            </div>
                                            <div>
                                                <p className="font-bold">{item.store}</p>
                                                <p className="text-sm text-gray-500">{item.date}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold">{item.amount}</p>
                                            <p className={`text-xs ${item.done ? 'text-green-600 font-bold' : 'text-primary font-bold'}`}>{item.installments}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Sidebar Widgets */}
                    <div className="space-y-8">

                        {/* Quick Actions */}
                        <div className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white rounded-2xl p-6 shadow-lg">
                            <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
                            <div className="grid grid-cols-2 gap-3">
                                <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-medium transition-colors text-center">
                                    Make Payment
                                </button>
                                <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-medium transition-colors text-center">
                                    Add Card
                                </button>
                                <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-medium transition-colors text-center">
                                    Reschedule
                                </button>
                                <button className="p-3 bg-primary text-primary-dark hover:bg-primary/90 rounded-xl text-xs font-bold transition-colors text-center">
                                    Shop Now
                                </button>
                            </div>
                        </div>

                        {/* Spending by Category (Mini) */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h3 className="font-bold text-lg mb-4">Top Spending</h3>
                            <div className="space-y-4">
                                {[
                                    { cat: "Shopping", val: 65, color: "bg-primary" },
                                    { cat: "Dining", val: 20, color: "bg-accent-purple" },
                                    { cat: "Travel", val: 15, color: "bg-orange-400" },
                                ].map((c, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="font-medium text-gray-600">{c.cat}</span>
                                            <span className="font-bold">{c.val}%</span>
                                        </div>
                                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div className={`h-full ${c.color}`} style={{ width: `${c.val}%` }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Link to="/spending-insights" className="block text-center mt-6 text-sm text-primary font-bold hover:underline">
                                View Full Insights
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
};

export default Dashboard;

import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, ShoppingBag, Coffee, Plane, Film, MoreHorizontal } from 'lucide-react';

const spendingData = [
    { name: 'Jan', amount: 840 },
    { name: 'Feb', amount: 1200 },
    { name: 'Mar', amount: 950 },
    { name: 'Apr', amount: 1400 },
    { name: 'May', amount: 1100 },
    { name: 'Jun', amount: 1650 },
];

const categoryData = [
    { name: 'Shopping', value: 450, color: '#2DD4A8' },
    { name: 'Dining', value: 300, color: '#8B5CF6' },
    { name: 'Travel', value: 200, color: '#F97316' },
    { name: 'Entertainment', value: 150, color: '#FBBF24' },
];

const SpendingInsightsPage = () => {
    const [period, setPeriod] = useState('Month');

    return (
        <DashboardLayout>
            <div className="max-w-6xl mx-auto space-y-8">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-[#0F172A]">Spending Insights</h1>
                    <div className="flex bg-gray-100 p-1 rounded-lg">
                        {['Week', 'Month', 'Year'].map((p) => (
                            <button
                                key={p}
                                onClick={() => setPeriod(p)}
                                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${period === p ? 'bg-white shadow-sm text-[#0F172A]' : 'text-gray-500 hover:text-gray-900'
                                    }`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Summary */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <p className="text-gray-500 text-sm mb-1">Total Spent</p>
                                <h2 className="text-3xl font-display font-bold text-[#0F172A]">$1,650.00</h2>
                            </div>
                            <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full flex items-center gap-1 text-sm font-bold">
                                <TrendingUp size={16} /> +12%
                            </div>
                        </div>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={spendingData}>
                                    <defs>
                                        <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2DD4A8" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#2DD4A8" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                    <Area type="monotone" dataKey="amount" stroke="#2DD4A8" strokeWidth={3} fillOpacity={1} fill="url(#colorSpend)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-lg mb-6">By Category</h3>
                        <div className="h-48 relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            {/* Center Text */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="text-center">
                                    <p className="text-xs text-gray-400">Top</p>
                                    <p className="font-bold text-[#0F172A]">Shop</p>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-3 mt-4">
                            {categoryData.map((cat, i) => (
                                <div key={i} className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                                        <span className="text-gray-600">{cat.name}</span>
                                    </div>
                                    <span className="font-bold text-[#0F172A]">${cat.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Breakdown Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-lg mb-6">Top Merchants</h3>
                        <div className="space-y-4">
                            {[
                                { name: "Nike Store", amount: "$450.00", tx: 3 },
                                { name: "Apple", amount: "$320.00", tx: 1 },
                                { name: "Starbucks", amount: "$85.00", tx: 12 },
                            ].map((m, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-gray-500">
                                            {m.name[0]}
                                        </div>
                                        <div>
                                            <p className="font-bold text-[#0F172A]">{m.name}</p>
                                            <p className="text-xs text-gray-500">{m.tx} transactions</p>
                                        </div>
                                    </div>
                                    <p className="font-bold">{m.amount}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="font-bold text-lg mb-4">Smart Insights</h3>
                            <div className="space-y-4">
                                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                                    <div className="flex gap-3">
                                        <div className="mt-1"><TrendingUp size={16} className="text-green-400" /></div>
                                        <div>
                                            <p className="font-bold text-sm mb-1">Spending is up 12%</p>
                                            <p className="text-xs text-gray-400">You spent $120 more on Dining this month compared to average.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                                    <div className="flex gap-3">
                                        <div className="mt-1"><ShoppingBag size={16} className="text-primary" /></div>
                                        <div>
                                            <p className="font-bold text-sm mb-1">Subscription Alert</p>
                                            <p className="text-xs text-gray-400">Netflix subscription payment of $15.99 is due tomorrow.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default SpendingInsightsPage;

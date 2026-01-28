import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { Search, Filter, ChevronDown, CheckCircle, Clock, XCircle, MoreVertical } from 'lucide-react';

const PaymentsPage = () => {
    const [activeTab, setActiveTab] = useState('All');

    const payments = [
        { id: 1, store: "Apple Store", date: "Oct 24, 2025", amount: "$1,200.00", status: "In Progress", progress: 2, nextDue: "Nov 24", nextAmount: "$300.00", img: "https://www.svgrepo.com/show/511330/apple-173.svg" },
        { id: 2, store: "Nike", date: "Oct 10, 2025", amount: "$180.00", status: "In Progress", progress: 3, nextDue: "Oct 24", nextAmount: "$45.00", img: "https://www.svgrepo.com/show/473739/nike.svg" },
        { id: 3, store: "Sephora", date: "Sep 28, 2025", amount: "$250.00", status: "Completed", progress: 4, nextDue: "-", nextAmount: "$0.00", img: "https://www.svgrepo.com/show/452099/sephora.svg" },
        { id: 4, store: "Zara", date: "Sep 15, 2025", amount: "$89.90", status: "Cancelled", progress: 0, nextDue: "-", nextAmount: "$0.00", img: "https://www.svgrepo.com/show/331652/zara.svg" },
    ];

    const filteredPayments = activeTab === 'All' ? payments : payments.filter(p => p.status === activeTab);

    return (
        <DashboardLayout>
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <h1 className="text-2xl font-bold text-[#0F172A]">My Payments</h1>
                    <button className="px-6 py-2.5 bg-[#0F172A] text-white font-bold rounded-xl hover:bg-opacity-90 transition-colors">
                        Make a Payment
                    </button>
                </div>

                {/* Filters and Search */}
                <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-full md:w-auto">
                        {['All', 'In Progress', 'Completed', 'Cancelled'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === tab ? 'bg-white text-[#0F172A] shadow-sm' : 'text-gray-500 hover:text-gray-900'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search store or amount..."
                                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                            />
                        </div>
                        <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-500">
                            <Filter size={18} />
                        </button>
                    </div>
                </div>

                {/* Payments List */}
                <div className="space-y-4">
                    {filteredPayments.map((payment) => (
                        <div key={payment.id} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
                            <div className="flex flex-col md:flex-row items-center gap-6">
                                {/* Store Info */}
                                <div className="flex items-center gap-4 w-full md:w-1/4">
                                    <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center p-2 border border-gray-100">
                                        <img src={payment.img} alt={payment.store} className="w-full h-full object-contain opacity-80" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#0F172A]">{payment.store}</h3>
                                        <p className="text-xs text-gray-500">{payment.date}</p>
                                    </div>
                                </div>

                                {/* Progress */}
                                <div className="flex-1 w-full">
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-gray-500">Total: <span className="text-[#0F172A] font-bold">{payment.amount}</span></span>
                                        <span className={`text-xs font-bold px-2 py-0.5 rounded ${payment.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                                payment.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                                    'bg-blue-100 text-blue-700'
                                            }`}>{payment.status}</span>
                                    </div>
                                    <div className="flex gap-1 h-2 mb-2">
                                        {[1, 2, 3, 4].map((step) => (
                                            <div
                                                key={step}
                                                className={`flex-1 rounded-full ${step <= payment.progress
                                                        ? 'bg-primary'
                                                        : payment.status === 'Cancelled' ? 'bg-gray-200' : 'bg-gray-100'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <p className="text-xs text-gray-500">
                                        {payment.status === 'In Progress' ? `${payment.progress} of 4 payments made` : payment.status}
                                    </p>
                                </div>

                                {/* Next Payment */}
                                <div className="w-full md:w-1/5 text-right md:text-left md:pl-8 border-l border-gray-100">
                                    {payment.status === 'In Progress' ? (
                                        <>
                                            <p className="text-xs text-gray-500">Next Payment</p>
                                            <p className="font-bold text-[#0F172A]">{payment.nextAmount}</p>
                                            <p className="text-xs text-orange-600 font-medium">{payment.nextDue}</p>
                                        </>
                                    ) : (
                                        <div className="flex items-center gap-2 text-gray-400">
                                            {payment.status === 'Completed' ? <CheckCircle size={18} /> : <XCircle size={18} />}
                                            <span className="text-sm font-medium">Archived</span>
                                        </div>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                                    {payment.status === 'In Progress' && (
                                        <button className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:bg-opacity-90 transition-colors whitespace-nowrap">
                                            Pay Now
                                        </button>
                                    )}
                                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg">
                                        <MoreVertical size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default PaymentsPage;

import React from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { Plus, CreditCard, Trash2, Edit2, ShieldCheck, Check } from 'lucide-react';

const PaymentMethodsPage = () => {
    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-[#0F172A]">Payment Methods</h1>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-[#0F172A] text-white font-bold rounded-xl hover:bg-opacity-90 transition-colors">
                        <Plus size={18} /> Add New Card
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    {/* Main Card */}
                    <div className="relative h-56 rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#334155] text-white p-6 shadow-2xl overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2" />

                        <div className="relative z-10 flex flex-col h-full justify-between">
                            <div className="flex justify-between items-start">
                                <img src="https://raw.githubusercontent.com/muhammederdem/credit-card-form/master/src/assets/images/chip.png" className="h-10 w-auto opacity-80" alt="chip" />
                                <div className="text-right">
                                    <h3 className="font-display font-bold text-lg tracking-widest italic">VISA</h3>
                                    <div className="flex items-center gap-1 text-xs text-primary bg-primary/10 px-2 py-1 rounded mt-1 w-fit ml-auto">
                                        <Check size={10} /> Default
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="font-mono text-2xl tracking-widest flex gap-4">
                                    <span>••••</span><span>••••</span><span>••••</span><span>4242</span>
                                </div>
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Card Holder</p>
                                        <p className="font-medium tracking-wide uppercase">John Doe</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Expires</p>
                                        <p className="font-medium tracking-wide">12/28</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Secondary Card */}
                    <div className="relative h-56 rounded-2xl bg-white border border-gray-200 p-6 flex flex-col justify-between hover:border-primary/50 transition-colors group">
                        <div className="flex justify-between items-start">
                            <div className="w-12 h-8 bg-gray-200 rounded" />
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"><Edit2 size={16} /></button>
                                <button className="p-2 hover:bg-red-50 rounded-lg text-red-500"><Trash2 size={16} /></button>
                            </div>
                        </div>

                        <div>
                            <div className="font-mono text-xl tracking-widest text-gray-400 mb-6 flex gap-4">
                                <span>••••</span><span>••••</span><span>••••</span><span>8892</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-500">
                                <span>Mastercard</span>
                                <span>Expires 09/26</span>
                            </div>
                        </div>

                        <button className="mt-4 w-full py-2 border border-dashed border-gray-300 rounded-lg text-sm font-medium text-gray-500 hover:text-[#0F172A] hover:border-[#0F172A] transition-colors">
                            Set as Default
                        </button>
                    </div>
                </div>

                {/* Bank Accounts */}
                <h2 className="text-xl font-bold text-[#0F172A] mb-6">Linked Bank Accounts</h2>
                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                    <div className="p-6 flex items-center justify-between border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                                C
                            </div>
                            <div>
                                <h3 className="font-bold text-[#0F172A]">Chase Checking</h3>
                                <p className="text-sm text-gray-500">**** 9921</p>
                            </div>
                        </div>
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full flex items-center gap-1">
                            <ShieldCheck size={12} /> Verified
                        </span>
                    </div>
                    <div className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                                B
                            </div>
                            <div>
                                <h3 className="font-bold text-[#0F172A]">Bank of America</h3>
                                <p className="text-sm text-gray-500">**** 2201</p>
                            </div>
                        </div>
                        <button className="text-sm font-bold text-gray-400 hover:text-red-500">Remove</button>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default PaymentMethodsPage;

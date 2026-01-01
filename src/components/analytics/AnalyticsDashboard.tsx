"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Target, TrendingUp, Award, Calendar } from 'lucide-react';

const monthlyData = [
    { name: 'Oct 2025', completion: 0 },
    { name: 'Nov 2025', completion: 0 },
    { name: 'Dec 2025', completion: 45 },
];

const dailyData = Array.from({ length: 31 }, (_, i) => ({
    day: i + 1,
    completed: i > 22 ? Math.floor(Math.random() * 3) : 0,
}));

export function AnalyticsDashboard() {
    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">Analytics</h1>
                <p className="text-slate-500 mt-1">Track your progress and identify patterns</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                        <Target size={24} />
                    </div>
                    <div>
                        <div className="text-sm text-slate-500">Active Habits</div>
                        <div className="text-2xl font-bold text-slate-800">2</div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <div className="text-sm text-slate-500">Avg. Completion</div>
                        <div className="text-2xl font-bold text-slate-800">4%</div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-yellow-50 text-yellow-600 rounded-xl">
                        <Award size={24} />
                    </div>
                    <div>
                        <div className="text-sm text-slate-500">Longest Streak</div>
                        <div className="text-2xl font-bold text-slate-800">1 days</div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                        <Calendar size={24} />
                    </div>
                    <div>
                        <div className="text-sm text-slate-500">Best Month</div>
                        <div className="text-2xl font-bold text-slate-800">Dec 2025</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Monthly Progress Trend</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <Tooltip
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="completion" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={60} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Top Performing Habits</h3>
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">1</div>
                            <div className="flex-1">
                                <div className="font-medium text-slate-800">Practicing DSA</div>
                                <div className="text-xs text-slate-500">0 day streak</div>
                            </div>
                            <div className="px-2 py-1 bg-gray-100 rounded text-xs font-medium text-slate-600">10%</div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">2</div>
                            <div className="flex-1">
                                <div className="font-medium text-slate-800">Learning AI</div>
                                <div className="text-xs text-slate-500">1 day streak</div>
                            </div>
                            <div className="px-2 py-1 bg-gray-100 rounded text-xs font-medium text-slate-600">6%</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-slate-800 mb-2">Daily Activity (Last 90 Days)</h3>
                <p className="text-sm text-slate-500 mb-6">Number of habits completed each day</p>
                <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={dailyData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Line type="monotone" dataKey="completed" stroke="#6366f1" strokeWidth={2} dot={{ r: 3, fill: '#6366f1', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}

"use client";

import { useState, useEffect, useMemo } from "react";
import { format, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, subDays } from "date-fns";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Target, TrendingUp, Award, Calendar } from 'lucide-react';
import { Habit } from "@/types";

export function AnalyticsDashboard() {
    const [habits, setHabits] = useState<Habit[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchHabits();
    }, []);

    const fetchHabits = async () => {
        try {
            const res = await fetch('/api/habits');
            const data = await res.json();
            setHabits(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Failed to fetch habits:', error);
            setHabits([]);
        } finally {
            setIsLoading(false);
        }
    };

    // Calculate monthly data for last 3 months
    const monthlyData = useMemo(() => {
        const months = [];
        for (let i = 2; i >= 0; i--) {
            const monthDate = subMonths(new Date(), i);
            const monthStr = format(monthDate, 'yyyy-MM');
            const monthName = format(monthDate, 'MMM yyyy');

            const daysInMonth = eachDayOfInterval({
                start: startOfMonth(monthDate),
                end: endOfMonth(monthDate),
            }).length;

            let totalCompleted = 0;
            habits.forEach(habit => {
                habit.completedDates.forEach(d => {
                    if (d.startsWith(monthStr)) totalCompleted++;
                });
            });

            const totalPossible = habits.length * daysInMonth;
            const completion = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0;

            months.push({ name: monthName, completion });
        }
        return months;
    }, [habits]);

    // Calculate daily data for last 30 days
    const dailyData = useMemo(() => {
        const days = [];
        for (let i = 29; i >= 0; i--) {
            const date = subDays(new Date(), i);
            const dateStr = format(date, 'yyyy-MM-dd');
            const completed = habits.filter(h =>
                h.completedDates.some(d => d.startsWith(dateStr))
            ).length;
            days.push({ day: format(date, 'd'), completed });
        }
        return days;
    }, [habits]);

    // Calculate stats
    const stats = useMemo(() => {
        const activeHabits = habits.length;

        // Average completion rate for current month
        const currentMonth = format(new Date(), 'yyyy-MM');
        const daysInCurrentMonth = eachDayOfInterval({
            start: startOfMonth(new Date()),
            end: endOfMonth(new Date()),
        }).length;

        let totalCompleted = 0;
        habits.forEach(habit => {
            habit.completedDates.forEach(d => {
                if (d.startsWith(currentMonth)) totalCompleted++;
            });
        });
        const totalPossible = habits.length * daysInCurrentMonth;
        const avgCompletion = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0;

        // Calculate longest streak across all habits
        let longestStreak = 0;
        habits.forEach(habit => {
            if (habit.streak && habit.streak > longestStreak) {
                longestStreak = habit.streak;
            }
        });

        // Find best month
        let bestMonth = 'N/A';
        let bestCompletion = 0;
        monthlyData.forEach(m => {
            if (m.completion > bestCompletion) {
                bestCompletion = m.completion;
                bestMonth = m.name;
            }
        });

        return { activeHabits, avgCompletion, longestStreak, bestMonth };
    }, [habits, monthlyData]);

    // Sort habits by completion rate
    const topHabits = useMemo(() => {
        const currentMonth = format(new Date(), 'yyyy-MM');
        const daysInCurrentMonth = eachDayOfInterval({
            start: startOfMonth(new Date()),
            end: endOfMonth(new Date()),
        }).length;

        return habits
            .map(habit => {
                const completedThisMonth = habit.completedDates.filter(d => d.startsWith(currentMonth)).length;
                const rate = Math.round((completedThisMonth / daysInCurrentMonth) * 100);
                return { ...habit, rate };
            })
            .sort((a, b) => b.rate - a.rate)
            .slice(0, 3);
    }, [habits]);

    if (isLoading) {
        return <div className="p-10 text-center text-slate-500">Loading analytics...</div>;
    }

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-6">
            <div className="mb-6 md:mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Analytics</h1>
                <p className="text-sm md:text-base text-slate-500 mt-1">Track your progress and identify patterns</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3 md:gap-4">
                    <div className="p-2 md:p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                        <Target size={20} className="md:w-6 md:h-6" />
                    </div>
                    <div>
                        <div className="text-[10px] md:text-sm text-slate-500">Active Habits</div>
                        <div className="text-lg md:text-2xl font-bold text-slate-800">{stats.activeHabits}</div>
                    </div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3 md:gap-4">
                    <div className="p-2 md:p-3 bg-green-50 text-green-600 rounded-xl">
                        <TrendingUp size={20} className="md:w-6 md:h-6" />
                    </div>
                    <div>
                        <div className="text-[10px] md:text-sm text-slate-500">Avg. Completion</div>
                        <div className="text-lg md:text-2xl font-bold text-slate-800">{stats.avgCompletion}%</div>
                    </div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3 md:gap-4">
                    <div className="p-2 md:p-3 bg-yellow-50 text-yellow-600 rounded-xl">
                        <Award size={20} className="md:w-6 md:h-6" />
                    </div>
                    <div>
                        <div className="text-[10px] md:text-sm text-slate-500">Longest Streak</div>
                        <div className="text-lg md:text-2xl font-bold text-slate-800">{stats.longestStreak}d</div>
                    </div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3 md:gap-4">
                    <div className="p-2 md:p-3 bg-purple-50 text-purple-600 rounded-xl">
                        <Calendar size={20} className="md:w-6 md:h-6" />
                    </div>
                    <div>
                        <div className="text-[10px] md:text-sm text-slate-500">Best Month</div>
                        <div className="text-lg md:text-2xl font-bold text-slate-800 truncate max-w-[80px] md:max-w-none">{stats.bestMonth}</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
                <div className="lg:col-span-2 bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="text-base md:text-lg font-bold text-slate-800 mb-6">Monthly Progress Trend</h3>
                    <div className="h-[250px] md:h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                                <Tooltip
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                                />
                                <Bar dataKey="completion" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="text-base md:text-lg font-bold text-slate-800 mb-6">Top Performing Habits</h3>
                    <div className="space-y-4 md:space-y-6">
                        {topHabits.length === 0 ? (
                            <div className="text-slate-400 text-sm text-center py-4">No habits yet</div>
                        ) : (
                            topHabits.map((habit, index) => (
                                <div key={habit.id} className="flex items-center gap-4">
                                    <div className={`w-8 h-8 rounded-full ${index === 0 ? 'bg-indigo-100' : 'bg-indigo-50'} text-indigo-600 flex items-center justify-center font-bold text-sm`}>
                                        {index + 1}
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-medium text-slate-800">{habit.name}</div>
                                        <div className="text-xs text-slate-500">{habit.streak || 0} day streak</div>
                                    </div>
                                    <div className="px-2 py-1 bg-gray-100 rounded text-xs font-medium text-slate-600">{habit.rate}%</div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-base md:text-lg font-bold text-slate-800 mb-1">Daily Activity (Last 30 Days)</h3>
                <p className="text-xs md:text-sm text-slate-500 mb-6">Number of habits completed each day</p>
                <div className="h-[180px] md:h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={dailyData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                            />
                            <Line type="monotone" dataKey="completed" stroke="#6366f1" strokeWidth={2} dot={{ r: 2, fill: '#6366f1', strokeWidth: 0 }} activeDot={{ r: 4 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}

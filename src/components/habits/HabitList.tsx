"use client";

import { useState, useEffect } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, getDaysInMonth, getDate } from "date-fns";
import { ChevronLeft, ChevronRight, Plus, Check } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Habit } from "@/types";
import { AddHabitModal } from "./AddHabitModal";
import { EditHabitModal } from "./EditHabitModal";
import { cn } from "@/lib/utils";

export function HabitList() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [habits, setHabits] = useState<Habit[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchHabits();
    }, []);

    const fetchHabits = async () => {
        try {
            const res = await fetch('/api/habits');
            const data = await res.json();
            setHabits(data);
        } catch (error) {
            console.error('Failed to fetch habits:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const toggleHabit = async (id: string, date: Date) => {
        const dateString = format(date, 'yyyy-MM-dd');
        const habit = habits.find(h => h.id === id);
        if (!habit) return;

        const isCompleted = habit.completedDates.some(d => d.startsWith(dateString));
        let newCompletedDates;

        if (isCompleted) {
            newCompletedDates = habit.completedDates.filter(d => !d.startsWith(dateString));
        } else {
            newCompletedDates = [...habit.completedDates, dateString];
        }

        setHabits(prev => prev.map(h => {
            if (h.id === id) {
                return { ...h, completedDates: newCompletedDates };
            }
            return h;
        }));

        try {
            await fetch(`/api/habits/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ completedDates: newCompletedDates }),
            });
        } catch (error) {
            console.error('Failed to update habit:', error);
        }
    };

    const handleAddHabit = async (newHabitData: Omit<Habit, "id" | "completedDates" | "streak">) => {
        try {
            const res = await fetch('/api/habits', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newHabitData),
            });
            const newHabit = await res.json();
            setHabits([...habits, newHabit]);
        } catch (error) {
            console.error('Failed to create habit:', error);
        }
    };

    const handleUpdateHabit = async (id: string, updatedData: Partial<Habit>) => {
        try {
            const res = await fetch(`/api/habits/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedData),
            });
            const updatedHabit = await res.json();
            setHabits(prev => prev.map(h => h.id === id ? updatedHabit : h));
        } catch (error) {
            console.error('Failed to update habit:', error);
        }
    };

    const handleDeleteHabit = async (id: string) => {
        try {
            await fetch(`/api/habits/${id}`, {
                method: 'DELETE',
            });
            setHabits(prev => prev.filter(h => h.id !== id));
        } catch (error) {
            console.error('Failed to delete habit:', error);
        }
    };

    const openEditModal = (habit: Habit) => {
        setSelectedHabit(habit);
        setIsEditModalOpen(true);
    };

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

    const handlePrevMonth = () => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)));
    const handleNextMonth = () => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)));

    const totalCompleted = habits.reduce((acc, habit) => {
        return acc + habit.completedDates.filter(d => d.startsWith(format(currentDate, 'yyyy-MM'))).length;
    }, 0);

    const totalPossible = habits.length * daysInMonth.length;
    const averageRate = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0;

    const chartData = daysInMonth.map(day => {
        const dateStr = format(day, 'yyyy-MM-dd');
        const completedCount = habits.filter(h => h.completedDates.some(d => d.startsWith(dateStr))).length;
        return {
            day: format(day, 'dd'),
            completed: completedCount
        };
    });

    if (isLoading) {
        return <div className="p-10 text-center text-slate-500">Loading dashboard...</div>;
    }

    return (
        <div className="max-w-[1400px] mx-auto p-4 md:p-6 space-y-6 md:space-y-8">
            <div className="mb-2">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-800">ZenTrack</h1>
                <p className="text-sm md:text-base text-slate-500 mt-1">Track your daily habits and build consistency</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6">
                <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100 overflow-hidden">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div className="flex items-center justify-between sm:justify-start gap-4 bg-gray-50 rounded-lg p-1 w-full sm:w-auto">
                            <button onClick={handlePrevMonth} className="p-2 hover:bg-white rounded-md shadow-sm transition-all text-slate-500">
                                <ChevronLeft size={18} />
                            </button>
                            <span className="font-bold text-slate-800 min-w-[120px] sm:min-w-[140px] text-center text-sm sm:text-base">
                                {format(currentDate, "MMMM yyyy")}
                            </span>
                            <button onClick={handleNextMonth} className="p-2 hover:bg-white rounded-md shadow-sm transition-all text-slate-500">
                                <ChevronRight size={18} />
                            </button>
                        </div>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-indigo-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 shadow-sm w-full sm:w-auto text-sm sm:text-base"
                        >
                            <Plus size={18} />
                            <span>Add Habit</span>
                        </button>
                    </div>

                    <div className="overflow-x-auto pb-4 -mx-4 md:mx-0 px-4 md:px-0">
                        <div className="min-w-[700px] md:min-w-[800px]">
                            <div className="flex mb-4">
                                <div className="w-32 md:w-48 flex-shrink-0 font-medium text-slate-400 text-xs md:text-sm pl-2 sticky left-0 z-10 bg-white">Habit</div>
                                <div className="flex-1 flex justify-between gap-1 md:gap-2">
                                    {daysInMonth.map(day => (
                                        <div key={day.toString()} className="w-6 md:w-8 flex-shrink-0 text-center text-[10px] md:text-xs text-slate-400">
                                            {format(day, 'd')}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3">
                                {habits.length === 0 ? (
                                    <div className="text-center py-10 text-slate-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                        No habits added yet. Click "Add Habit" to start.
                                    </div>
                                ) : (
                                    habits.map(habit => (
                                        <div key={habit.id} className="flex items-center group hover:bg-gray-50 rounded-lg p-2 transition-colors -mx-2">
                                            <div
                                                className="w-32 md:w-48 flex-shrink-0 flex items-center gap-2 md:gap-3 sticky left-0 z-10 bg-white group-hover:bg-gray-50 transition-colors cursor-pointer"
                                                onClick={() => openEditModal(habit)}
                                            >
                                                <span className="text-lg md:text-xl bg-white p-1 md:p-1.5 rounded-md shadow-sm border border-gray-100 group-hover:border-indigo-200 transition-all">{habit.icon}</span>
                                                <span className="font-medium text-slate-700 truncate pr-2 md:pr-4 group-hover:text-indigo-600 transition-colors text-xs md:text-sm">{habit.name}</span>
                                            </div>
                                            <div className="flex-1 flex justify-between gap-1 md:gap-2">
                                                {daysInMonth.map(day => {
                                                    const dateStr = format(day, 'yyyy-MM-dd');
                                                    const isCompleted = habit.completedDates.some(d => d.startsWith(dateStr));
                                                    return (
                                                        <button
                                                            key={day.toString()}
                                                            onClick={() => toggleHabit(habit.id, day)}
                                                            className={cn(
                                                                "w-6 h-6 md:w-8 md:h-8 flex-shrink-0 rounded-md md:rounded-lg border flex items-center justify-center transition-all duration-200",
                                                                isCompleted
                                                                    ? "bg-black border-black text-white shadow-sm scale-90"
                                                                    : "bg-white border-gray-200 text-transparent hover:border-gray-300 hover:bg-gray-50"
                                                            )}
                                                        >
                                                            <Check size={14} strokeWidth={3} />
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="p-1.5 bg-gray-100 rounded-md">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-700"><path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></svg>
                        </div>
                        <h3 className="font-bold text-slate-800 text-sm md:text-base">Overall Progress</h3>
                    </div>

                    <div className="space-y-6">
                        {habits.slice(0, 5).map(habit => {
                            const completedInMonth = habit.completedDates.filter(d => d.startsWith(format(currentDate, 'yyyy-MM'))).length;
                            const progress = Math.round((completedInMonth / daysInMonth.length) * 100);

                            return (
                                <div key={habit.id}>
                                    <div className="flex justify-between text-xs md:text-sm mb-2">
                                        <div
                                            className="flex items-center gap-2 cursor-pointer group"
                                            onClick={() => openEditModal(habit)}
                                        >
                                            <span>{habit.icon}</span>
                                            <span className="font-medium text-slate-700 group-hover:text-indigo-600 transition-colors truncate max-w-[120px] md:max-w-none">{habit.name}</span>
                                        </div>
                                        <span className="font-bold text-slate-600">{progress}%</span>
                                    </div>
                                    <div className="h-1.5 md:h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-slate-800 rounded-full transition-all duration-500"
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>
                                    <div className="text-[10px] md:text-xs text-slate-400 mt-1">
                                        {completedInMonth} of {daysInMonth.length} days
                                    </div>
                                </div>
                            );
                        })}
                        {habits.length === 0 && (
                            <div className="text-center text-slate-400 text-xs md:text-sm py-4">No habits to show progress.</div>
                        )}
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
                <div className="mb-6">
                    <div className="flex items-center gap-2 mb-1">
                        <div className="p-1.5 bg-gray-100 rounded-md">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-700"><path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></svg>
                        </div>
                        <h3 className="font-bold text-slate-800 text-sm md:text-base">Daily Progress</h3>
                    </div>
                    <p className="text-xs md:text-sm text-slate-500">Track how many habits you complete each day this month</p>
                </div>

                <div className="h-[200px] w-full mb-8">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis
                                dataKey="day"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#94a3b8', fontSize: 10 }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#94a3b8', fontSize: 10 }}
                            />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                                cursor={{ stroke: '#6366f1', strokeWidth: 2, strokeDasharray: '5 5' }}
                            />
                            <Line
                                type="monotone"
                                dataKey="completed"
                                stroke="#4f46e5"
                                strokeWidth={3}
                                dot={{ fill: '#4f46e5', strokeWidth: 2, r: 3, stroke: '#fff' }}
                                activeDot={{ r: 5, strokeWidth: 0 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                    <div className="bg-indigo-50 p-3 md:p-4 rounded-xl border border-indigo-100">
                        <div className="text-xl md:text-2xl font-bold text-indigo-600 mb-1">{totalCompleted}</div>
                        <div className="text-[10px] md:text-sm text-indigo-600/80 font-medium">Total Completed</div>
                    </div>
                    <div className="bg-emerald-50 p-3 md:p-4 rounded-xl border border-emerald-100">
                        <div className="text-xl md:text-2xl font-bold text-emerald-600 mb-1">{averageRate}%</div>
                        <div className="text-[10px] md:text-sm text-emerald-600/80 font-medium">Average Rate</div>
                    </div>
                    <div className="bg-purple-50 p-3 md:p-4 rounded-xl border border-purple-100">
                        <div className="text-xl md:text-2xl font-bold text-purple-600 mb-1">
                            {chartData.reduce((max, curr) => curr.completed > max ? curr.completed : max, 0)}
                        </div>
                        <div className="text-[10px] md:text-sm text-purple-600/80 font-medium">Best Day</div>
                    </div>
                    <div className="bg-orange-50 p-3 md:p-4 rounded-xl border border-orange-100">
                        <div className="text-xl md:text-2xl font-bold text-orange-600 mb-1">
                            {chartData.filter(d => d.completed > 0).length}
                        </div>
                        <div className="text-[10px] md:text-sm text-orange-600/80 font-medium">Active Days</div>
                    </div>
                </div>
            </div>

            <AddHabitModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={handleAddHabit}
            />

            <EditHabitModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                habit={selectedHabit}
                onUpdate={handleUpdateHabit}
                onDelete={handleDeleteHabit}
            />
        </div>
    );
}

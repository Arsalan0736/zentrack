"use client";

import { useState, useEffect, useMemo } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, differenceInDays, parseISO } from "date-fns";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { JournalEntry } from "@/types";
import { JournalEntryForm } from "./JournalEntryForm";

export function JournalView() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [entries, setEntries] = useState<JournalEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);

    useEffect(() => {
        fetchEntries();
    }, []);

    const fetchEntries = async () => {
        try {
            const res = await fetch('/api/journal');
            const data = await res.json();
            setEntries(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Failed to fetch journal entries:', error);
            setEntries([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveEntry = async (entry: Omit<JournalEntry, 'id'>) => {
        const res = await fetch('/api/journal', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(entry),
        });
        const saved = await res.json();
        setEntries(prev => [saved, ...prev]);
        setShowForm(false);
        setEditingEntry(null);
    };

    const handleUpdateEntry = async (id: string, updates: Partial<JournalEntry>) => {
        const res = await fetch(`/api/journal/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updates),
        });
        const updated = await res.json();
        setEntries(prev => prev.map(e => e.id === id ? updated : e));
        setShowForm(false);
        setEditingEntry(null);
    };

    const handleOpenEntry = (date: Date) => {
        const entry = getEntryForDate(date);
        setSelectedDate(date);
        if (entry) {
            setEditingEntry(entry);
        } else {
            setEditingEntry(null);
        }
        setShowForm(true);
    };

    // Calculate streaks
    const { currentStreak, bestStreak } = useMemo(() => {
        if (entries.length === 0) return { currentStreak: 0, bestStreak: 0 };

        const sortedDates = entries
            .map(e => e.date.split('T')[0])
            .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

        const uniqueDates = [...new Set(sortedDates)];

        let current = 0;
        let best = 0;
        let streak = 0;

        const today = format(new Date(), 'yyyy-MM-dd');
        const yesterday = format(new Date(Date.now() - 86400000), 'yyyy-MM-dd');

        if (uniqueDates[0] === today || uniqueDates[0] === yesterday) {
            for (let i = 0; i < uniqueDates.length; i++) {
                const expectedDate = format(new Date(Date.now() - i * 86400000), 'yyyy-MM-dd');
                if (uniqueDates.includes(expectedDate)) {
                    current++;
                } else if (i > 0) {
                    break;
                }
            }
        }

        for (let i = 0; i < uniqueDates.length; i++) {
            if (i === 0) {
                streak = 1;
            } else {
                const diff = differenceInDays(
                    parseISO(uniqueDates[i - 1]),
                    parseISO(uniqueDates[i])
                );
                if (diff === 1) {
                    streak++;
                } else {
                    best = Math.max(best, streak);
                    streak = 1;
                }
            }
        }
        best = Math.max(best, streak);

        return { currentStreak: current, bestStreak: best };
    }, [entries]);

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1));
    const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));

    const entriesThisMonth = useMemo(() => {
        return entries.filter(e => {
            try {
                return isSameMonth(new Date(e.date), currentDate);
            } catch {
                return false;
            }
        }).length;
    }, [entries, currentDate]);

    const getEntryForDate = (date: Date) => {
        const dateString = format(date, 'yyyy-MM-dd');
        return entries.find(e => e.date.startsWith(dateString));
    };

    if (isLoading) {
        return <div className="p-10 text-center text-slate-500">Loading journal...</div>;
    }

    // Show form view
    if (showForm) {
        return (
            <JournalEntryForm
                onBack={() => {
                    setShowForm(false);
                    setEditingEntry(null);
                }}
                onSave={handleSaveEntry}
                onUpdate={handleUpdateEntry}
                initialDate={selectedDate}
                existingEntry={editingEntry}
            />
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">My Journal</h1>
                    <p className="text-slate-500 mt-1">Reflect on your journey, one day at a time</p>
                </div>
                <button
                    onClick={() => {
                        setSelectedDate(new Date());
                        setEditingEntry(null);
                        setShowForm(true);
                    }}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
                >
                    <Plus size={20} />
                    <span>New Entry</span>
                </button>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-sm text-slate-500 mb-1">Total Entries</div>
                    <div className="text-2xl font-bold text-slate-800">{entries.length}</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-sm text-slate-500 mb-1">Current Streak</div>
                    <div className="text-2xl font-bold text-green-600">{currentStreak} days</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-sm text-slate-500 mb-1">Best Streak</div>
                    <div className="text-2xl font-bold text-blue-600">{bestStreak} days</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-sm text-slate-500 mb-1">This Month</div>
                    <div className="text-2xl font-bold text-orange-600">{entriesThisMonth}</div>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
                        <button className="px-3 py-1 bg-white rounded-md shadow-sm text-sm font-medium text-slate-800">Calendar</button>
                        <button className="px-3 py-1 text-sm font-medium text-slate-500 hover:text-slate-700">Tiles</button>
                        <button className="px-3 py-1 text-sm font-medium text-slate-500 hover:text-slate-700">List</button>
                    </div>

                    <div className="flex items-center gap-4">
                        <button onClick={handlePrevMonth} className="p-1 hover:bg-gray-100 rounded-full text-slate-500">
                            <ChevronLeft size={20} />
                        </button>
                        <span className="font-bold text-slate-800 min-w-[120px] text-center">
                            {format(currentDate, "MMMM yyyy")}
                        </span>
                        <button onClick={handleNextMonth} className="p-1 hover:bg-gray-100 rounded-full text-slate-500">
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-4">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                        <div key={`${day}-${i}`} className="text-center text-xs font-medium text-slate-400 py-2">
                            {day}
                        </div>
                    ))}

                    {Array.from({ length: monthStart.getDay() }).map((_, i) => (
                        <div key={`empty-${i}`} />
                    ))}

                    {days.map(date => {
                        const isSelected = isSameDay(date, selectedDate);
                        const isToday = isSameDay(date, new Date());
                        const entry = getEntryForDate(date);

                        return (
                            <button
                                key={date.toISOString()}
                                onClick={() => handleOpenEntry(date)}
                                className={cn(
                                    "h-24 rounded-xl border flex flex-col items-start justify-between p-3 transition-all hover:border-indigo-300 cursor-pointer",
                                    isSelected ? "border-indigo-600 ring-1 ring-indigo-600 bg-indigo-50" : "border-gray-100",
                                    isToday && !isSelected && "bg-gray-50",
                                    entry && "bg-gradient-to-br from-orange-50 to-white"
                                )}
                            >
                                <span className={cn(
                                    "text-sm font-medium",
                                    isToday ? "text-indigo-600" : "text-slate-700"
                                )}>
                                    {format(date, "d")}
                                </span>

                                {entry && (
                                    <div className="w-full">
                                        <div className="flex items-center gap-1 mb-1">
                                            <div className="h-1.5 w-1.5 rounded-full bg-orange-400"></div>
                                            <span className="text-xs text-slate-400 truncate">
                                                {entry.mood === 'great' ? '😄' :
                                                    entry.mood === 'good' ? '🙂' :
                                                        entry.mood === 'okay' ? '😐' :
                                                            entry.mood === 'bad' ? '😟' : '😢'}
                                            </span>
                                        </div>
                                        <div className="h-1 w-full bg-orange-200 rounded-full"></div>
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

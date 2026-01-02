"use client";

import { useState, useEffect, useMemo } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, differenceInDays, parseISO } from "date-fns";
import { ChevronLeft, ChevronRight, Plus, Book, TrendingUp, CalendarIcon, Star } from "lucide-react";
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

    const getMoodEmoji = (mood: string) => {
        switch (mood) {
            case 'great': return '😄';
            case 'good': return '🙂';
            case 'okay': return '😐';
            case 'bad': return '😟';
            case 'terrible': return '😢';
            default: return '😐';
        }
    };

    const stats = {
        totalEntries: entries.length,
        thisMonth: entriesThisMonth,
        streak: currentStreak,
        avgMood: entries.length > 0
            ? (entries.reduce((acc, curr) => {
                const moodMap: Record<string, number> = { great: 5, good: 4, okay: 3, bad: 2, terrible: 1 };
                return acc + (moodMap[curr.mood] || 3);
            }, 0) / entries.length).toFixed(1)
            : 0
    };

    return (
        <div className="max-w-[1400px] mx-auto p-4 md:p-6 space-y-6 md:space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Journal</h1>
                    <p className="text-sm md:text-base text-slate-500 mt-1">Reflect on your journey and capture your thoughts</p>
                </div>
                <button
                    onClick={() => {
                        setSelectedDate(new Date());
                        setEditingEntry(null);
                        setShowForm(true);
                    }}
                    className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 active:scale-95 w-full sm:w-auto"
                >
                    <Plus size={20} />
                    <span>New Entry</span>
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="text-slate-400 mb-1"><Book size={20} /></div>
                    <div className="text-2xl md:text-3xl font-bold text-slate-800">{stats.totalEntries}</div>
                    <div className="text-xs md:text-sm text-slate-500 font-medium">Total Entries</div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="text-emerald-500 mb-1"><TrendingUp size={20} /></div>
                    <div className="text-2xl md:text-3xl font-bold text-slate-800">{stats.thisMonth}</div>
                    <div className="text-xs md:text-sm text-slate-500 font-medium">This Month</div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="text-orange-500 mb-1"><CalendarIcon size={20} /></div>
                    <div className="text-2xl md:text-3xl font-bold text-slate-800">{stats.streak}</div>
                    <div className="text-xs md:text-sm text-slate-500 font-medium">Day Streak</div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="text-indigo-500 mb-1"><Star size={20} /></div>
                    <div className="text-2xl md:text-3xl font-bold text-slate-800">{stats.avgMood}/5</div>
                    <div className="text-xs md:text-sm text-slate-500 font-medium">Avg. Mood</div>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 md:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                        <div className="flex items-center justify-between sm:justify-start gap-4 bg-gray-50 rounded-xl p-1.5 w-full sm:w-auto">
                            <button onClick={handlePrevMonth} className="p-2 hover:bg-white rounded-lg shadow-sm transition-all text-slate-400 hover:text-indigo-600">
                                <ChevronLeft size={20} />
                            </button>
                            <span className="font-bold text-slate-800 min-w-[140px] sm:min-w-[180px] text-center text-sm sm:text-base">
                                {format(currentDate, "MMMM yyyy")}
                            </span>
                            <button onClick={handleNextMonth} className="p-2 hover:bg-white rounded-lg shadow-sm transition-all text-slate-400 hover:text-indigo-600">
                                <ChevronRight size={20} />
                            </button>
                        </div>

                        <div className="flex items-center justify-center gap-2 bg-gray-50 rounded-xl p-1.5 w-full sm:w-auto">
                            <button
                                className="px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-all bg-white text-indigo-600 shadow-sm"
                            >
                                Calendar
                            </button>
                            <button
                                className="px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-all text-slate-400 hover:text-slate-600"
                            >
                                List
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-1 md:gap-4">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div key={day} className="text-center text-[10px] md:text-sm font-bold text-slate-400 py-2">
                                {day}
                            </div>
                        ))}

                        {Array.from({ length: monthStart.getDay() }).map((_, i) => (
                            <div key={`empty-${i}`} />
                        ))}

                        {days.map((day) => {
                            const entry = getEntryForDate(day);
                            const isSelected = isSameDay(day, selectedDate);
                            const isToday = isSameDay(day, new Date());

                            return (
                                <button
                                    key={day.toString()}
                                    onClick={() => handleOpenEntry(day)}
                                    className={cn(
                                        "aspect-square p-1 md:p-4 rounded-xl md:rounded-2xl border transition-all relative group flex flex-col items-center justify-center",
                                        entry ? "bg-indigo-50/50 border-indigo-100" : "bg-white border-gray-50 hover:border-gray-200",
                                        isSelected ? "ring-2 ring-indigo-600 ring-offset-2" : "",
                                        isToday && !isSelected ? "bg-gray-50" : ""
                                    )}
                                >
                                    <span className={cn(
                                        "font-bold text-xs md:text-lg absolute top-1 left-1 md:top-2 md:left-2",
                                        entry ? "text-indigo-600" : "text-slate-300"
                                    )}>
                                        {format(day, 'd')}
                                    </span>
                                    {entry && (
                                        <div className="flex flex-col items-center justify-center">
                                            <span className="text-lg md:text-2xl">{getMoodEmoji(entry.mood)}</span>
                                            <p className="mt-1 md:mt-2 text-[10px] md:text-xs text-slate-500 line-clamp-1 hidden sm:block">
                                                {entry.content}
                                            </p>
                                        </div>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}

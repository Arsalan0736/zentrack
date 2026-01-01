"use client";

import { useState, useEffect } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from "date-fns";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { JournalEntry } from "@/types";

export function JournalView() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [entries, setEntries] = useState<JournalEntry[]>([]);

    useEffect(() => {
        fetchEntries();
    }, []);

    const fetchEntries = async () => {
        try {
            const res = await fetch('/api/journal');
            const data = await res.json();
            setEntries(data);
        } catch (error) {
            console.error('Failed to fetch journal entries:', error);
        }
    };

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1));
    const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));

    const getEntryForDate = (date: Date) => {
        // Simple string comparison for now, assuming date stored as ISO string or YYYY-MM-DD
        // The API/Store saves whatever is passed. The Mock data used ISO strings.
        // Let's assume we store YYYY-MM-DD for simplicity in new entries, but handle ISO.
        const dateString = format(date, 'yyyy-MM-dd');
        return entries.find(e => e.date.startsWith(dateString));
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">My Journal</h1>
                    <p className="text-slate-500 mt-1">Reflect on your journey, one day at a time</p>
                </div>
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2">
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
                    <div className="text-2xl font-bold text-green-600">0 days</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-sm text-slate-500 mb-1">Best Streak</div>
                    <div className="text-2xl font-bold text-blue-600">0 days</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-sm text-slate-500 mb-1">This Month</div>
                    <div className="text-2xl font-bold text-orange-600">
                        {entries.filter(e => isSameMonth(new Date(e.date), currentDate)).length}
                    </div>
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
                                onClick={() => setSelectedDate(date)}
                                className={cn(
                                    "h-24 rounded-xl border flex flex-col items-start justify-between p-3 transition-all hover:border-indigo-300",
                                    isSelected ? "border-indigo-600 ring-1 ring-indigo-600 bg-indigo-50" : "border-gray-100",
                                    isToday && !isSelected && "bg-gray-50"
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
                                        <div className="h-1.5 w-1.5 rounded-full bg-orange-400 ml-auto mb-1"></div>
                                        <div className="h-1 w-full bg-gray-200 rounded-full mb-1"></div>
                                        <div className="h-1 w-2/3 bg-gray-200 rounded-full"></div>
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

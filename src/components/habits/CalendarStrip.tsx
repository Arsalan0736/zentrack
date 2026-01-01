"use client";

import { useState } from "react";
import { format, addDays, subDays, isSameDay } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CalendarStripProps {
    selectedDate: Date;
    onSelectDate: (date: Date) => void;
    onAddHabit: () => void;
}

export function CalendarStrip({ selectedDate, onSelectDate, onAddHabit }: CalendarStripProps) {
    const [startDate, setStartDate] = useState(subDays(new Date(), 3));

    const dates = Array.from({ length: 7 }, (_, i) => addDays(startDate, i));

    const handlePrev = () => setStartDate(subDays(startDate, 7));
    const handleNext = () => setStartDate(addDays(startDate, 7));

    return (
        <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <div className="flex items-center gap-4">
                <button onClick={handlePrev} className="p-2 hover:bg-gray-100 rounded-full text-slate-500">
                    <ChevronLeft size={20} />
                </button>
                <h2 className="text-lg font-bold text-slate-800 min-w-[140px] text-center">
                    {format(selectedDate, "MMMM yyyy")}
                </h2>
                <button onClick={handleNext} className="p-2 hover:bg-gray-100 rounded-full text-slate-500">
                    <ChevronRight size={20} />
                </button>
            </div>

            <div className="flex gap-2">
                {dates.map((date) => {
                    const isSelected = isSameDay(date, selectedDate);
                    const isToday = isSameDay(date, new Date());

                    return (
                        <button
                            key={date.toISOString()}
                            onClick={() => onSelectDate(date)}
                            className={cn(
                                "flex flex-col items-center justify-center w-12 h-14 rounded-xl transition-all",
                                isSelected
                                    ? "bg-indigo-600 text-white shadow-md scale-105"
                                    : "hover:bg-gray-50 text-slate-600",
                                isToday && !isSelected && "border border-indigo-200 bg-indigo-50"
                            )}
                        >
                            <span className="text-xs font-medium opacity-80">{format(date, "EEE")}</span>
                            <span className="text-lg font-bold">{format(date, "d")}</span>
                        </button>
                    );
                })}
            </div>

            <button
                onClick={onAddHabit}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >
                <span>+ Add Habit</span>
            </button>
        </div>
    );
}

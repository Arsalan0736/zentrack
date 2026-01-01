"use client";

import { Habit } from "@/types";
import { Check, Flame } from "lucide-react";
import { cn } from "@/lib/utils"; // I need to create this utility or use clsx directly

interface HabitItemProps {
    habit: Habit;
    date: Date;
    onToggle: (id: string, date: Date) => void;
}

export function HabitItem({ habit, date, onToggle }: HabitItemProps) {
    const dateString = date.toISOString().split('T')[0];
    const isCompleted = habit.completedDates.includes(dateString);

    return (
        <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow mb-3">
            <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${habit.color} bg-opacity-10 text-xl`}>
                    {habit.icon}
                </div>
                <div>
                    <h3 className="font-semibold text-slate-800">{habit.name}</h3>
                    {habit.description && (
                        <p className="text-sm text-slate-500">{habit.description}</p>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-1 text-orange-500 font-medium">
                    <Flame size={18} />
                    <span>{habit.streak} days</span>
                </div>

                <button
                    onClick={() => onToggle(habit.id, date)}
                    className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200",
                        isCompleted
                            ? "bg-indigo-600 text-white"
                            : "bg-gray-100 text-gray-300 hover:bg-gray-200"
                    )}
                >
                    <Check size={18} strokeWidth={3} />
                </button>
            </div>
        </div>
    );
}

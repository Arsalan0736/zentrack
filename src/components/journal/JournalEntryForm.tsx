"use client";

import { useState, useEffect } from "react";
import { format, addDays, subDays } from "date-fns";
import { ChevronLeft, ChevronRight, ArrowLeft, Save } from "lucide-react";
import { cn } from "@/lib/utils";
import { JournalEntry, Mood } from "@/types";

interface JournalEntryFormProps {
    onBack: () => void;
    onSave: (entry: Omit<JournalEntry, 'id'>) => Promise<void>;
    onUpdate?: (id: string, entry: Partial<JournalEntry>) => Promise<void>;
    initialDate?: Date;
    existingEntry?: JournalEntry | null;
}

const MOODS: { value: Mood; emoji: string; label: string; bgColor: string; selectedBg: string }[] = [
    { value: 'great', emoji: '😄', label: 'Great', bgColor: 'bg-gray-100', selectedBg: 'bg-green-100 ring-2 ring-green-400' },
    { value: 'good', emoji: '🙂', label: 'Good', bgColor: 'bg-gray-100', selectedBg: 'bg-yellow-100 ring-2 ring-yellow-400' },
    { value: 'okay', emoji: '😐', label: 'Okay', bgColor: 'bg-gray-100', selectedBg: 'bg-cyan-100 ring-2 ring-cyan-400' },
    { value: 'bad', emoji: '😟', label: 'Bad', bgColor: 'bg-gray-100', selectedBg: 'bg-orange-100 ring-2 ring-orange-400' },
    { value: 'terrible', emoji: '😢', label: 'Terrible', bgColor: 'bg-gray-100', selectedBg: 'bg-red-100 ring-2 ring-red-400' },
];

export function JournalEntryForm({ onBack, onSave, onUpdate, initialDate = new Date(), existingEntry }: JournalEntryFormProps) {
    const isEditing = !!existingEntry;

    const [currentDate, setCurrentDate] = useState(initialDate);
    const [mood, setMood] = useState<Mood>('okay');
    const [gratitude, setGratitude] = useState('');
    const [highlights, setHighlights] = useState('');
    const [challenges, setChallenges] = useState('');
    const [learnings, setLearnings] = useState('');
    const [tomorrowGoals, setTomorrowGoals] = useState('');
    const [additionalNotes, setAdditionalNotes] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [isSaved, setIsSaved] = useState(false);

    // Initialize form with existing entry data
    useEffect(() => {
        console.log('JournalEntryForm - existingEntry:', existingEntry);
        if (existingEntry) {
            setMood(existingEntry.mood || 'okay');
            setGratitude(existingEntry.gratitude || '');
            setHighlights(existingEntry.highlights || '');
            setChallenges(existingEntry.challenges || '');
            setLearnings(existingEntry.learnings || '');
            setTomorrowGoals(existingEntry.tomorrowGoals || '');
            setAdditionalNotes(existingEntry.additionalNotes || '');
            setIsSaved(true);
        } else {
            // Reset form for new entry
            setMood('okay');
            setGratitude('');
            setHighlights('');
            setChallenges('');
            setLearnings('');
            setTomorrowGoals('');
            setAdditionalNotes('');
            setIsSaved(false);
        }
    }, [existingEntry]);

    const handlePrevDay = () => setCurrentDate(subDays(currentDate, 1));
    const handleNextDay = () => setCurrentDate(addDays(currentDate, 1));

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const entryData = {
                date: format(currentDate, 'yyyy-MM-dd'),
                mood,
                gratitude,
                highlights,
                challenges,
                learnings,
                tomorrowGoals,
                additionalNotes,
            };

            if (isEditing && onUpdate && existingEntry) {
                await onUpdate(existingEntry.id, entryData);
            } else {
                await onSave(entryData);
            }
            setIsSaved(true);
        } catch (error) {
            console.error('Failed to save entry:', error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            {/* Header */}
            <button
                onClick={onBack}
                className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium mb-6 transition-colors"
            >
                <ArrowLeft size={18} />
                <span>Back to Journal</span>
            </button>

            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                    <button onClick={handlePrevDay} className="p-1 hover:bg-gray-100 rounded-full text-slate-500">
                        <ChevronLeft size={20} />
                    </button>
                    <h1 className="text-xl font-bold text-slate-800">
                        {format(currentDate, "EEEE, MMMM d, yyyy")}
                    </h1>
                    <button onClick={handleNextDay} className="p-1 hover:bg-gray-100 rounded-full text-slate-500">
                        <ChevronRight size={20} />
                    </button>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                    <Save size={18} />
                    <span>{isEditing ? 'Update Entry' : 'Save Entry'}</span>
                </button>
            </div>

            {/* Mood Selector */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-lg">✨</span>
                    <h3 className="font-semibold text-slate-800">How are you feeling today?</h3>
                </div>
                <div className="flex gap-3">
                    {MOODS.map((m) => (
                        <button
                            key={m.value}
                            onClick={() => { setMood(m.value); setIsSaved(false); }}
                            className={cn(
                                "w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all",
                                mood === m.value ? m.selectedBg : m.bgColor + " hover:bg-gray-200"
                            )}
                        >
                            {m.emoji}
                        </button>
                    ))}
                </div>
            </div>

            {/* Gratitude */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-lg">🙏</span>
                    <h3 className="font-semibold text-slate-800">What am I grateful for today?</h3>
                </div>
                <textarea
                    value={gratitude}
                    onChange={(e) => { setGratitude(e.target.value); setIsSaved(false); }}
                    placeholder="List 3 things you're thankful for"
                    className="w-full h-24 p-4 border border-gray-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none"
                />
            </div>

            {/* Highlights and Challenges */}
            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-lg">⭐</span>
                        <h3 className="font-semibold text-slate-800">Today's Highlights</h3>
                    </div>
                    <div className="border-l-4 border-green-400 pl-4">
                        <input
                            type="text"
                            value={highlights}
                            onChange={(e) => { setHighlights(e.target.value); setIsSaved(false); }}
                            placeholder="What went well?"
                            className="w-full text-slate-700 placeholder:text-slate-400 focus:outline-none"
                        />
                    </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-lg">💪</span>
                        <h3 className="font-semibold text-slate-800">Today's Challenges</h3>
                    </div>
                    <div className="border-l-4 border-red-400 pl-4">
                        <input
                            type="text"
                            value={challenges}
                            onChange={(e) => { setChallenges(e.target.value); setIsSaved(false); }}
                            placeholder="What was difficult?"
                            className="w-full text-slate-700 placeholder:text-slate-400 focus:outline-none"
                        />
                    </div>
                </div>
            </div>

            {/* Learnings and Goals */}
            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-lg">📚</span>
                        <h3 className="font-semibold text-slate-800">What did I learn?</h3>
                    </div>
                    <div className="border-l-4 border-yellow-400 pl-4">
                        <input
                            type="text"
                            value={learnings}
                            onChange={(e) => { setLearnings(e.target.value); setIsSaved(false); }}
                            placeholder="Insights & realizations"
                            className="w-full text-slate-700 placeholder:text-slate-400 focus:outline-none"
                        />
                    </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-lg">🎯</span>
                        <h3 className="font-semibold text-slate-800">Tomorrow's Goals</h3>
                    </div>
                    <div className="border-l-4 border-orange-400 pl-4">
                        <input
                            type="text"
                            value={tomorrowGoals}
                            onChange={(e) => { setTomorrowGoals(e.target.value); setIsSaved(false); }}
                            placeholder="What to accomplish?"
                            className="w-full text-slate-700 placeholder:text-slate-400 focus:outline-none"
                        />
                    </div>
                </div>
            </div>

            {/* Additional Notes */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-lg">📝</span>
                    <h3 className="font-semibold text-slate-800">Additional Notes</h3>
                </div>
                <div className="border-l-4 border-purple-400 pl-4">
                    <textarea
                        value={additionalNotes}
                        onChange={(e) => { setAdditionalNotes(e.target.value); setIsSaved(false); }}
                        placeholder="Free writing space for any thoughts..."
                        className="w-full h-20 text-slate-700 placeholder:text-slate-400 focus:outline-none resize-none"
                    />
                </div>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                <span className="text-sm text-slate-400">
                    {isSaved ? (isEditing ? 'Entry saved' : 'Saved successfully!') : 'Unsaved changes'}
                </span>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                    <Save size={18} />
                    <span>{isEditing ? 'Update Journal Entry' : 'Save Journal Entry'}</span>
                </button>
            </div>
        </div>
    );
}

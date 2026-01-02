import { useState, useRef, useEffect } from "react";
import { X, Check, ChevronDown } from "lucide-react";
import { Habit } from "@/types";

interface AddHabitModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (habit: Omit<Habit, "id" | "completedDates" | "streak">) => void;
}

const EMOJI_LIST = [
    "💪", "🏃", "📚", "💧", "🧘", "🥗",
    "😴", "🎯", "✍️", "🎵", "🎨", "🌱",
    "🏋️", "🚶", "📝", "☕", "💻", "📖",
    "🌅", "🌙", "🚴", "🏊", "🧹", "💊"
];

export function AddHabitModal({ isOpen, onClose, onAdd }: AddHabitModalProps) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [icon, setIcon] = useState("📝");
    const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");
    const [color, setColor] = useState("bg-indigo-500");
    const [activeFor, setActiveFor] = useState(true);
    const [isIconPickerOpen, setIsIconPickerOpen] = useState(false);
    const iconPickerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (iconPickerRef.current && !iconPickerRef.current.contains(event.target as Node)) {
                setIsIconPickerOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAdd({
            name,
            description,
            icon,
            frequency,
            color,
        });
        onClose();
        setName("");
        setDescription("");
        setIcon("📝");
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg p-6 md:p-8 shadow-2xl animate-in fade-in zoom-in duration-200 overflow-y-auto max-h-[90vh]">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-xl md:text-2xl font-bold text-slate-800">Add New Habit</h2>
                        <p className="text-xs md:text-sm text-slate-500 mt-1">Create a new habit to track daily.</p>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex flex-col md:grid md:grid-cols-[120px_1fr] gap-2 md:gap-4 items-start md:items-center">
                        <label className="text-slate-700 font-medium text-sm md:text-base">Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g., Drink 8 glasses of water"
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm md:text-base"
                            required
                        />
                    </div>

                    <div className="flex flex-col md:grid md:grid-cols-[120px_1fr] gap-2 md:gap-4 items-start">
                        <label className="text-slate-700 font-medium text-sm md:text-base md:pt-2.5">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Optional description..."
                            rows={2}
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none text-sm md:text-base"
                        />
                    </div>

                    <div className="flex flex-col md:grid md:grid-cols-[120px_1fr] gap-2 md:gap-4 items-start md:items-center relative">
                        <label className="text-slate-700 font-medium text-sm md:text-base">Icon</label>
                        <div className="relative w-24" ref={iconPickerRef}>
                            <button
                                type="button"
                                onClick={() => setIsIconPickerOpen(!isIconPickerOpen)}
                                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-white text-slate-800 flex items-center justify-between hover:bg-gray-50 transition-colors"
                            >
                                <span className="text-xl leading-none">{icon}</span>
                                <ChevronDown size={16} className="text-slate-400" />
                            </button>

                            {isIconPickerOpen && (
                                <div className="absolute top-full left-0 mt-2 w-[280px] md:w-[320px] bg-white rounded-xl shadow-xl border border-gray-100 p-3 md:p-4 z-10 grid grid-cols-6 gap-2">
                                    {EMOJI_LIST.map((emoji) => (
                                        <button
                                            key={emoji}
                                            type="button"
                                            onClick={() => {
                                                setIcon(emoji);
                                                setIsIconPickerOpen(false);
                                            }}
                                            className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg text-lg md:text-xl hover:bg-gray-100 transition-colors ${icon === emoji ? 'bg-indigo-50 ring-2 ring-indigo-200' : ''}`}
                                        >
                                            {emoji}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col md:grid md:grid-cols-[120px_1fr] gap-2 md:gap-4 items-start md:items-center">
                        <label className="text-slate-700 font-medium text-sm md:text-base">Active For</label>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setActiveFor(!activeFor)}
                                className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${activeFor ? 'bg-black border-black text-white' : 'border-gray-300 bg-white'}`}
                            >
                                {activeFor && <Check size={14} />}
                            </button>
                            <span className="text-sm md:text-base text-slate-600">All months (default)</span>
                        </div>
                        <div className="md:col-start-2 text-[10px] md:text-xs text-slate-400 mt-1">
                            This habit will appear in all months
                        </div>
                    </div>

                    <div className="flex flex-col md:grid md:grid-cols-[120px_1fr] gap-2 md:gap-4 items-start md:items-center">
                        <label className="text-slate-700 font-medium text-sm md:text-base">Goal</label>
                        <div className="relative w-full md:w-40">
                            <select
                                value={frequency}
                                onChange={(e) => setFrequency(e.target.value as "daily" | "weekly")}
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all appearance-none bg-white cursor-pointer text-sm md:text-base"
                            >
                                <option value="daily">Once daily</option>
                                <option value="weekly">Once weekly</option>
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <ChevronDown size={16} />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col-reverse md:flex-row justify-end gap-3 mt-8 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full md:w-auto px-6 py-3 md:py-2.5 rounded-xl md:rounded-lg border border-gray-200 text-slate-600 font-bold md:font-medium hover:bg-gray-50 transition-all text-sm md:text-base"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="w-full md:w-auto px-6 py-3 md:py-2.5 rounded-xl md:rounded-lg bg-indigo-600 text-white font-bold md:font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 md:shadow-sm active:scale-95 text-sm md:text-base"
                        >
                            Create Habit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

import { useState, useRef, useEffect } from "react";
import { X, Check, ChevronDown, Trash2 } from "lucide-react";
import { Habit } from "@/types";

interface EditHabitModalProps {
    isOpen: boolean;
    onClose: () => void;
    habit: Habit | null;
    onUpdate: (id: string, habit: Partial<Habit>) => void;
    onDelete: (id: string) => void;
}

const EMOJI_LIST = [
    "💪", "🏃", "📚", "💧", "🧘", "🥗",
    "😴", "🎯", "✍️", "🎵", "🎨", "🌱",
    "🏋️", "🚶", "📝", "☕", "💻", "📖",
    "🌅", "🌙", "🚴", "🏊", "🧹", "💊"
];

export function EditHabitModal({ isOpen, onClose, habit, onUpdate, onDelete }: EditHabitModalProps) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [icon, setIcon] = useState("📝");
    const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");
    const [activeFor, setActiveFor] = useState(true);
    const [isIconPickerOpen, setIsIconPickerOpen] = useState(false);
    const iconPickerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (habit) {
            setName(habit.name);
            setDescription(habit.description || "");
            setIcon(habit.icon);
            setFrequency(habit.frequency);
        }
    }, [habit]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (iconPickerRef.current && !iconPickerRef.current.contains(event.target as Node)) {
                setIsIconPickerOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    if (!isOpen || !habit) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdate(habit.id, {
            name,
            description,
            icon,
            frequency,
        });
        onClose();
    };

    const handleDelete = () => {
        if (window.confirm("Are you sure you want to delete this habit?")) {
            onDelete(habit.id);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-lg p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">Edit Habit</h2>
                        <p className="text-slate-500 mt-1">Make changes to your habit here.</p>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-[120px_1fr] gap-4 items-center">
                        <label className="text-slate-700 font-medium">Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g., Drink 8 glasses of water"
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-[120px_1fr] gap-4 items-start">
                        <label className="text-slate-700 font-medium pt-2.5">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Optional description..."
                            rows={2}
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none"
                        />
                    </div>

                    <div className="grid grid-cols-[120px_1fr] gap-4 items-center relative">
                        <label className="text-slate-700 font-medium">Icon</label>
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
                                <div className="absolute top-full left-0 mt-2 w-[320px] bg-white rounded-xl shadow-xl border border-gray-100 p-4 z-10 grid grid-cols-6 gap-2">
                                    {EMOJI_LIST.map((emoji) => (
                                        <button
                                            key={emoji}
                                            type="button"
                                            onClick={() => {
                                                setIcon(emoji);
                                                setIsIconPickerOpen(false);
                                            }}
                                            className={`w-10 h-10 flex items-center justify-center rounded-lg text-xl hover:bg-gray-100 transition-colors ${icon === emoji ? 'bg-indigo-50 ring-2 ring-indigo-200' : ''}`}
                                        >
                                            {emoji}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-[120px_1fr] gap-4 items-center">
                        <label className="text-slate-700 font-medium">Active For</label>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setActiveFor(!activeFor)}
                                className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${activeFor ? 'bg-black border-black text-white' : 'border-gray-300 bg-white'}`}
                            >
                                {activeFor && <Check size={14} />}
                            </button>
                            <span className="text-slate-600">All months (default)</span>
                        </div>
                        <div className="col-start-2 text-xs text-slate-400 mt-1">
                            This habit will appear in all months
                        </div>
                    </div>

                    <div className="grid grid-cols-[120px_1fr] gap-4 items-center">
                        <label className="text-slate-700 font-medium">Goal</label>
                        <div className="relative w-40">
                            <select
                                value={frequency}
                                onChange={(e) => setFrequency(e.target.value as "daily" | "weekly")}
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all appearance-none bg-white cursor-pointer"
                            >
                                <option value="daily">Once daily</option>
                                <option value="weekly">Once weekly</option>
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <ChevronDown size={16} />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-8 pt-4">
                        <button
                            type="button"
                            onClick={handleDelete}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-colors shadow-sm"
                        >
                            <Trash2 size={18} />
                            <span>Delete</span>
                        </button>
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-6 py-2.5 rounded-lg border border-gray-200 text-slate-600 font-medium hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors shadow-sm hover:shadow-md"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

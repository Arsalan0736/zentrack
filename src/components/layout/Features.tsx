"use client";

import DisplayCards from "@/components/ui/display-cards";
import { CheckCircle2Icon, SparklesIcon } from "lucide-react";
import { motion } from "framer-motion";


const insightCards = [
    {
        icon: <CheckCircle2Icon className="size-4 text-emerald-300" />,
        title: "Consistency",
        description: "90% completion rate this week",
        date: "Just now",
        iconClassName: "text-emerald-500",
        titleClassName: "text-emerald-500",
        className: "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-slate-200 before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-white/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
    },
    {
        icon: <SparklesIcon className="size-4 text-indigo-300" />,
        title: "New Streak",
        description: "15 days of meditation!",
        date: "2 hours ago",
        iconClassName: "text-indigo-500",
        titleClassName: "text-indigo-500",
        className: "[grid-area:stack] translate-x-12 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-slate-200 before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-white/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
    },
    {
        icon: <CheckCircle2Icon className="size-4 text-emerald-300" />,
        title: "Milestone",
        description: "100 habits completed total",
        date: "Today",
        iconClassName: "text-purple-500",
        titleClassName: "text-purple-500",
        className: "[grid-area:stack] translate-x-24 translate-y-20 hover:translate-y-10",
    },
];

export function Features() {
    return (
        <section id="features" className="py-24 px-6 bg-slate-50/50">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1">
                        <h3 className="text-3xl font-bold text-slate-900 mb-6">Real-time Insights</h3>
                        <p className="text-lg text-slate-600 mb-8">
                            Get instant feedback on your performance. Our smart cards keep you motivated by highlighting your achievements and milestones as they happen.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Automatic streak tracking",
                                "Personalized daily goals",
                                "Milestone celebrations",
                                "Weekly performance summaries"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                                    <CheckCircle2Icon className="text-emerald-500 size-5" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="flex-1 w-full flex justify-center">
                        <DisplayCards cards={insightCards} />
                    </div>
                </div>
            </div>
        </section>
    );
}

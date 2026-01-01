"use client";

import { GooeyText } from "@/components/ui/gooey-text-morphing";
import Link from "next/link";
import { motion } from "framer-motion";
import { SignedIn, SignedOut } from "@clerk/nextjs";

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 px-6 overflow-hidden bg-white">
            <div className="max-w-7xl mx-auto text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-indigo-600 uppercase bg-indigo-50 rounded-full"
                >
                    Build Consistency • Track Progress • Achieve Goals
                </motion.div>

                <div className="h-[150px] md:h-[200px] flex items-center justify-center mb-8">
                    <GooeyText
                        texts={["Build", "Track", "Succeed", "ZenTrack"]}
                        morphTime={1}
                        cooldownTime={0.25}
                        className="font-bold"
                        textClassName="text-slate-900"
                    />
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="max-w-2xl mx-auto text-xl text-slate-600 mb-10 leading-relaxed"
                >
                    ZenTrack is the most beautiful and intuitive way to build life-changing habits.
                    Start your journey towards a better you today.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <SignedOut>
                        <Link href="/sign-up">
                            <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-800 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 min-w-[200px]">
                                Get Started Free
                            </button>
                        </Link>
                        <Link href="/sign-in">
                            <button className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:border-slate-900 hover:text-slate-900 transition-all min-w-[200px]">
                                Sign In
                            </button>
                        </Link>
                    </SignedOut>
                    <SignedIn>
                        <Link href="/dashboard">
                            <button className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 min-w-[200px]">
                                Go to Dashboard
                            </button>
                        </Link>
                    </SignedIn>
                </motion.div>
            </div>

            {/* Decorative background elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-3xl opacity-50 animate-pulse" />
                <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-purple-50 rounded-full blur-3xl opacity-50 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
        </section>
    );
}

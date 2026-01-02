import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { HeroSection } from '@/components/ui/hero-section';
import { Icons } from '@/components/ui/icons';
import { Features } from '@/components/layout/Features';
import { Testimonials } from '@/components/layout/Testimonials';
import { CTA } from '@/components/layout/CTA';
import Image from 'next/image';

export default async function Home() {
    const { userId } = await auth();

    if (userId) {
        redirect('/dashboard');
    }

    return (
        <div className="min-h-screen bg-white">
            <HeroSection
                badge={{
                    text: "Introducing ZenTrack 2.0",
                    action: {
                        text: "Learn more",
                        href: "#features",
                    },
                }}
                title="Master your routines with ZenTrack"
                description="Build lasting habits with an intuitive tracker designed for consistency. Track your daily progress, journal your thoughts, and visualize your growth with beautiful analytics."
                actions={[
                    {
                        text: "Get Started",
                        href: "/sign-up",
                        variant: "glow",
                    },
                ]}
                image={{
                    light: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=2072&auto=format&fit=crop",
                    dark: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=2072&auto=format&fit=crop",
                    alt: "ZenTrack Dashboard Preview",
                }}
            />

            <Features />
            <Testimonials />
            <CTA />

            <footer className="py-12 px-6 border-t border-slate-100 bg-white">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="bg-indigo-600 p-1 rounded-md">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="m9 11 3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>
                        </div>
                        <span className="font-bold text-xl text-slate-800">ZenTrack</span>
                    </div>
                    <p className="text-slate-500 text-sm">
                        © 2026 ZenTrack. Built for consistency.
                    </p>
                    <div className="flex gap-6 text-sm font-medium text-slate-600">
                        <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

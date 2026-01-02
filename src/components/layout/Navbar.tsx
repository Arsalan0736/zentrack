"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton, useUser, SignInButton, SignUpButton, SignedIn, SignedOut } from "@clerk/nextjs";
import { CheckSquare, Book, BarChart3, Settings, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
    const pathname = usePathname();
    const { user, isLoaded } = useUser();
    const isLandingPage = pathname === "/";
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { name: "Habits", href: "/dashboard", icon: CheckSquare },
        { name: "Journal", href: "/journal", icon: Book },
        { name: "Analytics", href: "/analytics", icon: BarChart3 },
        { name: "Settings", href: "/settings", icon: Settings },
    ];

    return (
        <div className="fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center px-4 md:px-6 pointer-events-none">
            <header className="flex items-center justify-between md:justify-start gap-2 md:gap-4 px-3 py-2 bg-[#1a1a1a] border border-white/10 rounded-full shadow-2xl pointer-events-auto w-full md:max-w-fit">
                {/* Logo */}
                <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2 px-2 transition-transform hover:scale-105 active:scale-95 pointer-events-auto">
                    <div className="flex items-center justify-center bg-white rounded-full p-2 h-8 w-8 md:h-10 md:w-10">
                        <CheckSquare className="text-[#1a1a1a] w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <span className="text-white font-bold text-base md:text-lg pr-2">ZenTrack</span>
                </Link>

                {/* Navigation - Hidden on Landing Page */}
                {!isLandingPage && (
                    <nav className="hidden md:flex items-center gap-1 px-2">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={cn(
                                        "px-4 py-2 text-sm font-medium rounded-full transition-all",
                                        isActive
                                            ? "bg-white/10 text-white"
                                            : "text-white/60 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>
                )}

                {/* Landing Page Links (Optional, based on image) */}
                {isLandingPage && (
                    <nav className="hidden md:flex items-center gap-1 px-2">
                        <Link href="#features" className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white transition-colors">Features</Link>
                        <Link href="#testimonials" className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white transition-colors">Testimonials</Link>
                    </nav>
                )}

                {/* Auth Actions & Mobile Toggle */}
                <div className="flex items-center gap-2">
                    <div className="hidden md:flex items-center gap-2">
                        <SignedOut>
                            <SignInButton mode="modal">
                                <button className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white transition-colors">
                                    Sign In
                                </button>
                            </SignInButton>
                            <SignUpButton mode="modal">
                                <button className="bg-white text-[#1a1a1a] rounded-full font-semibold text-sm h-10 px-6 hover:bg-gray-100 transition-all shadow-lg active:scale-95 whitespace-nowrap">
                                    Get Started
                                </button>
                            </SignUpButton>
                        </SignedOut>
                        <SignedIn>
                            <div className="flex items-center gap-3 pl-2 pr-1">
                                {isLoaded && user && (
                                    <span className="text-sm text-white/60 hidden sm:inline max-w-[120px] truncate">
                                        {user.firstName || user.username}
                                    </span>
                                )}
                                <UserButton afterSignOutUrl="/" appearance={{
                                    elements: {
                                        avatarBox: "h-8 w-8"
                                    }
                                }} />
                            </div>
                        </SignedIn>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 text-white/60 hover:text-white transition-colors"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    {/* Mobile User Button (when signed in) */}
                    <div className="md:hidden">
                        <SignedIn>
                            <UserButton afterSignOutUrl="/" appearance={{
                                elements: {
                                    avatarBox: "h-8 w-8"
                                }
                            }} />
                        </SignedIn>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Drawer */}
            {mobileMenuOpen && (
                <div className="md:hidden fixed inset-0 top-[72px] bg-[#1a1a1a] z-40 p-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300 pointer-events-auto border-t border-white/10">
                    <nav className="flex flex-col gap-2">
                        {(isLandingPage ? [
                            { name: "Features", href: "#features" },
                            { name: "Testimonials", href: "#testimonials" }
                        ] : navItems).map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={cn(
                                        "px-4 py-3 text-lg font-medium rounded-2xl transition-all",
                                        isActive
                                            ? "bg-white/10 text-white"
                                            : "text-white/60 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>

                    <SignedOut>
                        <div className="flex flex-col gap-3 mt-auto">
                            <SignInButton mode="modal">
                                <button className="w-full py-4 text-lg font-medium text-white border border-white/10 rounded-2xl hover:bg-white/5 transition-colors">
                                    Sign In
                                </button>
                            </SignInButton>
                            <SignUpButton mode="modal">
                                <button className="w-full py-4 text-lg font-bold text-[#1a1a1a] bg-white rounded-2xl hover:bg-gray-100 transition-colors">
                                    Get Started
                                </button>
                            </SignUpButton>
                        </div>
                    </SignedOut>
                </div>
            )}
        </div>
    );
}

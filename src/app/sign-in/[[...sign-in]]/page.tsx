"use client";

import { SignIn } from "@clerk/nextjs";

export default function Page() {
    return (
        <div className="flex w-full flex-col min-h-screen bg-gray-50 relative overflow-hidden">
            <div className="relative z-10 flex items-center justify-center min-h-screen py-12">
                <SignIn appearance={{
                    elements: {
                        rootBox: "mx-auto",
                        card: "bg-white border border-slate-200 shadow-xl rounded-2xl",
                        headerTitle: "text-slate-900 font-bold",
                        headerSubtitle: "text-slate-500",
                        socialButtonsBlockButton: "bg-white border-slate-200 text-slate-600 hover:bg-slate-50",
                        socialButtonsBlockButtonText: "text-slate-600 font-medium",
                        dividerRow: "text-slate-400",
                        dividerLine: "bg-slate-200",
                        formFieldLabel: "text-slate-700 font-medium",
                        formFieldInput: "bg-white border-slate-200 text-slate-900 focus:border-indigo-600 focus:ring-indigo-600",
                        formButtonPrimary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md transition-all",
                        footerActionText: "text-slate-500",
                        footerActionLink: "text-indigo-600 hover:text-indigo-700 font-semibold",
                        identityPreviewText: "text-slate-900",
                        identityPreviewEditButtonIcon: "text-slate-500",
                        formFieldInputShowPasswordButton: "text-slate-500",
                    }
                }} />
            </div>
        </div>
    );
}

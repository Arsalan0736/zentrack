"use client";

import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { motion } from "framer-motion";

const testimonials = [
    {
        text: "ZenTrack has completely changed how I approach my daily routines. The interface is so clean and motivating!",
        image: "https://randomuser.me/api/portraits/women/1.jpg",
        name: "Briana Patton",
        role: "Product Designer",
    },
    {
        text: "I've tried every habit tracker out there, but ZenTrack is the only one that actually stuck. The journaling feature is a game changer.",
        image: "https://randomuser.me/api/portraits/men/2.jpg",
        name: "Bilal Ahmed",
        role: "Software Engineer",
    },
    {
        text: "The visual analytics help me see exactly where I'm succeeding and where I need to focus more. Highly recommended!",
        image: "https://randomuser.me/api/portraits/women/3.jpg",
        name: "Saman Malik",
        role: "Fitness Coach",
    },
    {
        text: "Simple, elegant, and effective. ZenTrack makes building habits feel like a rewarding experience rather than a chore.",
        image: "https://randomuser.me/api/portraits/men/4.jpg",
        name: "Omar Raza",
        role: "Entrepreneur",
    },
    {
        text: "I love the bento-style dashboard. It gives me a quick overview of everything I need to do without feeling overwhelmed.",
        image: "https://randomuser.me/api/portraits/women/5.jpg",
        name: "Zainab Hussain",
        role: "Medical Student",
    },
    {
        text: "The streak tracking is so addictive! I haven't missed a day of reading in three months thanks to ZenTrack.",
        image: "https://randomuser.me/api/portraits/women/6.jpg",
        name: "Aliza Khan",
        role: "Writer",
    },
    {
        text: "Finally a habit tracker that looks like it was designed in this decade. Beautiful UI and smooth animations.",
        image: "https://randomuser.me/api/portraits/men/7.jpg",
        name: "Farhan Siddiqui",
        role: "Marketing Lead",
    },
    {
        text: "The integration between habits and journaling is seamless. It helps me understand the 'why' behind my habits.",
        image: "https://randomuser.me/api/portraits/women/8.jpg",
        name: "Sana Sheikh",
        role: "Yoga Instructor",
    },
    {
        text: "ZenTrack is my go-to app every morning. It helps me start my day with intention and clarity.",
        image: "https://randomuser.me/api/portraits/men/9.jpg",
        name: "Hassan Ali",
        role: "Data Scientist",
    },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export function Testimonials() {
    return (
        <section id="testimonials" className="bg-white py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center justify-center max-w-[540px] mx-auto text-center mb-16"
                >
                    <div className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-indigo-600 uppercase bg-indigo-50 rounded-lg">
                        Testimonials
                    </div>

                    <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">
                        What our users say
                    </h2>
                    <p className="text-lg text-slate-600">
                        Join thousands of users who are transforming their lives with ZenTrack.
                    </p>
                </motion.div>

                <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
                    <TestimonialsColumn testimonials={firstColumn} duration={15} />
                    <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
                    <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
                </div>
            </div>
        </section>
    );
}

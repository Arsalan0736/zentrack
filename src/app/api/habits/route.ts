import { NextResponse } from 'next/server';
import { db } from '@/lib/store';
import { Habit } from '@/types';

export async function GET() {
    const habits = db.habits.getAll();
    return NextResponse.json(habits);
}

export async function POST(request: Request) {
    const body = await request.json();
    const { name, description, icon, color, frequency } = body;

    const newHabit: Habit = {
        id: crypto.randomUUID(),
        name,
        description,
        icon,
        color,
        frequency,
        completedDates: [],
        streak: 0,
    };

    db.habits.create(newHabit);
    return NextResponse.json(newHabit);
}

import { NextResponse } from 'next/server';
import { getHabits, createHabit } from '@/lib/store';

export async function GET() {
    try {
        const habits = await getHabits();
        return NextResponse.json(habits);
    } catch (error) {
        console.error('Failed to fetch habits:', error);
        return NextResponse.json({ error: 'Failed to fetch habits' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, description, icon, color, frequency } = body;

        const newHabit = await createHabit({
            name,
            description,
            icon,
            color,
            frequency,
        });

        return NextResponse.json(newHabit);
    } catch (error) {
        console.error('Failed to create habit:', error);
        return NextResponse.json({ error: 'Failed to create habit' }, { status: 500 });
    }
}

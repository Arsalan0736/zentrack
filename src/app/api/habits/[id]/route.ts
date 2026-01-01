import { NextResponse } from 'next/server';
import { db } from '@/lib/store';

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const body = await request.json();

    const updatedHabit = db.habits.update(id, body);

    if (!updatedHabit) {
        return NextResponse.json({ error: 'Habit not found' }, { status: 404 });
    }

    return NextResponse.json(updatedHabit);
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    db.habits.delete(id);
    return NextResponse.json({ success: true });
}

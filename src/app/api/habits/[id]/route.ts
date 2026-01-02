import { NextResponse } from 'next/server';
import { updateHabit, deleteHabit } from '@/lib/store';

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();

        const updatedHabit = await updateHabit(id, body);

        if (!updatedHabit) {
            return NextResponse.json({ error: 'Habit not found' }, { status: 404 });
        }

        return NextResponse.json(updatedHabit);
    } catch (error) {
        console.error('Failed to update habit:', error);
        return NextResponse.json({ error: 'Failed to update habit' }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await deleteHabit(id);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Failed to delete habit:', error);
        return NextResponse.json({ error: 'Failed to delete habit' }, { status: 500 });
    }
}

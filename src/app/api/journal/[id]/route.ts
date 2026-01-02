import { NextResponse } from 'next/server';
import { updateJournalEntry, deleteJournalEntry } from '@/lib/store';

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();

        const updatedEntry = await updateJournalEntry(id, body);

        if (!updatedEntry) {
            return NextResponse.json({ error: 'Journal entry not found' }, { status: 404 });
        }

        return NextResponse.json(updatedEntry);
    } catch (error) {
        console.error('Failed to update journal entry:', error);
        return NextResponse.json({ error: 'Failed to update journal entry' }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await deleteJournalEntry(id);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Failed to delete journal entry:', error);
        return NextResponse.json({ error: 'Failed to delete journal entry' }, { status: 500 });
    }
}

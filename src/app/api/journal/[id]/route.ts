import { NextResponse } from 'next/server';
import { db } from '@/lib/store';

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const body = await request.json();

    const updatedEntry = db.journal.update(id, body);

    if (!updatedEntry) {
        return NextResponse.json({ error: 'Journal entry not found' }, { status: 404 });
    }

    return NextResponse.json(updatedEntry);
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    db.journal.delete(id);
    return NextResponse.json({ success: true });
}

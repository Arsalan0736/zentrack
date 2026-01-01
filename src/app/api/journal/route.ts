import { NextResponse } from 'next/server';
import { db } from '@/lib/store';
import { JournalEntry } from '@/types';

export async function GET() {
    const entries = db.journal.getAll();
    return NextResponse.json(entries);
}

export async function POST(request: Request) {
    const body = await request.json();
    const { date, content, mood } = body;

    const newEntry: JournalEntry = {
        id: crypto.randomUUID(),
        date,
        content,
        mood,
    };

    db.journal.create(newEntry);
    return NextResponse.json(newEntry);
}

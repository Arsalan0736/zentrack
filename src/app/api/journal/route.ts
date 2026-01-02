import { NextResponse } from 'next/server';
import { getJournalEntries, createJournalEntry } from '@/lib/store';

export async function GET() {
    try {
        const entries = await getJournalEntries();
        return NextResponse.json(entries);
    } catch (error) {
        console.error('Failed to fetch journal entries:', error);
        return NextResponse.json({ error: 'Failed to fetch journal entries' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {
            date,
            mood,
            gratitude,
            highlights,
            challenges,
            learnings,
            tomorrowGoals,
            additionalNotes,
            content,
            tags
        } = body;

        const newEntry = await createJournalEntry({
            date,
            mood: mood || 'okay',
            gratitude: gratitude || '',
            highlights: highlights || '',
            challenges: challenges || '',
            learnings: learnings || '',
            tomorrowGoals: tomorrowGoals || '',
            additionalNotes: additionalNotes || '',
            content: content || '',
            tags: tags || [],
        });

        return NextResponse.json(newEntry);
    } catch (error) {
        console.error('Failed to create journal entry:', error);
        return NextResponse.json({ error: 'Failed to create journal entry' }, { status: 500 });
    }
}

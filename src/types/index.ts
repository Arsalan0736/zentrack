export interface Habit {
    id: string;
    name: string;
    description?: string;
    icon: string;
    frequency: 'daily' | 'weekly';
    completedDates: string[]; // ISO date strings
    streak: number;
    color: string;
}

export type Mood = 'great' | 'good' | 'okay' | 'bad' | 'terrible';

export interface JournalEntry {
    id: string;
    date: string;
    mood: Mood;
    gratitude: string;
    highlights: string;
    challenges: string;
    learnings: string;
    tomorrowGoals: string;
    additionalNotes: string;
    // Legacy field for backwards compatibility
    content?: string;
    tags?: string[];
}

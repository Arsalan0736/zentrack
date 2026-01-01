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

export interface JournalEntry {
    id: string;
    date: string;
    content: string;
    mood: 'happy' | 'neutral' | 'sad';
}

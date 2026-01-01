import fs from 'fs';
import path from 'path';
import { Habit, JournalEntry } from '@/types';

const DATA_FILE = path.join(process.cwd(), 'data.json');

interface Data {
    habits: Habit[];
    journalEntries: JournalEntry[];
}

function readData(): Data {
    if (!fs.existsSync(DATA_FILE)) {
        return { habits: [], journalEntries: [] };
    }
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return { habits: [], journalEntries: [] };
    }
}

function writeData(data: Data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

export const db = {
    habits: {
        getAll: () => readData().habits,
        create: (habit: Habit) => {
            const data = readData();
            data.habits.push(habit);
            writeData(data);
            return habit;
        },
        update: (id: string, updates: Partial<Habit>) => {
            const data = readData();
            const index = data.habits.findIndex((h) => h.id === id);
            if (index !== -1) {
                data.habits[index] = { ...data.habits[index], ...updates };
                writeData(data);
                return data.habits[index];
            }
            return null;
        },
        delete: (id: string) => {
            const data = readData();
            data.habits = data.habits.filter((h) => h.id !== id);
            writeData(data);
        },
    },
    journal: {
        getAll: () => readData().journalEntries,
        create: (entry: JournalEntry) => {
            const data = readData();
            data.journalEntries.push(entry);
            writeData(data);
            return entry;
        },
        update: (id: string, updates: Partial<JournalEntry>) => {
            const data = readData();
            const index = data.journalEntries.findIndex((e) => e.id === id);
            if (index !== -1) {
                data.journalEntries[index] = { ...data.journalEntries[index], ...updates };
                writeData(data);
                return data.journalEntries[index];
            }
            return null;
        },
        delete: (id: string) => {
            const data = readData();
            data.journalEntries = data.journalEntries.filter((e) => e.id !== id);
            writeData(data);
        },
    },
};

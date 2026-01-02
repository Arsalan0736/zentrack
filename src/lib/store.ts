import { MongoClient, Db, ObjectId } from 'mongodb';
import { Habit, JournalEntry } from '@/types';

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://brokenangel9321_db_user:dI1F2TFOuMapOOyh@cluster0.er94fql.mongodb.net/?appName=Cluster0";

let client: MongoClient | null = null;
let db: Db | null = null;

async function getDb(): Promise<Db> {
    if (db) return db;

    client = new MongoClient(MONGODB_URI);
    await client.connect();
    db = client.db('zentrack');
    console.log('Connected to MongoDB');
    return db;
}

// Helper to convert MongoDB _id to string id
function toHabit(doc: any): Habit {
    return {
        id: doc._id.toString(),
        name: doc.name,
        description: doc.description || '',
        icon: doc.icon,
        color: doc.color,
        frequency: doc.frequency,
        completedDates: doc.completedDates || [],
        streak: doc.streak || 0,
    };
}

function toJournalEntry(doc: any): JournalEntry {
    return {
        id: doc._id.toString(),
        date: doc.date,
        mood: doc.mood || 'okay',
        gratitude: doc.gratitude || '',
        highlights: doc.highlights || '',
        challenges: doc.challenges || '',
        learnings: doc.learnings || '',
        tomorrowGoals: doc.tomorrowGoals || '',
        additionalNotes: doc.additionalNotes || '',
        content: doc.content || '',
        tags: doc.tags || [],
    };
}

// Habits
export async function getHabits(): Promise<Habit[]> {
    const database = await getDb();
    const habits = await database.collection('habits').find({}).toArray();
    return habits.map(toHabit);
}

export async function createHabit(habit: Omit<Habit, 'id' | 'completedDates' | 'streak'>): Promise<Habit> {
    const database = await getDb();
    const newHabit = {
        ...habit,
        completedDates: [],
        streak: 0,
    };
    const result = await database.collection('habits').insertOne(newHabit);
    return {
        ...newHabit,
        id: result.insertedId.toString(),
    };
}

export async function updateHabit(id: string, updates: Partial<Habit>): Promise<Habit | null> {
    const database = await getDb();
    const { id: _, ...updateData } = updates;

    await database.collection('habits').updateOne(
        { _id: new ObjectId(id) },
        { $set: updateData }
    );

    const updated = await database.collection('habits').findOne({ _id: new ObjectId(id) });
    return updated ? toHabit(updated) : null;
}

export async function deleteHabit(id: string): Promise<boolean> {
    const database = await getDb();
    const result = await database.collection('habits').deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
}

// Journal
export async function getJournalEntries(): Promise<JournalEntry[]> {
    const database = await getDb();
    const entries = await database.collection('journal').find({}).sort({ date: -1 }).toArray();
    return entries.map(toJournalEntry);
}

export async function createJournalEntry(entry: Omit<JournalEntry, 'id'>): Promise<JournalEntry> {
    const database = await getDb();
    const result = await database.collection('journal').insertOne(entry);
    return {
        ...entry,
        id: result.insertedId.toString(),
    };
}

export async function updateJournalEntry(id: string, updates: Partial<JournalEntry>): Promise<JournalEntry | null> {
    const database = await getDb();
    const { id: _, ...updateData } = updates;

    await database.collection('journal').updateOne(
        { _id: new ObjectId(id) },
        { $set: updateData }
    );

    const updated = await database.collection('journal').findOne({ _id: new ObjectId(id) });
    return updated ? toJournalEntry(updated) : null;
}

export async function deleteJournalEntry(id: string): Promise<boolean> {
    const database = await getDb();
    const result = await database.collection('journal').deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
}

import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json());

// Helper to read DB
async function readDb() {
    try {
        const data = await fs.readFile(DB_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading DB:', err);
        return { users: [], logs: [] };
    }
}

// Helper to write DB
async function writeDb(data) {
    try {
        await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2));
    } catch (err) {
        console.error('Error writing DB:', err);
    }
}

// GET all data
app.get('/api/data', async (req, res) => {
    const data = await readDb();
    res.json(data);
});

// POST new log
app.post('/api/log', async (req, res) => {
    const newLog = req.body;
    const data = await readDb();

    // Add ID if missing
    if (!newLog.id) {
        newLog.id = crypto.randomUUID();
    }

    // Add timestamp if missing
    if (!newLog.timestamp) {
        newLog.timestamp = new Date().toISOString();
    }

    data.logs.unshift(newLog); // Add to beginning
    await writeDb(data);

    res.json({ success: true, log: newLog, data });
});

// POST reset data (optional, for dev)
app.post('/api/reset', async (req, res) => {
    const initialData = {
        users: ["Staff A", "Staff B", "Staff C", "Staff D"],
        logs: []
    };
    await writeDb(initialData);
    res.json({ success: true, data: initialData });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

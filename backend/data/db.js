import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'store.json');

const defaultData = { foods: [], users: [], orders: [] };

export const readDB = () => {
    if (!fs.existsSync(DB_PATH)) {
        fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2));
    }
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
};

export const writeDB = (data) => {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

export const generateId = () => Date.now().toString() + Math.random().toString(36).slice(2, 7);

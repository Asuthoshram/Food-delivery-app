import fs from 'fs';
import { readDB, writeDB, generateId } from '../data/db.js';

const addFood = async (req, res) => {
    try {
        const db = readDB();
        const food = {
            _id: generateId(),
            name: req.body.name,
            description: req.body.description,
            price: Number(req.body.price),
            category: req.body.category,
            image: req.file.filename,
        };
        db.foods.push(food);
        writeDB(db);
        res.json({ success: true, message: "Food Added" });
    } catch (err) {
        console.log(err);
        res.json({ success: false, message: "Error adding food" });
    }
};

const findFood = async (req, res) => {
    try {
        const db = readDB();
        res.json({ success: true, data: db.foods });
    } catch (err) {
        res.json({ success: false, message: "Error fetching food" });
    }
};

const removeFood = async (req, res) => {
    try {
        const db = readDB();
        const food = db.foods.find(f => f._id === req.body.id);
        if (!food) return res.json({ success: false, message: "Food not found" });
        fs.unlink(`uploads/${food.image}`, () => {});
        db.foods = db.foods.filter(f => f._id !== req.body.id);
        writeDB(db);
        res.json({ success: true, message: "Removed Successfully" });
    } catch (err) {
        res.json({ success: false, message: "Error removing food" });
    }
};

export { addFood, findFood, removeFood };

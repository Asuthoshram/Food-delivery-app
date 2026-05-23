import { readDB, writeDB } from '../data/db.js';

const addCart = async (req, res) => {
    try {
        const db = readDB();
        const user = db.users.find(u => u._id === req.body.userId);
        if (!user) return res.json({ success: false, message: "User not found" });
        if (!user.cartData) user.cartData = {};
        user.cartData[req.body.itemId] = (user.cartData[req.body.itemId] || 0) + 1;
        writeDB(db);
        res.json({ success: true, message: "Added to Cart" });
    } catch (error) {
        res.json({ success: false, message: "Error" });
    }
};

const removeCart = async (req, res) => {
    try {
        const db = readDB();
        const user = db.users.find(u => u._id === req.body.userId);
        if (!user) return res.json({ success: false, message: "User not found" });
        if (user.cartData && user.cartData[req.body.itemId] > 0) {
            user.cartData[req.body.itemId] -= 1;
        }
        writeDB(db);
        res.json({ success: true, message: "Removed from Cart" });
    } catch (error) {
        res.json({ success: false, message: "Error" });
    }
};

const getCart = async (req, res) => {
    try {
        const db = readDB();
        const user = db.users.find(u => u._id === req.body.userId);
        if (!user) return res.json({ success: false, message: "User not found" });
        res.json({ success: true, cartData: user.cartData || {} });
    } catch (error) {
        res.json({ success: false, message: "Error" });
    }
};

export { addCart, removeCart, getCart };

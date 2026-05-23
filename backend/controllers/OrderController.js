import { readDB, writeDB, generateId } from '../data/db.js';

const placeOrder = async (req, res) => {
    try {
        const db = readDB();
        const newOrder = {
            _id: generateId(),
            userId: req.body.userId,
            items: req.body.items,
            amount: req.body.amount,
            address: req.body.address,
            status: "Food Processing",
            date: new Date(),
            payment: true  // dummy payment — always succeeds
        };
        db.orders.push(newOrder);
        // Clear user cart
        const user = db.users.find(u => u._id === req.body.userId);
        if (user) user.cartData = {};
        writeDB(db);
        // Redirect straight to success instead of Stripe
        res.json({ success: true, session_url: `http://localhost:5173/verify?success=true&orderId=${newOrder._id}` });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

const verifyOrder = async (req, res) => {
    const { orderId, success } = req.body;
    try {
        const db = readDB();
        if (success === "true") {
            const order = db.orders.find(o => o._id === orderId);
            if (order) order.payment = true;
            writeDB(db);
            res.json({ success: true, message: "Paid" });
        } else {
            db.orders = db.orders.filter(o => o._id !== orderId);
            writeDB(db);
            res.json({ success: true, message: "Not Paid" });
        }
    } catch (error) {
        res.json({ success: false, message: "Error" });
    }
};

const userOrders = async (req, res) => {
    try {
        const db = readDB();
        const orders = db.orders.filter(o => o.userId === req.body.userId);
        res.json({ success: true, data: orders });
    } catch (error) {
        res.json({ success: false, message: "Error" });
    }
};

const allOrders = async (req, res) => {
    try {
        const db = readDB();
        res.json({ success: true, data: db.orders });
    } catch (error) {
        res.json({ success: false, message: "Error" });
    }
};

const changeStatus = async (req, res) => {
    try {
        const db = readDB();
        const order = db.orders.find(o => o._id === req.body.orderId);
        if (order) order.status = req.body.status;
        writeDB(db);
        res.json({ success: true, message: "Updated Successfully" });
    } catch (error) {
        res.json({ success: false, message: "Error" });
    }
};

export { placeOrder, verifyOrder, userOrders, allOrders, changeStatus };

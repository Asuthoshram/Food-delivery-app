import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import validator from 'validator';
import { readDB, writeDB, generateId } from '../data/db.js';

const JS_TOKEN = 'mysecretjwtkey123';

const creToken = (id) => jwt.sign({ id }, JS_TOKEN);

const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const db = readDB();
        const user = db.users.find(u => u.email === email);
        if (!user) return res.json({ success: false, message: "User not found" });
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.json({ success: false, message: "Enter valid details" });
        const token = creToken(user._id);
        res.json({ success: true, token });
    } catch (error) {
        res.json({ success: false, message: "Error" });
    }
};

const registerUser = async (req, res) => {
    const { name, password, email } = req.body;
    try {
        const db = readDB();
        if (db.users.find(u => u.email === email)) return res.json({ success: false, message: "User Already found" });
        if (!validator.isEmail(email)) return res.json({ success: false, message: "Please Enter a valid Email" });
        if (password.length < 8) return res.json({ success: false, message: "Please Enter a strong password" });
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const user = { _id: generateId(), name, email, password: hashedPassword, cartData: {} };
        db.users.push(user);
        writeDB(db);
        const token = creToken(user._id);
        res.json({ success: true, token });
    } catch (error) {
        res.json({ success: false, message: "Error" });
    }
};

export { loginUser, registerUser };

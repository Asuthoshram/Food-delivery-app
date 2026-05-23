import express from "express";
import cors from "cors";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import cartRouter from "./routes/CartRoute.js";
import OrderRouter from "./routes/OrderRoute.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/food", foodRouter);
app.use('/api/user', userRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', OrderRouter);
app.use("/images", express.static("uploads"));

app.get('/', (req, res) => {
    res.send("API Working");
});

app.listen(4000, () => {
    console.log("Server running on port 4000");
});

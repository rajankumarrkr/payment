import express from "express";
import Razorpay from "razorpay";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express(); // ✅ THIS LINE WAS MISSING

app.use(express.json());
app.use(cors());

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

app.post("/create-order", async (req, res) => {
    try {
        const order = await razorpay.orders.create({
            amount: 50000, // ₹500
            currency: "INR",
            receipt: "test_receipt_001",
        });

        console.log("ORDER CREATED:", order.id);
        res.json({ ...order, key_id: process.env.RAZORPAY_KEY_ID });
    } catch (error) {
        console.error("ORDER ERROR:", error);
        res.status(500).json({ error: "Order creation failed" });
    }
});

app.listen(5000, () => {
    console.log("Backend running on http://localhost:5000");
});

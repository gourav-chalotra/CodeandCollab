import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";


const app = express();

dotenv.config();
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.post("/api/auth/signup", (req, res) => {
    const { name, email, password, error, confirmPassword } = req.body;
    console.log("Backend received signup:", name, email, password, error, confirmPassword);
    res.json({ message: "Signup success!" });
});
app.post("/api/auth/signin", (req, res) => {
    const {email, password} = req.body;

    console.log("Backend received signin:", email, password);
    res.json({ message: "Signup success!" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

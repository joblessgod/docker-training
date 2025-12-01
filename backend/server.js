import express from "express";
import mongoose from "mongoose";
import cors from "cors"

const app = express();
app.use(cors());

// ---------------- CONNECT DATABASE ----------------
async function connectDatabase() {
    try {
        const mongoUri = process.env.MONGO_URI || "mongodb://mongodb:27017/webapps";
        const conn = await mongoose.connect(mongoUri);
        console.log("Database connected:", conn.connection.name);
    } catch (error) {
        console.log("Error connecting to database:", error);
        process.exit(1);
    }
}

// ---------------- SCHEMA ----------------
const bookSchema = new mongoose.Schema(
    {
        title: String,
        caption: String,
    },
    { timestamps: true }
);
const Book = mongoose.model('Book', bookSchema);

// ---------------- ROUTES ----------------
app.get("/", (req, res) => {
    res.json("Backend is running.");
});


app.get("/api/book", async (req, res) => {
    try {
        const books = await Book.find();
        res.json({
            newBook: books,
            message: "Books fetched successfully.",
        });
    } catch (err) {
        res.status(500).json({ message: "Error fetching books.", error: err });
    }
});

app.get("/api/create-book", async (req, res) => {
    const newBook = await Book.create({
        caption: "I am a caption person",
        title: "Great Power comes with Great Responsibilities",
    });

    res.json({
        newBook,
        message: "Book created successfully",
    });
});

app.get("/api/delete-book", async (req, res) => {
    await Book.deleteMany();
    res.json({
        newBook: [],
        message: "All books deleted successfully",
    });
});

// ---------------- START SERVER ----------------
connectDatabase().then(() => {
    app.listen(5000, () => console.log("Backend running on port 5000"));
});
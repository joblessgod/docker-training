import express from "express";
import mongoose from "mongoose";
import cors from "cors"

const app = express();
app.use(cors());

async function connectDatabase() {
    try {
        const mongoUri = process.env.MONGO_URI || 'mongodb://backend:27017/webapps';
        const conn = await mongoose.connect(mongoUri);
        console.log("DataBase connected " + conn.connection.name + "'s Database");
    } catch (error) {
        console.log("Error connecting to databse " + error);
        process.exit(1);
    }
}

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    caption: {
        type: String,
        required: true
    }
}, { timestamps: true });
const Book = mongoose.model('Book', bookSchema);



app.get("/", (req, res) => {
    res.json("Backend is running.");
});

app.get("/api/book", async (req, res) => {
    let newBook;
    try {
        newBook = await Book.find();
        if (!newBook || newBook.length === 0) {
            return res.status(404).json({ message: "No books found." });
        }
    } catch (error) {
        console.error("Error fetching books:", error);
        return res.status(500).json({ message: "Error fetching books.", error: error.message });
    }
    return res.json({
        newBook,
        message: "Book fetched successfully."
    });
});

app.get("/api/create-book", async (req, res) => {
    const newBook = await Book.create({
        caption: "I am a caption perosn",
        title: "Great Power comes with Great Responsibilities"
    })
    res.json({
        newBook,
        message: "Book created successfully"
    });
});

app.get("/api/delete-book", async (req, res) => {
    const newBook = await Book.deleteMany()
    res.json({
        newBook,
        message: "Book deleted successfully"
    });
});

connectDatabase().then(() => {
    app.listen(5000, () => {
        console.log("Server is running on PORT: 5000");
    });
});
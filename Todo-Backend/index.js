// server.mjs
import express from "express";
import cors from "cors";
import connectDB from "./database.js";
import Note from "./models/note.js";
import authRoute from "./routes/authRoute.js";
import authMiddleware from "./middleware/authmiddleware.js";
import { requireAdmin } from "./middleware/authmiddleware.js";

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

app.use("/auth", authRoute);

app.get("/notes", authMiddleware, async (req, res) => {
  try {
    if (req.user.role === "admin") {
      const todos = await Note.find().sort({ completed: 1, date: -1 });
      return res.json(todos);
    }
    const todos = await Note.find({ userId: req.user.id }).sort({
      completed: 1,
      date: -1,
    });
    console.log(todos);
    res.json(todos);
  } catch (error) {
    res.status(400).json({ error: "Failed to fetch notes" });
  }
});

app.post("/notes/add", authMiddleware, async (req, res) => {
  console.log("Body received:", req.body);
  try {
    console.log("Incoming body:", req.body);

    const note = new Note({
      content: req.body.content,
      completed: req.body.completed || false,
      date: new Date(),
      userId: req.user.id, // Assuming req.user is set by authMiddleware
    });

    const savedNote = await note.save();
    res.status(201).json(savedNote);
  } catch (error) {
    console.error("Save error:", error.message);
    res.status(400).json({ error: "Failed to save note" });
  }
});

app.delete("/notes/delete/:id", authMiddleware, async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote) {
      res.status(404).send("Note not found");
    }
    res.status(200).json({ message: "Note deleted", deletedNote });
  } catch (error) {
    res.status(400).json({ error: "Failed to delete note" });
  }
});

app.put("/notes/update/:id", authMiddleware, async (req, res) => {
  try {
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      {
        content: req.body.content,
        completed: req.body.completed,
      },
      { new: true }
    );
    if (!updatedNote) {
      res.status(404).send("Note not found");
    }
    res.status(200).json(updatedNote);
  } catch (error) {
    res.status(400).json({ error: "Failed to update note" });
  }
});

//Admin APIS

app.get("/all-todos", authMiddleware, requireAdmin, async (req, res) => {
  try {
    const todos = await Note.find().sort({ completed: 1, date: -1 });
    res.json(todos);
  } catch (error) {
    res.status(400).json({ error: "Failed to fetch all notes" });
  }
});

// starts a simple http server locally on port 3000
app.listen(3000, () => {
  console.log("Listening on 127.0.0.1:3000");
});

// run with `node server.mjs`

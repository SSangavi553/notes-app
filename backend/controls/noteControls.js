const Note = require('../models/noteModel');

// Create Note
exports.createNote = async (req, res) => {
  try {
    const { title, desc, userId } = req.body;

    if (!title || !desc || !userId) {
      return res.status(400).send("All fields required");
    }

    const note = await Note.create({ title, desc, userId });
    res.status(201).json(note);
  } catch (error) {
    res.status(500).send("Error creating note");
  }
};

// Get Notes by User
exports.getUserNotes = async (req, res) => {
  try {
    const { userId } = req.params;
    const notes = await Note.find({ userId }).sort({ createdAt: -1 }); // Latest first
    res.json(notes);
  } catch (error) {
    res.status(500).send("Error fetching notes");
  }
};

// Update Note
exports.updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, desc } = req.body;

    const updated = await Note.findByIdAndUpdate(id, { title, desc }, { new: true });
    if (!updated) return res.status(404).send("Note not found");

    res.json(updated);
  } catch (error) {
    res.status(500).send("Error updating note");
  }
};

// Delete Note
exports.deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Note.findByIdAndDelete(id);
    if (!deleted) return res.status(404).send("Note not found");

    res.send("Deleted successfully");
  } catch (error) {
    res.status(500).send("Error deleting note");
  }
};

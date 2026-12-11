
const { ObjectId } = require("mongodb");
const { getNotesCollection } = require("../models/Note");

// CREATE NOTE
const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const note = {
            title,
            content,
            userId: req.user.id,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        const result = await getNotesCollection().insertOne(note);

        res.status(201).json({
            message: "Note created successfully",
            noteId: result.insertedId
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create note"
        });
    }
};

// READ PERSONAL NOTES
const getNotes = async (req, res) => {
    try {
        const notes = await getNotesCollection()
            .find({ userId: req.user.id })
            .sort({ createdAt: -1 })
            .toArray();

        res.status(200).json({
            message: "Notes fetched successfully",
            notes
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch notes"
        });
    }
};

// UPDATE NOTE
const updateNote = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        const { title, content } = req.body;

        if (!title && !content) {
            return res.status(400).json({
                message: "Provide title or content to update"
            });
        }

        const updateFields = {};

        if (title !== undefined) updateFields.title = title;
        if (content !== undefined) updateFields.content = content;

        updateFields.updatedAt = new Date();

        const result = await getNotesCollection().updateOne(
            {
                _id: new ObjectId(id),
                userId: req.user.id
            },
            { $set: updateFields }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update note"
        });
    }
};

// DELETE NOTE
const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        const result = await getNotesCollection().deleteOne({
            _id: new ObjectId(id),
            userId: req.user.id
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete note"
        });
    }
};

module.exports = {
    createNote,
    getNotes,
    updateNote,
    deleteNote
};

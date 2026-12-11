
const express = require("express");
const router = express.Router();

const {
    verifyToken,
    authorizeRoles
} = require("../middleware/authMiddleware");

const {
    createNote,
    getNotes,
    updateNote,
    deleteNote
} = require("../controllers/notesController");

// Protect all notes routes
router.use(verifyToken);

// Notes CRUD
router.post("/", createNote);
router.get("/", getNotes);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

// Admin-only route
router.get("/admin", authorizeRoles("admin"), (req, res) => {
    res.json({
        message: "Welcome Admin! Access granted."
    });
});

module.exports = router;

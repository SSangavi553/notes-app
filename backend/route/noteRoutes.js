const express = require('express');
const { createNote, getUserNotes, updateNote, deleteNote } = require('../controls/noteControls');

const router = express.Router();

router.post('/create', createNote);       // POST /notes/create
router.get('/:userId', getUserNotes);     // GET /notes/:userId
router.put('/:id', updateNote);           // PUT /notes/:id
router.delete('/:id', deleteNote);        // DELETE /notes/:id

module.exports = router;

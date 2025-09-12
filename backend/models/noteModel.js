const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  desc: { type: String, required: true }
}, { timestamps: true }); // Auto createdAt & updatedAt

module.exports = mongoose.model('Note', noteSchema);

const mongoose = require('mongoose');

const VisitorRequestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'approved' }
}, { timestamps: true });

// ✅ Fix OverwriteModelError by checking if model already exists
const VisitorRequest = mongoose.models.VisitorRequest || mongoose.model('VisitorRequest', VisitorRequestSchema);

module.exports = VisitorRequest;

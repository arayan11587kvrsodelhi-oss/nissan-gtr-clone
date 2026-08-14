const mongoose = require('mongoose');

const ConfigurationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  model: { type: String, required: true },
  color: { type: String, required: true },
  extras: { type: Object, default: {} }
}, { timestamps: true });

ConfigurationSchema.index({ user: 1 });

module.exports = mongoose.model('Configuration', ConfigurationSchema);

const mongoose = require('mongoose');

const webhookLogSchema = new mongoose.Schema({
  payload: { type: Object },
  received_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('WebhookLog', webhookLogSchema);

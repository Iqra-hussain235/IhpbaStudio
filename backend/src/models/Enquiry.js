const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    // Personal details
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    whatsapp: { type: String, required: true, trim: true },

    // Event information
    eventType: { type: String, required: true },
    eventDate: { type: Date },
    eventLocation: { type: String, trim: true },
    numberOfFunctions: { type: Number, min: 1, default: 1 },

    // Design preferences
    designStyle: { type: String },
    colourTheme: { type: String },
    language: { type: String },
    invitationType: { type: String },

    // Additional requirements
    instructions: { type: String, trim: true },
    status: { type: String, default: 'new' },
    notes: { type: String, trim: true },
    attachments: [{
      filename: String,
      mimetype: String,
      size: Number,
      data: Buffer,
    }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Enquiry', enquirySchema);

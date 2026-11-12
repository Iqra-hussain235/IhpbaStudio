const Enquiry = require('../models/Enquiry');
const { sendEnquiryEmails } = require('../services/email.service');

const createEnquiry = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.create(req.body);

    // Send emails - if this fails the enquiry is still saved
    try {
      await sendEnquiryEmails(enquiry);
    } catch (emailError) {
      console.error('Email sending failed (enquiry saved):', emailError.message);
    }

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your enquiry has been received.',
      id: enquiry._id,
    });
  } catch (error) {
    next(error);
  }
};

const healthCheck = async (req, res) => {
  const dbStatus = req.app.locals.dbConnected ? 'connected' : 'disconnected';
  res.status(200).json({
    status: 'ok',
    service: 'IHPBA Studio API',
    database: dbStatus,
    timestamp: new Date().toISOString(),
  });
};

// Protected admin routes
const listEnquiries = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, parseInt(req.query.limit, 10) || 20);
    const [items, total] = await Promise.all([
      Enquiry.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Enquiry.countDocuments(),
    ]);
    res.json({ success: true, data: items, pagination: { page, limit, total } });
  } catch (error) {
    next(error);
  }
};

const getEnquiry = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id).lean();
    if (!enquiry) return res.status(404).json({ success: false, message: 'Enquiry not found' });
    res.json({ success: true, data: enquiry });
  } catch (error) {
    next(error);
  }
};

const updateEnquiry = async (req, res, next) => {
  try {
    const { status, notes } = req.body;
    const update = {};
    if (status) update.status = String(status).slice(0, 50);
    if (notes !== undefined) update.notes = String(notes).slice(0, 2000);
    const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, update, { new: true }).lean();
    if (!enquiry) return res.status(404).json({ success: false, message: 'Enquiry not found' });
    res.json({ success: true, data: enquiry });
  } catch (error) {
    next(error);
  }
};

module.exports = { createEnquiry, healthCheck, listEnquiries, getEnquiry, updateEnquiry };

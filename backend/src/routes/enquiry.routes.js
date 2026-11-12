const express = require('express');
const router = express.Router();
const {
  createEnquiry,
  healthCheck,
  listEnquiries,
  getEnquiry,
  updateEnquiry,
} = require('../controllers/enquiry.controller');
const { validateEnquiryBody } = require('../middlewares/validation.middleware');
const { enquiryLimiter } = require('../middlewares/rateLimit.middleware');

// Public routes
router.get('/health', healthCheck);
router.post('/enquiries', enquiryLimiter, validateEnquiryBody, createEnquiry);

// Protected admin routes
const adminAuth = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (token && token === process.env.ADMIN_TOKEN) return next();
  return res.status(401).json({ success: false, message: 'Unauthorized' });
};

router.get('/enquiries', adminAuth, listEnquiries);
router.get('/enquiries/:id', adminAuth, getEnquiry);
router.patch('/enquiries/:id', adminAuth, updateEnquiry);

module.exports = router;

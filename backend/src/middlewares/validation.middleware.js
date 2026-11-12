const { validateEnquiry } = require('../utils/enquiry.validation');

const validateEnquiryBody = (req, res, next) => {
  const result = validateEnquiry(req.body);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: result.errors,
    });
  }
  req.body = result.data;
  next();
};

module.exports = { validateEnquiryBody };

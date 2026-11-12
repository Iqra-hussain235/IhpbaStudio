const adminAuth = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (token && token === process.env.ADMIN_TOKEN) return next();
  return res.status(401).json({ success: false, message: 'Unauthorized' });
};

module.exports = { adminAuth };

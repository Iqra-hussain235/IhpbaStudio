const express = require('express');
const router = express.Router();
const {
  getSection,
  upsertSection,
  listSections,
  seedDefaults,
} = require('../controllers/content.controller');
const { adminAuth } = require('../middlewares/admin.middleware');

// Public: read a single section (frontend falls back to bundled data on 404)
router.get('/content/:section', getSection);

// Protected admin routes
router.get('/content', adminAuth, listSections);
router.put('/content/:section', adminAuth, upsertSection);
router.post('/content', adminAuth, seedDefaults);

module.exports = router;

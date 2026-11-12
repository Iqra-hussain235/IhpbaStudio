const SiteContent = require('../models/SiteContent');

const SECTION_KEY = /^[a-z0-9_-]{2,60}$/;

const getSection = async (req, res, next) => {
  try {
    const { section } = req.params;
    if (!SECTION_KEY.test(section)) {
      return res.status(400).json({ success: false, message: 'Invalid section key' });
    }
    const doc = await SiteContent.findOne({ section }).lean();
    if (!doc) {
      return res.status(404).json({ success: false, message: 'Section not found' });
    }
    res.json({ success: true, section, data: doc.data, updatedAt: doc.updatedAt });
  } catch (err) {
    next(err);
  }
};

const upsertSection = async (req, res, next) => {
  try {
    const { section } = req.params;
    if (!SECTION_KEY.test(section)) {
      return res.status(400).json({ success: false, message: 'Invalid section key' });
    }
    const { data } = req.body;
    if (data === undefined || data === null) {
      return res.status(400).json({ success: false, message: '"data" is required' });
    }
    const doc = await SiteContent.findOneAndUpdate(
      { section },
      { data },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    ).lean();
    res.json({ success: true, section, data: doc.data, updatedAt: doc.updatedAt });
  } catch (err) {
    next(err);
  }
};

const listSections = async (req, res, next) => {
  try {
    const docs = await SiteContent.find({}).sort({ section: 1 }).lean();
    res.json({ success: true, sections: docs });
  } catch (err) {
    next(err);
  }
};

const seedDefaults = async (req, res, next) => {
  try {
    const { section, data } = req.body;
    if (!SECTION_KEY.test(section || '') || data === undefined) {
      return res.status(400).json({ success: false, message: 'Valid "section" and "data" are required' });
    }
    const exists = await SiteContent.exists({ section });
    if (exists) {
      return res.status(409).json({ success: false, message: 'Section already exists' });
    }
    const doc = await SiteContent.create({ section, data });
    res.status(201).json({ success: true, section: doc.section });
  } catch (err) {
    next(err);
  }
};

module.exports = { getSection, upsertSection, listSections, seedDefaults };

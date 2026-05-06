// Contact Router
// Mounts at /api/contact

const express = require('express');
const router = express.Router();
const { submitContact } = require('../controllers/contactController');
const { validateContact } = require('../middleware/validateRequest');

// POST /api/contact — submit a contact form (validate input first)
router.post('/', validateContact, submitContact);

module.exports = router;

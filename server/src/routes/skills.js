// Skills Router
// Mounts at /api/skills

const express = require('express');
const router = express.Router();
const { getAllSkills, createSkill } = require('../controllers/skillsController');
const { validateSkill } = require('../middleware/validateRequest');

// GET /api/skills — fetch all skills
router.get('/', getAllSkills);

// POST /api/skills — add a new skill (validate input first)
router.post('/', validateSkill, createSkill);

module.exports = router;

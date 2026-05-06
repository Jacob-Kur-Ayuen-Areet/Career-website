// Projects Router
// Mounts at /api/projects

const express = require('express');
const router = express.Router();
const { getAllProjects, createProject } = require('../controllers/projectsController');
const { validateProject } = require('../middleware/validateRequest');

// GET /api/projects — fetch all projects
router.get('/', getAllProjects);

// POST /api/projects — create a new project (validate input first)
router.post('/', validateProject, createProject);

module.exports = router;

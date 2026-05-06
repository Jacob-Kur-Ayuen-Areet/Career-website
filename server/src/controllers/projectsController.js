// Projects Controller
// Handles all business logic for the /api/projects endpoints

const prisma = require('../config/db');

/**
 * GET /api/projects
 * Returns all projects ordered by newest first
 */
const getAllProjects = async (req, res, next) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { created_at: 'desc' },
    });
    res.status(200).json({ success: true, data: projects });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/projects
 * Creates a new project entry
 * Body: { title, description, tech_stack[], github_link?, demo_link? }
 */
const createProject = async (req, res, next) => {
  try {
    const { title, description, tech_stack, github_link, demo_link } = req.body;

    const project = await prisma.project.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        tech_stack: Array.isArray(tech_stack) ? tech_stack : [],
        github_link: github_link || null,
        demo_link: demo_link || null,
      },
    });

    res.status(201).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllProjects, createProject };

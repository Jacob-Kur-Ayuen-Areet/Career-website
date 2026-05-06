// Skills Controller
// Handles all business logic for the /api/skills endpoints

const prisma = require('../config/db');

/**
 * GET /api/skills
 * Returns all skills grouped by category, ordered alphabetically
 */
const getAllSkills = async (req, res, next) => {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: [{ category: 'asc' }, { name: 'asc' }],
    });
    res.status(200).json({ success: true, data: skills });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/skills
 * Creates a new skill entry
 * Body: { name, level (0-100), category }
 */
const createSkill = async (req, res, next) => {
  try {
    const { name, level, category } = req.body;

    const skill = await prisma.skill.create({
      data: {
        name: name.trim(),
        level: parseInt(level, 10),
        category: category.trim(),
      },
    });

    res.status(201).json({ success: true, data: skill });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllSkills, createSkill };

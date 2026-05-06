// Input validation middleware
// Checks that required fields are present on req.body

/**
 * Validates a contact form submission.
 * Required fields: name, email, message
 */
const validateContact = (req, res, next) => {
  const { name, email, message } = req.body;
  const errors = [];

  if (!name || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters.');
  }

  // Simple email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('A valid email address is required.');
  }

  if (!message || message.trim().length < 10) {
    errors.push('Message must be at least 10 characters.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
};

/**
 * Validates a new project submission.
 * Required fields: title, description
 */
const validateProject = (req, res, next) => {
  const { title, description } = req.body;
  const errors = [];

  if (!title || title.trim().length < 2) {
    errors.push('Project title must be at least 2 characters.');
  }

  if (!description || description.trim().length < 10) {
    errors.push('Project description must be at least 10 characters.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
};

/**
 * Validates a new skill submission.
 * Required fields: name, level (0–100), category
 */
const validateSkill = (req, res, next) => {
  const { name, level, category } = req.body;
  const errors = [];

  if (!name || name.trim().length < 1) {
    errors.push('Skill name is required.');
  }

  if (level === undefined || isNaN(level) || level < 0 || level > 100) {
    errors.push('Level must be a number between 0 and 100.');
  }

  if (!category || category.trim().length < 1) {
    errors.push('Category is required.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
};

module.exports = { validateContact, validateProject, validateSkill };

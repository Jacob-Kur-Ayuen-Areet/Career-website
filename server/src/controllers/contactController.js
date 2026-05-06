// Contact Controller
// Handles contact form submissions

const prisma = require('../config/db');

/**
 * POST /api/contact
 * Saves a contact form submission to the database
 * Body: { name, email, message }
 */
const submitContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    const contact = await prisma.contact.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        message: message.trim(),
      },
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been received.',
      data: { id: contact.id },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { submitContact };

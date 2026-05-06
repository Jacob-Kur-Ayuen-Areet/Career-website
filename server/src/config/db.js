// Prisma Client singleton
// Reuses the same instance across hot-reloads in development

const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

module.exports = prisma;

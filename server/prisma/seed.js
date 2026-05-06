// Prisma Seed Script
// Populates the database with sample projects, skills, and (optionally) contacts.
// Run with: node prisma/seed.js

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ── Clear existing data ────────────────────────────────────────────────────
  await prisma.contact.deleteMany();
  await prisma.project.deleteMany();
  await prisma.skill.deleteMany();

  // ── Skills ─────────────────────────────────────────────────────────────────
  await prisma.skill.createMany({
    data: [
      // Languages
      { name: 'JavaScript', level: 90, category: 'Languages' },
      { name: 'Python', level: 85, category: 'Languages' },
      { name: 'Java', level: 75, category: 'Languages' },
      { name: 'C++', level: 70, category: 'Languages' },
      { name: 'TypeScript', level: 80, category: 'Languages' },
      { name: 'SQL', level: 78, category: 'Languages' },
      // Frameworks & Libraries
      { name: 'React.js', level: 88, category: 'Frameworks' },
      { name: 'Node.js', level: 82, category: 'Frameworks' },
      { name: 'Express.js', level: 80, category: 'Frameworks' },
      { name: 'Next.js', level: 72, category: 'Frameworks' },
      // Tools & Platforms
      { name: 'Git & GitHub', level: 90, category: 'Tools' },
      { name: 'PostgreSQL', level: 78, category: 'Tools' },
      { name: 'MongoDB', level: 72, category: 'Tools' },
      { name: 'Docker', level: 60, category: 'Tools' },
      { name: 'VS Code', level: 95, category: 'Tools' },
      { name: 'Linux / Bash', level: 70, category: 'Tools' },
    ],
  });

  // ── Projects ───────────────────────────────────────────────────────────────
  await prisma.project.createMany({
    data: [
      {
        title: 'E-Commerce Platform (KUR.J Online shopping Mall)',
        description:
          'A full-stack online store with product listings, cart management, user authentication, and PayPal checkout integration.',
        tech_stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux'],
        github_link: 'https://github.com/Jacob-Kur-Ayuen-Areet/KUR.J-Online-shopping-Mall',
        demo_link: 'https://kur-j-online-shopping-mall-1.onrender.com/',
      },
      {
        title: 'Animal Diagnosis System',
        description:
          'An intelligent system designed to help diagnose animal diseases using AI and expert systems logic.',
        tech_stack: ['React', 'Node.js', 'AI', 'Tailwind CSS'],
        github_link: 'https://github.com/BenBand/Animal-Diagnosis',
        demo_link: 'https://lnkd.in/dA3ys78J',
      },
      {
        title: 'Task Management App',
        description:
          'A Kanban-style task manager with drag-and-drop boards, priority labels, due-date reminders, and team collaboration.',
        tech_stack: ['React', 'Node.js', 'PostgreSQL', 'Prisma', 'Socket.io'],
        github_link: 'https://github.com/Jacob-Kur-Ayuen-Areet',
        demo_link: 'https://task-manager-demo.vercel.app',
      },
      {
        title: 'Weather Dashboard',
        description:
          'A responsive weather dashboard that fetches live data from OpenWeatherMap, shows 5-day forecasts, and charts temperature trends.',
        tech_stack: ['React', 'Chart.js', 'OpenWeatherMap API', 'CSS Modules'],
        github_link: 'https://github.com/Jacob-Kur-Ayuen-Areet',
        demo_link: 'https://weather-dash.vercel.app',
      },
      {
        title: 'Student Grade Tracker',
        description:
          'A REST API + CLI tool for managing student grades. Supports GPA calculation, subject analytics, and CSV export.',
        tech_stack: ['Python', 'FastAPI', 'PostgreSQL', 'Pandas'],
        github_link: 'https://github.com/Jacob-Kur-Ayuen-Areet',
        demo_link: null,
      },
      {
        title: 'Portfolio Website',
        description:
          'This very portfolio site! Built with React, Node.js, and PostgreSQL — featuring a dynamic project board and contact form.',
        tech_stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
        github_link: 'https://github.com/Jacob-Kur-Ayuen-Areet',
        demo_link: 'https://alexjohnson.dev',
      },
    ],
  });

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

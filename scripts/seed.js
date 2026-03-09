const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const adminPassword = bcrypt.hashSync('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  });
  console.log('Admin user created:', admin.email);

  // Create branches
  const branch1 = await prisma.branch.upsert({
    where: { id: 'branch-1' },
    update: {},
    create: {
      id: 'branch-1',
      name: 'Downtown Branch',
      location: '123 Main St, Downtown',
      description: 'Main branch in the city center',
    },
  });

  const branch2 = await prisma.branch.upsert({
    where: { id: 'branch-2' },
    update: {},
    create: {
      id: 'branch-2',
      name: 'Uptown Branch',
      location: '456 Oak Ave, Uptown',
      description: 'Secondary branch in uptown area',
    },
  });
  console.log('Branches created:', branch1.name, branch2.name);

  // Create school user and school
  const schoolPassword = bcrypt.hashSync('school123', 10);
  const schoolUser = await prisma.user.upsert({
    where: { email: 'school@example.com' },
    update: {},
    create: {
      email: 'school@example.com',
      password: schoolPassword,
      role: 'SCHOOL',
    },
  });

  const school = await prisma.school.upsert({
    where: { id: 'school-1' },
    update: {},
    create: {
      id: 'school-1',
      name: 'Lincoln High School',
      email: 'school@example.com',
      phone: '(555) 123-4567',
      address: '789 School Road, Education District',
      userId: schoolUser.id,
      branchId: branch1.id,
    },
  });
  console.log('School created:', school.name);

  console.log('\nSeed data created successfully!');
  console.log('\nLogin credentials:');
  console.log('Admin: admin@example.com / admin123');
  console.log('School: school@example.com / school123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

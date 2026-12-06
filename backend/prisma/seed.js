import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const cats = [
  'Starters', 'Seafood', 'Crab', 'Prawns', 'Fish', 'Chicken',
  'Mutton', 'Vegetarian', 'Rice & Biryani', 'Thali', 'Drinks', 'Desserts'
];

const items = [
  ['Tandoori Crab', 'Char-grilled crab marinated in coastal spices.', 649, 'Crab'],
  ['Prawn Biryani', 'Fragrant basmati rice with juicy prawns.', 449, 'Rice & Biryani'],
  ['Malvani Fish Curry', 'Traditional coconut-rich Malvani curry.', 399, 'Fish'],
  ['Prawns Masala', 'Succulent prawns in roasted masala.', 469, 'Prawns'],
  ['Fish Fry', 'Crispy coastal fish fry.', 329, 'Seafood'],
  ['Sol Kadhi', 'Kokum and coconut digestive.', 129, 'Drinks']
];

async function main() {
  // Create categories without modifying existing categories.
  for (const name of cats) {
    await prisma.menuCategory.upsert({
      where: { name },
      update: {},
      create: { name }
    });
  }

  // Create missing menu items; preserve existing items.
  for (const [name, description, price, category] of items) {
    const c = await prisma.menuCategory.findUnique({
      where: { name: category }
    });

    if (!c) {
      console.log(`Category not found: ${category}`);
      continue;
    }

    const existing = await prisma.menuItem.findFirst({
      where: { name, categoryId: c.id }
    });

    if (!existing) {
      await prisma.menuItem.create({
        data: {
          name,
          description,
          price,
          categoryId: c.id,
          isBestseller: name === 'Tandoori Crab',
          isAvailable: true
        }
      });
      console.log(`Created menu item: ${name}`);
    } else {
      console.log(`Menu item already exists: ${name}`);
    }
  }

  // Create restaurant settings only when none exist.
  const settings = await prisma.restaurantSettings.findFirst();

  if (!settings) {
    await prisma.restaurantSettings.create({
      data: {
        address: 'Murkute Complex, 45, Baner DP Road, near Vijay Sales, Pallod Farms, Baner, Pune, Maharashtra 411069',
        phone: '7058485934'
      }
    });
    console.log('Restaurant settings created.');
  } else {
    console.log('Restaurant settings already exist; left unchanged.');
  }

  // Create admin only if the account does not already exist.
  const adminEmail = 'admin@yabasa.com';

  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail }
  });

  if (existingAdmin) {
    console.log('Admin account already exists; credentials left unchanged.');
  } else {
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminPassword || adminPassword.length < 12) {
      throw new Error(
        'ADMIN_PASSWORD must be provided and contain at least 12 characters to create the initial admin.'
      );
    }

    const passwordHash = await bcrypt.hash(adminPassword, 12);

    await prisma.user.create({
      data: {
        name: 'Ya Basa Admin',
        email: adminEmail,
        passwordHash,
        role: 'ADMIN'
      }
    });

    console.log('Initial admin account created.');
  }

  console.log('Ya Basa seed completed successfully.');
}

try {
  await main();
} catch (error) {
  console.error('Ya Basa seed failed:', error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}

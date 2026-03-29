const prisma = require("../src/prisma");
const bcrypt = require("bcrypt");

async function main() {
  const adminRole = await prisma.roles.upsert({
    where: { name: "Admin" },
    update: {},
    create: { name: "Admin" },
  });

  const userRole = await prisma.roles.upsert({
    where: { name: "User" },
    update: {},
    create: { name: "User" },
  });

  const email = "admin@test.com";
  const exists = await prisma.users.findUnique({ where: { email } });
  if (!exists) {
    const password_hash = await bcrypt.hash("123456", 10);
    const admin = await prisma.users.create({
      data: {
        email,
        password_hash,
        full_name: "Admin Test",
      },
    });

    // attach role via users_role join table if present
    await prisma.users_role.create({
      data: {
        user_id: admin.id,
        role_id: adminRole.id,
      },
    });
  }

  // create a demo section + level if models exist
  const sec = await prisma.sections.create({
    data: { name: "Basic English", order_index: 1 },
  });

  await prisma.levels.create({
    data: { section_id: sec.id, name: "Alphabet", order_index: 1, xp_reward: 10 },
  });

  console.log("✅ Seed done. Login: admin@test.com / 123456");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

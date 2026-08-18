import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { createHash } from "node:crypto";

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.categories.createMany({
    data: [
      { category: "Billing & Payments" },
      { category: "Technical Support & Bugs" },
      { category: "Accouting & Access Management" },
      { category: "General Inquiries" },
      { category: "Feature Requests" },
    ],
  });

  await prisma.users.create({
    data: {
      name: "aby",
      email: "aby@example.com",
      hashed_password: createHash("sha256")
        .update("some password")
        .digest("base64"),
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });

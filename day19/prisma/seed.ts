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

  await prisma.users.createMany({
    data: [
      {
        name: "aby",
        email: "aby@example.com",
        hashed_password: createHash("sha256")
          .update("some password")
          .digest("base64"),
        role: "agent",
      },
      {
        name: "admin",
        email: "admin@example.com",
        hashed_password: createHash("sha256")
          .update("some password")
          .digest("base64"),
        role: "administrator",
      },
      {
        name: "benison",
        email: "benison@example.com",
        hashed_password: createHash("sha256")
          .update("some password")
          .digest("base64"),
        role: "customer",
      },
    ],
  });

  await prisma.tickets.createMany({
    data: [
      {
        title: "some title",
        description: "some description",
        status: "pending",
        assignee_id: 1,
        customer_id: 3,
        priority: "low",
        category_id: 1,
      },
      {
        title: "some title 2",
        description: "some description",
        status: "pending",
        customer_id: 3,
        priority: "medium",
        category_id: 2,
      },
    ],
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

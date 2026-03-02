import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import sampleData from "./sample-data";

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set. Check your .env file.");
  }

  const pool = new Pool({ connectionString });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });

  await prisma.product.deleteMany();
  await prisma.product.createMany({ data: sampleData.products });
  await prisma.$disconnect();
  await pool.end();

  console.log("Database seeded successfully!");
}

main().catch(async (error) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});

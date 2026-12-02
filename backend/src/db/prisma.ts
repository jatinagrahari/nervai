import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) throw new Error(`Database connection string is missing`);

const adapter = new PrismaPg({
  connectionString: dbUrl,
});

const prisma = new PrismaClient({ adapter });

export default prisma;

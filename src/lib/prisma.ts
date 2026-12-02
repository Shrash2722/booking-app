import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
}

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
});

const prisma = 
globalForPrisma.prisma ?? 
new PrismaClient({
    adapter,
});

if (process.env.NODE_ENV !== "production"){
    globalForPrisma.prisma = prisma;
}

export default prisma;

/*  NOTES:
     - process.env.DATABASE_URL       --> Reads database connection details
     - new PrismaPg()                 --> Creates PostgreSQL adapter
     - new PrismaClient({ adapter })  --> Creates database query client
     - PostgreSQL database            --> Executes database operations
*/

/*
. What is a Singleton Pattern?
A Singleton is a design pattern where we reuse one shared instance instead of repeatedly creating new instances.
*/

/*
    It works like this:
    - If globalForPrisma.prisma contains an existing client, reuse it.
    - If it is null or undefined, create a new Prisma Client.
    This helps prevent multiple Prisma Client instances during Next.js development hot reloads.
*/
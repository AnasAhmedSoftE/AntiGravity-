import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Fixing PostgreSQL sequences...');

    try {
        // Fix User sequence
        const userCount = await prisma.user.count();
        if (userCount > 0) {
            // Reset sequence to max id + 1
            await prisma.$executeRaw`SELECT setval(pg_get_serial_sequence('"User"', 'id'), coalesce(max(id)+1, 1), false) FROM "User";`;
            console.log('✓ User sequence updated');
        }

        // Fix WeddingRequest sequence
        const requestCount = await prisma.weddingRequest.count();
        if (requestCount > 0) {
            await prisma.$executeRaw`SELECT setval(pg_get_serial_sequence('"WeddingRequest"', 'id'), coalesce(max(id)+1, 1), false) FROM "WeddingRequest";`;
            console.log('✓ WeddingRequest sequence updated');
        }

        console.log('Sequences fixed successfully.');

    } catch (error) {
        console.error('Error fixing sequences:', error);
    } finally {
        await prisma.$disconnect();
    }
}

main();

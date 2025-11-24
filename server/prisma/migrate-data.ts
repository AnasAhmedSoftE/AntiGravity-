import { PrismaClient } from '@prisma/client';
import * as path from 'path';

// Create two Prisma clients - one for SQLite (source) and one for PostgreSQL (destination)
const sqliteClient = new PrismaClient({
    datasources: {
        db: {
            url: `file:${path.join(__dirname, 'dev.db')}`
        }
    }
});

const postgresClient = new PrismaClient();

async function migrateData() {
    console.log('Starting data migration from SQLite to PostgreSQL...\n');

    try {
        // Migrate Users
        console.log('Migrating Users...');
        const users = await sqliteClient.user.findMany();
        console.log(`Found ${users.length} users in SQLite database`);

        for (const user of users) {
            await postgresClient.user.upsert({
                where: { id: user.id },
                update: {
                    email: user.email,
                    password: user.password,
                },
                create: {
                    id: user.id,
                    email: user.email,
                    password: user.password,
                },
            });
        }
        console.log(`✓ Successfully migrated ${users.length} users\n`);

        // Migrate Wedding Requests
        console.log('Migrating Wedding Requests...');
        const weddingRequests = await sqliteClient.weddingRequest.findMany();
        console.log(`Found ${weddingRequests.length} wedding requests in SQLite database`);

        for (const request of weddingRequests) {
            await postgresClient.weddingRequest.upsert({
                where: { id: request.id },
                update: {
                    coupleNames: request.coupleNames,
                    weddingDate: request.weddingDate,
                    location: request.location,
                    submittedByEmail: request.submittedByEmail,
                    details: request.details,
                    status: request.status,
                    createdAt: request.createdAt,
                },
                create: {
                    id: request.id,
                    coupleNames: request.coupleNames,
                    weddingDate: request.weddingDate,
                    location: request.location,
                    submittedByEmail: request.submittedByEmail,
                    details: request.details,
                    status: request.status,
                    createdAt: request.createdAt,
                },
            });
        }
        console.log(`✓ Successfully migrated ${weddingRequests.length} wedding requests\n`);

        console.log('='.repeat(50));
        console.log('Migration Summary:');
        console.log(`  Users: ${users.length}`);
        console.log(`  Wedding Requests: ${weddingRequests.length}`);
        console.log('='.repeat(50));
        console.log('\n✓ Data migration completed successfully!');

    } catch (error) {
        console.error('Error during migration:', error);
        throw error;
    } finally {
        await sqliteClient.$disconnect();
        await postgresClient.$disconnect();
    }
}

migrateData()
    .catch((error) => {
        console.error('Migration failed:', error);
        process.exit(1);
    });

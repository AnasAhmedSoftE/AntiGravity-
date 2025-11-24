const { Client } = require('pg');

async function createDatabase() {
    // Connect to default postgres database to create our wedding_db
    const client = new Client({
        host: 'localhost',
        port: 5432,
        user: 'postgres',
        password: 'postgres',
        database: 'postgres' // Connect to default database first
    });

    try {
        await client.connect();
        console.log('Connected to PostgreSQL server');

        // Check if database exists
        const checkDb = await client.query(
            "SELECT 1 FROM pg_database WHERE datname = 'wedding_db'"
        );

        if (checkDb.rows.length === 0) {
            // Create the database
            await client.query('CREATE DATABASE wedding_db');
            console.log('✓ Database "wedding_db" created successfully!');
        } else {
            console.log('ℹ Database "wedding_db" already exists');
        }

    } catch (error) {
        console.error('Error creating database:', error.message);
        console.error('\nPlease ensure:');
        console.error('1. PostgreSQL is installed and running');
        console.error('2. Username and password are correct (currently: postgres/postgres)');
        console.error('3. PostgreSQL is accessible on localhost:5432');
        process.exit(1);
    } finally {
        await client.end();
    }
}

createDatabase();

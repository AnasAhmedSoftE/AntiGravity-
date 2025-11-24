# PostgreSQL Database Setup Instructions

This script provides instructions for setting up the PostgreSQL database for the Wedding Data Manager application.

## Prerequisites
- PostgreSQL must be installed on your system
- PostgreSQL service must be running

## Setup Steps

### 1. Create the Database

Open a terminal and connect to PostgreSQL:

```bash
# Windows (using psql command prompt)
psql -U postgres

# Or use pgAdmin GUI
```

Then run the following SQL command:

```sql
CREATE DATABASE wedding_db;
```

Exit psql:
```sql
\q
```

### 2. Update Environment Variables

Create or update the `.env` file in the `server` directory with the following content:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/wedding_db?schema=public"
PORT=3001
JWT_SECRET="supersecretkey"
```

**Note:** Adjust the username and password if your PostgreSQL installation uses different credentials.

### 3. Generate Prisma Client

Run the following command to regenerate the Prisma client for PostgreSQL:

```bash
cd server
npx prisma generate
```

### 4. Create Database Schema

Run Prisma migrations to create the tables in PostgreSQL:

```bash
npx prisma migrate dev --name init
```

### 5. Migrate Data from SQLite

Run the data migration script to transfer existing data:

```bash
npx ts-node prisma/migrate-data.ts
```

### 6. Verify Migration

Check that the data was migrated successfully:

```bash
npx prisma studio
```

This will open Prisma Studio in your browser where you can view the data in your PostgreSQL database.

## Troubleshooting

### Connection Refused
- Ensure PostgreSQL service is running
- Check that the port (default 5432) is correct
- Verify username and password in DATABASE_URL

### Database Already Exists
If you need to recreate the database:
```sql
DROP DATABASE wedding_db;
CREATE DATABASE wedding_db;
```

### Migration Script Errors
- Ensure the SQLite database file exists at `prisma/dev.db`
- Check that both databases are accessible
- Verify Prisma client is generated: `npx prisma generate`

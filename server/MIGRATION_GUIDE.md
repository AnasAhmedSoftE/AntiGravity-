# Quick Start Guide: PostgreSQL Migration

## Important: Stop Development Servers First

Before proceeding with the migration, **you must stop all running dev servers** to avoid file locking issues.

Press `Ctrl+C` in each terminal running:
- `npm run dev` in the server directory
- `npm run dev` in the client directory

---

## Step-by-Step Migration Process

### 1. Create PostgreSQL Database

You need to create the `wedding_db` database manually. Choose one of these methods:

**Option A: Using pgAdmin (GUI)**
1. Open pgAdmin
2. Right-click on "Databases"
3. Select "Create" → "Database"
4. Name it: `wedding_db`
5. Click "Save"

**Option B: Using psql Command Line**
```bash
# Find psql in your PostgreSQL installation directory, typically:
# C:\Program Files\PostgreSQL\<version>\bin\psql.exe

psql -U postgres
# Enter password when prompted
# Then run:
CREATE DATABASE wedding_db;
\q
```

**Option C: Using SQL Shell**
1. Open "SQL Shell (psql)" from Start menu
2. Press Enter for defaults, enter your password
3. Run: `CREATE DATABASE wedding_db;`
4. Type: `\q` to exit

### 2. Verify PostgreSQL Credentials

Open `server/.env` and verify the credentials match your PostgreSQL setup:
```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/wedding_db?schema=public"
```

If your PostgreSQL uses different credentials, update the connection string:
```
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/wedding_db?schema=public"
```

### 3. Generate Prisma Client

```bash
cd server
npx prisma generate
```

### 4. Create Database Schema

```bash
npx prisma migrate dev --name init
```

This will create all tables in PostgreSQL.

### 5. Migrate Data from SQLite

```bash
npx ts-node prisma/migrate-data.ts
```

This script will transfer all existing data from SQLite to PostgreSQL.

### 6. Verify Migration

```bash
npx prisma studio
```

This opens a GUI where you can view your PostgreSQL database and verify the data was migrated.

### 7. Restart Development Servers

```bash
# Terminal 1 - Server
cd server
npm run dev

# Terminal 2 - Client
cd client
npm run dev
```

---

## Troubleshooting

### "password authentication failed"
- Verify your PostgreSQL password in the `.env` file
- Check that PostgreSQL service is running

### "database does not exist"
- Ensure you completed Step 1 to create the database

### "ECONNREFUSED"
- PostgreSQL service is not running
- Check the port number (default: 5432)

### "EPERM: operation not permitted"
- Stop all dev servers before running Prisma commands
- Close any applications accessing the database

---

## Files Modified

- ✅ `server/prisma/schema.prisma` - Updated to use PostgreSQL
- ✅ `server/.env` - Updated DATABASE_URL to PostgreSQL connection
- ✅ `server/package.json` - Added `pg` package
- ✅ `server/prisma/migrate-data.ts` - Created data migration script

## What's Next

After completing all steps:
1. Test your API endpoints to ensure they work with PostgreSQL
2. The SQLite database file (`prisma/dev.db`) is kept as a backup
3. All future database operations will use PostgreSQL

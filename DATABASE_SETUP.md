# Database Setup Guide

The Golf Leaderboard app requires a PostgreSQL database. You have three options:

---

## Option 1: Neon (Recommended - Easiest) ⭐

[Neon](https://neon.tech) provides a free serverless PostgreSQL database.

### Steps:

1. **Sign up at [neon.tech](https://neon.tech)** (free tier available)

2. **Create a new project** called "golf-leaderboard"

3. **Copy your connection string** from the dashboard

4. **Create `.env` file** in project root:
   ```bash
   cat > .env << 'EOF'
   DATABASE_URL=postgresql://user:password@ep-xxxxx.us-east-2.aws.neon.tech/neondb?sslmode=require
   PORT=5000
   NODE_ENV=development
   EOF
   ```
   (Replace with your actual Neon connection string)

5. **Push database schema**:
   ```bash
   pnpm db:push
   ```

6. **Start the server**:
   ```bash
   pnpm dev
   ```

---

## Option 2: Local PostgreSQL

If you have PostgreSQL installed locally.

### Steps:

1. **Install PostgreSQL** (if not already installed):
   ```bash
   # macOS with Homebrew
   brew install postgresql@16
   brew services start postgresql@16
   ```

2. **Create database**:
   ```bash
   createdb golfleaderboard
   ```

3. **Create `.env` file**:
   ```bash
   cat > .env << 'EOF'
   DATABASE_URL=postgresql://localhost:5432/golfleaderboard
   PORT=5000
   NODE_ENV=development
   EOF
   ```

4. **Push database schema**:
   ```bash
   pnpm db:push
   ```

5. **Start the server**:
   ```bash
   pnpm dev
   ```

---

## Option 3: Docker PostgreSQL

Run PostgreSQL in a Docker container.

### Steps:

1. **Start PostgreSQL container**:
   ```bash
   docker run --name golf-postgres \
     -e POSTGRES_DB=golfleaderboard \
     -e POSTGRES_PASSWORD=password \
     -p 5432:5432 \
     -d postgres:16
   ```

2. **Create `.env` file**:
   ```bash
   cat > .env << 'EOF'
   DATABASE_URL=postgresql://postgres:password@localhost:5432/golfleaderboard
   PORT=5000
   NODE_ENV=development
   EOF
   ```

3. **Push database schema**:
   ```bash
   pnpm db:push
   ```

4. **Start the server**:
   ```bash
   pnpm dev
   ```

5. **Stop container when done**:
   ```bash
   docker stop golf-postgres
   ```

6. **Start container again**:
   ```bash
   docker start golf-postgres
   ```

---

## Verify Database Setup

Once you've set up your database, verify it works:

```bash
# 1. Push schema
pnpm db:push

# Expected output:
# Pushing database...
# ✓ Schema pushed successfully

# 2. Start server
pnpm dev

# Expected output:
# [express] Server running on http://localhost:5000
# [vite] ✓ ready in XXX ms

# 3. Test API
curl http://localhost:5000/api/events

# Expected output:
# []
```

---

## Database Schema

The app uses these tables:

### `events` table
- `id` (varchar, primary key)
- `name` (text)
- `course_name` (text)
- `date` (text)
- `par` (integer, default 72)
- `is_active` (boolean, default true)
- `created_at` (timestamp)

### `teams` table
- `id` (varchar, primary key)
- `event_id` (varchar, foreign key → events.id)
- `name` (text)
- `player_names` (text array)
- `current_score` (integer, default 0)
- `updated_at` (timestamp)

Schema is defined in: [shared/schema.ts](shared/schema.ts)

---

## Troubleshooting

### "DATABASE_URL must be set"
- Create `.env` file in project root with DATABASE_URL
- Use `.env.example` as template

### "Connection refused"
- Check PostgreSQL is running: `pg_isready` or `docker ps`
- Verify port 5432 is not blocked
- Check connection string is correct

### "Permission denied"
- Check database user has permissions
- Try connecting with `psql` first

### "Schema push failed"
- Verify DATABASE_URL is correct
- Check database exists: `psql $DATABASE_URL -c '\l'`
- Ensure no conflicting migrations

---

## Connection String Format

```
postgresql://[user]:[password]@[host]:[port]/[database]?[params]
```

Examples:
- Local: `postgresql://localhost:5432/golfleaderboard`
- With auth: `postgresql://user:pass@localhost:5432/golfleaderboard`
- Neon: `postgresql://user:pass@ep-xxx.neon.tech/neondb?sslmode=require`
- Docker: `postgresql://postgres:password@localhost:5432/golfleaderboard`

---

## Quick Setup (Neon - Recommended)

```bash
# 1. Sign up at https://neon.tech and create project

# 2. Copy your connection string

# 3. Create .env file with your connection string
echo 'DATABASE_URL=your-neon-connection-string' > .env
echo 'PORT=5000' >> .env
echo 'NODE_ENV=development' >> .env

# 4. Push schema
pnpm db:push

# 5. Start server
pnpm dev

# 6. In another terminal, start mobile app
cd mobile && pnpm start
```

You're all set! 🎉

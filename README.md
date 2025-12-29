# Anecdotals - Student Behavior Tracking PoC

A table-centric workflow for tracking student behavioral anecdotals, built with React, NestJS, GraphQL, and MySQL.

## Overview

This proof-of-concept demonstrates:
- Table view of anecdotal records with filtering
- Detail drawer/panel on row click
- Edit and save functionality for key fields
- Scalable architecture ready for production

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite + Apollo Client
- **Backend**: NestJS + TypeScript + GraphQL (Apollo Server)
- **Database**: MySQL 8.0 + TypeORM
- **Deployment**: Docker + Docker Compose

## Features

### ✅ Implemented in PoC

- **Table View**: Display all anecdotal records with key information
- **Filtering**: Search by student name, grade, subject, behavior type, and status
- **Detail Drawer**: Click any row to see full details in a side panel
- **Edit Functionality**: Update description and status fields
- **Responsive Design**: Clean, modern UI with proper spacing and typography
- **Sample Data**: Pre-seeded with 15 realistic anecdotal records

### Data Model

Each anecdotal record includes:
- Student name and grade
- Teacher name
- Subject and location
- Behavior type (Positive, Negative, Neutral)
- Status (Draft, Submitted, Reviewed)
- Description (full text)
- Timestamps (created, updated)

## Quick Start with Docker

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running
- Git (to clone the repository)

### Running the Application

1. **Navigate to the project directory**:
   ```bash
   cd Anecdotals
   ```

2. **Start all services**:
   ```bash
   docker-compose up --build
   ```

   This will:
   - Start MySQL database
   - Build and run the NestJS backend
   - Build and run the React frontend
   - Automatically seed the database with sample data

3. **Access the application**:
   - **Frontend**: http://localhost:5173
   - **GraphQL Playground**: http://localhost:3000/graphql
   - **MySQL**: localhost:3306 (user: `root`, password: `root`)

4. **Stop the application**:
   ```bash
   docker-compose down
   ```

   To remove volumes (database data):
   ```bash
   docker-compose down -v
   ```

### First-Time Setup

The application will automatically:
1. Create the MySQL database
2. Run migrations to create tables
3. Seed 15 sample anecdotal records
4. Start the GraphQL API server
5. Start the React development server

Wait about 30 seconds after running `docker-compose up` for all services to be ready.

## Local Development (Without Docker)

If you prefer to run services locally:

### Prerequisites

- Node.js 20+ and npm
- MySQL 8.0 running locally

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create database
mysql -u root -p
CREATE DATABASE anecdotals_db;
exit;

# Copy environment file
cp .env.example .env

# Update .env with your MySQL credentials
# DB_HOST=localhost
# DB_PORT=3306
# DB_USERNAME=root
# DB_PASSWORD=your_password
# DB_DATABASE=anecdotals_db

# Build the application
npm run build

# Start the server
npm run start:dev

# In another terminal, seed the database
npm run seed
```

Backend will run on http://localhost:3000

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev
```

Frontend will run on http://localhost:5173

## Project Structure

```
Anecdotals/
├── backend/
│   ├── src/
│   │   ├── anecdotals/          # Anecdotals module
│   │   │   ├── anecdotal.entity.ts
│   │   │   ├── anecdotals.resolver.ts
│   │   │   ├── anecdotals.service.ts
│   │   │   ├── anecdotals.module.ts
│   │   │   └── dto/
│   │   ├── database/             # Database config and seeding
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── Dockerfile
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/           # React components
│   │   │   ├── AnecdotalsTable.tsx
│   │   │   ├── Filters.tsx
│   │   │   └── DetailDrawer.tsx
│   │   ├── services/             # API layer
│   │   │   └── apollo-client.ts
│   │   ├── types/                # TypeScript types
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
├── TECHNICAL_APPROACH.md
├── PROPOSAL.md
└── README.md
```

## Usage Guide

### Viewing Anecdotals

1. Open http://localhost:5173
2. You'll see a table with all anecdotal records
3. Each row shows: Student, Teacher, Grade, Subject, Behavior Type, Status, Date, and Description preview

### Filtering Records

Use the filter panel to narrow down results:
- **Student Name**: Type to search (partial match)
- **Grade**: Select from dropdown
- **Subject**: Type to search
- **Behavior Type**: Filter by Positive, Negative, or Neutral
- **Status**: Filter by Draft, Submitted, or Reviewed

Click "Clear All" to reset filters.

### Viewing Details

1. Click any row in the table
2. A drawer will slide in from the right
3. View complete information including full description

### Editing a Record

1. Open the detail drawer by clicking a row
2. Click "Edit" button
3. Modify the **Description** or **Status** fields
4. Click "Save Changes" to update
5. Click "Cancel" to discard changes

## GraphQL API

### Example Queries

**Get all anecdotals with filters:**
```graphql
query {
  anecdotals(
    filter: {
      behaviorType: POSITIVE,
      grade: "8th"
    },
    limit: 20
  ) {
    id
    studentName
    teacherName
    description
    status
  }
}
```

**Get single anecdotal:**
```graphql
query {
  anecdotal(id: 1) {
    id
    studentName
    description
    createdAt
  }
}
```

**Update anecdotal:**
```graphql
mutation {
  updateAnecdotal(
    id: 1,
    updateAnecdotalInput: {
      description: "Updated description",
      status: REVIEWED
    }
  ) {
    id
    description
    status
  }
}
```

## Testing the PoC

### Manual Testing Checklist

- [ ] Table loads with 15 records
- [ ] Filters work (try each filter type)
- [ ] Multiple filters can be combined
- [ ] Clear filters button works
- [ ] Clicking a row opens the drawer
- [ ] Close button closes the drawer
- [ ] Edit button enables editing
- [ ] Can modify description field
- [ ] Can change status dropdown
- [ ] Save button updates the record
- [ ] Cancel button discards changes
- [ ] Table refreshes after save

### Testing with GraphQL Playground

1. Open http://localhost:3000/graphql
2. Use the example queries above
3. Explore the schema using the Docs panel

## Troubleshooting

### Backend won't start
- Check MySQL is running: `docker ps`
- Check logs: `docker logs anecdotals-backend`
- Verify database credentials in docker-compose.yml

### Frontend won't connect
- Ensure backend is running on port 3000
- Check browser console for errors
- Verify VITE_GRAPHQL_URL is set correctly

### Database connection errors
- Wait 30 seconds for MySQL to initialize
- Restart services: `docker-compose restart`
- Check MySQL health: `docker exec -it anecdotals-mysql mysql -u root -proot -e "SHOW DATABASES;"`

### Port already in use
If ports 3000, 5173, or 3306 are already in use:
1. Stop the conflicting service
2. Or modify ports in docker-compose.yml

## What's Not Included (Production Gaps)

This is a PoC, so the following are intentionally omitted:

- **Authentication/Authorization**: No login or user management
- **Responsive Design**: Desktop-only layout
- **Production Build**: Frontend runs in dev mode
- **Testing**: No unit, integration, or E2E tests
- **Error Boundaries**: Basic error handling only
- **Optimizations**: No pagination, caching, or performance tuning
- **Monitoring**: No logging, metrics, or error tracking
- **Validation**: Minimal frontend validation
- **Real-time Updates**: No WebSocket subscriptions

See `TECHNICAL_APPROACH.md` for details on production readiness.

## Next Steps for Full Production

1. Add authentication (Auth0, Firebase)
2. Implement role-based permissions
3. Add comprehensive testing suite
4. Optimize database queries with indexes
5. Implement proper pagination
6. Add export functionality (PDF, CSV)
7. Build responsive mobile layout
8. Add attachments/file uploads
9. Implement reporting dashboard
10. Set up CI/CD pipeline

## Documentation

- **TECHNICAL_APPROACH.md**: Architecture decisions, risks, and scaling considerations
- **PROPOSAL.md**: Client proposal with project scope and approach

## Support

For issues or questions about this PoC:
1. Check the Troubleshooting section
2. Review logs: `docker-compose logs -f`
3. Inspect the GraphQL schema at http://localhost:3000/graphql

## License

This is a sample project for evaluation purposes.

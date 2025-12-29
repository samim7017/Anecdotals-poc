# Technical Approach - Anecdotals PoC

## Overview
This document outlines the technical approach taken for the Anecdotals proof-of-concept, including architectural decisions, implementation details, and considerations for scaling to production.

## High-Level Architecture

### Stack Decisions
- **Frontend**: React 18 with TypeScript and Vite
- **Backend**: NestJS (Node.js framework) with TypeScript
- **API Layer**: GraphQL with Apollo Server
- **Database**: MySQL with TypeORM
- **State Management**: Apollo Client cache (for this PoC)

### Why This Stack?

1. **React**: Component-based architecture enables modular, reusable UI elements ideal for table-heavy interfaces
2. **NestJS**: Provides enterprise-grade structure with built-in dependency injection, making it easy to scale
3. **GraphQL**: Allows frontend to request exactly the data needed, reducing over-fetching and improving performance
4. **TypeORM**: Type-safe database queries that sync well with TypeScript across the stack
5. **MySQL**: Reliable relational database well-suited for structured educational data with complex relationships

## Frontend Architecture

### State Management
```
Apollo Client Cache
├── Query Results (anecdotals list)
├── Individual Record Cache (by ID)
└── Optimistic UI Updates
```

For this PoC, Apollo Client's built-in caching handles state. For production:
- Consider adding React Query for complex client-side state
- Implement optimistic updates for better UX
- Add local state management (Context/Zustand) for UI state

### Component Structure
```
App (Apollo Provider)
└── AnecdotalsTable (Container)
    ├── Filters (Controlled Component)
    ├── Table (Presentation)
    └── DetailDrawer (Modal/Drawer)
        └── Edit Form
```

### Data Flow
1. User applies filters → Updates local state
2. Local state triggers GraphQL query with filter variables
3. Apollo Client caches results
4. Table re-renders with filtered data
5. Row click → Opens drawer with cached data
6. Edit & Save → Mutation + cache update → Refetch

## Backend Architecture

### Layer Separation
```
Controller Layer (GraphQL Resolvers)
    ↓
Service Layer (Business Logic)
    ↓
Repository Layer (TypeORM)
    ↓
Database (MySQL)
```

### API Design

**GraphQL Schema Highlights:**
- **Queries**:
  - `anecdotals(filter, limit, offset)` - Paginated list with filters
  - `anecdotal(id)` - Single record fetch
- **Mutations**:
  - `createAnecdotal(input)` - Create new record
  - `updateAnecdotal(id, input)` - Update existing record
  - `deleteAnecdotal(id)` - Soft/hard delete

**Filter System:**
```graphql
input FilterAnecdotalInput {
  studentName: String
  behaviorType: BehaviorType
  status: Status
  grade: String
  subject: String
}
```

This allows flexible filtering without creating multiple API endpoints.

### Database Model

**Core Entity: Anecdotal**
```typescript
{
  id: number (PK, auto-increment)
  studentName: string
  teacherName: string
  behaviorType: enum (POSITIVE, NEGATIVE, NEUTRAL)
  description: text
  status: enum (DRAFT, SUBMITTED, REVIEWED)
  grade: string
  subject: string
  location: string (nullable)
  createdAt: timestamp
  updatedAt: timestamp
}
```

**Indexes Needed for Production:**
- `idx_student_name` - Frequent filtering
- `idx_behavior_type` - Common filter
- `idx_status` - Common filter
- `idx_created_at` - Sorting/pagination
- Composite: `idx_grade_subject` - Combined filters

## Key Technical Decisions

### 1. TypeScript Across the Stack
**Why**: Type safety reduces bugs, improves developer experience, and makes refactoring safer.

### 2. GraphQL Over REST
**Why**:
- Flexible querying (filters without new endpoints)
- Single request for complex data
- Built-in schema documentation
- Strong typing with TypeScript

### 3. TypeORM Over Raw SQL
**Why**:
- Type-safe queries
- Auto-migrations in development
- Easy relationship management
- Query builder for complex filters

### 4. Vite Over Create React App
**Why**:
- Faster dev server and builds
- Modern tooling
- Better TypeScript support

## Key Risks & Edge Cases

### Performance Risks

1. **Large Dataset Pagination**
   - **Risk**: Loading 10k+ records without pagination crashes browser
   - **Solution**: Implement cursor-based pagination
   - **PoC Gap**: Currently using simple offset pagination with limit

2. **Complex Filter Queries**
   - **Risk**: Multiple filters + text search can be slow
   - **Solution**: Database indexes + query optimization
   - **PoC Gap**: No indexes configured

3. **GraphQL N+1 Queries**
   - **Risk**: If adding relationships (student, teacher entities), queries multiply
   - **Solution**: DataLoader pattern for batching
   - **PoC Gap**: Not needed for flat structure

### Data Integrity Risks

1. **Concurrent Updates**
   - **Risk**: Two teachers edit same record simultaneously
   - **Solution**: Optimistic locking (version field) or last-write-wins with conflict detection
   - **PoC Gap**: No conflict resolution

2. **Required Field Validation**
   - **Risk**: Empty descriptions or missing student names
   - **Solution**: Backend validation with class-validator (already in place)
   - **Frontend validation for better UX

3. **Status Workflow Violations**
   - **Risk**: Jumping from DRAFT to REVIEWED without SUBMITTED
   - **Solution**: State machine pattern for status transitions
   - **PoC Gap**: No workflow enforcement

### Usability Edge Cases

1. **Filter Reset/Clear**
   - **Handled**: "Clear All" button resets filters

2. **Empty States**
   - **Handled**: "No results" message when filters return nothing

3. **Loading States**
   - **Handled**: Loading spinner while fetching data

4. **Error Handling**
   - **Partial**: Basic error display
   - **Production Need**: Retry logic, error boundaries, user-friendly messages

### Scale & Performance Edge Cases

1. **Mobile/Tablet Display**
   - **PoC Gap**: Desktop-only design
   - **Solution**: Responsive table (card view on mobile)

2. **Large Text Descriptions**
   - **Handled**: Truncated in table, full in drawer

3. **Real-time Updates**
   - **PoC Gap**: No subscriptions
   - **Solution**: GraphQL subscriptions or polling for multi-user scenarios

## Technical Prep Work for Full Build

### 1. Review Figma Flows (Pre-Development)
- Map all user journeys (create, edit, review workflow)
- Identify all field types and validation rules
- Confirm status transition rules (Draft → Submitted → Reviewed)
- Define permission levels (teacher vs admin views)
- Identify all filter/sort requirements
- Note any bulk actions (batch status updates, exports)

### 2. Confirm Record Fields & Status Rules
- **Student fields**: Full name vs first/last? Student ID needed?
- **Teacher fields**: Should we link to user accounts?
- **Behavior taxonomy**: Are POSITIVE/NEGATIVE/NEUTRAL sufficient?
- **Status workflow**: Can records skip states? Who can change status?
- **Additional fields**: Severity level? Tags? Attachments? Parent notification flag?

### 3. Event Tracking Plan
For insights/reporting foundation:

**Events to Track:**
```typescript
{
  event: 'anecdotal_created',
  properties: {
    behaviorType: 'POSITIVE',
    grade: '8th',
    subject: 'Math',
    teacherId: 123,
    timestamp: ISO8601
  }
}
```

**Key Metrics:**
- Records created per day/week
- Behavior type distribution (positive vs negative ratio)
- Teacher activity levels
- Average time from draft → submitted
- Most frequent students (for intervention tracking)

**Implementation:**
- Backend: Add event emitters in service layer
- Send to analytics service (Segment, Mixpanel, or custom)
- Store aggregates in separate reporting tables

### 4. Data Model Extensions
Beyond the PoC entity:

**Student Entity:**
```typescript
{
  id, firstName, lastName, grade,
  studentId, enrollmentStatus, contacts
}
```

**Teacher Entity (User):**
```typescript
{
  id, name, email, role,
  subjects, permissions
}
```

**Relationships:**
- Anecdotal → Student (many-to-one)
- Anecdotal → Teacher/Creator (many-to-one)
- Anecdotal → Attachments (one-to-many)

### 5. Authentication & Authorization
- Auth0 / Firebase Auth for teacher login
- Role-based access control (teacher, admin, principal)
- Row-level security (teachers see only their records?)

### 6. API Performance Optimization
- **Caching**: Redis for frequently accessed data
- **Indexing**: Database indexes on filter fields
- **Query optimization**: Explain plans for complex queries
- **Rate limiting**: Prevent abuse

### 7. Frontend Performance
- **Code splitting**: Lazy load drawer component
- **Virtual scrolling**: For large tables (react-window)
- **Image optimization**: If adding attachments
- **Bundle analysis**: Keep initial load < 200kb

## Production Readiness Checklist

- [ ] Database migrations (TypeORM migrations)
- [ ] Environment-specific configs
- [ ] Error tracking (Sentry)
- [ ] Logging (Winston/Pino)
- [ ] Monitoring (DataDog/New Relic)
- [ ] CI/CD pipeline
- [ ] Unit & integration tests
- [ ] E2E tests (Playwright)
- [ ] Security audit (helmet, CORS, SQL injection prevention)
- [ ] Performance testing (load testing with k6)
- [ ] Backup & recovery procedures
- [ ] Documentation (API docs, deployment guide)

## Conclusion

This PoC demonstrates the core table workflow with minimal complexity. The architecture is designed to scale by:
1. Using established patterns (layered backend, component-based frontend)
2. Choosing technologies that handle growth (NestJS, GraphQL)
3. Leaving clear extension points (filters, relationships, auth)

The main gaps are around production concerns (auth, optimization, monitoring) which are intentionally deferred for this sample project.

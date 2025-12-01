# Recurring Events Calendar

A modern calendar application built with Next.js 14 that allows users to create, manage, and view recurring events with an intuitive monthly calendar interface.

## Features

- **Monthly Calendar View** - Interactive calendar with event display
- **Event Management** - Create, read, update, and delete events
- **Recurring Events** - Support for daily, weekly, and monthly recurring patterns
- **Search & Filter** - Search events by keyword and filter by date
- **ICS Export** - Export events as standard calendar file (.ics)
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Clean UI** - Professional interface with Tailwind CSS
- **Type Safety** - Full TypeScript implementation
- **Database Integration** - PostgreSQL with Prisma ORM

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Styling:** Tailwind CSS
- **Date Handling:** date-fns

## Prerequisites

Before running this project, make sure you have:

- Node.js 18+ installed
- PostgreSQL database running
- npm or yarn package manager

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Gyasuddin0786/recurring-events
cd recurring-events
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Setup

Copy the example environment file and update with your database credentials:

```bash
cp .env.example .env
```

Update the `.env` file with your PostgreSQL connection string:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/recurring_events"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
```

### 4. Database Setup

Run Prisma migrations to set up your database:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Project Structure

```
recurring-events/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   └── events/        # Event CRUD operations
│   ├── events/            # Event pages
│   │   ├── [id]/         # Dynamic event routes
│   │   └── new/          # Create event page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Home page (calendar)
├── components/            # Reusable components
│   ├── Calendar.tsx       # Main calendar component
│   ├── CalendarCell.tsx   # Individual calendar cell
│   └── EventForm.tsx      # Event creation/editing form
├── lib/                   # Utility libraries
│   └── prisma.ts         # Prisma client configuration
├── prisma/               # Database schema and migrations
│   ├── migrations/       # Database migrations
│   └── schema.prisma     # Database schema
└── prisma.config.ts      # Prisma configuration
```

## API Endpoints

- `GET /api/events` - Fetch all events
- `POST /api/events` - Create a new event
- `GET /api/events/[id]` - Fetch a specific event
- `PUT /api/events/[id]` - Update an event
- `DELETE /api/events/[id]` - Delete an event

## Database Schema

The application uses a single `Event` model with the following fields:

- `id` - Unique identifier
- `title` - Event title
- `description` - Optional event description
- `startDate` - Event start date
- `endDate` - Event end date
- `isRecurring` - Boolean flag for recurring events
- `frequency` - Recurrence frequency (daily/weekly/monthly)
- `daysOfWeek` - JSON array of selected days for weekly recurrence
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

## Usage

1. **View Calendar:** Navigate to the home page to see the monthly calendar view
2. **Create Event:** Click "Create Event" or the "+" button on any calendar cell
3. **View Event:** Click on any event in the calendar to view details
4. **Edit Event:** Use the "Edit" button on the event detail page
5. **Delete Event:** Use the "Delete" button to remove events
6. **Recurring Events:** Enable the recurring option and set frequency when creating events
7. **Search Events:** Use the search bar to find events by title or description
8. **Filter by Date:** Select a date to see events occurring on that day
9. **Export Calendar:** Click "Export ICS" to download events as a calendar file

## Development

### Database Commands

```bash
# Reset database
npx prisma migrate reset

# Generate Prisma client
npx prisma generate

# View database in Prisma Studio
npx prisma studio
```

### Build for Production

```bash
npm run build
npm start
```

## UI Images
_Add screenshots or GIFs of the application here to showcase the UI._
![alt text](image.png)

![alt text](image-5.png)

![alt text](image-2.png)

![alt text](image-3.png)

![alt text](image-4.png)
## License

This project is licensed under the MIT License.

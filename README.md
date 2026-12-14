# Travel Planner

## Project Description

Travel Planner is an application that helps users organize trips, discover destinations, create itineraries, and manage activities.

## Project Team

### Team Name

Digital divas

### Members

- Khushpreet Kaur
- Gurmandeep Kaur
- Robinpreet Kaur

## User stories

- As a user, I want to browse destinations so that I can decide where I want to travel.
- As a user, I want to save destinations so that I can keep track of places I want to visit in future.
- As a user, I want to view travel activities so that I can plan what to do during my trip.

## Sprint 1 Contributions

Khushpreet Kaur - Activities: Created the Activities component and displayed a list of travel activities by looping through an activities array.
Gurmandeep Kaur - Destinations: Created the Destinations component and displayed a list of travel destinations by looping through a destinations array.
Robinpreet Kaur - Saved Destinations: Created the Saved Destinations component and displayed a list of saved destinations by looping through a saved destinations array.

## Sprint 2 Contributions

## Team Requirements

"Khushpreet Kaur"
- Worked on the multi-page navigation setup using React Router.
- Added routing for the Destinations, Activities, and Saved Destinations feature pages.
- Worked on the Activities feature.

"Gurmandeep Kaur"
- Worked on the navigation interface for moving between the different feature pages.
- Worked on the Destinations feature.

"Robinpreet Kaur"
- Worked on the shared state across feature pages.
- Added shared state at the top-level component and passed the state and setter to the feature pages.
- Worked on the Saved Destinations feature.

### Individual Feature Work 

#### Khushpreet Kaur - Activities
- Created the Activities feature page.
- Added an Activity form with validation.
- Added a destination dropdown so an activity can be associated with an existing destination.
- Displayed activities grouped under their associated destinations on one page.

#### Gurmandeep Kaur - Destinations
- Worked on the Destinations feature page.
- Added the Destination form.
- Added functionality for adding destinations.
- Added functionality for removing destinations.
- Displayed the destination list on the page.

#### Robinpreet Kaur - Saved Destinations
- Worked on the Saved Destinations feature page.
- Displayed saved destinations and their information.
- Worked on the Sprint 2 requirements for the Saved Destinations feature.


## Sprint 4 - PostgreSQL Development Database

This project uses PortgreSQL for the development database.

### Requirements

- Docker Desktop
- Docker Compose 
- Node.js and npm 

### Start the Database 

From the project root, run:


docker compose up -d


### Check Database Status 


docker compose ps


The PostgreSQL container should be healthy.

### Database Connection

The development database runs on:

- Host: localhost
- Port: 5433
- Database: travel_planner
- Username: postgres

Copy `apps/backend/.env.example` to `apps/backend/.env` to configure your local database connection.

### Stop the Database


docker compose down

The database data is stored in a Docker volume.

Do not use `docker compose down -v` unless you intentionally want to delete the local database data.


## Local Setup

### Prerequisites

- Node.js and npm
- Docker Desktop
- Git
- Access to the Travel Planner Clerk development application

### 1. Clone the repository


git clone https://github.com/kkaur136/travel-planner.git
cd travel-planner


For development, switch to the develop branch.


git switch develop


### 2. Install dependencies

Install the dependencies for both applications from the project root.


npm ci --include=optional


### 3. Configure environment variables

Create a `.env` file inside `apps/frontend` using the following variables:


VITE_API_BASE_URL=http://localhost:3000
VITE_CLERK_PUBLISHABLE_KEY=pk_test_Y2hlZXJmdWwtYW5lbW9uZS0yOTc4LmNsZXJrLmFjY291bnRzLmRldiQ


Create a `.env` file inside `apps/backend` using the following variables:

PORT=3000
DATABASE_URL="postgresql://postgres:password@localhost:5433/travel_planner?schema=public"
FRONTEND_URL=http://localhost:5173
CLERK_PUBLISHABLE_KEY=pk_test_Y2hlZXJmdWwtYW5lbW9uZS0yOTc4LmNsZXJrLmFjY291bnRzLmRldiQ
CLERK_SECRET_KEY=sk_test_JEtufbvtx4Ap5HmTaoD6iPJexcg15LcjtBtcq01wfy


Use the development keys from the shared Clerk application. Environment files containing actual credentials must not be committed to GitHub.

Example environment files are provided in both application directories.

### 4. Start the PostgreSQL database

Start Docker Desktop and run the following commands from the project root:


docker compose up -d
docker compose ps


### 5. Apply database migrations

Navigate to the backend directory and apply the existing migrations.


cd apps/backend
npx prisma migrate deploy
npx prisma generate
npx prisma migrate status


Return to the project root.


cd ../..


### 6. Run the application

Start the frontend and backend together.

npm run dev


The frontend is available at http://localhost:5173.

The backend is available at http://localhost:3002.

### 7. View the database

To inspect database records using Prisma Studio, open another terminal and run:


cd apps/backend
npx prisma studio

Prisma Studio is available at http://localhost:5555.

### 8. Verify application builds

Run the following command from the project root:


npm run build

### 9. Stop the application

Press Ctrl+C to stop the running applications.

To stop the PostgreSQL container, run:


docker compose down

Do not use `docker compose down -v` unless you intentionally want to remove the stored database data.

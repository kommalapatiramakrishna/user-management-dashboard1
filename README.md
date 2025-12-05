# User Management Dashboard

A full-stack web application for managing users with complete CRUD (Create, Read, Update, Delete) functionality.

## Tech Stack

### Frontend
- **React.js** - UI library with functional components and hooks
- **TypeScript** - Type-safe JavaScript
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Vite** - Fast build tool and dev server

### Backend
- **Supabase Edge Functions** - Serverless backend API
- **Express.js** - API routing (running on Deno)
- **PostgreSQL** - Relational database (via Supabase)

## Features

### Frontend Features
- **Dashboard** - View all users in an organized card layout
- **Create User** - Add new users with comprehensive form validation
- **View User Details** - See complete user information
- **Edit User** - Update existing user information
- **Delete User** - Remove users with confirmation dialog
- **Form Validation** - Client-side validation for all required fields
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Error Handling** - User-friendly error messages and loading states

### Backend Features
- **RESTful API** with the following endpoints:
  - `GET /users-api/users` - Get all users
  - `GET /users-api/users/:id` - Get single user by ID
  - `POST /users-api/users` - Create a new user
  - `PUT /users-api/users/:id` - Update user details
  - `DELETE /users-api/users/:id` - Delete a user

### User Data Model
Each user includes:
- Name
- Email (unique)
- Phone
- Company
- Street Address
- City
- Zipcode
- Geographic coordinates (Latitude & Longitude) - optional

### Validation
- **Server-side validation** - All fields validated on the backend
- **Client-side validation** - Immediate feedback on form errors
- Email format validation
- Required field checks
- Duplicate email prevention

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Supabase account (database and Edge Functions are already configured)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd user-management-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   The `.env` file is already configured with Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

4. **Database Setup**
   The database is already initialized with the users table and sample data.

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   └── Layout.tsx           # Main layout with navigation
├── pages/
│   ├── UserList.tsx         # Dashboard - displays all users
│   ├── UserDetails.tsx      # View single user details
│   └── UserForm.tsx         # Create/Edit user form
├── services/
│   └── api.ts               # API service for backend communication
├── App.tsx                  # Main app with routing setup
├── main.tsx                 # Application entry point
└── index.css                # Global styles with Tailwind

supabase/
└── functions/
    └── users-api/
        └── index.ts         # Edge Function with Express routes
```

## API Endpoints

### Get All Users
```
GET /users-api/users
Response: { success: true, data: User[] }
```

### Get User by ID
```
GET /users-api/users/:id
Response: { success: true, data: User }
```

### Create User
```
POST /users-api/users
Body: CreateUserData
Response: { success: true, data: User }
```

### Update User
```
PUT /users-api/users/:id
Body: CreateUserData
Response: { success: true, data: User }
```

### Delete User
```
DELETE /users-api/users/:id
Response: { success: true, message: string }
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

### Code Quality

- **TypeScript** - Full type safety throughout the application
- **ESLint** - Code linting with recommended rules
- **Modular Architecture** - Clean separation of concerns
- **Error Handling** - Comprehensive error handling on both client and server
- **Responsive Design** - Mobile-first approach with Tailwind CSS

## Features Breakdown

### Dashboard (User List)
- Displays all users in a responsive card grid
- Shows key information: name, email, phone, company, location
- Quick actions: View, Edit, Delete
- Loading states and error handling
- Empty state when no users exist

### Create/Edit User Form
- All required fields with validation
- Real-time validation feedback
- Optional geographic coordinates
- Success/error notifications
- Cancel functionality

### User Details Page
- Beautiful gradient header
- Complete user information display
- Clickable email and phone links
- Quick access to edit and delete
- Shows creation and update timestamps

## Design Highlights

- **Clean, Modern UI** - Professional design with consistent spacing
- **Color Scheme** - Blue primary color with neutral grays
- **Typography** - Clear hierarchy with appropriate font sizes
- **Icons** - Lucide React icons for better UX
- **Transitions** - Smooth hover effects and state changes
- **Accessibility** - Semantic HTML and proper contrast ratios

## Security

- Row Level Security (RLS) enabled on database
- Server-side validation on all endpoints
- Error messages don't expose sensitive information
- CORS properly configured for API access

## Future Enhancements

- User authentication and authorization
- Pagination for large user lists
- Search and filter functionality
- Bulk operations
- Export data to CSV/PDF
- Profile pictures
- Activity logs
- Advanced geographic features (map integration)

## License

This project is part of a Full-Stack Developer Intern Assignment.

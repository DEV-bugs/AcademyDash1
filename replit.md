# EduManage - Educational Management System

## Overview

EduManage is a full-stack educational management system built with a modern React frontend and Express backend. The system provides comprehensive functionality for managing users, lessons, and educational analytics in an institutional setting. It features role-based access control with support for students, instructors, and administrators, along with real-time activity tracking and progress monitoring.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: Shadcn/UI components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: Zustand for authentication state with persistence
- **Data Fetching**: TanStack React Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation integration

The frontend follows a component-based architecture with reusable UI components, protected routes for authentication, and responsive design patterns. The application uses a dashboard-style layout with a sidebar navigation and topbar.

### Backend Architecture
- **Framework**: Express.js with TypeScript using ES modules
- **Database ORM**: Drizzle ORM with PostgreSQL support
- **Schema Validation**: Zod schemas shared between frontend and backend
- **Storage Layer**: Abstracted storage interface with in-memory implementation (MemStorage)
- **Development Setup**: Vite integration for hot module replacement in development

The backend implements a RESTful API structure with route handlers for authentication, user management, lesson management, activities, and statistics. It uses middleware for request logging and error handling.

### Database Design
- **Users Table**: Stores user credentials, profile information, and role-based access (student/instructor/admin)
- **Lessons Table**: Contains lesson metadata including title, description, category, duration, and enrollment tracking
- **Activities Table**: Tracks system activities like user registrations, lesson completions, and certificate issuances
- **Schema Management**: Drizzle Kit for database migrations and schema synchronization

### Authentication & Authorization
- **Authentication**: Simple credential-based login with password comparison
- **Session Management**: Client-side state persistence using Zustand with localStorage
- **Route Protection**: React component wrapper for protecting authenticated routes
- **Role-based Access**: User roles (student, instructor, admin) stored in database schema

### Development & Build Process
- **Development**: Concurrent frontend (Vite) and backend (tsx) development servers
- **Build Process**: Frontend builds to static assets, backend compiles to ES modules
- **Path Aliases**: TypeScript path mapping for clean imports (@/, @shared/, @assets/)
- **Code Quality**: Strict TypeScript configuration with comprehensive type checking

## External Dependencies

### Database & ORM
- **Neon Database**: Serverless PostgreSQL database hosting (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **Drizzle Kit**: Database migration and schema management tools

### UI & Styling
- **Radix UI**: Comprehensive set of accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Type-safe variant handling for component styling

### Development & Build Tools
- **Vite**: Frontend build tool with React plugin and development server
- **ESBuild**: Fast JavaScript bundler for backend compilation
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer
- **TSX**: TypeScript execution environment for development

### State Management & Data Fetching
- **TanStack React Query**: Server state management with caching and synchronization
- **Zustand**: Lightweight state management for client-side state
- **React Hook Form**: Form state management with validation integration
- **Date-fns**: Date manipulation and formatting utilities

### Development Experience
- **Replit Integration**: Specialized Vite plugins for Replit development environment
- **Error Handling**: Runtime error overlays and development tooling
- **Hot Module Replacement**: Fast development iteration with Vite HMR
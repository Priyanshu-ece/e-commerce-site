# Overview

ModernStore is a full-stack e-commerce web application built with React, Express, and PostgreSQL. The application provides a complete online shopping experience with product browsing, cart management, secure checkout via Stripe, user authentication through Replit OAuth, and comprehensive admin functionality. The system supports product categories, user profiles, order management, and features a modern, responsive UI built with Tailwind CSS and shadcn/ui components.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side uses React with TypeScript and follows a component-based architecture. The application is organized into pages (landing, home, products, cart, checkout, admin, profile) with reusable UI components. State management is handled by TanStack Query for server state and React hooks for local state. The UI is built using shadcn/ui components with Radix UI primitives, providing an accessible and consistent design system. Routing is managed by Wouter for client-side navigation.

## Backend Architecture
The server is built with Express.js and follows a RESTful API design. The architecture separates concerns into distinct layers: routes for API endpoints, storage for database operations, and authentication middleware. The server uses TypeScript and ESM modules for modern JavaScript features. Database operations are abstracted through a storage interface, making the system flexible and testable.

## Authentication System
User authentication is implemented using Replit's OpenID Connect (OIDC) provider with Passport.js. The system supports session-based authentication with PostgreSQL session storage. User profiles include admin roles for access control, and authentication state is managed on both client and server sides with proper error handling for unauthorized access.

## Database Design
The database uses PostgreSQL with Drizzle ORM for type-safe database operations. The schema includes core e-commerce entities: users, products, categories, cart items, orders, and order items. Neon Database is used as the PostgreSQL provider with connection pooling for optimal performance. The database design supports relationships between entities and includes proper indexing for session management.

## Payment Processing
Stripe integration handles secure payment processing with both client and server-side components. The checkout flow uses Stripe Elements for secure card input and payment confirmation. The system supports order creation, payment intent handling, and proper error management for failed transactions.

## State Management
Client-side state is managed through TanStack Query for server state with caching and synchronization. Local UI state uses React hooks and context for theme management and shopping cart operations. The query client is configured with proper error handling and retry logic for robust data fetching.

## UI/UX Design
The interface uses a modern design system built on Tailwind CSS with custom CSS variables for theming. Component library is based on shadcn/ui with Radix UI primitives for accessibility. The design supports both light and dark themes with responsive layouts for mobile and desktop experiences. Typography uses Inter font family for consistency.

# External Dependencies

## Database Services
- **Neon Database**: PostgreSQL hosting service with connection pooling and serverless capabilities
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect support

## Authentication Provider
- **Replit OIDC**: OpenID Connect authentication service for user management and session handling

## Payment Processing
- **Stripe**: Payment processing platform with client and server-side SDKs for secure transactions
- **Stripe Elements**: Pre-built payment UI components for card collection and validation

## UI Component Libraries
- **Radix UI**: Accessible component primitives for building the design system
- **shadcn/ui**: Component library built on Radix UI with consistent styling
- **Tailwind CSS**: Utility-first CSS framework for responsive design

## Development Tools
- **Vite**: Build tool and development server with hot module replacement
- **TypeScript**: Type checking and enhanced developer experience
- **TanStack Query**: Server state management with caching and synchronization
- **Wouter**: Lightweight client-side routing library
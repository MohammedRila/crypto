# MarketIQ Pro - Advanced Marketing Analytics Platform

## Overview

MarketIQ Pro is a comprehensive marketing analytics platform designed for both traditional e-commerce businesses and crypto/Web3 projects. The application provides data-driven insights, campaign optimization recommendations, and real-time market analysis to help businesses maximize their marketing ROI. It features specialized support for crypto marketing metrics including DeFi, NFT, and token-based campaigns, alongside traditional e-commerce analytics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: Radix UI primitives with shadcn/ui components for consistent, accessible design
- **Styling**: Tailwind CSS with custom crypto-themed color palette and dark mode support
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for end-to-end type safety
- **API Design**: RESTful endpoints with structured JSON responses
- **Data Validation**: Zod schemas for runtime type checking and validation
- **Storage Strategy**: In-memory storage with interface-based design for easy database migration
- **Development Mode**: Vite integration for hot module replacement and development tooling

### Data Storage Solutions
- **Primary Database**: PostgreSQL (configured via Drizzle)
- **ORM**: Drizzle ORM with Zod integration for type-safe database operations
- **Schema Management**: Centralized schema definitions in shared directory
- **Migration System**: Drizzle Kit for database migrations and schema evolution
- **Development Storage**: Memory-based storage with sample data for rapid prototyping

### Key Data Models
- **Users**: Authentication and user management
- **Campaigns**: Marketing campaign tracking with performance metrics
- **Analytics**: Aggregated user performance data and insights
- **Business Profiles**: User business information and preferences
- **Crypto Integration**: Specialized fields for Web3 marketing metrics

### Authentication and Authorization
- **Current State**: Basic user identification system
- **Session Management**: Express session handling (configured for PostgreSQL sessions)
- **Future Enhancement**: Ready for JWT or session-based authentication implementation

### Component Architecture
- **Design System**: Modular component library based on Radix UI primitives
- **Component Structure**: Atomic design with reusable UI components
- **Custom Components**: Specialized components for crypto insights and campaign management
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Development Features
- **Hot Reloading**: Vite HMR for instant feedback during development
- **Error Handling**: Runtime error overlay for development debugging
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Path Aliases**: Organized import structure with @ aliases for clean code organization

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching layer
- **wouter**: Lightweight routing solution for single-page application navigation
- **drizzle-orm**: Type-safe ORM for PostgreSQL database operations
- **drizzle-zod**: Integration between Drizzle ORM and Zod for schema validation

### Database and Storage
- **@neondatabase/serverless**: Serverless PostgreSQL driver for cloud deployment
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **PostgreSQL**: Primary database system (configured via DATABASE_URL environment variable)

### UI and Styling Framework
- **@radix-ui/***: Comprehensive set of accessible UI primitives (accordion, dialog, dropdown, etc.)
- **tailwindcss**: Utility-first CSS framework with custom theme
- **class-variance-authority**: Type-safe variant API for component styling
- **clsx**: Utility for conditional CSS class names

### Development and Build Tools
- **vite**: Build tool and development server
- **@vitejs/plugin-react**: React integration for Vite
- **tsx**: TypeScript execution engine for Node.js
- **esbuild**: Fast JavaScript bundler for production builds

### External API Integrations
- **CoinGecko API**: Cryptocurrency price data and market metrics
- **Crypto Market Data**: Real-time pricing and sentiment analysis for crypto marketing insights
- **Future APIs**: Architecture supports additional marketing analytics APIs

### Form and Validation
- **react-hook-form**: Performant form library with minimal re-renders
- **@hookform/resolvers**: Validation resolver for Zod integration
- **zod**: Runtime type validation and schema definition

### Additional Utilities
- **date-fns**: Date manipulation and formatting
- **cmdk**: Command palette interface
- **embla-carousel-react**: Carousel component for dashboard widgets
- **nanoid**: Unique ID generation for entities
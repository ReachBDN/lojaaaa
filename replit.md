# Empório Baby Kids - E-commerce Platform

## Overview

Empório Baby Kids is a Brazilian children's fashion e-commerce platform targeting customers with children aged 0-16 years. The platform features a product catalog with category browsing, promotional banners, shopping cart functionality, and WhatsApp-based checkout integration. It includes a full administrative panel for managing products, categories, banners, and site settings.

The application follows a warm, parent-friendly design approach inspired by successful e-commerce platforms like Shopify and Etsy, with a soft rose pink color palette and photography-driven layouts.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**UI Component System**: 
- Shadcn UI components (Radix UI primitives) with custom theming
- Tailwind CSS for styling with extensive customization
- Design system follows "New York" style variant from Shadcn

**Typography**: 
- Display/Headings: Poppins font family
- Body/UI: Inter font family
- Loaded via Google Fonts

**State Management**:
- TanStack Query (React Query) for server state and data fetching
- React Context for authentication state
- Local component state for UI interactions

**Routing**: 
- Single-page application with view-based navigation (store, admin, promotion views)
- No traditional router - uses conditional rendering based on state

**Key Pages**:
- StorePage: Main customer-facing store with products and categories
- AdminPage: Administrative dashboard with sidebar navigation
- PromotionPage: Banner-specific product promotions
- LoginPage: Authentication for admin access

### Backend Architecture

**Server Framework**: Express.js with TypeScript

**API Design**: 
- RESTful endpoints under `/api` prefix
- Session-based authentication using simple in-memory sessions (production would use proper session middleware)
- File upload handling via Multer for product/banner images

**Key API Routes**:
- `/api/auth/*` - User authentication (login, register, session management)
- `/api/products/*` - Product CRUD operations
- `/api/categories/*` - Category management
- `/api/banners/*` - Banner management
- `/api/settings` - Site-wide configuration
- `/api/upload` - Image upload handling

**Storage Layer**:
- Abstract storage interface (`IStorage`) for data operations
- In-memory implementation (`MemStorage`) for development
- Designed to be swapped with database implementation via Drizzle ORM

### Database Design

**ORM**: Drizzle ORM configured for PostgreSQL (via Neon serverless)

**Schema Tables**:
- `users`: Admin user accounts with bcrypt password hashing
- `products`: Product catalog with name, description, price, category reference, images, stock, active status
- `categories`: Product categories with slug, emoji, color, display ordering
- `banners`: Promotional banners with images, links, active status, date ranges
- `banner_products`: Junction table linking banners to featured products
- `site_settings`: Global configuration (store name, logo, colors, WhatsApp number, hero content)

**Key Relationships**:
- Products belong to Categories (one-to-many)
- Banners can feature multiple Products (many-to-many via banner_products)

### Authentication & Authorization

**Strategy**: 
- JWT-like token-based authentication stored in localStorage
- Custom auth context provider (`AuthProvider`) wrapping the application
- Helper function `getAuthHeaders()` for authenticated API requests
- All admin routes protected by authentication checks

**Password Security**: 
- Bcrypt hashing for password storage
- Minimum security for development (production would need enhancement)

### File Storage & Upload

**Implementation**:
- Local filesystem storage in `/uploads` directory
- Multer middleware for multipart form handling
- 5MB file size limit
- Accepted formats: JPEG, JPG, PNG, GIF, WebP
- Unique filenames using timestamp + random number

**Image Types**:
- Product images
- Category icons/images
- Banner images
- Site logo

### Design System

**Color Palette**:
- Primary: Soft rose pink (HSL 330 85% 65%)
- Light mode focused with warm, inviting tones
- Dark mode for admin panel
- Extensive CSS custom properties for theming

**Component Patterns**:
- Elevation system using hover and active states
- Consistent border radius (9px/6px/3px)
- Shadow system for depth
- Responsive grid layouts

**Spacing**: Tailwind's default spacing scale (multiples of 4px)

### E-commerce Features

**Shopping Cart**:
- Client-side cart state management
- Quantity adjustments
- Real-time total calculation
- Slide-out sheet UI pattern

**Checkout Flow**:
- WhatsApp-centric approach (no traditional payment gateway)
- Cart contents formatted for WhatsApp message
- Opens WhatsApp with pre-filled product details

**Product Discovery**:
- Category-based browsing
- Banner-driven promotions
- Featured products section
- Active/inactive product filtering

### Admin Panel Features

**Dashboard**:
- Product count statistics
- Category count statistics
- Quick navigation to management sections

**Product Management**:
- Full CRUD operations
- Image upload with preview
- Category assignment
- Stock management
- Active/inactive toggle

**Category Management**:
- Custom emoji icons
- Color customization
- URL-friendly slug generation
- Display order control

**Banner Management**:
- Image-based promotional banners
- Product association for featured items
- Active/inactive status
- Display ordering
- Optional date ranges for scheduling

**Site Settings**:
- Store branding (name, logo)
- WhatsApp contact number
- Hero section content customization
- Primary color theming

## External Dependencies

### Third-Party Services

**Database**: 
- Neon Serverless PostgreSQL
- WebSocket connections for serverless environments
- Connection pooling via `@neondatabase/serverless`

**Communication**:
- WhatsApp Business integration (client-side URL scheme)
- Used for checkout and customer support

### Key NPM Packages

**Frontend**:
- `@tanstack/react-query`: Server state management
- `@radix-ui/*`: Unstyled accessible UI primitives (20+ component packages)
- `tailwindcss`: Utility-first CSS framework
- `react-hook-form` + `@hookform/resolvers`: Form handling with validation
- `zod`: Schema validation
- `date-fns`: Date manipulation
- `class-variance-authority` + `clsx`: Conditional className utilities

**Backend**:
- `express`: Web server framework
- `drizzle-orm`: Type-safe ORM
- `bcryptjs`: Password hashing
- `multer`: File upload handling
- `ws`: WebSocket support for Neon database

**Build Tools**:
- `vite`: Frontend build tool and dev server
- `tsx`: TypeScript execution for Node.js
- `esbuild`: Backend bundling for production

### Development Environment

**Replit-Specific**:
- Runtime error overlay plugin
- Cartographer plugin for development
- Dev banner plugin
- Custom middleware for request logging

**Configuration**:
- Path aliases: `@/` for client source, `@shared/` for shared types, `@assets/` for static assets
- TypeScript strict mode enabled
- ESM module system throughout
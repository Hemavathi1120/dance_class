# Rhythm Refined Dances

A professional dance academy website built with modern web technologies.

**Developer**: HEMAVATHI - Dream Team Services

## Project Overview

This is a comprehensive dance academy website featuring class booking, instructor profiles, gallery, and contact management. Built with React, TypeScript, and modern UI components.

## Technologies Used

This project is built with:

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and building
- **Styling**: Tailwind CSS for responsive design
- **UI Components**: shadcn/ui and Radix UI components
- **State Management**: React Context and React Query
- **Authentication**: Firebase Authentication
- **Database**: Firebase Firestore
- **Routing**: React Router DOM
- **Form Handling**: React Hook Form with Zod validation
- **Date Management**: date-fns library

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repository-url>
cd rhythm-refined-dances-22
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:8080`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (shadcn/ui)
│   ├── BookingManagement.tsx
│   ├── BookingSection.tsx
│   ├── ClassesSection.tsx
│   ├── ContactSection.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── InstructorsSection.tsx
│   └── Navigation.tsx
├── contexts/           # React Context providers
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and configurations
├── pages/              # Page components
└── assets/             # Static assets (images, etc.)
```

## Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Class Management**: Browse and book dance classes
- **Instructor Profiles**: Meet the professional instructors
- **User Authentication**: Secure login and registration
- **Admin Dashboard**: Manage classes, bookings, and users
- **Contact System**: Get in touch with the academy
- **Modern UI**: Clean and intuitive user interface

## Development

### Code Quality

This project uses:
- ESLint for code linting
- TypeScript for type safety
- Prettier for code formatting (recommended)

### Building for Production

```bash
npm run build
```

This will create a `dist` folder with optimized production files.

## Contact

**Developer**: HEMAVATHI  
**Company**: Dream Team Services  
**Project**: Rhythm Refined Dances Website

---

© 2025 HEMAVATHI - Dream Team Services. All rights reserved.

# Реле и Автоматика - Industrial Equipment Website

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15.5.5-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.1.0-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![SASS](https://img.shields.io/badge/SASS-1.93.2-pink?style=flat-square&logo=sass)
![Docker](https://img.shields.io/badge/Docker-Ready-blue?style=flat-square&logo=docker)

A modern, high-performance website for industrial low-voltage equipment manufacturing and sales. Built with cutting-edge technologies and best practices for production deployment.

[Features](#features) • [Quick Start](#quick-start) • [Documentation](#documentation) • [Docker](#docker-deployment) • [Contributing](#contributing)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Components](#components)
- [Development](#development)
- [Styling](#styling)
- [Scripts](#available-scripts)
- [Docker Deployment](#docker-deployment)
- [Build and Deploy](#build-and-deploy)
- [Code Quality](#code-quality)
- [Performance](#performance)
- [Accessibility](#accessibility)
- [Browser Support](#browser-support)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**Реле и Автоматика** is a professional, enterprise-grade website showcasing industrial low-voltage electrical equipment. The platform provides comprehensive product catalogs, news updates, and detailed company information with a focus on user experience, performance, and accessibility.

### Key Highlights

- ⚡️ **Lightning Fast**: Built with Next.js 15 and optimized for performance
- 📱 **Fully Responsive**: Seamless experience across all devices
- 🎨 **Modern UI**: Clean, professional design with smooth animations
- ♿️ **Accessible**: WCAG 2.1 compliant with full keyboard navigation
- 🐳 **Docker Ready**: Production-ready containerization
- 🔒 **Type Safe**: Full TypeScript coverage
- 🎯 **SEO Optimized**: Built-in SEO best practices
- 🚀 **Production Ready**: Optimized builds with Turbopack

---

## ✨ Features

### User Interface

- **Responsive Design**: Mobile-first approach optimized for all screen sizes
- **Interactive Sidebar**: Collapsible navigation with smooth animations
- **Search Functionality**: Fast, intuitive search across products
- **Product Catalog**: Hierarchical category structure with expandable sections
- **News Section**: Dynamic news cards with hover effects
- **Hero Banner**: Eye-catching hero section with video background
- **Shopping Cart**: Quick cart access with item management
- **Contact Section**: Easy access to company contact information

### Technical Features

- **Modern Stack**: Next.js 15 App Router with React 19
- **TypeScript**: Full type safety across the application
- **SASS Modules**: Scoped styles with CSS preprocessing
- **Code Splitting**: Automatic bundle optimization
- **Image Optimization**: Next.js Image component for optimal loading
- **Lazy Loading**: Components and images loaded on demand
- **API Routes**: Built-in API endpoints with Next.js
- **Static Generation**: Pre-rendered pages for better performance

### Developer Experience

- **Hot Module Replacement**: Instant feedback during development
- **ESLint Integration**: Code quality enforcement
- **Prettier**: Automatic code formatting
- **TypeScript Support**: IntelliSense and type checking
- **Component Architecture**: Modular, reusable components
- **Clear Documentation**: Comprehensive docs and comments
- **Docker Support**: Easy containerization and deployment

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 20.x or higher ([Download](https://nodejs.org/))
- **npm**: Version 10.x or higher (comes with Node.js)
- **Git**: For version control ([Download](https://git-scm.com/))
- **Docker** (Optional): For containerized deployment ([Download](https://www.docker.com/))
- **Code Editor**: VS Code recommended ([Download](https://code.visualstudio.com/))

### Recommended VS Code Extensions

- ESLint
- Prettier - Code formatter
- TypeScript and JavaScript Language Features
- SCSS IntelliSense
- Docker (if using Docker)

---

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd next-test
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

### 4. Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000)

You should see the application running! 🎉

---

## 📁 Project Structure

```
next-test/
├── public/                      # Static assets
│   ├── fonts/                   # Custom fonts
│   │   ├── roobert.css
│   │   └── RoobertMonoTRIAL-Regular.otf
│   ├── images/                  # Images and icons
│   │   ├── logo.svg
│   │   ├── cart.svg
│   │   ├── search.svg
│   │   ├── arrow.svg
│   │   └── products/            # Product images
│   └── videos/                  # Video assets
│       └── r.mp4
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── api/                 # API routes
│   │   │   └── placeholder/     # Placeholder API
│   │   ├── globals.scss         # Global styles
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Home page
│   │   └── favicon.ico          # Site favicon
│   ├── components/              # React components
│   │   ├── ButtonOpac/          # Opacity button component
│   │   ├── Footer/              # Site footer
│   │   ├── Header/              # Navigation header
│   │   ├── HeroBanner/          # Hero section
│   │   ├── Layout/              # Main layout wrapper
│   │   ├── NewsSection/         # News and events
│   │   ├── ProductsSection/     # Product catalog
│   │   ├── Sidebar/             # Navigation sidebar
│   │   │   ├── CartSection/     # Shopping cart
│   │   │   ├── ContactSection/  # Contact info
│   │   │   ├── Logo/            # Company logo
│   │   │   ├── Navigation/      # Navigation menu
│   │   │   ├── NavItem/         # Navigation item
│   │   │   └── SearchHandle/    # Search trigger
│   │   ├── StatusBar/           # Mobile status bar
│   │   └── index.ts             # Component exports
│   ├── data/                    # Data and constants
│   │   ├── mockData.ts          # Mock data for development
│   │   └── index.ts             # Data exports
│   └── types/                   # TypeScript definitions
│       └── index.ts             # Type definitions
├── .dockerignore                # Docker ignore rules
├── .prettierignore              # Prettier ignore rules
├── .prettierrc                  # Prettier configuration
├── docker-compose.yml           # Docker Compose config
├── Dockerfile                   # Docker configuration
├── DOCKER.md                    # Docker documentation
├── eslint.config.mjs            # ESLint configuration
├── next.config.ts               # Next.js configuration
├── next-env.d.ts                # Next.js TypeScript definitions
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
└── README.md                    # This file
```

---

## 🧩 Components

### Core Components

#### **Layout** (`src/components/Layout/`)

Main application layout wrapper that handles:

- Sidebar state management
- Mobile/desktop responsive behavior
- Header integration
- Content area rendering

```tsx
<Layout
  sidebarOpen={true}
  onSidebarClose={handleClose}
  onMenuToggle={handleToggle}
>
  {children}
</Layout>
```

#### **Header** (`src/components/Header/`)

Top navigation bar featuring:

- Company logo
- Search functionality
- Shopping cart icon
- Mobile menu toggle

**Props:**

- `searchConfig`: Search configuration object
- `onMenuToggle`: Callback for menu button

#### **HeroBanner** (`src/components/HeroBanner/`)

Eye-catching hero section with:

- Video background with fallback image
- Large title text
- Call-to-action buttons
- Responsive scaling

**Props:**

- `title`: Hero title text
- `backgroundImage`: Fallback image URL
- `buttons`: Array of button configurations

#### **NewsSection** (`src/components/NewsSection/`)

Dynamic news cards section featuring:

- Grid layout (responsive)
- Product news items
- Hover effects
- Date formatting

**Props:**

- `title`: Section title
- `items`: Array of news items

#### **ProductsSection** (`src/components/ProductsSection/`)

Comprehensive product catalog with:

- Search functionality
- Hierarchical categories
- Expandable sections
- Category navigation

**Props:**

- `title`: Section title
- `searchConfig`: Search configuration
- `categories`: Product category tree

#### **Sidebar** (`src/components/Sidebar/`)

Collapsible navigation sidebar including:

- Company logo
- Search trigger
- Navigation menu
- Contact information
- Mobile-optimized

**Props:**

- `isOpen`: Sidebar open state
- `onClose`: Close callback

#### **Footer** (`src/components/Footer/`)

Site footer with:

- Copyright information
- Legal disclaimer
- Responsive layout

**Props:**

- `copyright`: Copyright text
- `disclaimer`: Disclaimer text

### Utility Components

#### **ButtonOpac** (`src/components/ButtonOpac/`)

Reusable button with opacity hover effect

#### **NavItem** (`src/components/Sidebar/NavItem/`)

Navigation item with optional arrow indicator

#### **SearchHandle** (`src/components/Sidebar/SearchHandle/`)

Search trigger button for sidebar

#### **StatusBar** (`src/components/StatusBar/`)

Mobile status bar indicator

---

## 💻 Development

### Development Server

Start the development server with hot reload:

```bash
npm run dev
```

The server will start on [http://localhost:3000](http://localhost:3000) with Turbopack enabled for faster builds.

### Code Formatting

Format all files with Prettier:

```bash
npm run format
```

Check formatting without making changes:

```bash
npm run format:check
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

Fix auto-fixable issues:

```bash
npm run lint -- --fix
```

### Type Checking

TypeScript is checked automatically during build, but you can run it manually:

```bash
npx tsc --noEmit
```

### Adding New Components

1. Create a new directory in `src/components/`
2. Create component file: `ComponentName.tsx`
3. Create styles file: `ComponentName.module.scss`
4. Create index file: `index.ts`
5. Export from `src/components/index.ts`

**Example:**

```tsx
// src/components/MyComponent/MyComponent.tsx
"use client";

import styles from "./MyComponent.module.scss";

interface MyComponentProps {
  title: string;
}

export default function MyComponent({ title }: MyComponentProps) {
  return <div className={styles.container}>{title}</div>;
}
```

```scss
// src/components/MyComponent/MyComponent.module.scss
.container {
  padding: 1rem;
  background: white;
}
```

```ts
// src/components/MyComponent/index.ts
export { default } from "./MyComponent";
```

---

## 🎨 Styling

### SASS Modules

The project uses SASS modules for component-scoped styling:

- **Scoped by default**: No global namespace pollution
- **Type-safe**: CSS classes are typed in TypeScript
- **SASS features**: Variables, nesting, mixins, etc.

### Global Styles

Global styles are defined in `src/app/globals.scss`:

- CSS variables for theming
- Reset and normalize styles
- Typography definitions
- Utility classes

### Design Tokens

#### Colors

```scss
// Primary Colors
--color-primary: #4caf50;
--color-primary-dark: #388e3c;

// Neutral Colors
--color-dark: #424242;
--color-gray: #757575;
--color-light-gray: #f5f5f5;
--color-white: #ffffff;
--color-black: #000000;

// Status Colors
--color-success: #4caf50;
--color-error: #f44336;
--color-warning: #ff9800;
--color-info: #2196f3;
```

#### Typography

```scss
// Font Families
--font-primary: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto;

// Font Sizes
--font-size-xs: 0.75rem;
--font-size-sm: 0.875rem;
--font-size-base: 1rem;
--font-size-lg: 1.125rem;
--font-size-xl: 1.25rem;
--font-size-2xl: 1.5rem;
--font-size-3xl: 2rem;
```

#### Spacing

```scss
--spacing-xs: 0.25rem;
--spacing-sm: 0.5rem;
--spacing-md: 1rem;
--spacing-lg: 1.5rem;
--spacing-xl: 2rem;
--spacing-2xl: 3rem;
```

#### Breakpoints

```scss
--breakpoint-mobile: 480px;
--breakpoint-tablet: 768px;
--breakpoint-desktop: 1024px;
--breakpoint-wide: 1280px;
```

### Responsive Design

Mobile-first approach with breakpoint mixins:

```scss
// Mobile first - base styles are mobile
.component {
  padding: 1rem;

  // Tablet and up
  @media (min-width: 768px) {
    padding: 2rem;
  }

  // Desktop and up
  @media (min-width: 1024px) {
    padding: 3rem;
  }
}
```

---

## 📜 Available Scripts

| Script                        | Description                             |
| ----------------------------- | --------------------------------------- |
| `npm run dev`                 | Start development server with Turbopack |
| `npm run build`               | Build for production                    |
| `npm start`                   | Start production server                 |
| `npm run lint`                | Run ESLint                              |
| `npm run format`              | Format code with Prettier               |
| `npm run format:check`        | Check code formatting                   |
| `npm run docker:build`        | Build Docker image                      |
| `npm run docker:run`          | Run Docker container                    |
| `npm run docker:stop`         | Stop and remove Docker container        |
| `npm run docker:compose:up`   | Start with Docker Compose               |
| `npm run docker:compose:down` | Stop Docker Compose                     |
| `npm run docker:compose:logs` | View Docker Compose logs                |

---

## 🐳 Docker Deployment

### Quick Docker Start

Using Docker Compose (recommended):

```bash
npm run docker:compose:up
```

Using Docker CLI:

```bash
npm run docker:build
npm run docker:run
```

### Docker Features

- **Multi-stage build**: Optimized image size (~200-250 MB)
- **Non-root user**: Enhanced security
- **Health checks**: Automatic container health monitoring
- **Alpine Linux**: Minimal base image
- **Standalone output**: Optimized for containers

### Detailed Documentation

For comprehensive Docker documentation, see [DOCKER.md](./DOCKER.md)

Topics covered:

- Prerequisites and installation
- Configuration options
- Environment variables
- Production deployment
- Troubleshooting
- Security best practices
- Advanced usage

---

## 🏗️ Build and Deploy

### Local Production Build

1. Build the application:

```bash
npm run build
```

2. Start the production server:

```bash
npm start
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Build Output

```
Route (app)                          Size  First Load JS
┌ ○ /                             11.6 kB         125 kB
├ ○ /_not-found                       0 B         113 kB
└ ƒ /api/placeholder/[...params]      0 B            0 B
+ First Load JS shared by all      114 kB
```

### Deployment Platforms

The application can be deployed to:

- **Vercel**: Native Next.js hosting (recommended)
- **Docker**: Any container platform (AWS ECS, Azure, GCP)
- **Node.js**: Any Node.js hosting platform
- **Static Export**: Export as static HTML (if applicable)

### Environment Variables

Create a `.env.local` file for local development:

```env
NODE_ENV=development
NEXT_TELEMETRY_DISABLED=1
# Add your custom variables here
```

For production, set environment variables in your hosting platform.

---

## ✅ Code Quality

### ESLint

The project uses ESLint with Next.js recommended configuration:

- TypeScript rules
- React best practices
- Next.js specific rules
- Import order checking

Configuration: `eslint.config.mjs`

### Prettier

Automatic code formatting with Prettier:

- 80 character line width
- 2 spaces indentation
- Semicolons required
- Double quotes
- Trailing commas (ES5)

Configuration: `.prettierrc`

### TypeScript

Strict TypeScript configuration:

- Strict mode enabled
- No implicit any
- Unused variables checked
- Import organization

Configuration: `tsconfig.json`

### Pre-commit Hooks (Recommended)

Consider adding Husky for git hooks:

```bash
npm install -D husky lint-staged
npx husky init
```

---

## ⚡️ Performance

### Optimization Strategies

1. **Image Optimization**
   - Next.js Image component
   - Automatic format selection (WebP, AVIF)
   - Lazy loading
   - Responsive images

2. **Code Splitting**
   - Automatic route-based splitting
   - Dynamic imports for large components
   - Vendor bundle optimization

3. **Bundle Optimization**
   - Tree shaking
   - Minification
   - Compression (gzip/brotli)
   - Turbopack for faster builds

4. **Caching**
   - Static asset caching
   - API response caching
   - Build cache optimization

5. **Static Generation**
   - Pre-rendered pages
   - Incremental Static Regeneration (if needed)
   - Optimized for CDN delivery

### Performance Metrics

Target metrics:

- **First Contentful Paint**: < 1.8s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.8s
- **Cumulative Layout Shift**: < 0.1

---

## ♿️ Accessibility

### WCAG 2.1 Level AA Compliance

The application follows WCAG 2.1 guidelines:

#### Semantic HTML

- Proper heading hierarchy
- Semantic elements (`nav`, `main`, `footer`, etc.)
- Descriptive link text

#### Keyboard Navigation

- Full keyboard accessibility
- Visible focus indicators
- Logical tab order
- Skip links for main content

#### ARIA Labels

- Descriptive labels for interactive elements
- ARIA roles where appropriate
- Screen reader announcements

#### Color Contrast

- Minimum 4.5:1 contrast ratio for text
- 3:1 for large text and UI components
- Focus indicators with sufficient contrast

#### Responsive and Zoom

- Supports 200% zoom without loss of functionality
- Mobile-friendly touch targets (44x44px minimum)
- No horizontal scrolling at 320px width

### Testing Accessibility

Use these tools:

- **Lighthouse**: Built into Chrome DevTools
- **axe DevTools**: Browser extension
- **WAVE**: Web accessibility evaluation tool
- **Screen Readers**: NVDA, JAWS, VoiceOver

---

## 🌐 Browser Support

### Supported Browsers

- **Chrome**: Last 2 versions
- **Firefox**: Last 2 versions
- **Safari**: Last 2 versions
- **Edge**: Last 2 versions
- **Mobile Safari**: iOS 12+
- **Chrome Android**: Last 2 versions

### Polyfills

Next.js automatically includes necessary polyfills for:

- ES6+ features
- Modern JavaScript APIs
- CSS features

---

## 🔧 Troubleshooting

### Common Issues

#### Port 3000 Already in Use

```bash
# Find and kill the process
npx kill-port 3000

# Or use a different port
PORT=3001 npm run dev
```

#### Module Not Found

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
npm run build
```

#### TypeScript Errors

```bash
# Check for type errors
npx tsc --noEmit

# Update TypeScript
npm install -D typescript@latest
```

#### Docker Build Fails

```bash
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker build --no-cache -t next-test-app .
```

### Getting Help

If you encounter issues:

1. Check the [documentation](#documentation)
2. Search existing issues
3. Review [troubleshooting](#troubleshooting)
4. Ask in discussions

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### Development Process

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Make** your changes
4. **Run** tests and linting
5. **Commit** your changes (`git commit -m 'Add amazing feature'`)
6. **Push** to the branch (`git push origin feature/amazing-feature`)
7. **Open** a Pull Request

### Code Standards

- Follow existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass
- Format code with Prettier

### Pull Request Process

1. Update README.md with details of changes
2. Update documentation if needed
3. Ensure CI/CD passes
4. Request review from maintainers
5. Merge after approval

---

## 📄 License

This project is proprietary and confidential.

Copyright © 2000-2025 Реле и Автоматика. All rights reserved.

---

## 👥 Authors

**Реле и Автоматика Development Team**

---

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- React team for the library
- Vercel for hosting platform
- Open source community

---

## 📞 Contact

For questions or support:

- **Website**: [Company Website]
- **Email**: [Contact Email]
- **Phone**: [Contact Phone]
- **Address**: [Company Address]

---

<div align="center">

**Made with ❤️ for Industrial Excellence**

⭐️ Star this repo if you find it helpful!

</div>

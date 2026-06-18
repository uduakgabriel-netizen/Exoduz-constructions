# EXODUZ CIVIL CONSTRUCTION Frontend

Premium luxury residential and commercial construction company website and client portal built with Next.js 16+, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Public Website:** Home, About, Services, Projects, and Contact pages.
- **Client Portal:** Secure login to track project progress, timelines, and financial status.
- **Modern UI:** Responsive design, scroll reveal animations, and premium hover effects.
- **Performance:** Optimized images, custom fonts, and SEO-ready metadata.
- **Accessibility:** ARIA labels, semantic HTML, and skip-to-content navigation.

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **State Management:** React Hooks & LocalStorage (Auth)

## 📦 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd constructions
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Setup environment variables:
   ```bash
   cp .env.local.example .env.local
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Demo Credentials

To access the Client Portal:
- **Email:** `client@exoduz.com`
- **Password:** `demo123`

## 🏗️ Project Structure

- `src/app`: Application routes (Public & Portal)
- `src/components`: Reusable UI and Layout components
- `src/lib`: Authentication and utility functions
- `src/services`: Mock API services
- `src/data`: Mock data for public and client projects
- `src/types`: Shared TypeScript interfaces

## 🚀 Production Build

To create an optimized production build:

```bash
npm run build
```

## 📄 License

© 2026 EXODUZ CIVIL CONSTRUCTION NG.LTD. All rights reserved.

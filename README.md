# Modern Admin Dashboard

A modern, responsive admin dashboard template built with React 18, TypeScript, TailwindCSS, and Vite. Features a dark elegant theme with seamless light/dark mode switching.

## Features

- ✨ **Dark Elegant Theme** - Beautiful default dark theme with light mode toggle
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ⚡ **Fast & Lightweight** - Built with Vite for optimal performance
- 🎨 **TailwindCSS** - Modern utility-first CSS framework
- 🔒 **TypeScript** - Full type safety for better development
- 🌓 **Dark/Light Mode** - Toggle between themes with one click
- 📊 **Pre-built Pages** - Dashboard, Users, Products, Analytics, and more
- 🧩 **Reusable Components** - Card, Table, Button, Input components included

## Pages Included

- **Dashboard** - Overview with key metrics and charts
- **Users** - User management with table view
- **Products** - Product listing and management
- **Analytics** - Analytics dashboard with insights
- **Settings** - Application settings
- **Login** - Authentication page
- **Register** - User registration page

## Components

- **Card** - Flexible card container component
- **Table** - Responsive data table
- **Button** - Customizable button component
- **Input** - Form input component
- **Theme Toggle** - Dark/Light mode switcher
- **Sidebar** - Navigation sidebar
- **Topbar** - Header with theme toggle
- **Layout** - Main layout wrapper

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **Vite** - Build tool and dev server

## Installation

1. Clone or download the project
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

5. Preview production build:

```bash
npm run preview
```

## Project Structure

```
├── components/        # Reusable components
│   ├── Layout.tsx     # Main layout component
│   ├── Sidebar.tsx    # Navigation sidebar
│   ├── Topbar.tsx     # Header with controls
│   ├── ThemeToggle.tsx # Dark/Light mode toggle
│   └── ui/            # UI components
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       └── Table.tsx
├── pages/             # Page components
│   ├── Dashboard.tsx
│   ├── Users.tsx
│   ├── Products.tsx
│   ├── Analytics.tsx
│   ├── Settings.tsx
│   ├── Login.tsx
│   └── Register.tsx
├── data/              # Mock data
│   └── mockData.ts
├── App.tsx            # Main app component
├── index.tsx          # Entry point
├── types.ts           # TypeScript type definitions
├── vite.config.ts     # Vite configuration
└── tsconfig.json      # TypeScript configuration
```

## Customization

### Change Theme Colors

Edit the `tailwind.config.js` to customize the color scheme.

### Add New Pages

1. Create a new file in the `pages/` directory
2. Import and add it to the routing in `App.tsx`
3. Add navigation link in `components/Sidebar.tsx`

### Modify Components

All components are located in `components/` and `components/ui/`. Feel free to modify them to match your design requirements.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - see LICENSE.txt for details

## Deployment

This project can be easily deployed to:

- **Vercel** - Zero-config deployment
- **Netlify** - Drag and drop or git integration
- **GitHub Pages** - Static hosting
- Any static hosting service

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Then drag the dist/ folder to Netlify
```

## Version

**Current Version:** 1.0.0
**Release Date:** November 16, 2025

See [Changelog.txt](./Changelog.txt) for detailed version history and planned updates.

## Support

For issues, questions, or suggestions, please check the documentation or open an issue.

---

**Happy Coding!** 🚀

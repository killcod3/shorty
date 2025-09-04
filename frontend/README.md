# Frontend - Next.js URL Shortener

A beautiful, fast static site for the Shorty URL shortener.

## Features

- Clean, modern UI with Tailwind CSS
- Dark mode support
- Responsive design
- One-click copy functionality
- Form validation
- Loading states and error handling

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Heroicons** - UI icons

## Development

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm start
```

## Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_API_URL=https://your-domain.com/api
```

## Deployment

This project is optimized for deployment on **Vercel**:

1. Push to GitHub
2. Connect repository to Vercel
3. Deploy automatically

The site will be built as a static site (SSG) for maximum performance.

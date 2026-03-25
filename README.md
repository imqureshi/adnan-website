# Adnan Qureshi — Personal Portfolio

Personal portfolio and consulting website built with Next.js 16, TypeScript, and Tailwind CSS v4.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Runtime:** React 19
- **Image Optimization:** sharp
- **Contact Form:** Web3Forms

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_WEB3FORMS_KEY=your_access_key_here
```

Get a free access key at [web3forms.com](https://web3forms.com).

## Scripts

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Docker

### Build and run with Docker Compose

```bash
docker compose up --build
```

App runs at [http://localhost:3006](http://localhost:3006).

### Build manually

```bash
docker build -t adnan-website .
docker run -p 3006:3006 -e NEXT_PUBLIC_WEB3FORMS_KEY=your_key adnan-website
```

## Project Structure

```
src/
  app/
    api/contact/     # Contact form API route
    components/      # Page components (Portfolio)
    globals.css      # Global styles + Tailwind
    layout.tsx       # Root layout
    page.tsx         # Home page
public/              # Static assets (images)
Dockerfile
docker-compose.yml
```

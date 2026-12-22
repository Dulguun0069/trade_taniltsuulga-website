# Trade Logistics International Website

A clean, modern, responsive single-page international trade presentation website built with Next.js.

## Features

- **Single-Page Design**: All content on one page with smooth anchor scrolling
- **Responsive Layout**: Mobile, tablet, and desktop optimized
- **Corporate Blue & White Theme**: Professional design following your requirements
- **Content Management**: Admin panel for editing all content via JSON files
- **No Database**: All content stored in local JSON files
- **Trade-Focused Images**: Maritime, shipping, and logistics imagery (no aviation content)

## Sections

- **Home**: Hero section with call-to-action
- **About**: Company information and highlights
- **Services**: Sea freight, land freight, project cargo, customs handling, supply chain solutions
- **Partners**: Partner company logos
- **News**: Latest company news and updates
- **Contact**: Contact information and form

## Admin Panel

Access the admin panel at `/admin` with password: `admin123`

The admin panel allows you to:
- Edit hero section (title, subtitle, button text, image)
- Update about section content
- Modify services (title, description, icons)
- Change partner logos
- Edit news items
- Update contact information

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Environment Variables

Create a `.env.local` file with:
- `ADMIN_PASSWORD`: Password for admin panel access
- `JWT_SECRET`: Secret key for JWT authentication

## Content Management

All content is stored in `/data/content.json`. The admin panel provides a user-friendly interface to edit this content without touching the JSON file directly.

## Images

Images are loaded from the AI image generation service. You can replace these with your own images by updating the image URLs in the admin panel.

## Deployment

This website can be deployed to any hosting service that supports Next.js:
- Vercel (recommended)
- Netlify
- Digital Ocean App Platform
- AWS Amplify

## Tech Stack

- Next.js 14 (latest)
- TypeScript
- Tailwind CSS
- JSON-based content management
- JWT authentication for admin panel

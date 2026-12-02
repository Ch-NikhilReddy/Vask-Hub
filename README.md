# Vask Hub

The marketing website for Vask Hub, a digital services company for local businesses. The site presents the company's services, a project showcase, the team, and a contact page, with scroll-based animations throughout.

## Features

- **Home:** animated hero with a call to action
- **Services:** the services Vask Hub offers, with features and delivery times
- **Showcase:** examples of past work, with a rotating carousel
- **About:** company background and team
- **Contact:** contact details and an enquiry form
- **Motion:** GSAP animations and smooth scrolling with Lenis, with reduced-motion support

## Tech Stack

- React 19 and React Router 7
- Vite
- GSAP and Lenis
- Supabase (optional)

## Getting Started

### Prerequisites

- Node.js 20 or later

### Installation

```bash
git clone https://github.com/Ch-NikhilReddy/Vask-Hub.git
cd Vask-Hub
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and fill in your Supabase values if you want the site to load content and save enquiries from a database.

If Supabase is not configured, or its tables are empty, the site uses the seed content in `src/data/content.js`, so it still works out of the box.

### Run Locally

```bash
npm run dev
```

### Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  pages/       Home, Services, Showcase, About, and Contact
  components/  Header, Footer, carousel, animated text, and shared UI
  data/        Seed content and demo data
  lib/         Supabase client, API helpers, and animation utilities
  styles/      Design tokens and global styles
supabase/      Database schema for services, team members, and enquiries
```

## Editing Content

Update the company details, services, and team members in `src/data/content.js`. When Supabase is connected, the same data can be managed in the database, using the column layout described in that file.

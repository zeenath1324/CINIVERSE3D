# CINEVERSE 3D

A frontend-only cinema discovery and ticket-booking demo built with React, TypeScript, Vite, Three.js, React Three Fiber, Drei, Framer Motion and Lucide.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP and open the `cineverse-3d` folder in VS Code.
3. Open Terminal in VS Code and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Features

- Responsive cinematic landing page and movie discovery
- Search and genre filtering
- Interactive 3D auditorium built with React Three Fiber
- Orbit controls to rotate and zoom the auditorium
- Clickable seats, occupied-seat simulation, seat limits and dynamic pricing
- Theatre and showtime selection
- Demo checkout and locally generated ticket
- Latest demo booking stored in browser localStorage

## Important demo limitations

This project is frontend-only. It does not connect to a cinema, live show inventory, user account, payment gateway or real booking API. Seat availability is sample data, and the confirmation creates a demo ticket only. Movie poster/backdrop images are loaded from TMDB image URLs and require an internet connection.

## Deploy to Vercel

Import the GitHub repository in Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.

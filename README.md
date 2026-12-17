# Kanniyakumari Village Care — DRDA Officer Panel

A React + TypeScript dashboard for District Rural Development Agency (DRDA) officers in Kanniyakumari to monitor village infrastructure needs, track priority works, manage government scheme funds, and generate reports.

## Features

- **District & Block Overview**: Filter metrics and works by block and infrastructure category (`Water Needs`, `Roads`, `Drainage`, `Solar Lights`, `Urgent Only`).
- **Priority Actions**: Track urgent and delayed works, inspect impact scores, and update action status or assign engineers via the Fix Now modal.
- **Village Needs**: Browse and filter panchayat-level infrastructure gaps and funding statuses.
- **Government Funds**: Monitor scheme allocations, utilization percentages, active projects, and pending applications.
- **Ask AI Helper & PDF Report**: Interactive assistant view and printable PDF report modal.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Lucide React** icons

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Type-check with `tsc -b` and build for production into `dist/`
- `npm run lint` — Run Oxlint across the project
- `npm run preview` — Preview the production build locally

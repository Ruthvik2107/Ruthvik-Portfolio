# Ruthvik Katcha — Portfolio

A premium, recruiter-winning personal portfolio website built with Next.js 15, React, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **UI:** Shadcn-style components (Radix UI)
- **Icons:** Lucide React, React Icons

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Resume

Place your resume PDF at `public/resume.pdf` for the Download Resume button to work.

## Project Structure

```
src/
├── app/              # Next.js app router pages
├── components/
│   ├── effects/      # Animations & visual effects
│   ├── layout/       # Navbar, Footer
│   ├── sections/     # Page sections
│   └── ui/           # Reusable UI components
└── lib/
    ├── data.ts       # Portfolio content & data
    └── utils.ts      # Utility functions
```

## Customization

All portfolio content is centralized in `src/lib/data.ts`. Update personal info, projects, skills, and more from a single file.

## License

Private — All rights reserved.

# MSK HyperAI — 3D Landing Page

## Problem Statement
"revamp its full ui make it 3d everything 3d and new ui" — Landing page.

## App Type
Landing Page (frontend only, no backend / no DB).

## Brand
MSK HyperAI — a collection of AI-powered tools for students.

## Design
Dark neon holographic 3D theme. Fonts: Unbounded (display) + Outfit (body).
Accents: cyan #00F0FF, purple #8A2BE2, pink #FF007F. Glassmorphism + glowing orbs.

## Implemented (2026-07-11)
- Sticky glass navbar with brand + Explore Tools anchor
- Hero: gradient heading, floating 3D spheres, dual CTAs, 4 feature badges
- Tools grid: 3 mouse-tracking 3D tilt cards (AI Doctor Study, Studevo AI, AI CV Craft) with external launch links
- Coming Soon section + footer
- Animated background orbs, framer-motion entrance/staggered reveals
- Tested: frontend 100% pass (iteration_1)

## Architecture
- /app/frontend/src/App.js — page sections
- /app/frontend/src/components/TiltCard.jsx — framer-motion 3D tilt
- /app/frontend/src/data/tools.js — tools + features data

## Backlog (P1/P2)
- P1: Add real WebGL/Three.js scene for deeper 3D hero
- P2: Newsletter/waitlist capture for "coming soon" tools
- P2: Per-tool detail pages / analytics on launch clicks

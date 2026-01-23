---
description: Guidelines for developing La Nutria project - context and rules for AI assistance
---

# La Nutria - AI Development Guidelines

## Project Context
This is a PWA for "La Nutria", a premium meats boutique in Zamora, Michoacán. The application serves as both an e-commerce platform and a utility tool (Grill Calculator) for event planning.

## Tech Stack
- **Framework**: SvelteKit 2 + Svelte 5 (with Runes)
- **Styling**: Pure CSS (NO Tailwind)
- **Language**: TypeScript (strict mode)
- **Architecture**: Clean Architecture + SOLID

## Critical Rules

### 1. Language Conventions
- **Code**: ALL variables, functions, classes, comments, and documentation in ENGLISH
- **UI**: ALL user-facing text (labels, buttons, messages) in SPANISH

### 2. Brand Colors (CSS Variables)
```css
--color-primary: #b4020c;     /* Nutria Red - CTAs, accents */
--color-black: #000000;       /* Deep Black - backgrounds */
--color-white: #ffffff;       /* Pure White - text on dark */
--color-charcoal: #1a1a1a;    /* Charcoal - elevated surfaces */
--color-gold: #d4a853;        /* Ember Gold - fire accents */
```

### 3. Architecture Pattern
```
src/lib/
├── domain/          # Business logic (NO external dependencies)
├── application/     # Use cases
├── infrastructure/  # External implementations
├── presentation/    # UI components
├── data/           # Mock data (Phase 1)
└── styles/         # Global CSS
```

### 4. Component Guidelines
- Use Svelte 5 Runes (`$state`, `$derived`, `$effect`)
- Props use `interface Props` with `$props()`
- Components go in `src/lib/presentation/components/`
- Scoped styles in `<style>` blocks

### 5. Dependencies Flow
Domain ← Application ← Infrastructure
              ↑
        Presentation

**Rule**: Dependencies always point INWARD toward Domain.

## Key Files
- `BRIEF.MD` - Project brief and requirements
- `src/lib/styles/variables.css` - Design system tokens
- `src/lib/data/products.ts` - Mock product data
- `src/lib/domain/entities/` - Core business entities

## Current Phase
Phase 1: MVP - Basic catalog with WhatsApp ordering

## Before Each Task
1. Review `BRIEF.MD` for project context
2. Check existing components in `src/lib/presentation/`
3. Follow Clean Architecture layer boundaries
4. Use CSS variables for all colors/spacing
5. Write component comments in English

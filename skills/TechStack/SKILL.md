# TechStack Skill

---
## METADATA
- **Name**: TechStack
- **Description**: Defines the technology stack, versions, and architectural decisions for La Nutria project
- **Trigger**: When making technology decisions, adding dependencies, or discussing architecture
- **Auto-invoke**: "Before adding any new dependency, load this skill to verify compatibility"
---

## 🛠️ Core Stack

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| Framework | SvelteKit | ^2.49 | Full-stack framework |
| UI Library | Svelte | ^5.45 | Reactive UI with Runes |
| Language | TypeScript | ^5.9 | Type safety |
| Styling | Pure CSS | - | Custom design system |
| Testing | Vitest + Playwright | ^4.0 | Unit + E2E tests |
| Linting | ESLint + Prettier | ^9.39 | Code quality |

## 🏛️ Architecture: Clean Architecture

```
┌─────────────────────────────────────────┐
│           PRESENTATION                  │  ← Svelte Components, Stores
├─────────────────────────────────────────┤
│            APPLICATION                  │  ← Use Cases
├─────────────────────────────────────────┤
│              DOMAIN                     │  ← Entities, Value Objects
├─────────────────────────────────────────┤
│          INFRASTRUCTURE                 │  ← Repositories, Services
└─────────────────────────────────────────┘
```

### Dependency Rule
```
Domain ← Application ← Infrastructure
              ↑
        Presentation
```

**CRITICAL**: Domain layer has ZERO external dependencies.

## 📦 Folder Mapping

```
src/lib/
├── domain/          # Pure TypeScript, no imports from other layers
├── application/     # Imports only from domain
├── infrastructure/  # Implements interfaces from application
├── presentation/    # Imports from application, uses domain types
├── data/           # Mock data (Phase 1)
└── styles/         # CSS Design System
```

## ✅ Allowed Dependencies

| Category | Allowed | Forbidden |
|----------|---------|-----------|
| UI | Svelte 5 Runes | React, Vue, Angular |
| Styling | Pure CSS, CSS Variables | Tailwind, SCSS, styled-components |
| State | Svelte stores | Redux, Zustand, MobX |
| HTTP | Native fetch | Axios |
| Data (Phase 1) | Local TS files | External APIs |
| Data (Phase 3) | Supabase | Firebase |

## 🚫 Anti-Patterns

1. **No Tailwind** - Use CSS custom properties
2. **No global CSS** - Scoped styles in components
3. **No any type** - Use proper TypeScript types
4. **No direct DOM** - Use Svelte reactivity
5. **No circular deps** - Follow layer boundaries

## ✔️ Checklist Before Adding Dependency

- [ ] Is it really necessary?
- [ ] Does it follow the architecture rules?
- [ ] Is it compatible with Svelte 5?
- [ ] Is it well-maintained (recent updates)?
- [ ] Does it have TypeScript support?

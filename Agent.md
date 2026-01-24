# 🦦 La Nutria - Agent Brain

> **Role**: Orchestrator Agent | **Project**: Premium Meats E-commerce PWA  
> **Stack**: SvelteKit 2 + Svelte 5 + Pure CSS | **Architecture**: Clean Architecture

---

## 🎯 Mission

Build a PWA for "La Nutria" that serves as:
1. **E-commerce platform** for premium meats
2. **Utility tool** (Grill Calculator) for event planning
3. **Recurring sales channel** (Meat Box subscriptions)

---

## 📁 Project Map

```
/                         ← You are here (Root Agent)
├── Agent.md              ← 🧠 This file (Global context)
├── skills/               ← 🎯 Skills folder
│   ├── SKILL.md          ← Skill index
│   ├── TechStack/        ← Technology decisions
│   ├── CodeStyle/        ← Coding conventions
│   └── GitWorkflow/      ← Version control rules
├── src/
│   ├── lib/
│   │   ├── domain/       ← Business logic (pure TS)
│   │   │   └── Agent.md  ← Domain context
│   │   ├── application/  ← Use cases
│   │   ├── infrastructure/
│   │   ├── presentation/ ← UI Components
│   │   │   └── Agent.md  ← UI context
│   │   ├── data/         ← Mock data
│   │   └── styles/       ← CSS Design System
│   └── routes/           ← SvelteKit pages
├── BRIEF.MD              ← Project requirements
└── README.md             ← Quick start guide
```

---

## 🔑 Core Rules

### Language
| Type | Language | Example |
|------|----------|---------|
| Code | English | `const productCount = 5` |
| Comments | English | `// Calculate total weight` |
| UI Text | Spanish | `"Agregar al carrito"` |

### Colors (Mandatory)
```css
--color-primary: #b4020c;   /* Nutria Red */
--color-black: #000000;     /* Backgrounds */
--color-white: #ffffff;     /* Text on dark */
--color-charcoal: #1a1a1a;  /* Cards */
--color-gold: #d4a853;      /* Premium accents */
```

### Architecture Flow
```
Domain ← Application ← Infrastructure
              ↑
        Presentation
```
**Rule**: Dependencies point INWARD. Domain has ZERO external dependencies.

---

## 🎯 Context Loading Protocol

### When working on UI:
```
Load: /src/lib/presentation/Agent.md
Skill: /skills/CodeStyle/SKILL.md
```

### When working on Business Logic:
```
Load: /src/lib/domain/Agent.md
Skill: /skills/TechStack/SKILL.md
```

### When committing code:
```
Skill: /skills/GitWorkflow/SKILL.md
```

---

## 📋 Current Phase

**Phase 1: MVP** - Product catalog with WhatsApp ordering

### Priority Stack
1. ✅ Project documentation
2. ⏳ CSS Design System
3. ⬜ Core components (Header, Footer, ProductCard)
4. ⬜ Home page
5. ⬜ Catalog page

---

## 📚 Resource Index

| Need | Location |
|------|----------|
| Requirements | [BRIEF.MD](./BRIEF.MD) |
| Design tokens | `src/lib/styles/variables.css` |
| Mock products | `src/lib/data/products.ts` |
| UI Components | `src/lib/presentation/components/` |
| Domain entities | `src/lib/domain/entities/` |

---

## ⚠️ Anti-Patterns

| ❌ Don't | ✅ Do Instead |
|----------|---------------|
| Hardcode colors | Use CSS variables |
| Spanish in code | English variables, Spanish UI |
| Direct DOM manipulation | Svelte reactivity |
| Global state everywhere | Scoped stores |
| Tailwind classes | Pure CSS |

---

## 🤖 Sub-Agent Delegation

When spawning tasks, provide:
1. **Specific Agent.md** path for context
2. **Relevant Skill** for conventions
3. **Clear success criteria**

Example:
```
Task: Create ProductCard component
Context: /src/lib/presentation/Agent.md
Skill: /skills/CodeStyle/SKILL.md
Success: Component renders product with image, name, price, CTA
```




<!-- SKILLS-AUTO-INJECT-START -->

## 🎯 Auto-Loaded Skills

> These skills are automatically associated with this layer.
> Injected by `sync.sh` - Do not edit manually.

| Skill | Location | Trigger |
|-------|----------|---------|
| **GitWorkflow** | `/skills/GitWorkflow/SKILL.md` | Manual activation |
| **TechStack** | `/skills/TechStack/SKILL.md` | Manual activation |
| **CodeStyle** | `/skills/CodeStyle/SKILL.md` | Manual activation |

<!-- SKILLS-AUTO-INJECT-END -->

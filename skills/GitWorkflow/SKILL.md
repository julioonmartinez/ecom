# GitWorkflow Skill

---
## METADATA
- **Name**: GitWorkflow
- **Description**: Git conventions, commit messages, branching strategy, and PR guidelines
- **Trigger**: When committing code, creating branches, or preparing pull requests
- **Auto-invoke**: "Before any git commit, load this skill to ensure proper commit message format"
---

## 🌿 Branching Strategy

```
main                     ← Production (protected)
 └── develop             ← Integration branch
      ├── feature/xxx    ← New features
      ├── fix/xxx        ← Bug fixes
      └── docs/xxx       ← Documentation
```

### Branch Naming
```bash
# Features
feature/hero-section
feature/product-catalog
feature/grill-calculator

# Fixes
fix/mobile-nav-overflow
fix/cart-total-calculation

# Docs
docs/readme-update
docs/api-documentation
```

## 📝 Commit Message Format

### Structure
```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

### Types
| Type | Description | Example |
|------|-------------|---------|
| `feat` | New feature | `feat(catalog): add product filters` |
| `fix` | Bug fix | `fix(cart): correct total calculation` |
| `style` | CSS/formatting | `style(hero): improve mobile spacing` |
| `refactor` | Code refactoring | `refactor(store): simplify cart logic` |
| `docs` | Documentation | `docs(readme): add setup instructions` |
| `test` | Tests | `test(calculator): add unit tests` |
| `chore` | Build/config | `chore(deps): update svelte to 5.45` |

### Scopes
| Scope | Description |
|-------|-------------|
| `catalog` | Product catalog feature |
| `cart` | Shopping cart |
| `calculator` | Grill calculator |
| `hero` | Hero section |
| `layout` | Header, Footer, Nav |
| `styles` | CSS/Design system |
| `domain` | Domain layer |
| `data` | Mock data |

### Examples
```bash
# Good ✅
feat(catalog): add category filter dropdown
fix(cart): prevent negative quantities
style(hero): add gradient overlay animation
refactor(domain): extract GrillCalculator service
docs(skills): add CodeStyle skill

# Bad ❌
update stuff
fixed bug
WIP
asdf
```

## 🔄 Workflow

### Starting New Feature
```bash
git checkout develop
git pull origin develop
git checkout -b feature/feature-name
```

### Committing Work
```bash
git add .
git commit -m "feat(scope): description"
```

### Pushing & PR
```bash
git push origin feature/feature-name
# Create PR to develop branch
```

## ✅ Pre-Commit Checklist

- [ ] Code compiles without errors (`npm run check`)
- [ ] Linting passes (`npm run lint`)
- [ ] Tests pass (`npm run test`)
- [ ] Commit message follows convention
- [ ] No console.log statements
- [ ] No commented-out code

## 🏷️ Versioning

Follow SemVer for releases:
```
MAJOR.MINOR.PATCH

1.0.0  ← Initial production release
1.1.0  ← New feature (Phase 2: Calculator)
1.1.1  ← Bug fix
2.0.0  ← Breaking change (Phase 3: E-commerce)
```

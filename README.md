# 🦦 La Nutria - Select Meats Boutique

> Premium meats e-commerce PWA for Zamora, Michoacán

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type checking
npm run check

# Run tests
npm run test
```

## 📁 Project Structure

```
src/
├── lib/
│   ├── domain/           # 🏛️ Business logic (pure TypeScript)
│   ├── application/      # 📋 Use cases
│   ├── infrastructure/   # 🔌 External services
│   ├── presentation/     # 🎨 UI Components
│   ├── data/            # 📦 Mock data
│   └── styles/          # 🎨 CSS Design System
├── routes/              # 📄 SvelteKit pages
└── static/              # 🖼️ Static assets
```

## 🎨 Design System

### Colors
| Variable | Hex | Usage |
|----------|-----|-------|
| `--color-primary` | `#b4020c` | CTAs, accents |
| `--color-black` | `#000000` | Backgrounds |
| `--color-white` | `#ffffff` | Text on dark |
| `--color-charcoal` | `#1a1a1a` | Cards |
| `--color-gold` | `#d4a853` | Premium accents |

### Typography
- **Display**: Outfit (Bold headers)
- **Body**: Inter (Readable text)
- **Accent**: Playfair Display

## 📋 Development Phases

### Phase 1: MVP ✅ (Current)
- Product catalog with mock data
- Home page with hero
- Contact page
- WhatsApp ordering

### Phase 2: Differentiator
- Grill Calculator
- Blog section

### Phase 3: E-commerce
- Shopping cart
- Meat Box subscriptions
- Payment integration

## 📝 Conventions

- **Code**: English (variables, comments)
- **UI**: Spanish (all text)
- **Architecture**: Clean Architecture + SOLID
- **Styling**: Pure CSS with variables

## 🔧 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview build |
| `npm run check` | Type checking |
| `npm run lint` | ESLint + Prettier |
| `npm run test` | Run tests |

## 📖 Documentation

- [BRIEF.MD](./BRIEF.MD) - Project requirements
- [.agent/workflows/](/.agent/workflows/) - AI development guides

---

Made with ❤️ in Zamora, Michoacán

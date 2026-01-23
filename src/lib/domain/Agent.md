# 🏛️ Domain Layer Agent

> **Layer**: Domain | **Purpose**: Pure business logic  
> **Parent**: [/Agent.md](../../Agent.md)

---

## 🎯 Mission

This layer contains the **core business logic** of La Nutria. It must be:
- **Pure**: No external dependencies
- **Testable**: Easy to unit test
- **Portable**: Could work in any JS environment

---

## 📁 Structure

```
domain/
├── Agent.md          ← You are here
├── entities/         ← Business objects
│   ├── Product.ts
│   ├── Category.ts
│   ├── CartItem.ts
│   └── Order.ts
├── valueObjects/     ← Immutable value types
│   ├── Money.ts
│   └── Weight.ts
└── services/         ← Domain logic
    └── GrillCalculator.ts
```

---

## 🔒 Dependency Rules

### ✅ Allowed Imports
- Other domain files
- TypeScript built-ins

### ❌ Forbidden Imports
```typescript
// NEVER import these in domain layer
import { ... } from 'svelte';
import { ... } from '$app/...';
import { ... } from '$lib/infrastructure/...';
import { ... } from '$lib/presentation/...';
```

---

## 📐 Entity Template

```typescript
/**
 * Product entity representing a meat product.
 * 
 * @example
 * const product = createProduct({
 *   id: '1',
 *   name: 'Arrachera Premium',
 *   pricePerKg: 289
 * });
 */
export interface Product {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly description: string;
  readonly category: CategoryId;
  readonly pricePerKg: number;
  readonly image: string;
  readonly inStock: boolean;
  readonly featured: boolean;
  readonly tags: ReadonlyArray<string>;
}

// Type guards
export function isProduct(value: unknown): value is Product {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'slug' in value
  );
}
```

---

## 💰 Value Object Template

```typescript
/**
 * Money value object for price calculations.
 * Immutable and self-validating.
 */
export interface Money {
  readonly amount: number;
  readonly currency: 'MXN';
}

export function createMoney(amount: number): Money {
  if (amount < 0) {
    throw new Error('Money amount cannot be negative');
  }
  return { amount, currency: 'MXN' };
}

export function addMoney(a: Money, b: Money): Money {
  return createMoney(a.amount + b.amount);
}

export function formatMoney(money: Money): string {
  return `$${money.amount.toFixed(2)}`;
}
```

---

## 🧮 Domain Service Example

```typescript
/**
 * GrillCalculator - Calculates meat quantities for events.
 * 
 * Business Rules:
 * - Base: 300g per adult, 150g per child
 * - High hunger: +50%, Low hunger: -30%
 * - Distribution: 20% starters, 40% staple, 40% premium
 */
export interface GrillInput {
  men: number;
  women: number;
  children: number;
  hungerLevel: 'low' | 'medium' | 'high';
}

export function calculateGrillWeight(input: GrillInput): number {
  const adultWeight = 300; // grams
  const childWeight = 150; // grams
  
  const hungerMultiplier = {
    low: 0.7,
    medium: 1.0,
    high: 1.5
  };
  
  const baseWeight = 
    (input.men + input.women) * adultWeight +
    input.children * childWeight;
  
  return baseWeight * hungerMultiplier[input.hungerLevel];
}
```

---

## ✅ Checklist

- [ ] No imports from infrastructure/presentation
- [ ] All entities have readonly properties
- [ ] Value objects are immutable
- [ ] Domain services are pure functions
- [ ] All code documented in English

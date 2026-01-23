---
description: How to add new products to the mock data catalog
---

# Adding Products to La Nutria Catalog

## Product Data Location
`src/lib/data/products.ts`

## Product Interface
```typescript
interface Product {
  id: string;
  slug: string;                    // URL-friendly name
  name: string;                    // Spanish display name
  description: string;             // Spanish description
  category: CategoryId;            // Reference to category
  pricePerKg: number;              // Price in MXN
  image: string;                   // Path to image
  placeholder: string;             // Fallback image
  inStock: boolean;                // Availability
  featured: boolean;               // Show on home page
  tags: string[];                  // For filtering
  cookingSuggestion?: string;      // How to cook (Spanish)
  flavorProfile?: string;          // Taste description (Spanish)
  weight?: {
    min: number;                   // Min weight in grams
    max: number;                   // Max weight in grams
  };
}
```

## Adding a New Product

// turbo
1. Open `src/lib/data/products.ts`

2. Add product object to the array:
```typescript
{
  id: '15',  // Increment ID
  slug: 'new-product-name',  // URL-friendly, lowercase, hyphens
  name: 'Nombre del Producto',  // Spanish
  description: 'Descripción del producto en español.',
  category: 'beef',  // beef | pork | poultry | addons | packs
  pricePerKg: 299.00,
  image: '/images/products/new-product.webp',
  placeholder: '/images/placeholders/product-placeholder.webp',
  inStock: true,
  featured: false,
  tags: ['premium', 'parrilla'],
  cookingSuggestion: 'Término medio para mejor sabor.',
  flavorProfile: 'Jugoso y tierno con sabor intenso.'
}
```

3. Add image to `/static/images/products/new-product.webp`

## Categories Available
| ID | Spanish Name | Description |
|----|--------------|-------------|
| `beef` | Res | Beef cuts |
| `pork` | Cerdo | Pork cuts |
| `poultry` | Aves | Chicken, turkey |
| `addons` | Complementos | Eggs, sauces, etc |
| `packs` | Paquetes | Bundles |

## Image Guidelines
- Format: WebP
- Size: 800x600px (4:3 ratio)
- Quality: 80%
- Location: `/static/images/products/`
- Naming: `product-name.webp` (lowercase, hyphens)

## Quick Product Tags
- `premium` - High-end cuts
- `parrilla` - Good for grilling
- `ahumado` - Smoked products
- `oferta` - On sale
- `nuevo` - New arrival
- `popular` - Best seller

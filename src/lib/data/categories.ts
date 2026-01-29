/**
 * Mock Categories Data
 * Static category data for Phase 1 MVP.
 * 
 * Design System: Uses lucide-svelte icon names instead of emojis
 *
 * @module data/categories
 */

import type { Category } from '$lib/domain/entities/Category';
import type { CategoryId } from '$lib/domain/entities/Product';

/**
 * All product categories.
 * Ordered by display priority.
 * Uses lucide-svelte icon names for consistent SVG iconography.
 */
export const categories: Category[] = [
    {
        id: 'beef',
        name: 'Res',
        description: 'Cortes premium de res para parrilla y cocina',
        icon: 'Beef',  // lucide-svelte icon name
        slug: 'res',
        order: 1
    },
    {
        id: 'pork',
        name: 'Cerdo',
        description: 'Selección de cortes de cerdo de primera',
        icon: 'Ham',  // lucide-svelte icon name
        slug: 'cerdo',
        order: 2
    },
    {
        id: 'poultry',
        name: 'Aves',
        description: 'Pollo y aves frescas de granja',
        icon: 'Bird',  // lucide-svelte icon name
        slug: 'aves',
        order: 3
    },
    {
        id: 'addons',
        name: 'Complementos',
        description: 'Todo para completar tu parrillada',
        icon: 'Salad',  // lucide-svelte icon name
        slug: 'complementos',
        order: 4
    },
    // STANDBY: Packs category - uncomment when ready
    // {
    //     id: 'packs',
    //     name: 'Paquetes',
    //     description: 'Combos especiales listos para tu evento',
    //     icon: 'Package',
    //     slug: 'paquetes',
    //     order: 5
    // }
];

/**
 * Gets a category by its ID.
 *
 * @param id - Category ID
 * @returns Category or undefined
 */
export function getCategoryById(id: CategoryId): Category | undefined {
    return categories.find((cat) => cat.id === id);
}

/**
 * Gets a category by its slug.
 *
 * @param slug - URL slug
 * @returns Category or undefined
 */
export function getCategoryBySlug(slug: string): Category | undefined {
    return categories.find((cat) => cat.slug === slug);
}

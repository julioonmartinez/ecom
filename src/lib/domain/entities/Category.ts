/**
 * Category Entity
 * Core domain object representing a product category.
 *
 * @module domain/entities/Category
 */

import type { CategoryId } from './Product';

/**
 * Category entity for organizing products.
 */
export interface Category {
    readonly id: CategoryId;
    readonly name: string;
    readonly description: string;
    readonly icon: string;
    readonly slug: string;
    readonly order: number;
}

/**
 * Creates a Category object.
 *
 * @param data - Category data
 * @returns Validated Category object
 */
export function createCategory(data: Category): Category {
    return Object.freeze(data);
}

/**
 * Gets the display name for a category ID.
 *
 * @param id - Category identifier
 * @returns Spanish display name
 */
export function getCategoryName(id: CategoryId): string {
    const names: Record<CategoryId, string> = {
        beef: 'Res',
        pork: 'Cerdo',
        poultry: 'Aves',
        addons: 'Complementos',
        packs: 'Paquetes'
    };

    return names[id];
}

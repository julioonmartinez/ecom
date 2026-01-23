/**
 * Product Entity
 * Core domain object representing a meat product.
 *
 * @module domain/entities/Product
 */

/**
 * Category identifier type.
 * Restricts category values to valid options.
 */
export type CategoryId = 'beef' | 'pork' | 'poultry' | 'addons' | 'packs';

/**
 * Weight range for products sold by approximate weight.
 */
export interface WeightRange {
    readonly min: number; // grams
    readonly max: number; // grams
}

/**
 * Product entity representing a meat product in the catalog.
 * All properties are readonly to enforce immutability.
 */
export interface Product {
    readonly id: string;
    readonly slug: string;
    readonly name: string;
    readonly description: string;
    readonly category: CategoryId;
    readonly pricePerKg: number;
    readonly image: string;
    readonly placeholder: string;
    readonly inStock: boolean;
    readonly featured: boolean;
    readonly tags: ReadonlyArray<string>;
    readonly cookingSuggestion?: string;
    readonly flavorProfile?: string;
    readonly weight?: WeightRange;
}

/**
 * Type guard to check if a value is a valid Product.
 *
 * @param value - Unknown value to check
 * @returns True if value is a Product
 */
export function isProduct(value: unknown): value is Product {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    const obj = value as Record<string, unknown>;

    return (
        typeof obj.id === 'string' &&
        typeof obj.slug === 'string' &&
        typeof obj.name === 'string' &&
        typeof obj.pricePerKg === 'number'
    );
}

/**
 * Creates a URL-friendly slug from a product name.
 *
 * @param name - Product name in Spanish
 * @returns URL-friendly slug
 */
export function createSlug(name: string): string {
    return name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Remove accents
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/**
 * Formats a price per kilogram for display.
 *
 * @param pricePerKg - Price in MXN
 * @returns Formatted string like "$289.00/kg"
 */
export function formatPrice(pricePerKg: number): string {
    return `$${pricePerKg.toFixed(2)}/kg`;
}

/**
 * Calculates the price for a given weight.
 *
 * @param pricePerKg - Price per kilogram
 * @param weightGrams - Weight in grams
 * @returns Total price in MXN
 */
export function calculatePriceByWeight(
    pricePerKg: number,
    weightGrams: number
): number {
    return (pricePerKg * weightGrams) / 1000;
}

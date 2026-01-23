/**
 * CalculateGrillUseCase
 * Application use case that coordinates grill calculation with product recommendations.
 *
 * @module application/useCases/CalculateGrillUseCase
 */

import {
    calculateGrill,
    type GrillInput,
    type GrillOutput,
    type ProductRecommendation
} from '$lib/domain/services/GrillCalculator';
import {
    products,
    getProductsByCategory,
    getProductsByTag
} from '$lib/data/products';
import type { Product, CategoryId } from '$lib/domain/entities/Product';

/**
 * Product mapping for recommendations.
 */
interface CategoryMapping {
    category: 'starter' | 'staple' | 'premium';
    productCategories: CategoryId[];
    tags: string[];
}

/**
 * Mapping of recommendation categories to product data.
 */
const CATEGORY_MAPPINGS: CategoryMapping[] = [
    {
        category: 'starter',
        productCategories: ['addons', 'pork'],
        tags: ['desayuno', 'complemento']
    },
    {
        category: 'staple',
        productCategories: ['beef', 'pork'],
        tags: ['popular', 'economico']
    },
    {
        category: 'premium',
        productCategories: ['beef'],
        tags: ['premium', 'parrilla']
    }
];

/**
 * Selects products for a category.
 *
 * @param category - Recommendation category
 * @param weightNeeded - Weight needed in grams
 * @returns Product recommendations
 */
function selectProductsForCategory(
    category: 'starter' | 'staple' | 'premium',
    weightNeeded: number
): ProductRecommendation[] {
    const mapping = CATEGORY_MAPPINGS.find((m) => m.category === category);
    if (!mapping) return [];

    // Get products matching the category
    let candidateProducts: Product[] = [];

    for (const cat of mapping.productCategories) {
        candidateProducts = [...candidateProducts, ...getProductsByCategory(cat)];
    }

    // Filter to in-stock products
    candidateProducts = candidateProducts.filter((p) => p.inStock);

    // Prioritize by tags
    const taggedProducts = candidateProducts.filter((p) =>
        p.tags.some((tag) => mapping.tags.includes(tag))
    );

    // Use tagged products if available, otherwise use all candidates
    const selectedProducts =
        taggedProducts.length > 0 ? taggedProducts : candidateProducts;

    if (selectedProducts.length === 0) return [];

    // Distribute weight among selected products (max 3 products per category)
    const maxProducts = Math.min(3, selectedProducts.length);
    const productsToUse = selectedProducts.slice(0, maxProducts);
    const weightPerProduct = Math.round(weightNeeded / productsToUse.length);

    return productsToUse.map((product) => ({
        productId: product.id,
        name: product.name,
        quantity: weightPerProduct,
        category,
        pricePerKg: product.pricePerKg
    }));
}

/**
 * Calculates estimated total cost.
 *
 * @param recommendations - Product recommendations
 * @returns Total cost in MXN
 */
function calculateEstimatedTotal(
    recommendations: ProductRecommendation[]
): number {
    return recommendations.reduce((total, rec) => {
        return total + (rec.pricePerKg * rec.quantity) / 1000;
    }, 0);
}

/**
 * Execute the grill calculation use case.
 *
 * @param input - Grill input parameters
 * @returns Complete grill output with recommendations
 */
export function executeCalculateGrill(input: GrillInput): GrillOutput {
    // Step 1: Calculate base needs
    const baseResult = calculateGrill(input);

    // Step 2: Generate product recommendations
    const starterRecs = selectProductsForCategory(
        'starter',
        baseResult.distribution.starters
    );
    const stapleRecs = selectProductsForCategory(
        'staple',
        baseResult.distribution.staples
    );
    const premiumRecs = selectProductsForCategory(
        'premium',
        baseResult.distribution.premium
    );

    const recommendations = [...starterRecs, ...stapleRecs, ...premiumRecs];

    // Step 3: Calculate estimated total
    const estimatedTotal = calculateEstimatedTotal(recommendations);

    return {
        ...baseResult,
        recommendations,
        estimatedTotal: Math.round(estimatedTotal)
    };
}

/**
 * GrillCalculator Domain Service
 * Pure business logic for calculating meat quantities for events.
 *
 * Business Rules:
 * - Base: 350g per adult male, 250g per adult female, 150g per child
 * - Hunger level multipliers: low (0.7), medium (1.0), high (1.5)
 * - Distribution: 20% starters, 40% staple cuts, 40% premium cuts
 * - Waste factor for bone-in: 1.3x (30% extra for bones)
 *
 * @module domain/services/GrillCalculator
 */

/**
 * Input parameters for the grill calculation.
 */
export interface GrillInput {
    readonly men: number;
    readonly women: number;
    readonly children: number;
    readonly hungerLevel: HungerLevel;
    readonly cutPreference: CutPreference;
}

/**
 * Hunger level options.
 */
export type HungerLevel = 'low' | 'medium' | 'high';

/**
 * Cut preference options.
 */
export type CutPreference = 'bone-in' | 'boneless' | 'mixed';

/**
 * Recommended product with quantity.
 */
export interface ProductRecommendation {
    readonly productId: string;
    readonly name: string;
    readonly quantity: number; // in grams
    readonly category: 'starter' | 'staple' | 'premium';
    readonly pricePerKg: number;
}

/**
 * Complete calculation output.
 */
export interface GrillOutput {
    readonly input: GrillInput;
    readonly totalGuests: number;
    readonly totalWeightGrams: number;
    readonly distribution: {
        readonly starters: number; // grams
        readonly staples: number; // grams
        readonly premium: number; // grams
    };
    readonly recommendations: ProductRecommendation[];
    readonly estimatedTotal: number; // MXN
}

/**
 * Weight per person in grams (base values).
 */
const WEIGHT_PER_PERSON = {
    men: 350,
    women: 250,
    children: 150
} as const;

/**
 * Hunger level multipliers.
 */
const HUNGER_MULTIPLIERS: Record<HungerLevel, number> = {
    low: 0.7,
    medium: 1.0,
    high: 1.5
};

/**
 * Bone waste factor (extra weight needed for bone-in cuts).
 */
const BONE_WASTE_FACTORS: Record<CutPreference, number> = {
    'bone-in': 1.3,
    boneless: 1.0,
    mixed: 1.15
};

/**
 * Distribution percentages for meat categories.
 */
const DISTRIBUTION = {
    starters: 0.2, // 20%
    staples: 0.4, // 40%
    premium: 0.4 // 40%
} as const;

/**
 * Calculates the base weight needed for guests.
 *
 * @param input - Guest counts
 * @returns Base weight in grams
 */
export function calculateBaseWeight(input: GrillInput): number {
    const menWeight = input.men * WEIGHT_PER_PERSON.men;
    const womenWeight = input.women * WEIGHT_PER_PERSON.women;
    const childrenWeight = input.children * WEIGHT_PER_PERSON.children;

    return menWeight + womenWeight + childrenWeight;
}

/**
 * Applies hunger level multiplier.
 *
 * @param baseWeight - Base weight in grams
 * @param hungerLevel - Hunger level
 * @returns Adjusted weight in grams
 */
export function applyHungerMultiplier(
    baseWeight: number,
    hungerLevel: HungerLevel
): number {
    return baseWeight * HUNGER_MULTIPLIERS[hungerLevel];
}

/**
 * Applies bone waste factor.
 *
 * @param weight - Weight in grams
 * @param preference - Cut preference
 * @returns Adjusted weight in grams
 */
export function applyBoneWasteFactor(
    weight: number,
    preference: CutPreference
): number {
    return weight * BONE_WASTE_FACTORS[preference];
}

/**
 * Calculates the distribution of weight across categories.
 *
 * @param totalWeight - Total weight in grams
 * @returns Weight per category in grams
 */
export function calculateDistribution(totalWeight: number): {
    starters: number;
    staples: number;
    premium: number;
} {
    return {
        starters: Math.round(totalWeight * DISTRIBUTION.starters),
        staples: Math.round(totalWeight * DISTRIBUTION.staples),
        premium: Math.round(totalWeight * DISTRIBUTION.premium)
    };
}

/**
 * Main calculation function.
 * Calculates total meat needed based on guest input.
 *
 * @param input - Grill calculation input
 * @returns Complete grill output (without product recommendations)
 */
export function calculateGrill(
    input: GrillInput
): Omit<GrillOutput, 'recommendations' | 'estimatedTotal'> {
    // Validate input
    if (input.men < 0 || input.women < 0 || input.children < 0) {
        throw new Error('Guest counts cannot be negative');
    }

    const totalGuests = input.men + input.women + input.children;

    if (totalGuests === 0) {
        return {
            input,
            totalGuests: 0,
            totalWeightGrams: 0,
            distribution: { starters: 0, staples: 0, premium: 0 }
        };
    }

    // Step 1: Calculate base weight
    const baseWeight = calculateBaseWeight(input);

    // Step 2: Apply hunger multiplier
    const adjustedWeight = applyHungerMultiplier(baseWeight, input.hungerLevel);

    // Step 3: Apply bone waste factor
    const totalWeight = applyBoneWasteFactor(adjustedWeight, input.cutPreference);

    // Step 4: Calculate distribution
    const distribution = calculateDistribution(totalWeight);

    return {
        input,
        totalGuests,
        totalWeightGrams: Math.round(totalWeight),
        distribution
    };
}

/**
 * Formats weight for display.
 *
 * @param grams - Weight in grams
 * @returns Formatted string (e.g., "2.5 kg" or "500 g")
 */
export function formatWeight(grams: number): string {
    if (grams >= 1000) {
        return `${(grams / 1000).toFixed(1)} kg`;
    }
    return `${grams} g`;
}

/**
 * Gets hunger level label in Spanish.
 */
export function getHungerLabel(level: HungerLevel): string {
    const labels: Record<HungerLevel, string> = {
        low: 'Bajo',
        medium: 'Medio',
        high: 'Alto'
    };
    return labels[level];
}

/**
 * Gets cut preference label in Spanish.
 */
export function getCutPreferenceLabel(preference: CutPreference): string {
    const labels: Record<CutPreference, string> = {
        'bone-in': 'Con hueso',
        boneless: 'Sin hueso',
        mixed: 'Mixto'
    };
    return labels[preference];
}

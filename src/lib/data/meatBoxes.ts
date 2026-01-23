/**
 * Mock Meat Boxes Data
 * Subscription box offerings for regular customers.
 *
 * @module data/meatBoxes
 */

import type { Product } from '$lib/domain/entities/Product';

/**
 * Meat box subscription plan.
 */
export interface MeatBox {
    readonly id: string;
    readonly slug: string;
    readonly name: string;
    readonly description: string;
    readonly price: number;
    readonly originalPrice: number;
    readonly frequency: 'weekly' | 'biweekly' | 'monthly';
    readonly servings: number;
    readonly image: string;
    readonly featured: boolean;
    readonly contents: readonly BoxContent[];
    readonly benefits: readonly string[];
}

/**
 * Content item in a box.
 */
export interface BoxContent {
    readonly name: string;
    readonly quantity: string;
    readonly category: string;
}

/**
 * All meat box subscriptions.
 */
export const meatBoxes: MeatBox[] = [
    {
        id: 'box-1',
        slug: 'caja-parrillada-viernes',
        name: 'Caja Parrillada del Viernes',
        description:
            'Todo lo que necesitas para tu parrillada de fin de semana. Cortes premium listos para el asador.',
        price: 899,
        originalPrice: 1100,
        frequency: 'weekly',
        servings: 6,
        image: '/images/placeholders/product-placeholder.svg',
        featured: true,
        contents: [
            { name: 'Arrachera Premium', quantity: '1 kg', category: 'Res' },
            { name: 'Chorizo Artesanal', quantity: '500 g', category: 'Cerdo' },
            { name: 'Salchichas para Asar', quantity: '500 g', category: 'Complementos' },
            { name: 'Costilla de Cerdo', quantity: '500 g', category: 'Cerdo' }
        ],
        benefits: [
            '20% de descuento vs. precio individual',
            'Entrega garantizada cada viernes',
            'Cortes siempre frescos',
            'Cancela cuando quieras'
        ]
    },
    {
        id: 'box-2',
        slug: 'caja-desayuno-familiar',
        name: 'Caja Desayuno Familiar',
        description:
            'Comienza tus mañanas con los mejores ingredientes. Perfecta para desayunos de fin de semana.',
        price: 549,
        originalPrice: 680,
        frequency: 'weekly',
        servings: 4,
        image: '/images/placeholders/product-placeholder.svg',
        featured: true,
        contents: [
            { name: 'Tocino Premium', quantity: '500 g', category: 'Cerdo' },
            { name: 'Chorizo Artesanal', quantity: '500 g', category: 'Cerdo' },
            { name: 'Huevos Rancheros', quantity: '1 docena', category: 'Complementos' },
            { name: 'Salchicha para Asar', quantity: '300 g', category: 'Complementos' }
        ],
        benefits: [
            '19% de ahorro',
            'Entrega semanal o quincenal',
            'Ingredientes de primera',
            'Flexibilidad total'
        ]
    },
    {
        id: 'box-3',
        slug: 'caja-premium-quincenal',
        name: 'Caja Premium Quincenal',
        description:
            'Nuestra selección más exclusiva. Cortes premium variados para el conocedor exigente.',
        price: 1599,
        originalPrice: 1950,
        frequency: 'biweekly',
        servings: 8,
        image: '/images/placeholders/product-placeholder.svg',
        featured: true,
        contents: [
            { name: 'Rib Eye', quantity: '800 g', category: 'Res' },
            { name: 'Arrachera Premium', quantity: '1 kg', category: 'Res' },
            { name: 'T-Bone', quantity: '600 g', category: 'Res' },
            { name: 'Chorizo Artesanal', quantity: '500 g', category: 'Cerdo' },
            { name: 'Tocino Premium', quantity: '400 g', category: 'Cerdo' }
        ],
        benefits: [
            '18% de descuento',
            'Los mejores cortes cada 2 semanas',
            'Sorpresas exclusivas para suscriptores',
            'Prioridad en cortes especiales'
        ]
    },
    {
        id: 'box-4',
        slug: 'caja-economica-mensual',
        name: 'Caja Económica Mensual',
        description:
            'Ahorra en grande con nuestra caja mensual. Cortes básicos de calidad para el día a día.',
        price: 1299,
        originalPrice: 1600,
        frequency: 'monthly',
        servings: 10,
        image: '/images/placeholders/product-placeholder.svg',
        featured: false,
        contents: [
            { name: 'Carne para Asar', quantity: '2 kg', category: 'Res' },
            { name: 'Bistec de Res', quantity: '1 kg', category: 'Res' },
            { name: 'Pechuga de Pollo', quantity: '1 kg', category: 'Aves' },
            { name: 'Pierna y Muslo', quantity: '1 kg', category: 'Aves' },
            { name: 'Chorizo Artesanal', quantity: '500 g', category: 'Cerdo' }
        ],
        benefits: [
            '19% de ahorro mensual',
            'Variedad para toda la familia',
            'Un solo pago al mes',
            'Modifica contenido cada mes'
        ]
    }
];

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Get a box by slug.
 */
export function getBoxBySlug(slug: string): MeatBox | undefined {
    return meatBoxes.find((box) => box.slug === slug);
}

/**
 * Get featured boxes.
 */
export function getFeaturedBoxes(): MeatBox[] {
    return meatBoxes.filter((box) => box.featured);
}

/**
 * Get boxes by frequency.
 */
export function getBoxesByFrequency(frequency: MeatBox['frequency']): MeatBox[] {
    return meatBoxes.filter((box) => box.frequency === frequency);
}

/**
 * Calculate savings percentage.
 */
export function calculateSavings(box: MeatBox): number {
    return Math.round(((box.originalPrice - box.price) / box.originalPrice) * 100);
}

/**
 * Get frequency label in Spanish.
 */
export function getFrequencyLabel(frequency: MeatBox['frequency']): string {
    const labels: Record<MeatBox['frequency'], string> = {
        weekly: 'Semanal',
        biweekly: 'Quincenal',
        monthly: 'Mensual'
    };
    return labels[frequency];
}

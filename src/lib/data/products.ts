/**
 * Mock Products Data
 * Static product data for Phase 1 MVP.
 *
 * @module data/products
 */

import type { Product, CategoryId } from '$lib/domain/entities/Product';

/**
 * Default placeholder image for products.
 */
const PLACEHOLDER = '/images/placeholders/product-placeholder.webp';

/**
 * All products in the catalog.
 * Easy to update: just modify this array or replace image paths.
 */
export const products: Product[] = [
    // ============================================
    // BEEF (Res)
    // ============================================
    {
        id: '1',
        slug: 'filete',
        name: 'Filete',
        description: 'Corte magro y tierno, ideal para asar o a la plancha.',
        category: 'beef',
        pricePerKg: 299,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['premium', 'magro'],
        cookingSuggestion: 'Término medio para disfrutar su suavidad.',
        flavorProfile: 'Suave, delicado'
    },
    {
        id: '2',
        slug: 'cabreria',
        name: 'Cabreria',
        description: 'Corte exquisito y suave, perfecto para paladares exigentes.',
        category: 'beef',
        pricePerKg: 315,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['premium', 'suave'],
        cookingSuggestion: 'Asar a fuego alto brevemente.',
        flavorProfile: 'Mantequilloso'
    },
    {
        id: '3',
        slug: 'rib-eye-prime',
        name: 'Rib Eye Prime',
        description: 'El rey de los cortes con calidad Prime. Marmoleo abundante.',
        category: 'beef',
        pricePerKg: 339,
        image: '/images/products/ribeye.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['premium', 'marmoleo'],
        cookingSuggestion: 'Término medio-rojo.',
        flavorProfile: 'Intenso, jugoso'
    },
    {
        id: '4',
        slug: 'vacio-orig',
        name: 'Vacio Orig.',
        description: 'Corte jugoso de la parte lateral, con membrana que aporta sabor.',
        category: 'beef',
        pricePerKg: 280,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['jugoso', 'parrilla'],
        cookingSuggestion: 'Asar lentamente del lado de la membrana.',
        flavorProfile: 'Carnoso'
    },
    {
        id: '5',
        slug: 'tomahawk',
        name: 'Tomahawk',
        description: 'Impresionante corte con hueso largo. El showstopper de tu parrillada.',
        category: 'beef',
        pricePerKg: 319,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['premium', 'hueso'],
        cookingSuggestion: 'Sellado inverso o fuego indirecto.',
        flavorProfile: 'Profundo, complejo'
    },
    {
        id: '6',
        slug: 'picana',
        name: 'Picaña',
        description: 'Corte brasileño famoso por su capa de grasa y sabor inigualable.',
        category: 'beef',
        pricePerKg: 315,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['premium', 'parrilla'],
        cookingSuggestion: 'Asar entera o en espadas.',
        flavorProfile: 'Jugoso, grasa sabrosa'
    },
    {
        id: '7',
        slug: 'new-york',
        name: 'New York',
        description: 'Corte firme y con gran sabor, ideal para términos medios.',
        category: 'beef',
        pricePerKg: 315,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['premium', 'clasico'],
        cookingSuggestion: 'Fuego alto directo.',
        flavorProfile: 'Equilibrado'
    },
    {
        id: '8',
        slug: 't-bone',
        name: 'T-Bone',
        description: 'Lo mejor de dos mundos: Filete y New York separados por hueso.',
        category: 'beef',
        pricePerKg: 315,
        image: '/images/products/tbone.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['premium', 'hueso'],
        cookingSuggestion: 'Cuidar que el filete no se sobrecocine.',
        flavorProfile: 'Completo'
    },
    {
        id: '9',
        slug: 'costilla-cargada',
        name: 'Costilla Cargada',
        description: 'Costilla con abundante carne y grasa, puro sabor.',
        category: 'beef',
        pricePerKg: 219,
        image: '/images/products/costilla-res.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['parrilla', 'hueso'],
        cookingSuggestion: 'Fuego indirecto o ahumado.',
        flavorProfile: 'Rico'
    },
    {
        id: '10',
        slug: 'clod',
        name: 'Clod',
        description: 'Corte versátil del hombro, con buena relación precio-calidad.',
        category: 'beef',
        pricePerKg: 219,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['economico', 'versatil'],
        cookingSuggestion: 'Marinar antes de asar.',
        flavorProfile: 'Robusto'
    },
    {
        id: '11',
        slug: 'bisteck-del-7',
        name: 'Bisteck del 7',
        description: 'Corte tradicional para asar, proveniente del siete.',
        category: 'beef',
        pricePerKg: 219,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['parrilla', 'tradicional'],
        cookingSuggestion: 'Asar a fuego medio.',
        flavorProfile: 'Carne magra y grasa'
    },
    {
        id: '12',
        slug: 'diesmillo-tabla',
        name: 'Diesmillo Tabla',
        description: 'Corte suave y jugoso, favorito para taquear.',
        category: 'beef',
        pricePerKg: 249,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['popular', 'tacos'],
        cookingSuggestion: 'Picado para tacos.',
        flavorProfile: 'Jugoso, suave'
    },

    {
        id: '12-a',
        slug: 'tabla-diesmillo',
        name: 'Tabla Diesmillo',
        description: 'Corte de diesmillo en tiras',
        category: 'beef',
        pricePerKg: 265,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['parrilla', 'california'],
        cookingSuggestion: 'Ahumado o fuego indirecto.',
        flavorProfile: 'Intenso'
    },
    {
        id: '14',
        slug: 'churrasco',
        name: 'Churrasco',
        description: 'Corte delgado y largo, se cocina rápido y queda tierno.',
        category: 'beef',
        pricePerKg: 265,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['rapido', 'tierno'],
        cookingSuggestion: 'Fuego muy alto, vuelta y vuelta.',
        flavorProfile: 'Franco'
    },
    {
        id: '15',
        slug: 'short-rib',
        name: 'Short Rib',
        description: 'Costilla corta con gran marmoleo, se deshace en la boca.',
        category: 'beef',
        pricePerKg: 265,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['premium', 'marmoleo'],
        cookingSuggestion: 'Cocción lenta.',
        flavorProfile: 'Mantequilloso'
    },
    {
        id: '16',
        slug: 'jiba',
        name: 'Jiba',
        description: 'Corte con grasa y nervio que aporta textura particular.',
        category: 'beef',
        pricePerKg: 265,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['economico', 'guiso'],
        cookingSuggestion: 'Guisados o cocción larga.',
        flavorProfile: 'Fuerte'
    },
    {
        id: '17',
        slug: 'aguja',
        name: 'Aguja',
        description: 'Corte del norte, con hueso y excelente sabor para asar.',
        category: 'beef',
        pricePerKg: 299,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['norteño', 'hueso'],
        cookingSuggestion: 'Asar a las brasas.',
        flavorProfile: 'Rústico'
    },
    {
        id: '18',
        slug: 'sirloin',
        name: 'Sirloin',
        description: 'Corte magro y limpio, un clásico versátil.',
        category: 'beef',
        pricePerKg: 299,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['clasico', 'magro'],
        cookingSuggestion: 'Término medio.',
        flavorProfile: 'Equilibrado'
    },
    {
        id: '19',
        slug: 'arrachera',
        name: 'Arrachera',
        description: 'La favorita de todos. Marinada o natural, siempre suave.',
        category: 'beef',
        pricePerKg: 320,
        image: '/images/products/arrachera.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['popular', 'tacos'],
        cookingSuggestion: 'Fuego alto, conservar jugos.',
        flavorProfile: 'Intenso, condimentado'
    },
    {
        id: '20',
        slug: 'chuleta-estrella',
        name: 'Chuleta Estrella',
        description: 'Chuleta de res con hueso, económica y rendidora.',
        category: 'beef',
        pricePerKg: 240,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['economico', 'familiar'],
        cookingSuggestion: 'Asar bien cocida.',
        flavorProfile: 'Familiar'
    },
    {
        id: '21',
        slug: 'bisteck-nat',
        name: 'Bisteck Nat',
        description: 'Bistec natural sin marinados, puro sabor a res.',
        category: 'beef',
        pricePerKg: 240,
        image: '/images/products/bistec.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['natural', 'diario'],
        cookingSuggestion: 'A la plancha o asado.',
        flavorProfile: 'Natural'
    },
    {
        id: '22',
        slug: 'flecha',
        name: 'Flecha',
        description: 'Corte delgado y con hueso de la costilla.',
        category: 'beef',
        pricePerKg: 240,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['economico', 'botana'],
        cookingSuggestion: 'Dorado y crujiente.',
        flavorProfile: 'Sabroso'
    },
    {
        id: '23',
        slug: 'platano',
        name: 'Platano',
        description: 'Corte fibroso pero con excelente sabor para deshebrar.',
        category: 'beef',
        pricePerKg: 160,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['guiso', 'deshebrar'],
        cookingSuggestion: 'Cocer en olla express.',
        flavorProfile: 'Profundo'
    },
    {
        id: '24',
        slug: 'falda',
        name: 'Falda',
        description: 'Carne para deshebrar clásica, ideal para salpicón o tacos.',
        category: 'beef',
        pricePerKg: 160,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['guiso', 'tradicional'],
        cookingSuggestion: 'Cocer lentamente.',
        flavorProfile: 'Textura firme'
    },
    {
        id: '25',
        slug: 'chambarete',
        name: 'Chambarete',
        description: 'Osobuco con tuétano, perfecto para caldos y cocido.',
        category: 'beef',
        pricePerKg: 145,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['caldo', 'tuetano'],
        cookingSuggestion: 'Hervido o guisado.',
        flavorProfile: 'Gelatinoso, rico'
    },
    {
        id: '26',
        slug: 'bisteck',
        name: 'Bisteck',
        description: 'Bistec suave y versátil para cualquier preparación.',
        category: 'beef',
        pricePerKg: 240,
        image: '/images/products/bistec.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['diario', 'versatil'],
        cookingSuggestion: 'Rápido al sartén.',
        flavorProfile: 'Suave'
    },
    {
        id: '27',
        slug: 'molida-especial',
        name: 'Molida Especial',
        description: 'Carne molida con el balance perfecto de grasa (90/10).',
        category: 'beef',
        pricePerKg: 150,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['versatil', 'diario'],
        cookingSuggestion: 'Picadillo, albóndigas, hamburguesas.',
        flavorProfile: 'Jugoso'
    },
    {
        id: '28',
        slug: 'cecina',
        name: 'Cecina',
        description: 'Carne salada y secada al sol, lista para asar.',
        category: 'beef',
        pricePerKg: 799,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['salado', 'botana'],
        cookingSuggestion: 'Asar brevemente, acompañar con limón.',
        flavorProfile: 'Salado, intenso'
    },
    {
        id: '29',
        slug: 'hamburguesa',
        name: 'Hamburguesa',
        description: 'Carne preparada para hamburguesa, lista para el asador.',
        category: 'beef',
        pricePerKg: 139,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['rapido', 'niños'],
        cookingSuggestion: 'A la parrilla o plancha.',
        flavorProfile: 'Condimentado'
    },

    // ============================================
    // PORK (Cerdo)
    // ============================================
    {
        id: '30',
        slug: 'pierna-de-cerdo',
        name: 'Pierna de Cerdo',
        description: 'Carne magra de cerdo, ideal para hornear o trocear.',
        category: 'pork',
        pricePerKg: 139,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['horno', 'guiso'],
        cookingSuggestion: 'Adobada o al horno.',
        flavorProfile: 'Suave'
    },
    {
        id: '31',
        slug: 'chuleta-nat',
        name: 'Chuleta Nat',
        description: 'Chuleta de cerdo natural, fresca y jugosa.',
        category: 'pork',
        pricePerKg: 139,
        image: '/images/products/chuleta-cerdo.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['diario', 'frito'],
        cookingSuggestion: 'Frita o asada.',
        flavorProfile: 'Natural'
    },
    {
        id: '32',
        slug: 'longaniza',
        name: 'Longaniza',
        description: 'Embutido largo y lleno de sabor para tus parrilladas.',
        category: 'pork',
        pricePerKg: 140,
        image: '/images/products/chorizo.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['embutido', 'tacos'],
        cookingSuggestion: 'Asada entera o en trozos.',
        flavorProfile: 'Condimentado'
    },
    {
        id: '33',
        slug: 'tocino',
        name: 'Tocino',
        description: 'Tocino ahumado de primera calidad.',
        category: 'pork',
        pricePerKg: 140,
        image: '/images/products/tocino.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['desayuno', 'complemento'],
        cookingSuggestion: 'Frito hasta que esté crujiente.',
        flavorProfile: 'Ahumado'
    },
    {
        id: '34',
        slug: 'chuleta-ahum',
        name: 'Chuleta Ahum',
        description: 'Chuleta de cerdo ahumada, lista para calentar.',
        category: 'pork',
        pricePerKg: 150,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['rapido', 'ahumado'],
        cookingSuggestion: 'Calentar a la plancha.',
        flavorProfile: 'Ahumado'
    },
    {
        id: '35',
        slug: 'chistorra',
        name: 'Chistorra',
        description: 'Embutido fino tipo español, excelente botana.',
        category: 'pork',
        pricePerKg: 149,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['botana', 'gourmet'],
        cookingSuggestion: 'Asada en espiral.',
        flavorProfile: 'Pimentón, ajo'
    },
    {
        id: '36',
        slug: 'espinazo',
        name: 'Espinazo',
        description: 'Huesoso y con carne, la base para un buen pozole.',
        category: 'pork',
        pricePerKg: 105,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['pozole', 'caldo'],
        cookingSuggestion: 'Hervido largamente.',
        flavorProfile: 'Rico'
    },
    {
        id: '37',
        slug: 'costilla-cerdo',
        name: 'Costilla Cerdo',
        description: 'Costillita cargada de cerdo, ideal para BBQ.',
        category: 'pork',
        pricePerKg: 130,
        image: '/images/products/costilla-cerdo.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['bbq', 'parrilla'],
        cookingSuggestion: 'Al horno o asador con salsa.',
        flavorProfile: 'Jugoso'
    },
    {
        id: '38',
        slug: 'back-rib',
        name: 'Back Rib',
        description: 'Costillar de cerdo estilo americano, carne tierna.',
        category: 'pork',
        pricePerKg: 175,
        image: PLACEHOLDER,
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['premium', 'bbq'],
        cookingSuggestion: 'Low & Slow.',
        flavorProfile: 'Suave, se desprende del hueso'
    }
];

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Gets a product by its ID.
 */
export function getProductById(id: string): Product | undefined {
    return products.find((p) => p.id === id);
}

/**
 * Gets a product by its slug.
 */
export function getProductBySlug(slug: string): Product | undefined {
    return products.find((p) => p.slug === slug);
}

/**
 * Gets products by category.
 */
export function getProductsByCategory(category: CategoryId): Product[] {
    return products.filter((p) => p.category === category);
}

/**
 * Gets featured products.
 */
export function getFeaturedProducts(): Product[] {
    return products.filter((p) => p.featured);
}

/**
 * Gets products that are in stock.
 */
export function getInStockProducts(): Product[] {
    return products.filter((p) => p.inStock);
}

/**
 * Searches products by name or description.
 */
export function searchProducts(query: string): Product[] {
    const lowerQuery = query.toLowerCase();
    return products.filter(
        (p) =>
            p.name.toLowerCase().includes(lowerQuery) ||
            p.description.toLowerCase().includes(lowerQuery) ||
            p.tags.some((tag) => tag.includes(lowerQuery))
    );
}

/**
 * Gets products by tag.
 */
export function getProductsByTag(tag: string): Product[] {
    return products.filter((p) => p.tags.includes(tag));
}

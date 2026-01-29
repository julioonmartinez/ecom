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
        slug: 'arrachera-premium',
        name: 'Arrachera Premium',
        description:
            'Corte estrella de la parrilla mexicana. Jugosa, con el marmoleo perfecto para un sabor inolvidable.',
        category: 'beef',
        pricePerKg: 289,
        image: '/images/products/arrachera.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['premium', 'parrilla', 'popular'],
        cookingSuggestion: 'Término medio para mejor sabor. Dejar reposar 5 min antes de cortar.',
        flavorProfile: 'Intenso, jugoso, ligeramente dulce'
    },
    {
        id: '2',
        slug: 'rib-eye',
        name: 'Rib Eye',
        description:
            'El rey de los cortes. Abundante marmoleo que garantiza suavidad y sabor excepcional.',
        category: 'beef',
        pricePerKg: 389,
        image: '/images/products/ribeye.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['premium', 'parrilla'],
        cookingSuggestion: 'Término medio-rojo. Sellar a fuego alto.',
        flavorProfile: 'Rico, mantequilloso, profundo'
    },
    {
        id: '3',
        slug: 't-bone',
        name: 'T-Bone',
        description:
            'Dos cortes en uno: filete y New York. La experiencia completa para el conocedor.',
        category: 'beef',
        pricePerKg: 359,
        image: '/images/products/tbone.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['premium', 'parrilla'],
        cookingSuggestion: 'Término medio. Cocinar con el hueso hacia el fuego.',
        flavorProfile: 'Complejo, tierno, satisfactorio'
    },
    {
        id: '4',
        slug: 'carne-para-asar',
        name: 'Carne para Asar',
        description:
            'Corte versátil ideal para parrilladas familiares. Excelente relación calidad-precio.',
        category: 'beef',
        pricePerKg: 189,
        image: '/images/products/carne-asar.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['parrilla', 'popular', 'economico'],
        cookingSuggestion: 'Término al gusto. Marinar por mejor sabor.',
        flavorProfile: 'Clásico, versátil'
    },
    {
        id: '5',
        slug: 'bistec-de-res',
        name: 'Bistec de Res',
        description: 'Corte delgado perfecto para tacos, tortas o platillos rápidos.',
        category: 'beef',
        pricePerKg: 169,
        image: '/images/products/bistec.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['economico', 'rapido'],
        cookingSuggestion: 'Cocinar rápido a fuego alto.',
        flavorProfile: 'Suave, tierno'
    },
    {
        id: '6',
        slug: 'costilla-de-res',
        name: 'Costilla de Res',
        description:
            'Corte para los amantes del hueso. Ideal para asar lento o ahumar.',
        category: 'beef',
        pricePerKg: 149,
        image: '/images/products/costilla-res.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['parrilla', 'ahumado'],
        cookingSuggestion: 'Cocción lenta para mejor textura.',
        flavorProfile: 'Intenso, con cuerpo'
    },

    // ============================================
    // PORK (Cerdo)
    // ============================================
    {
        id: '7',
        slug: 'costilla-de-cerdo',
        name: 'Costilla de Cerdo',
        description:
            'Carnosa y jugosa. Perfecta para asar con tu salsa BBQ favorita.',
        category: 'pork',
        pricePerKg: 139,
        image: '/images/products/costilla-cerdo.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['parrilla', 'popular', 'ahumado'],
        cookingSuggestion: 'Cocción media-lenta. Glasear los últimos 10 min.',
        flavorProfile: 'Dulce, tierno, jugoso'
    },
    {
        id: '8',
        slug: 'chuleta-de-cerdo',
        name: 'Chuleta de Cerdo',
        description: 'Corte clásico con hueso. Sabor tradicional de la cocina mexicana.',
        category: 'pork',
        pricePerKg: 129,
        image: '/images/products/chuleta-cerdo.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['popular', 'economico'],
        cookingSuggestion: 'No sobrecocinar para mantener jugosidad.',
        flavorProfile: 'Clásico, familiar'
    },
    {
        id: '9',
        slug: 'chorizo-artesanal',
        name: 'Chorizo Artesanal',
        description:
            'Elaborado con receta tradicional y especias selectas. El sabor de México.',
        category: 'pork',
        pricePerKg: 159,
        image: '/images/products/chorizo.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: true,
        tags: ['popular', 'desayuno', 'parrilla'],
        cookingSuggestion: 'Desmenuzar y freír lentamente.',
        flavorProfile: 'Especiado, aromático, picante'
    },
    {
        id: '10',
        slug: 'tocino-premium',
        name: 'Tocino Premium',
        description: 'Corte grueso ahumado naturalmente. Crujiente por fuera, suave por dentro.',
        category: 'pork',
        pricePerKg: 199,
        image: '/images/products/tocino.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['desayuno', 'premium'],
        cookingSuggestion: 'Horno o sartén hasta dorar.',
        flavorProfile: 'Ahumado, salado, irresistible'
    },

    // ============================================
    // POULTRY (Aves)
    // ============================================
    {
        id: '11',
        slug: 'pechuga-de-pollo',
        name: 'Pechuga de Pollo',
        description: 'Carne magra y versátil. Ideal para cualquier preparación saludable.',
        category: 'poultry',
        pricePerKg: 99,
        image: '/images/products/pechuga.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['saludable', 'popular'],
        cookingSuggestion: 'No sobrecocinar. Dejar reposar antes de cortar.',
        flavorProfile: 'Ligero, neutro, versátil'
    },
    {
        id: '12',
        slug: 'pierna-y-muslo',
        name: 'Pierna y Muslo',
        description: 'Más jugoso que la pechuga. Perfecto para asar o guisar.',
        category: 'poultry',
        pricePerKg: 79,
        image: '/images/products/pierna-muslo.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['economico', 'popular'],
        cookingSuggestion: 'Marinar y asar para máximo sabor.',
        flavorProfile: 'Jugoso, sabroso'
    },
    {
        id: '13',
        slug: 'alitas-de-pollo',
        name: 'Alitas de Pollo',
        description: 'El favorito de las fiestas. Listas para freír o hornear con tu salsa.',
        category: 'poultry',
        pricePerKg: 89,
        image: '/images/products/alitas.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['fiesta', 'popular'],
        cookingSuggestion: 'Hornear crujientes, luego bañar en salsa.',
        flavorProfile: 'Depende del aderezo'
    },

    // ============================================
    // ADDONS (Complementos)
    // ============================================
    {
        id: '14',
        slug: 'huevo-ranchero',
        name: 'Huevo Ranchero (12 pzas)',
        description: 'Huevos de rancho, yemas naranjas intensas. El complemento perfecto.',
        category: 'addons',
        pricePerKg: 65, // precio por docena
        image: '/images/products/huevos.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['desayuno', 'complemento'],
        flavorProfile: 'Fresco, rico'
    },
    {
        id: '15',
        slug: 'salchicha-para-asar',
        name: 'Salchicha para Asar',
        description: 'Gruesas y jugosas. Imprescindibles en toda parrillada.',
        category: 'addons',
        pricePerKg: 119,
        image: '/images/products/salchichas.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['parrilla', 'popular'],
        cookingSuggestion: 'Asar a fuego medio hasta dorar.',
        flavorProfile: 'Jugoso, condimentado'
    },
    {
        id: '16',
        slug: 'queso-asadero',
        name: 'Queso Asadero',
        description: 'Derrite perfectamente en la parrilla. Para quesadillas y más.',
        category: 'addons',
        pricePerKg: 149,
        image: '/images/products/queso.webp',
        placeholder: PLACEHOLDER,
        inStock: true,
        featured: false,
        tags: ['complemento', 'parrilla'],
        flavorProfile: 'Cremoso, suave'
    },

    // ============================================
    // STANDBY: PACKS (Paquetes) - uncomment when ready
    // ============================================
    // {
    //     id: '17',
    //     slug: 'paquete-parrillada-familiar',
    //     name: 'Paquete Parrillada Familiar',
    //     description:
    //         '2kg arrachera, 1kg chorizo, 1kg salchichas. Para 8-10 personas.',
    //     category: 'packs',
    //     pricePerKg: 220,
    //     image: '/images/products/paquete-familiar.webp',
    //     placeholder: PLACEHOLDER,
    //     inStock: true,
    //     featured: true,
    //     tags: ['oferta', 'parrilla', 'popular'],
    //     cookingSuggestion: 'Incluye instrucciones de preparación.',
    //     flavorProfile: 'Variado, completo'
    // },
    // {
    //     id: '18',
    //     slug: 'paquete-desayuno',
    //     name: 'Paquete Desayuno',
    //     description:
    //         '500g tocino, 500g chorizo, 1 docena huevos. Todo para el fin de semana.',
    //     category: 'packs',
    //     pricePerKg: 180,
    //     image: '/images/products/paquete-desayuno.webp',
    //     placeholder: PLACEHOLDER,
    //     inStock: true,
    //     featured: false,
    //     tags: ['desayuno', 'oferta'],
    //     flavorProfile: 'Desayuno completo'
    // }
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

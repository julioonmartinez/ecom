/**
 * Mock Blog Posts Data
 * Static blog data for Phase 2.
 *
 * @module data/blogPosts
 */

import type { BlogPost, BlogCategory } from '$lib/domain/entities/BlogPost';

/**
 * All blog posts.
 */
export const blogPosts: BlogPost[] = [
    {
        id: '1',
        slug: 'terminos-de-coccion-carne',
        title: 'Términos de Cocción de la Carne: Guía Definitiva',
        excerpt:
            'Aprende a identificar el punto perfecto de cocción para cada tipo de corte. Desde blue hasta bien cocido.',
        content: `
# Términos de Cocción de la Carne

La cocción perfecta de la carne es un arte que todo amante de la parrilla debe dominar. Aquí te explicamos cada término de cocción para que siempre logres el resultado perfecto.

## Blue (Azul)
- **Temperatura interna:** 46-49°C
- **Descripción:** Sellado por fuera, completamente crudo por dentro
- **Ideal para:** Cortes muy premium como filete mignon

## Rare (Rojo)
- **Temperatura interna:** 52-55°C
- **Descripción:** Centro rojo brillante, tibio
- **Ideal para:** Rib eye, T-bone

## Medium Rare (Medio Rojo)
- **Temperatura interna:** 55-60°C
- **Descripción:** Centro rosa rojizo, jugoso
- **Ideal para:** La mayoría de cortes premium - el preferido de los expertos

## Medium (Término Medio)
- **Temperatura interna:** 60-65°C
- **Descripción:** Centro rosa, menos jugoso
- **Ideal para:** Arrachera, cortes con más grasa

## Medium Well (Tres Cuartos)
- **Temperatura interna:** 65-69°C
- **Descripción:** Ligeramente rosa en el centro
- **Ideal para:** Quienes prefieren menos jugo

## Well Done (Bien Cocido)
- **Temperatura interna:** 71°C+
- **Descripción:** Sin rosa, completamente cocido
- **Ideal para:** Hamburguesas por seguridad alimentaria

## Consejo Pro
Siempre deja reposar la carne 5 minutos después de cocinarla. Esto permite que los jugos se redistribuyan y obtengas un corte más jugoso.
    `,
        category: 'guide',
        image: '/images/placeholders/product-placeholder.svg',
        author: 'Chef Carlos',
        publishedAt: '2026-01-15',
        readingTime: 5,
        tags: ['coccion', 'terminos', 'guia', 'parrilla']
    },
    {
        id: '2',
        slug: 'arrachera-perfecta',
        title: 'Cómo Preparar la Arrachera Perfecta',
        excerpt:
            'Los secretos para lograr una arrachera jugosa, con el marinado perfecto y el punto exacto de cocción.',
        content: `
# La Arrachera Perfecta

La arrachera es el corte estrella de la parrilla mexicana. Sigue estos pasos para lograr resultados de restaurante en casa.

## Ingredientes para el Marinado
- 1 kg de arrachera La Nutria
- 4 dientes de ajo picados
- Jugo de 3 limones
- 1/4 taza de aceite de oliva
- 1 cucharada de comino
- Sal y pimienta al gusto
- Chile serrano al gusto (opcional)

## Preparación

### 1. Marinado (mínimo 2 horas)
Mezcla todos los ingredientes y sumerge la arrachera. Idealmente marina de 4 a 8 horas en refrigeración.

### 2. Temperatura Ambiente
Saca la carne del refrigerador 30 minutos antes de cocinar.

### 3. El Fuego
Calienta tu parrilla a fuego alto. Queremos un sellado rápido.

### 4. Cocción
- 3-4 minutos por lado para término medio
- No muevas la carne constantemente, déjala sellar

### 5. Reposo
Deja reposar 5 minutos antes de cortar. ¡Esto es crucial!

### 6. El Corte
Siempre corta en contra de las fibras para máxima suavidad.

## Consejo Final
Sirve inmediatamente con tortillas de maíz calientes, guacamole y salsa.
    `,
        category: 'recipe',
        image: '/images/placeholders/product-placeholder.svg',
        author: 'Chef Carlos',
        publishedAt: '2026-01-10',
        readingTime: 8,
        tags: ['arrachera', 'receta', 'marinado', 'parrilla']
    },
    {
        id: '3',
        slug: 'elegir-corte-perfecto',
        title: '¿Cómo Elegir el Corte Perfecto para tu Ocasión?',
        excerpt:
            'No todos los cortes son iguales. Aprende cuál es el mejor para cada tipo de evento y presupuesto.',
        content: `
# Elige el Corte Perfecto

Cada ocasión merece el corte adecuado. Aquí te guiamos para tomar la mejor decisión.

## Para Parrilladas Familiares (8-15 personas)

### Cortes Recomendados:
- **Arrachera:** Versátil, para todas las edades
- **Costilla de Cerdo:** Fácil de cocinar, siempre queda bien
- **Salchichas:** Para los niños

### Cantidad Sugerida:
300-400g por adulto, 150g por niño

## Para Cenas Románticas (2 personas)

### Cortes Recomendados:
- **Rib Eye:** El rey indiscutible
- **T-Bone:** Dos texturas en un corte

### Cantidad Sugerida:
400-500g total

## Para Eventos Especiales (15+ personas)

### Cortes Recomendados:
- **Paquete Parrillada Familiar:** Variedad garantizada
- **Mezcla 50% res, 30% cerdo, 20% complementos**

## Por Presupuesto

### Económico:
Bistec, Carne para asar, Costilla de cerdo

### Intermedio:
Arrachera, Chuleta de cerdo, Chorizo artesanal

### Premium:
Rib Eye, T-Bone, Tocino premium

## Tip Final
¡Usa nuestra calculadora para no quedarte corto ni desperdiciar!
    `,
        category: 'tip',
        image: '/images/placeholders/product-placeholder.svg',
        author: 'Equipo La Nutria',
        publishedAt: '2026-01-05',
        readingTime: 4,
        tags: ['cortes', 'guia', 'compra', 'presupuesto']
    },
    {
        id: '4',
        slug: 'ahumado-casero-basico',
        title: 'Introducción al Ahumado Casero',
        excerpt:
            'Descubre los fundamentos del ahumado. Tipos de madera, temperaturas y tiempos para principiantes.',
        content: `
# Ahumado Casero para Principiantes

El ahumado transforma cortes ordinarios en extraordinarios. Aquí te enseñamos lo básico.

## ¿Qué es el Ahumado?

Cocción lenta con humo de madera que imparte sabor único y textura suave.

## Tipos de Madera

### Mezquite
- Sabor: Intenso, terroso
- Ideal para: Res, especialmente costilla

### Nogal (Hickory)
- Sabor: Fuerte, dulce
- Ideal para: Cerdo, costillas

### Manzano
- Sabor: Dulce, suave
- Ideal para: Pollo, cerdo

### Encino
- Sabor: Medium, versátil
- Ideal para: Todo tipo de carnes

## Temperaturas Básicas

- **Ahumado en frío:** 20-30°C (para curar)
- **Ahumado en caliente:** 107-135°C (lo más común)
- **Ahumado alto:** 135-175°C (más rápido)

## Tiempos Aproximados

- Costilla de cerdo: 5-6 horas
- Brisket: 10-14 horas
- Pollo entero: 3-4 horas

## El Secreto: La Paciencia

El ahumado no se puede apresurar. Mantén temperatura constante y confía en el proceso.
    `,
        category: 'guide',
        image: '/images/placeholders/product-placeholder.svg',
        author: 'Chef Carlos',
        publishedAt: '2025-12-20',
        readingTime: 6,
        tags: ['ahumado', 'guia', 'madera', 'tecnica']
    }
];

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Gets a blog post by slug.
 */
export function getPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find((p) => p.slug === slug);
}

/**
 * Gets posts by category.
 */
export function getPostsByCategory(category: BlogCategory): BlogPost[] {
    return blogPosts.filter((p) => p.category === category);
}

/**
 * Gets recent posts.
 */
export function getRecentPosts(limit: number = 3): BlogPost[] {
    return [...blogPosts]
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
        .slice(0, limit);
}

/**
 * Gets posts by tag.
 */
export function getPostsByTag(tag: string): BlogPost[] {
    return blogPosts.filter((p) => p.tags.includes(tag));
}

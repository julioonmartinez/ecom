/**
 * BlogPost Entity
 * Represents a blog post with recipes, tips, or guides.
 *
 * @module domain/entities/BlogPost
 */

/**
 * Blog post category.
 */
export type BlogCategory = 'recipe' | 'tip' | 'guide';

/**
 * Blog post entity.
 */
export interface BlogPost {
    readonly id: string;
    readonly slug: string;
    readonly title: string;
    readonly excerpt: string;
    readonly content: string;
    readonly category: BlogCategory;
    readonly image: string;
    readonly author: string;
    readonly publishedAt: string;
    readonly readingTime: number; // minutes
    readonly tags: ReadonlyArray<string>;
}

/**
 * Gets category label in Spanish.
 */
export function getCategoryLabel(category: BlogCategory): string {
    const labels: Record<BlogCategory, string> = {
        recipe: 'Receta',
        tip: 'Consejo',
        guide: 'Guía'
    };
    return labels[category];
}

/**
 * Gets category icon.
 */
export function getCategoryIcon(category: BlogCategory): string {
    const icons: Record<BlogCategory, string> = {
        recipe: '🍖',
        tip: '💡',
        guide: '📖'
    };
    return icons[category];
}

/**
 * Formats date for display.
 */
export function formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

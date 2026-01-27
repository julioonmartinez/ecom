/**
 * Cart Store
 * Svelte 5 runes-based cart state management with localStorage persistence.
 *
 * @module presentation/stores/cartStore
 */

import { browser } from '$app/environment';
import type { CartItem } from '$lib/domain/entities/CartItem';
import type { Product } from '$lib/domain/entities/Product';

// Storage key
const STORAGE_KEY = 'lanutria_cart';

/**
 * Default quantity in grams for new items.
 */
const DEFAULT_QUANTITY = 500;

/**
 * Cart state class using Svelte 5 runes.
 */
class CartStore {
    // Reactive state
    items = $state<CartItem[]>([]);

    // Event flag for add animation - tracks last added item
    lastAddedItem = $state<{ name: string; image: string; timestamp: number } | null>(null);

    constructor() {
        // Load from localStorage on initialization
        if (browser) {
            this.load();
        }
    }

    /**
     * Derived: Total number of items in cart.
     */
    get totalItems(): number {
        return this.items.length;
    }

    /**
     * Derived: Total weight in grams.
     */
    get totalWeight(): number {
        return this.items.reduce((sum, item) => sum + item.quantity, 0);
    }

    /**
     * Derived: Total price in MXN.
     */
    get totalPrice(): number {
        return this.items.reduce((sum, item) => {
            if (item.isWeightBased) {
                return sum + (item.pricePerKg * item.quantity) / 1000;
            }
            return sum + item.pricePerKg * item.quantity;
        }, 0);
    }

    /**
     * Derived: Check if cart is empty.
     */
    get isEmpty(): boolean {
        return this.items.length === 0;
    }

    /**
     * Add a product to the cart.
     */
    addItem(product: Product, quantity: number = DEFAULT_QUANTITY): void {
        const existingIndex = this.items.findIndex(
            (item) => item.productId === product.id
        );

        if (existingIndex !== -1) {
            // Update existing item quantity
            this.items[existingIndex] = {
                ...this.items[existingIndex],
                quantity: this.items[existingIndex].quantity + quantity
            };
        } else {
            // Add new item
            const newItem: CartItem = {
                productId: product.id,
                productSlug: product.slug,
                name: product.name,
                pricePerKg: product.pricePerKg,
                image: product.image,
                quantity,
                isWeightBased: true
            };
            this.items = [...this.items, newItem];
        }

        this.save();

        // Trigger add event for animations
        this.lastAddedItem = {
            name: product.name,
            image: product.image,
            timestamp: Date.now()
        };
    }

    /**
     * Remove an item from the cart.
     */
    removeItem(productId: string): void {
        this.items = this.items.filter((item) => item.productId !== productId);
        this.save();
    }

    /**
     * Update item quantity.
     */
    updateQuantity(productId: string, quantity: number): void {
        if (quantity <= 0) {
            this.removeItem(productId);
            return;
        }

        const index = this.items.findIndex((item) => item.productId === productId);
        if (index !== -1) {
            this.items[index] = { ...this.items[index], quantity };
            this.save();
        }
    }

    /**
     * Clear all items from cart.
     */
    clear(): void {
        this.items = [];
        this.save();
    }

    /**
     * Get item by product ID.
     */
    getItem(productId: string): CartItem | undefined {
        return this.items.find((item) => item.productId === productId);
    }

    /**
     * Check if product is in cart.
     */
    hasItem(productId: string): boolean {
        return this.items.some((item) => item.productId === productId);
    }

    /**
     * Save cart to localStorage.
     */
    private save(): void {
        if (browser) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
        }
    }

    /**
     * Load cart from localStorage.
     */
    private load(): void {
        if (browser) {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                try {
                    this.items = JSON.parse(stored);
                } catch {
                    this.items = [];
                }
            }
        }
    }

    /**
     * Generate WhatsApp order message.
     */
    generateWhatsAppMessage(): string {
        if (this.isEmpty) return '';

        let message = '¡Hola! Me gustaría hacer el siguiente pedido:\n\n';

        for (const item of this.items) {
            const weight = item.quantity >= 1000
                ? `${(item.quantity / 1000).toFixed(1)}kg`
                : `${item.quantity}g`;
            const price = Math.round((item.pricePerKg * item.quantity) / 1000);
            message += `• ${item.name}: ${weight} ($${price})\n`;
        }

        message += `\n💰 Total: $${Math.round(this.totalPrice).toLocaleString()} MXN`;

        return encodeURIComponent(message);
    }
}

// Export singleton instance
export const cart = new CartStore();

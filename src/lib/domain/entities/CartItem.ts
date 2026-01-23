/**
 * CartItem Entity
 * Represents an item in the shopping cart.
 *
 * @module domain/entities/CartItem
 */

/**
 * Cart item entity with product reference and quantity.
 */
export interface CartItem {
    readonly productId: string;
    readonly productSlug: string;
    readonly name: string;
    readonly pricePerKg: number;
    readonly image: string;
    readonly quantity: number; // in grams or units depending on product
    readonly isWeightBased: boolean;
}

/**
 * Creates a new CartItem.
 *
 * @param data - Cart item data
 * @returns Frozen CartItem object
 */
export function createCartItem(data: CartItem): CartItem {
    if (data.quantity <= 0) {
        throw new Error('Cart item quantity must be positive');
    }
    return Object.freeze(data);
}

/**
 * Calculates the total price for a cart item.
 *
 * @param item - The cart item
 * @returns Total price in MXN
 */
export function calculateItemTotal(item: CartItem): number {
    if (item.isWeightBased) {
        // Weight-based: quantity is in grams
        return (item.pricePerKg * item.quantity) / 1000;
    }
    // Unit-based: quantity is number of units
    return item.pricePerKg * item.quantity;
}

/**
 * Updates the quantity of a cart item.
 *
 * @param item - The cart item to update
 * @param newQuantity - New quantity value
 * @returns New CartItem with updated quantity
 */
export function updateQuantity(item: CartItem, newQuantity: number): CartItem {
    if (newQuantity <= 0) {
        throw new Error('Quantity must be positive');
    }
    return createCartItem({ ...item, quantity: newQuantity });
}

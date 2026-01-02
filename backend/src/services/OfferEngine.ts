import mongoose from 'mongoose';
import { IOffer, OfferType } from '../models/Offer';
import { IProduct } from '../models/Product';

interface CartItemInput {
    productId: string;
    quantity: number;
    price: number; // Unit price from frontend/database
    name: string;
}

export interface AppliedOffer {
    offerCode: string;
    description: string;
    discountAmount: number;
}

export interface CalculatedItem {
    productId: string;
    name: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number; // Before discount
    finalPrice: number; // After discount
    appliedOffer?: AppliedOffer;
}

export interface BillSummary {
    subtotal: number;
    totalDiscount: number;
    tax: number;
    finalTotal: number;
    items: CalculatedItem[];
}

export class OfferEngine {

    static calculateOffer(item: CartItemInput, offer: IOffer): number {
        // Returns DISCOUNT AMOUNT
        const { type, config } = offer;
        const { quantity, price } = item;

        if (type === 'PERCENTAGE' && config.percentage) {
            return (price * quantity) * (config.percentage / 100);
        }

        if (type === 'BUY_X_GET_Y' && config.buyX && config.getY) {
            // Logic: For every (X + Y) items, Y are free.
            // E.g. Buy 2 Get 1 Free. Bundle size = 3.
            // If qty = 3, pay for 2, 1 free.
            // If qty = 4, pay for 3, 1 free.

            const bundleSize = config.buyX + config.getY;
            const freeItemsPerBundle = config.getY;
            const bundles = Math.floor(quantity / bundleSize);
            const remainder = quantity % bundleSize;

            // Free items are only from the full bundles? 
            // Usually "Buy 2 Get 1" means if you have 3, 1 is free.
            // If you have 2, 0 are free.

            const totalFreeItems = bundles * freeItemsPerBundle;

            // We assume the free items are the same price as the item itself
            return totalFreeItems * price;
        }

        if (type === 'QUANTITY_DISCOUNT' && config.minQuantity && config.discountAmount) {
            if (quantity >= config.minQuantity) {
                // Flat discount per item or total? Let's assume per item for "Bulk Price" feel, or flat total?
                // "Quantity Wise Discount" usually means "Buy 5+ get $1 off each"
                return config.discountAmount * quantity;
            }
        }

        return 0;
    }

    static async processCart(items: CartItemInput[], activeOffers: IOffer[]): Promise<BillSummary> {
        const calculatedItems: CalculatedItem[] = [];
        let subtotal = 0;
        let totalDiscount = 0;

        for (const item of items) {
            const originalLineTotal = item.quantity * item.price;
            subtotal += originalLineTotal;

            // Find offers applicable to this item
            const itemOffers = activeOffers.filter(offer =>
                offer.applicableItems.some(id => id.toString() === item.productId)
            );

            // Sort by priority (descending)
            itemOffers.sort((a, b) => b.priority - a.priority);

            // Pick the best offer (Highest Priority)
            // Requirement 5: "Apply only one offer per item. Use a clear rule (priority)."
            const bestOffer = itemOffers.length > 0 ? itemOffers[0] : null;

            let discount = 0;
            let appliedOfferInfo: AppliedOffer | undefined;

            if (bestOffer) {
                discount = this.calculateOffer(item, bestOffer);
                if (discount > 0) {
                    appliedOfferInfo = {
                        offerCode: bestOffer.code,
                        description: bestOffer.description,
                        discountAmount: discount
                    };
                }
            }

            totalDiscount += discount;
            calculatedItems.push({
                productId: item.productId,
                name: item.name,
                quantity: item.quantity,
                unitPrice: item.price,
                totalPrice: originalLineTotal,
                finalPrice: originalLineTotal - discount,
                appliedOffer: appliedOfferInfo
            });
        }

        const tax = (subtotal - totalDiscount) * 0.10; // 10% Tax
        const finalTotal = (subtotal - totalDiscount) + tax;

        return {
            subtotal,
            totalDiscount,
            tax,
            finalTotal,
            items: calculatedItems
        };
    }
}

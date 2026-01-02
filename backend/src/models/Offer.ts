import mongoose, { Schema, Document } from 'mongoose';

export type OfferType = 'PERCENTAGE' | 'BUY_X_GET_Y' | 'QUANTITY_DISCOUNT';

export interface IOffer extends Document {
    code: string;
    type: OfferType;
    priority: number;
    applicableItems: mongoose.Types.ObjectId[]; // List of Product IDs this offer applies to
    description: string;
    config: {
        percentage?: number; // For PERCENTAGE (e.g., 10 for 10%)
        buyX?: number;      // For BUY_X_GET_Y
        getY?: number;      // For BUY_X_GET_Y
        minQuantity?: number; // For QUANTITY_DISCOUNT
        discountAmount?: number; // For QUANTITY_DISCOUNT
    };
}

const OfferSchema: Schema = new Schema({
    code: { type: String, required: true, unique: true },
    type: { type: String, enum: ['PERCENTAGE', 'BUY_X_GET_Y', 'QUANTITY_DISCOUNT'], required: true },
    priority: { type: Number, required: true, default: 0 },
    applicableItems: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
    description: { type: String, required: true },
    config: {
        percentage: Number,
        buyX: Number,
        getY: Number,
        minQuantity: Number,
        discountAmount: Number
    }
});

export default mongoose.model<IOffer>('Offer', OfferSchema);

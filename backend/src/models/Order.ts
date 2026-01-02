import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
    tableNo: string;
    customerName: string;
    items: {
        productId: string;
        name: string;
        price: number;
        quantity: number;
    }[];
    subtotal: number;
    tax: number;
    totalAmount: number;
    createdAt: Date;
}

const OrderSchema: Schema = new Schema({
    tableNo: { type: String, required: true },
    customerName: { type: String, required: true },
    items: [{
        productId: { type: String, required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true }
    }],
    subtotal: { type: Number, required: true },
    tax: { type: Number, required: true },
    totalAmount: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IOrder>('Order', OrderSchema);

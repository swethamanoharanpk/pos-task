import express, { Request, Response } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import Product from './models/Product';
import Offer from './models/Offer';
import Order from './models/Order';
import { OfferEngine } from './services/OfferEngine';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/pos_db';

app.use(cors());
app.use(express.json());

// Routes
app.get('/api/products', async (req: Request, res: Response) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error });
    }
});

app.post('/api/calculate-bill', async (req: Request, res: Response) => {
    try {
        const { items } = req.body;
        // items: [{ productId, quantity }] 

        if (!items || !Array.isArray(items)) {
            res.status(400).json({ message: 'Invalid items format' });
            return;
        }

        // Fetch full product details including price
        const productIds = items.map((i: any) => i.productId);
        const products = await Product.find({ _id: { $in: productIds } });

        // Merge quantity with product details
        const cartItems = items.map((item: any) => {
            const product = products.find(p => p._id.toString() === item.productId);
            if (!product) return null;
            return {
                productId: product._id.toString(),
                name: product.name,
                price: product.price,
                quantity: item.quantity
            };
        }).filter((i: any) => i !== null) as unknown as any[]; // Simplify casting for speed

        // Fetch all active offers
        const activeOffers = await Offer.find({});

        // Calculate
        const billSummary = await OfferEngine.processCart(cartItems, activeOffers);

        res.json(billSummary);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error calculating bill', error });
    }
});

app.post('/api/orders', async (req: Request, res: Response) => {
    try {
        console.log('Received order payload:', JSON.stringify(req.body, null, 2));
        const { tableNo, customerName, items, subtotal, tax, totalAmount } = req.body;

        if (!items || items.length === 0) {
            res.status(400).json({ message: 'Cart is empty' });
            return;
        }

        // Basic validation could be expanded (e.g., re-verifying prices)

        const newOrder = new Order({
            tableNo,
            customerName,
            items: items.map((i: any) => ({
                productId: i.id, // Ensure frontend sends 'id' or we map it correctly
                name: i.name,
                price: i.price,
                quantity: i.quantity
            })),
            subtotal,
            tax,
            totalAmount
        });

        const savedOrder = await newOrder.save();
        res.status(201).json(savedOrder);
    } catch (error) {
        console.error('Error placing order:', error);
        res.status(500).json({ message: 'Error placing order', error });
    }
});

// Connect DB and Start
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
    })
    .catch(err => console.error('MongoDB connection error:', err));

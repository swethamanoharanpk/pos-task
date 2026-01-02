"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const Product_1 = __importDefault(require("./models/Product"));
const Offer_1 = __importDefault(require("./models/Offer"));
const OfferEngine_1 = require("./services/OfferEngine");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/pos_db';
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Routes
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product_1.default.find();
        res.json(products);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching products', error });
    }
});
app.post('/api/calculate-bill', async (req, res) => {
    try {
        const { items } = req.body;
        // items: [{ productId, quantity }] 
        if (!items || !Array.isArray(items)) {
            res.status(400).json({ message: 'Invalid items format' });
            return;
        }
        // Fetch full product details including price
        const productIds = items.map((i) => i.productId);
        const products = await Product_1.default.find({ _id: { $in: productIds } });
        // Merge quantity with product details
        const cartItems = items.map((item) => {
            const product = products.find(p => p._id.toString() === item.productId);
            if (!product)
                return null;
            return {
                productId: product._id.toString(),
                name: product.name,
                price: product.price,
                quantity: item.quantity
            };
        }).filter((i) => i !== null); // Simplify casting for speed
        // Fetch all active offers
        const activeOffers = await Offer_1.default.find({});
        // Calculate
        const billSummary = await OfferEngine_1.OfferEngine.processCart(cartItems, activeOffers);
        res.json(billSummary);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error calculating bill', error });
    }
});
// Connect DB and Start
mongoose_1.default.connect(MONGO_URI)
    .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
})
    .catch(err => console.error('MongoDB connection error:', err));

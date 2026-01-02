"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Product_1 = __importDefault(require("./models/Product"));
const Offer_1 = __importDefault(require("./models/Offer"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/pos_db';
const seedData = async () => {
    try {
        await mongoose_1.default.connect(MONGO_URI);
        console.log('Connected to MongoDB for seeding');
        // Clear existing
        await Product_1.default.deleteMany({});
        await Offer_1.default.deleteMany({});
        // Create Products
        const products = await Product_1.default.create([
            { name: "Margherita Pizza", price: 9.00, category: "Food", image: "https://placehold.co/300x200/ff6b6b/ffffff?text=Pizza" },
            { name: "Cheeseburger", price: 6.50, category: "Food", image: "https://placehold.co/300x200/ffa502/ffffff?text=Burger" },
            { name: "Caesar Salad", price: 6.00, category: "Food", image: "https://placehold.co/300x200/7bed9f/ffffff?text=Salad" },
            { name: "Pasta", price: 12.00, category: "Food", image: "https://placehold.co/300x200/70a1ff/ffffff?text=Pasta" },
            { name: "Soda", price: 2.00, category: "Drink", image: "https://placehold.co/300x200/5352ed/ffffff?text=Soda" }
        ]);
        console.log(`Created ${products.length} products`);
        // Create Offers
        // 1. Buy 2 Get 1 Free on Pizza
        const pizza = products.find(p => p.name === "Margherita Pizza");
        if (pizza) {
            await Offer_1.default.create({
                code: "PIZZA_DEAL",
                type: "BUY_X_GET_Y",
                priority: 1,
                applicableItems: [pizza._id],
                description: "Buy 2 Get 1 Free on Margherita Pizza",
                config: { buyX: 2, getY: 1 }
            });
        }
        // 2. 10% Off on Burger (Priority 1)
        const burger = products.find(p => p.name === "Cheeseburger");
        if (burger) {
            // Conflicting Offer scenario: 
            // Let's create two offers for Burger to test Priority.
            // Offer A: 10% Off (Priority 1)
            await Offer_1.default.create({
                code: "BURGER_10",
                type: "PERCENTAGE",
                priority: 1,
                applicableItems: [burger._id],
                description: "10% Off Cheeseburgers",
                config: { percentage: 10 }
            });
            // Offer B: Buy 1 Get 1 Free (Priority 2) - This should WIN
            await Offer_1.default.create({
                code: "BURGER_BOGO",
                type: "BUY_X_GET_Y",
                priority: 2,
                applicableItems: [burger._id],
                description: "Buy 1 Get 1 Free on Cheeseburgers (Best Deal!)",
                config: { buyX: 1, getY: 1 }
            });
        }
        console.log('Seeding completed');
        process.exit(0);
    }
    catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};
seedData();

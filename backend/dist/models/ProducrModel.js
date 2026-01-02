"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const OfferSchema = new mongoose_1.Schema({
    name: String,
    type: {
        type: String,
        enum: ["BUY_X_GET_Y", "PERCENTAGE", "QUANTITY"]
    },
    priority: Number,
    isActive: Boolean,
    validFrom: Date,
    validTo: Date,
    config: mongoose_1.Schema.Types.Mixed
});
const ProductSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    offers: [OfferSchema]
});
exports.default = (0, mongoose_1.model)("Product", ProductSchema);

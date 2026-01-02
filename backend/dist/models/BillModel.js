"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const BillSchema = new mongoose_1.Schema({
    items: [
        {
            productId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Product" },
            quantity: Number,
            appliedOffer: String,
            discountAmount: Number,
            finalPrice: Number
        }
    ],
    totalAmount: Number,
    totalDiscount: Number,
    payableAmount: Number
});
exports.default = (0, mongoose_1.model)("Bill", BillSchema);

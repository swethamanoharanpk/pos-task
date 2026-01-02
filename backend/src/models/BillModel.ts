import { Schema, model } from "mongoose";

const BillSchema = new Schema({
  items: [
    {
      productId: { type: Schema.Types.ObjectId, ref: "Product" },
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

export default model("Bill", BillSchema);

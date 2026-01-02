import { Schema, model } from "mongoose";

const OfferSchema = new Schema({
  name: String,
  type: {
    type: String,
    enum: ["BUY_X_GET_Y", "PERCENTAGE", "QUANTITY"]
  },
  priority: Number,
  isActive: Boolean,
  validFrom: Date,
  validTo: Date,
  config: Schema.Types.Mixed
});

const ProductSchema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  offers: [OfferSchema]
});

export default model("Product", ProductSchema);

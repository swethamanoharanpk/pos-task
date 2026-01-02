import {
  Product,
  BuyXGetYConfig,
  QuantityConfig,
  PercentageConfig
} from "../types/OfferTypes.js";

export const applyOffer = (
  product: Product,
  quantity: number
) => {
  const now = new Date();

  const validOffers = product.offers
    .filter(o => o.isActive && (!o.validFrom || now >= o.validFrom))
    .sort((a, b) => a.priority - b.priority);

  let discount = 0;
  let appliedOffer: string | null = null;

  for (const offer of validOffers) {
    if (offer.type === "BUY_X_GET_Y") {
      const { buy, get } = offer.config as BuyXGetYConfig;
      if (quantity >= buy) {
        discount = Math.floor(quantity / buy) * get * product.price;
        appliedOffer = offer.name;
        break;
      }
    }

    if (offer.type === "QUANTITY") {
      const { minQty, discountPercent } = offer.config as QuantityConfig;
      if (quantity >= minQty) {
        discount =
          (product.price * quantity * discountPercent) / 100;
        appliedOffer = offer.name;
        break;
      }
    }

    if (offer.type === "PERCENTAGE") {
      const { discountPercent } = offer.config as PercentageConfig;
      discount =
        (product.price * quantity * discountPercent) / 100;
      appliedOffer = offer.name;
      break;
    }
  }

  return {
    appliedOffer,
    discountAmount: discount,
    finalPrice: product.price * quantity - discount
  };
};

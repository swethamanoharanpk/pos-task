export type OfferType = "BUY_X_GET_Y" | "QUANTITY" | "PERCENTAGE";

export interface BuyXGetYConfig {
  buy: number;
  get: number;
}

export interface QuantityConfig {
  minQty: number;
  discountPercent: number;
}

export interface PercentageConfig {
  discountPercent: number;
}

export interface Offer {
  name: string;
  type: OfferType;
  isActive: boolean;
  priority: number;
  validFrom?: Date;
  config: BuyXGetYConfig | QuantityConfig | PercentageConfig;
}

export interface Product {
  price: number;
  offers: Offer[];
}

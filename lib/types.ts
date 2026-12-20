export type Category = "Apparel" | "Accessories" | "Footwear";

export type Silhouette =
  | "hoodie"
  | "tee"
  | "pants"
  | "crew"
  | "shorts"
  | "cap"
  | "beanie"
  | "tote"
  | "belt"
  | "jacket"
  | "tank"
  | "coat"
  | "skirt"
  | "scarf"
  | "backpack"
  | "wallet"
  | "visor"
  | "boot"
  | "slide"
  | "shoe";

export type ProductVisual = {
  from: string;
  to: string;
  ink: string;
  mark: string;
  silhouette: Silhouette;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  compareAtPrice?: number;
  description: string;
  details: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  badge?: string;
  visual: ProductVisual;
};

export type CartItem = {
  key: string;
  slug: string;
  name: string;
  price: number;
  size: string;
  color: string;
  qty: number;
  visual: ProductVisual;
};

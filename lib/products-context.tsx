"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Product } from "./data/products";

const Ctx = createContext<Product[]>([]);

/** Товари, отримані на сервері, для клієнтських частин: кошик, пошук, каталог */
export function ProductsProvider({ products, children }: { products: Product[]; children: ReactNode }) {
  return <Ctx.Provider value={products}>{children}</Ctx.Provider>;
}

export const useProducts = () => useContext(Ctx);

import type { Metadata } from "next";
import { ProductsGrid } from "@/components/sections/products/products-grid";

export const metadata: Metadata = {
  title: "Products",
};

export default function ProductsPage() {
  return <ProductsGrid />;
}

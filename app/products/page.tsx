import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "商品一覧 | ShopNext",
  description: "ShopNextの全商品を一覧でご覧いただけます。",
};

export default function ProductsPage() {
  return <ProductsClient />;
}

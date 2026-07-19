import Link from "next/link";
import { getProductsByCategory } from "@/lib/products";
import ShopClient from "./ShopClient";

export default function ShopPage({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  // We read searchParams but use all products — client filters by cat
  void searchParams;
  const products = getProductsByCategory("all");
  return <ShopClient initialProducts={products} initialCat="all" />;
}

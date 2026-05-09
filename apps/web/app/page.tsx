import { Storefront } from "../components/storefront";
import { apiFetch, Product } from "../lib/api";

export default async function HomePage() {
  const products = await apiFetch<Product[]>("/products");
  return <Storefront initialProducts={products} />;
}

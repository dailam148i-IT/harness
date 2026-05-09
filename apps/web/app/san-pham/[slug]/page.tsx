import Link from "next/link";
import { ProductDetail } from "../../../components/product-detail";
import { apiFetch, Product } from "../../../lib/api";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await apiFetch<Product>(`/products/${slug}`);
  return (
    <main className="siteShell">
      <Link className="backLink" href="/">
        Quay lại cửa hàng
      </Link>
      <ProductDetail product={product} />
    </main>
  );
}

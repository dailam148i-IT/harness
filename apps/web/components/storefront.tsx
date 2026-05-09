"use client";

import {
  Bell,
  ChevronRight,
  CreditCard,
  Download,
  Flame,
  Gauge,
  KeyRound,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  UserRound,
  WalletCards,
  Zap
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { discountPercent, formatMoney, Product } from "../lib/api";

export function Storefront({ initialProducts }: { initialProducts: Product[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const categories = ["Tất cả", ...Array.from(new Set(initialProducts.flatMap((product) => product.categories)))];
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return initialProducts.filter((product) => {
      const matchesCategory = category === "Tất cả" || product.categories.includes(category);
      const haystack = `${product.title} ${product.summary} ${product.tags.join(" ")}`.toLowerCase();
      return matchesCategory && (!term || haystack.includes(term));
    });
  }, [category, initialProducts, query]);

  const hot = filtered.filter((product) => product.categories.includes("AI Hot Trend"));
  const deals = filtered.filter((product) => Boolean(product.compareAtPriceCents));

  return (
    <main className="mall">
      <Header />
      <section className="heroDock">
        <div className="heroContent">
          <h1>Kho sản phẩm số gọn, nhanh, có kiểm duyệt.</h1>
          <p>
            Source code, plugin, key phần mềm và tiện ích số được bán qua checkout
            sandbox, backend NestJS, dữ liệu PostgreSQL và audit rõ ràng.
          </p>
          <div className="heroSearch">
            <Search size={20} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tìm source, key, plugin, AI tool..."
            />
          </div>
        </div>
        <div className="heroCard">
          <span>Ví demo</span>
          <strong>2.450.000đ</strong>
          <small>Không xử lý tiền thật trong MVP</small>
          <div className="heroCardActions">
            <Link href="/tai-khoan">Đơn hàng</Link>
            <Link href="/admin">Admin</Link>
          </div>
        </div>
      </section>

      <section className="categoryDock" aria-label="Danh mục">
        {categories.map((item) => (
          <button
            className={category === item ? "category active" : "category"}
            key={item}
            onClick={() => setCategory(item)}
            type="button"
          >
            {iconForCategory(item)}
            {item}
          </button>
        ))}
      </section>

      <ProductRail title="AI Hot Trend" icon={<Flame />} products={hot.length ? hot : filtered.slice(0, 3)} />
      <ProductRail title="Ưu đãi độc quyền" icon={<Zap />} products={deals.length ? deals : filtered} />
      <ProductRail title="Sản phẩm bán chạy" icon={<Star />} products={filtered} />
    </main>
  );
}

function Header() {
  return (
    <header className="mallHeader">
      <Link className="brand" href="/">
        <span>LC</span>
        <strong>LaunchCart</strong>
      </Link>
      <nav>
        <Link href="/">GiftCard</Link>
        <Link href="/">Tiện ích</Link>
        <Link href="/">Game</Link>
        <Link href="/admin">Quản trị</Link>
      </nav>
      <div className="headerActions">
        <Link className="wallet" href="/tai-khoan">
          <WalletCards size={18} />
          Tài khoản
        </Link>
        <Link className="loginButton" href="/tai-khoan">
          <UserRound size={18} />
          Đăng nhập
        </Link>
      </div>
    </header>
  );
}

function ProductRail({ title, icon, products }: { title: string; icon: React.ReactNode; products: Product[] }) {
  return (
    <section className="rail">
      <div className="railHeader">
        <h2>
          {icon}
          {title}
        </h2>
        <Link href="/">
          Xem thêm <ChevronRight size={18} />
        </Link>
      </div>
      <div className="productRail">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const discount = discountPercent(product);
  return (
    <article className="commerceCard">
      <Link href={`/san-pham/${product.slug}`} aria-label={`Xem ${product.title}`}>
        <Image src={product.image} alt="" width={480} height={320} priority={false} />
      </Link>
      {discount > 0 && <span className="saleFlag">-{discount}%</span>}
      <div className="commerceBody">
        <div className="trustLine">
          <span>
            <ShieldCheck size={14} />
            Đã duyệt
          </span>
          <span>{product.soldCount} lượt bán</span>
        </div>
        <h3>{product.title}</h3>
        <p>{product.summary}</p>
        <div className="priceRow">
          <strong>{formatMoney(product.priceCents, product.currency)}</strong>
          {product.compareAtPriceCents && (
            <del>{formatMoney(product.compareAtPriceCents, product.currency)}</del>
          )}
        </div>
        <Link className="buyLink" href={`/san-pham/${product.slug}`}>
          Chi tiết <ShoppingBag size={16} />
        </Link>
      </div>
    </article>
  );
}

function iconForCategory(category: string) {
  if (category.includes("Key")) return <KeyRound size={18} />;
  if (category.includes("AI")) return <Sparkles size={18} />;
  if (category.includes("Tiện")) return <Download size={18} />;
  if (category.includes("Ưu")) return <CreditCard size={18} />;
  if (category.includes("bán")) return <Flame size={18} />;
  if (category.includes("Tất")) return <Gauge size={18} />;
  return <Bell size={18} />;
}

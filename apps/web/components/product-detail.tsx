"use client";

import { CheckCircle2, CreditCard, LockKeyhole, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { apiFetch, AuthSession, formatMoney, Product } from "../lib/api";

export function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function buy() {
    setBusy(true);
    setMessage("");
    try {
      let session = readSession();
      if (!session || session.user.role !== "CUSTOMER") {
        session = await apiFetch<AuthSession>("/auth/login", {
          method: "POST",
          body: JSON.stringify({ email: "buyer@example.com", password: "buyer123" })
        });
        window.localStorage.setItem("launchcart-session", JSON.stringify(session));
      }
      await apiFetch("/orders/checkout", {
        method: "POST",
        token: session.accessToken,
        body: JSON.stringify({ productId: product.id })
      });
      setMessage("Thanh toán sandbox thành công. Đơn hàng đã vào tài khoản.");
      router.push("/tai-khoan");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không thể checkout.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="detailScreen">
      <div className="detailMedia">
        <Image src={product.image} alt="" width={960} height={640} priority />
      </div>
      <div className="detailInfo">
        <span className="detailType">{product.type.replace(/_/g, " ")}</span>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <div className="detailPrice">
          <strong>{formatMoney(product.priceCents, product.currency)}</strong>
          {product.compareAtPriceCents && <del>{formatMoney(product.compareAtPriceCents, product.currency)}</del>}
        </div>
        <button className="checkoutButton" onClick={buy} disabled={busy} type="button">
          <CreditCard size={19} />
          {busy ? "Đang xử lý..." : "Thanh toán sandbox"}
        </button>
        {message && <p className="checkoutMessage">{message}</p>}
        <div className="detailTrust">
          <span><ShieldCheck size={17} /> Policy approved</span>
          <span><LockKeyhole size={17} /> Fulfillment auditable</span>
          <span><CheckCircle2 size={17} /> NestJS API + PostgreSQL</span>
        </div>
      </div>
      <div className="detailGrid">
        <Info title="Bao gồm" lines={product.included} />
        <Info title="Yêu cầu" lines={[product.dependencyRequirements]} />
        <Info title="Hỗ trợ" lines={[product.supportTerms]} />
        <Info title="Release" lines={[product.releaseNotes]} />
      </div>
    </section>
  );
}

function Info({ title, lines }: { title: string; lines: string[] }) {
  return (
    <article className="infoBlock">
      <h2>{title}</h2>
      {lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </article>
  );
}

function readSession(): AuthSession | null {
  const raw = window.localStorage.getItem("launchcart-session");
  return raw ? (JSON.parse(raw) as AuthSession) : null;
}

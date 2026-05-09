"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch, AuthSession, formatMoney, Order } from "../lib/api";

export function AccountPage() {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [message, setMessage] = useState("");

  async function login() {
    const nextSession = await apiFetch<AuthSession>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: "buyer@example.com", password: "buyer123" })
    });
    window.localStorage.setItem("launchcart-session", JSON.stringify(nextSession));
    setSession(nextSession);
    setMessage("Đã đăng nhập demo customer.");
    const myOrders = await apiFetch<Order[]>("/orders/my", { token: nextSession.accessToken });
    setOrders(myOrders);
  }

  useEffect(() => {
    const raw = window.localStorage.getItem("launchcart-session");
    if (raw) {
      const parsed = JSON.parse(raw) as AuthSession;
      setSession(parsed);
      if (parsed.user.role === "CUSTOMER") {
        void apiFetch<Order[]>("/orders/my", { token: parsed.accessToken }).then(setOrders).catch(() => setOrders([]));
      }
    }
  }, []);

  return (
    <main className="siteShell">
      <Link className="backLink" href="/">Quay lại cửa hàng</Link>
      <section className="accountHero">
        <div>
          <h1>Tài khoản & đơn hàng</h1>
          <p>Đăng nhập demo để xem đơn hàng được lưu ở PostgreSQL qua NestJS API.</p>
        </div>
        <button className="checkoutButton" onClick={login} type="button">Đăng nhập customer demo</button>
      </section>
      {message && <p className="checkoutMessage">{message}</p>}
      <section className="ordersPanel">
        <h2>{session ? `Xin chào ${session.user.email}` : "Chưa đăng nhập"}</h2>
        {orders.length === 0 ? (
          <p className="muted">Chưa có đơn hàng. Hãy mua một sản phẩm bằng sandbox checkout.</p>
        ) : (
          orders.map((order) => (
            <article className="orderLine" key={order.id}>
              <div>
                <strong>{order.items[0]?.productTitle}</strong>
                <span>{order.paymentState} / {order.fulfillmentState}</span>
              </div>
              <div>
                <strong>{formatMoney(order.totalCents, order.currency)}</strong>
                <span>{order.fulfillments[0]?.accessValue}</span>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

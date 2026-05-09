"use client";

import Link from "next/link";
import { useState } from "react";
import { apiFetch, AdminSummary, AuditEvent, AuthSession, formatMoney, Order, Product } from "../lib/api";

export function AdminPage() {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [summary, setSummary] = useState<AdminSummary | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [policy, setPolicy] = useState<Product[]>([]);
  const [audit, setAudit] = useState<AuditEvent[]>([]);

  async function loginAdmin() {
    const nextSession = await apiFetch<AuthSession>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: "admin@launchcart.test", password: "admin123" })
    });
    window.localStorage.setItem("launchcart-admin-session", JSON.stringify(nextSession));
    setSession(nextSession);
    const [nextSummary, nextOrders, nextPolicy, nextAudit] = await Promise.all([
      apiFetch<AdminSummary>("/admin/summary", { token: nextSession.accessToken }),
      apiFetch<Order[]>("/admin/orders", { token: nextSession.accessToken }),
      apiFetch<Product[]>("/admin/policy", { token: nextSession.accessToken }),
      apiFetch<AuditEvent[]>("/admin/audit", { token: nextSession.accessToken })
    ]);
    setSummary(nextSummary);
    setOrders(nextOrders);
    setPolicy(nextPolicy);
    setAudit(nextAudit);
  }

  return (
    <main className="siteShell">
      <Link className="backLink" href="/">Quay lại cửa hàng</Link>
      <section className="accountHero adminHero">
        <div>
          <h1>Admin Operations</h1>
          <p>Role admin, dữ liệu PostgreSQL, audit thật trong database.</p>
        </div>
        <button className="checkoutButton" onClick={loginAdmin} type="button">Đăng nhập admin demo</button>
      </section>
      {session && <p className="checkoutMessage">Đã đăng nhập {session.user.email}</p>}
      {summary && (
        <section className="adminStats">
          <Metric label="Orders" value={String(summary.orders)} />
          <Metric label="Fulfillments" value={String(summary.fulfillments)} />
          <Metric label="Policy queue" value={String(summary.policyQueue)} />
          <Metric label="Revenue" value={formatMoney(summary.revenueCents, summary.currency)} />
        </section>
      )}
      <section className="adminGrid">
        <Panel title="Orders">
          {orders.map((order) => (
            <p key={order.id}>{order.customerEmail} · {order.items[0]?.productTitle} · {order.paymentState}</p>
          ))}
        </Panel>
        <Panel title="Policy Review">
          {policy.map((product) => (
            <p key={product.id}>{product.title} · {product.policyStatus}</p>
          ))}
        </Panel>
        <Panel title="Audit Log">
          {audit.slice(0, 8).map((event) => (
            <p key={event.id}>{event.action} · {event.message}</p>
          ))}
        </Panel>
      </section>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <article className="adminMetric">
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="adminPanel">
      <h2>{title}</h2>
      <div>{children}</div>
    </article>
  );
}

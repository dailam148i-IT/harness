import {
  Activity,
  Archive,
  CheckCircle2,
  CreditCard,
  Download,
  Eye,
  FileCode2,
  Gauge,
  History,
  KeyRound,
  LockKeyhole,
  PackageCheck,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  UserRound
} from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { products } from "./data/catalog";
import {
  canPurchase,
  createAuditEvent,
  createFulfillmentRecord,
  createPaidOrder,
  formatMoney,
  getSellableProducts,
  setFulfillmentState,
  validateCheckout
} from "./domain/storefront";
import type { AuditEvent, Product, StorefrontState, SupportNote } from "./domain/types";
import {
  clearStorefrontState,
  readStorefrontState,
  writeStorefrontState
} from "./state/localStore";

type View = "store" | "detail" | "checkout" | "library" | "admin";
type AdminPanel = "overview" | "orders" | "fulfillment" | "policy" | "support" | "audit";

const defaultBuyerEmail = "buyer@example.com";

export function App() {
  const [view, setView] = useState<View>("store");
  const [selectedProductId, setSelectedProductId] = useState(products[0].id);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [email, setEmail] = useState(defaultBuyerEmail);
  const [checkoutErrors, setCheckoutErrors] = useState<string[]>([]);
  const [adminPanel, setAdminPanel] = useState<AdminPanel>("overview");
  const [state, setState] = useState<StorefrontState>(() => readStorefrontState());

  useEffect(() => {
    writeStorefrontState(state);
  }, [state]);

  const selectedProduct = products.find((product) => product.id === selectedProductId) ?? products[0];
  const categories = ["All", ...Array.from(new Set(products.flatMap((product) => product.categories)))];

  const visibleProducts = useMemo(() => {
    const sellable = getSellableProducts(products);
    return sellable.filter((product) => {
      const matchesCategory = category === "All" || product.categories.includes(category);
      const haystack = `${product.title} ${product.summary} ${product.tags.join(" ")}`.toLowerCase();
      return matchesCategory && haystack.includes(query.trim().toLowerCase());
    });
  }, [category, query]);

  function openProduct(product: Product) {
    setSelectedProductId(product.id);
    setCheckoutErrors([]);
    setView("detail");
  }

  function startCheckout(product: Product) {
    setSelectedProductId(product.id);
    setCheckoutErrors([]);
    setView("checkout");
  }

  function confirmSandboxPayment() {
    const errors = validateCheckout(selectedProduct, email);
    if (errors.length > 0) {
      setCheckoutErrors(errors);
      return;
    }

    const order = createPaidOrder({ product: selectedProduct, customerEmail: email });
    const fulfillment = createFulfillmentRecord({ product: selectedProduct, order });
    const auditEvents: AuditEvent[] = [
      createAuditEvent({
        actor: "customer",
        action: "sandbox_payment_confirmed",
        targetType: "checkout",
        targetId: order.id,
        message: `${order.customerEmail} completed sandbox checkout for ${selectedProduct.title}.`
      }),
      createAuditEvent({
        actor: "system",
        action: "fulfillment_created",
        targetType: "fulfillment",
        targetId: fulfillment.id,
        message: `Fulfillment access created for order ${order.id}.`
      })
    ];

    setState((current) => ({
      ...current,
      orders: [order, ...current.orders],
      fulfillments: [fulfillment, ...current.fulfillments],
      auditEvents: [...auditEvents, ...current.auditEvents]
    }));
    setCheckoutErrors([]);
    setView("library");
  }

  function resetDemo() {
    clearStorefrontState();
    setState(readStorefrontState());
    setEmail(defaultBuyerEmail);
    setCheckoutErrors([]);
    setView("store");
  }

  function changeFulfillmentState(fulfillmentId: string, nextState: "fulfilled" | "revoked") {
    setState((current) => {
      const nextFulfillments = current.fulfillments.map((fulfillment) =>
        fulfillment.id === fulfillmentId ? setFulfillmentState(fulfillment, nextState) : fulfillment
      );
      const event = createAuditEvent({
        actor: "admin",
        action: nextState === "revoked" ? "fulfillment_revoked" : "fulfillment_restored",
        targetType: "fulfillment",
        targetId: fulfillmentId,
        message:
          nextState === "revoked"
            ? "Admin revoked a local fulfillment grant."
            : "Admin restored a local fulfillment grant."
      });
      return {
        ...current,
        fulfillments: nextFulfillments,
        auditEvents: [event, ...current.auditEvents]
      };
    });
  }

  function addSupportNote() {
    const firstOrder = state.orders[0];
    const note: SupportNote = {
      id: crypto.randomUUID(),
      customerEmail: firstOrder?.customerEmail ?? defaultBuyerEmail,
      orderId: firstOrder?.id,
      author: "admin",
      visibility: "internal",
      note: firstOrder
        ? `Reviewed fulfillment for ${firstOrder.customerEmail}; no provider escalation needed.`
        : "No paid order exists yet. Support queue is waiting for customer activity.",
      createdAt: new Date().toISOString()
    };
    const event = createAuditEvent({
      actor: "admin",
      action: "support_note_recorded",
      targetType: "support",
      targetId: note.id,
      message: "Admin recorded an internal support note."
    });

    setState((current) => ({
      ...current,
      supportNotes: [note, ...current.supportNotes],
      auditEvents: [event, ...current.auditEvents]
    }));
    setAdminPanel("support");
    setView("admin");
  }

  return (
    <div className="appShell">
      <Header
        view={view}
        orderCount={state.orders.length}
        onNavigate={setView}
        onReset={resetDemo}
      />
      <main>
        {view === "store" && (
          <Storefront
            products={visibleProducts}
            allProducts={products}
            categories={categories}
            query={query}
            category={category}
            onQueryChange={setQuery}
            onCategoryChange={setCategory}
            onOpen={openProduct}
            onBuy={startCheckout}
          />
        )}
        {view === "detail" && (
          <ProductDetail product={selectedProduct} onBuy={startCheckout} onBack={() => setView("store")} />
        )}
        {view === "checkout" && (
          <Checkout
            product={selectedProduct}
            email={email}
            errors={checkoutErrors}
            onEmailChange={setEmail}
            onConfirm={confirmSandboxPayment}
            onBack={() => setView("detail")}
          />
        )}
        {view === "library" && <Library state={state} onBrowse={() => setView("store")} />}
        {view === "admin" && (
          <AdminConsole
            state={state}
            panel={adminPanel}
            onPanelChange={setAdminPanel}
            onChangeFulfillmentState={changeFulfillmentState}
            onAddSupportNote={addSupportNote}
          />
        )}
      </main>
    </div>
  );
}

function Header({
  view,
  orderCount,
  onNavigate,
  onReset
}: {
  view: View;
  orderCount: number;
  onNavigate: (view: View) => void;
  onReset: () => void;
}) {
  return (
    <header className="topbar">
      <button className="brandButton" onClick={() => onNavigate("store")} aria-label="Open storefront">
        <span className="brandMark">LC</span>
        <span>
          <strong>LaunchCart</strong>
          <small>Digital storefront MVP</small>
        </span>
      </button>
      <nav aria-label="Primary navigation">
        <NavButton active={view === "store" || view === "detail"} onClick={() => onNavigate("store")}>
          <ShoppingCart size={18} />
          Store
        </NavButton>
        <NavButton active={view === "library"} onClick={() => onNavigate("library")}>
          <Download size={18} />
          Library
          <span className="counter">{orderCount}</span>
        </NavButton>
        <NavButton active={view === "admin"} onClick={() => onNavigate("admin")}>
          <Gauge size={18} />
          Admin
        </NavButton>
        <button className="ghostIconButton" onClick={onReset} type="button" title="Reset local demo state">
          <RotateCcw size={18} />
        </button>
      </nav>
    </header>
  );
}

function NavButton({
  active,
  children,
  onClick
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button className={active ? "navButton active" : "navButton"} onClick={onClick} type="button">
      {children}
    </button>
  );
}

function Storefront({
  products: visibleProducts,
  allProducts,
  categories,
  query,
  category,
  onQueryChange,
  onCategoryChange,
  onOpen,
  onBuy
}: {
  products: Product[];
  allProducts: Product[];
  categories: string[];
  query: string;
  category: string;
  onQueryChange: (query: string) => void;
  onCategoryChange: (category: string) => void;
  onOpen: (product: Product) => void;
  onBuy: (product: Product) => void;
}) {
  const reviewCount = allProducts.filter((product) => product.policyStatus !== "approved").length;

  return (
    <section className="pageGrid storeGrid">
      <div className="heroPanel">
        <div className="heroCopy">
          <h1>Buy vetted digital products with fulfillment you can audit.</h1>
          <p>
            Source bundles, plugin kits, and license packs are listed only when policy,
            availability, and fulfillment rules agree.
          </p>
          <div className="heroActions">
            <a href="#catalog" className="primaryLink">
              Browse catalog
            </a>
            <button className="secondaryButton" onClick={() => onCategoryChange("License")} type="button">
              View license products
            </button>
          </div>
        </div>
        <div className="heroMetrics" aria-label="MVP storefront metrics">
          <Metric icon={<PackageCheck />} label="Sellable products" value={String(visibleProducts.length)} />
          <Metric icon={<ShieldCheck />} label="Policy review queue" value={String(reviewCount)} />
          <Metric icon={<LockKeyhole />} label="Fulfillment mode" value="Sandbox" />
        </div>
      </div>

      <section className="controlBand" aria-label="Catalog filters">
        <label className="searchBox">
          <Search size={18} />
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search products, stacks, licenses"
          />
        </label>
        <div className="categoryRail">
          <SlidersHorizontal size={18} />
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "chip selected" : "chip"}
              onClick={() => onCategoryChange(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section id="catalog" className="productGrid" aria-label="Product catalog">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} onOpen={onOpen} onBuy={onBuy} />
        ))}
      </section>
    </section>
  );
}

function Metric({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="metric">
      <span className="metricIcon">{icon}</span>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function ProductCard({
  product,
  onOpen,
  onBuy
}: {
  product: Product;
  onOpen: (product: Product) => void;
  onBuy: (product: Product) => void;
}) {
  return (
    <article className="productCard">
      <img src={product.image} alt="" />
      <div className="productCardBody">
        <div className="productMeta">
          <span>{labelForType(product.type)}</span>
          <span>{product.version}</span>
        </div>
        <h2>{product.title}</h2>
        <p>{product.summary}</p>
        <div className="tagRow">
          {product.tags.slice(0, 3).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="cardFooter">
          <strong>{formatMoney(product.price)}</strong>
          <div>
            <button className="iconTextButton" onClick={() => onOpen(product)} type="button">
              <Eye size={17} />
              Details
            </button>
            <button className="buyButton" onClick={() => onBuy(product)} type="button">
              <CreditCard size={17} />
              Buy
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProductDetail({
  product,
  onBuy,
  onBack
}: {
  product: Product;
  onBuy: (product: Product) => void;
  onBack: () => void;
}) {
  const purchase = canPurchase(product);

  return (
    <section className="detailLayout">
      <button className="textButton" onClick={onBack} type="button">
        Back to catalog
      </button>
      <div className="detailHero">
        <img src={product.image} alt="" />
        <div className="detailCopy">
          <div className="productMeta">
            <span>{labelForType(product.type)}</span>
            <span>{product.policyStatus}</span>
            <span>{product.availability}</span>
          </div>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <div className="priceBlock">
            <strong>{formatMoney(product.price)}</strong>
            <span>{product.fulfillmentMethod.replace(/_/g, " ")}</span>
          </div>
          <button className="primaryButton" disabled={!purchase.allowed} onClick={() => onBuy(product)} type="button">
            <CreditCard size={18} />
            Continue to checkout
          </button>
          {!purchase.allowed && <p className="errorText">{purchase.reason}</p>}
        </div>
      </div>
      <div className="detailSections">
        <InfoPanel title="Included">
          <ul>
            {product.included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </InfoPanel>
        <InfoPanel title="Requirements">
          <p>{product.dependencyRequirements}</p>
        </InfoPanel>
        <InfoPanel title="Support">
          <p>{product.supportTerms}</p>
        </InfoPanel>
        <InfoPanel title="Release notes">
          <p>{product.releaseNotes}</p>
        </InfoPanel>
      </div>
    </section>
  );
}

function Checkout({
  product,
  email,
  errors,
  onEmailChange,
  onConfirm,
  onBack
}: {
  product: Product;
  email: string;
  errors: string[];
  onEmailChange: (email: string) => void;
  onConfirm: () => void;
  onBack: () => void;
}) {
  return (
    <section className="checkoutLayout">
      <button className="textButton" onClick={onBack} type="button">
        Back to product
      </button>
      <div className="checkoutPanel">
        <div>
          <h1>Sandbox checkout</h1>
          <p>
            Confirming payment here creates a local paid order, fulfillment grant, and
            audit trail. No real payment provider is called.
          </p>
          <label className="fieldLabel">
            Customer email
            <input value={email} onChange={(event) => onEmailChange(event.target.value)} />
          </label>
          {errors.length > 0 && (
            <div className="errorBox" role="alert">
              {errors.map((error) => (
                <p key={error}>{error}</p>
              ))}
            </div>
          )}
          <button className="primaryButton" onClick={onConfirm} type="button" data-testid="confirm-payment">
            <CheckCircle2 size={18} />
            Confirm sandbox payment
          </button>
        </div>
        <aside className="orderSummary" aria-label="Order summary">
          <img src={product.image} alt="" />
          <span>{labelForType(product.type)}</span>
          <h2>{product.title}</h2>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd>{formatMoney(product.price)}</dd>
            </div>
            <div>
              <dt>Tax</dt>
              <dd>Not collected in MVP</dd>
            </div>
            <div>
              <dt>Total</dt>
              <dd>{formatMoney(product.price)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

function Library({ state, onBrowse }: { state: StorefrontState; onBrowse: () => void }) {
  return (
    <section className="pageGrid">
      <div className="sectionHeader">
        <div>
          <h1>Customer library</h1>
          <p>Paid sandbox orders and their local fulfillment grants.</p>
        </div>
        <button className="secondaryButton" onClick={onBrowse} type="button">
          Browse more
        </button>
      </div>
      {state.orders.length === 0 ? (
        <EmptyState
          icon={<Archive />}
          title="No orders yet"
          body="Complete a sandbox checkout to create order history and fulfillment access."
        />
      ) : (
        <div className="libraryList">
          {state.orders.map((order) => {
            const fulfillment = state.fulfillments.find((record) => record.orderId === order.id);
            return (
              <article className="orderCard" key={order.id}>
                <div>
                  <span className="statusPill">{order.paymentState}</span>
                  <h2>{order.items[0].productTitle}</h2>
                  <p>Order {order.id.slice(0, 8)} for {order.customerEmail}</p>
                </div>
                <div className="fulfillmentBox">
                  <span>{fulfillment?.accessLabel ?? "Pending fulfillment"}</span>
                  <strong>{fulfillment?.state === "revoked" ? "Access revoked" : fulfillment?.accessValue}</strong>
                  <small>
                    Expires {fulfillment ? new Date(fulfillment.expiresAt).toLocaleDateString() : "after fulfillment"}
                  </small>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function AdminConsole({
  state,
  panel,
  onPanelChange,
  onChangeFulfillmentState,
  onAddSupportNote
}: {
  state: StorefrontState;
  panel: AdminPanel;
  onPanelChange: (panel: AdminPanel) => void;
  onChangeFulfillmentState: (id: string, nextState: "fulfilled" | "revoked") => void;
  onAddSupportNote: () => void;
}) {
  return (
    <section className="adminShell">
      <aside className="adminSidebar">
        <h1>Admin console</h1>
        <p>Local operations view for the MVP storefront.</p>
        {(["overview", "orders", "fulfillment", "policy", "support", "audit"] as AdminPanel[]).map((item) => (
          <button
            key={item}
            className={panel === item ? "adminTab selected" : "adminTab"}
            onClick={() => onPanelChange(item)}
            type="button"
          >
            {adminIcon(item)}
            {panelLabel(item)}
          </button>
        ))}
      </aside>
      <div className="adminContent">
        {panel === "overview" && <AdminOverview state={state} onAddSupportNote={onAddSupportNote} />}
        {panel === "orders" && <AdminOrders orders={state.orders} />}
        {panel === "fulfillment" && (
          <AdminFulfillment fulfillments={state.fulfillments} onChangeState={onChangeFulfillmentState} />
        )}
        {panel === "policy" && <PolicyQueue />}
        {panel === "support" && <SupportNotes notes={state.supportNotes} onAddSupportNote={onAddSupportNote} />}
        {panel === "audit" && <AuditLog events={state.auditEvents} />}
      </div>
    </section>
  );
}

function AdminOverview({ state, onAddSupportNote }: { state: StorefrontState; onAddSupportNote: () => void }) {
  const paidRevenue = state.orders.reduce((sum, order) => sum + order.total.amount, 0);
  return (
    <div className="adminPanel">
      <div className="sectionHeader">
        <div>
          <h2>Operational snapshot</h2>
          <p>Proof that catalog, checkout, fulfillment, support, and audit surfaces are wired.</p>
        </div>
        <button className="secondaryButton" onClick={onAddSupportNote} type="button">
          Add support note
        </button>
      </div>
      <div className="statGrid">
        <Metric icon={<ShoppingCart />} label="Orders" value={String(state.orders.length)} />
        <Metric icon={<CreditCard />} label="Sandbox revenue" value={formatMoney({ amount: paidRevenue, currency: "USD" })} />
        <Metric icon={<Download />} label="Fulfillments" value={String(state.fulfillments.length)} />
        <Metric icon={<History />} label="Audit events" value={String(state.auditEvents.length)} />
      </div>
    </div>
  );
}

function AdminOrders({ orders }: { orders: StorefrontState["orders"] }) {
  return (
    <div className="adminPanel">
      <h2>Orders</h2>
      {orders.length === 0 ? (
        <EmptyState icon={<ShoppingCart />} title="No orders yet" body="Orders appear after sandbox checkout." />
      ) : (
        <div className="tableLike">
          {orders.map((order) => (
            <div className="tableRow" key={order.id}>
              <span>{order.id.slice(0, 8)}</span>
              <strong>{order.items[0].productTitle}</strong>
              <span>{order.customerEmail}</span>
              <span>{formatMoney(order.total)}</span>
              <span className="statusPill">{order.paymentState}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AdminFulfillment({
  fulfillments,
  onChangeState
}: {
  fulfillments: StorefrontState["fulfillments"];
  onChangeState: (id: string, nextState: "fulfilled" | "revoked") => void;
}) {
  return (
    <div className="adminPanel">
      <h2>Fulfillment</h2>
      {fulfillments.length === 0 ? (
        <EmptyState icon={<Download />} title="No fulfillment records" body="Fulfillment records are created after payment." />
      ) : (
        <div className="fulfillmentList">
          {fulfillments.map((fulfillment) => (
            <article className="fulfillmentAdminCard" key={fulfillment.id}>
              <div>
                <span className="statusPill">{fulfillment.state}</span>
                <h3>{fulfillment.accessLabel}</h3>
                <p>{fulfillment.customerEmail}</p>
                <code>{fulfillment.accessValue}</code>
              </div>
              <button
                className={fulfillment.state === "revoked" ? "secondaryButton" : "dangerButton"}
                onClick={() => onChangeState(fulfillment.id, fulfillment.state === "revoked" ? "fulfilled" : "revoked")}
                type="button"
              >
                {fulfillment.state === "revoked" ? "Restore" : "Revoke"}
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function PolicyQueue() {
  const blocked = products.filter((product) => product.policyStatus !== "approved");
  return (
    <div className="adminPanel">
      <h2>Policy queue</h2>
      {blocked.map((product) => (
        <article className="policyCard" key={product.id}>
          <img src={product.image} alt="" />
          <div>
            <span className="statusPill">{product.policyStatus}</span>
            <h3>{product.title}</h3>
            <p>{product.riskNote ?? "Policy review required before publication."}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function SupportNotes({
  notes,
  onAddSupportNote
}: {
  notes: SupportNote[];
  onAddSupportNote: () => void;
}) {
  return (
    <div className="adminPanel">
      <div className="sectionHeader">
        <div>
          <h2>Support notes</h2>
          <p>Internal support context linked to orders when available.</p>
        </div>
        <button className="secondaryButton" onClick={onAddSupportNote} type="button">
          Add note
        </button>
      </div>
      {notes.length === 0 ? (
        <EmptyState icon={<UserRound />} title="No support notes" body="Add a note to prove support workflow state." />
      ) : (
        <div className="noteList">
          {notes.map((note) => (
            <article className="noteCard" key={note.id}>
              <span>{note.visibility}</span>
              <p>{note.note}</p>
              <small>{note.customerEmail}</small>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function AuditLog({ events }: { events: AuditEvent[] }) {
  return (
    <div className="adminPanel">
      <h2>Audit log</h2>
      {events.length === 0 ? (
        <EmptyState icon={<Activity />} title="No audit events" body="Checkout, fulfillment, and admin actions create events." />
      ) : (
        <div className="auditList">
          {events.map((event) => (
            <article className="auditEvent" key={event.id}>
              <span>{event.actor}</span>
              <strong>{event.action}</strong>
              <p>{event.message}</p>
              <small>{new Date(event.createdAt).toLocaleString()}</small>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function InfoPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="infoPanel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function EmptyState({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <div className="emptyState">
      <span>{icon}</span>
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  );
}

function labelForType(type: Product["type"]): string {
  return type.replace(/_/g, " ");
}

function panelLabel(panel: AdminPanel): string {
  return panel === "overview" ? "Overview" : panel[0].toUpperCase() + panel.slice(1);
}

function adminIcon(panel: AdminPanel) {
  const props = { size: 18 };
  switch (panel) {
    case "orders":
      return <ShoppingCart {...props} />;
    case "fulfillment":
      return <Download {...props} />;
    case "policy":
      return <ShieldCheck {...props} />;
    case "support":
      return <UserRound {...props} />;
    case "audit":
      return <History {...props} />;
    default:
      return <FileCode2 {...props} />;
  }
}

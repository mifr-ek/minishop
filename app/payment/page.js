"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export default function PaymentPage() {
  const itemsObj = useCartStore((s) => s.items);
  const add = useCartStore((s) => s.add);
  const dec = useCartStore((s) => s.dec);
  const remove = useCartStore((s) => s.remove);
  const clear = useCartStore((s) => s.clear);
  const total = useCartStore((s) => s.total());

  const items = Object.values(itemsObj);

  return (
    <main className="container" style={{ display: "grid", gap: 16 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
        }}
      >
        <h1 style={{ margin: 0 }}>Betaling</h1>
        <Link className="btn" href="/products">
          + Tilføj flere
        </Link>
      </div>

      <div className="grid">
        {}
        <section
          className="card"
          style={{ gridColumn: "span 8", display: "grid", gap: 12 }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div>
              <div style={{ fontWeight: 800 }}>Din kurv</div>
              <div className="muted" style={{ fontSize: 13 }}>
                Justér antal eller fjern produkter.
              </div>
            </div>

            {items.length > 0 && (
              <button className="btn" onClick={clear}>
                Ryd kurv
              </button>
            )}
          </div>

          <hr className="hr" />

          {items.length === 0 ? (
            <div className="muted">
              Kurven er tom. Gå til Produkter og læg noget i kurven.
            </div>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {items.map((i) => (
                <div key={i.id} className="card" style={{ padding: 12 }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "64px 1fr auto",
                      gap: 12,
                      alignItems: "center",
                    }}
                  >
                    <img
                      src={i.thumbnail}
                      alt={i.title}
                      style={{
                        width: 64,
                        height: 64,
                        objectFit: "cover",
                        borderRadius: 12,
                        border: "1px solid rgba(255,255,255,.10)",
                      }}
                    />

                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontWeight: 700,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {i.title}
                      </div>

                      <div className="muted" style={{ fontSize: 13 }}>
                        {i.price} kr stk • Subtotal: {i.price * i.qty} kr
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        alignItems: "center",
                        flexWrap: "wrap",
                      }}
                    >
                      <button className="btn" onClick={() => dec(i.id)}>
                        -
                      </button>
                      <span className="badge">{i.qty}</span>
                      <button className="btn" onClick={() => add(i)}>
                        +
                      </button>
                      <button className="btn" onClick={() => remove(i.id)}>
                        Fjern
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Oversigt */}
        <aside
          className="card"
          style={{
            gridColumn: "span 4",
            display: "grid",
            gap: 12,
            alignContent: "start",
          }}
        >
          <div style={{ fontWeight: 800 }}>Oversigt</div>
          <div className="muted" style={{ fontSize: 13 }}></div>

          <hr className="hr" />

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span className="muted">Total</span>
            <span style={{ fontWeight: 900 }}>{total} kr</span>
          </div>

          <button
            className="btn btnPrimary"
            disabled={items.length === 0}
            onClick={() => alert("Tak! (Fake betaling gennemført)")}
          >
            Betal nu
          </button>

          <div
            className="muted"
            style={{ fontSize: 12, lineHeight: 1.5 }}
          ></div>
        </aside>
      </div>
    </main>
  );
}

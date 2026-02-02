import Link from "next/link";

async function getFeatured() {
  const res = await fetch("https://dummyjson.com/products?limit=4", {
    cache: "no-store",
  });
  const data = await res.json();
  return data.products ?? [];
}

export default async function HomePage() {
  const featured = await getFeatured();

  return (
    <main className="container" style={{ display: "grid", gap: 20 }}>
      {/* Hero */}
      <section
        className="card"
        style={{
          padding: 28,
          display: "grid",
          gap: 16,
        }}
      >
        <div style={{ display: "grid", gap: 10 }}>
          <div className="badge" style={{ width: "fit-content" }}>
            Nye produkter
          </div>

          <h1 style={{ margin: 0 }}>Små favoritter til din hverdag</h1>

          <p className="muted" style={{ margin: 0, maxWidth: "65ch" }}>
            Udforsk udvalgte produkter og find dine nye must-haves. Brug filter
            og søgning for hurtigt at finde det, du leder efter.
          </p>
        </div>

        <div
          style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 6 }}
        >
          <Link className="btn btnPrimary" href="/products">
            Shop nu
          </Link>
          <Link className="btn" href="/products">
            Se alle produkter
          </Link>
          <Link className="btn" href="/payment">
            Gå til kurv
          </Link>
        </div>

        {/* Value props */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 12,
            marginTop: 10,
          }}
        >
          <div className="card" style={{ boxShadow: "none" }}>
            <div style={{ fontWeight: 800 }}>Hurtig levering</div>
            <div className="muted" style={{ fontSize: 13 }}>
              Levering på 1–3 hverdage.
            </div>
          </div>

          <div className="card" style={{ boxShadow: "none" }}>
            <div style={{ fontWeight: 800 }}>Nem retur</div>
            <div className="muted" style={{ fontSize: 13 }}>
              30 dages returret.
            </div>
          </div>

          <div className="card" style={{ boxShadow: "none" }}>
            <div style={{ fontWeight: 800 }}>Support</div>
            <div className="muted" style={{ fontSize: 13 }}>
              Vi hjælper alle hverdage.
            </div>
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section style={{ display: "grid", gap: 12 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "end",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h2 style={{ margin: 0, letterSpacing: "-0.3px" }}>
              Udvalgte produkter
            </h2>
            <div className="muted" style={{ fontSize: 13 }}>
              Populære valg lige nu — klik for at se mere.
            </div>
          </div>

          <Link className="btn" href="/products">
            Se hele sortimentet
          </Link>
        </div>

        <div className="grid">
          {featured.map((p) => (
            <Link
              key={p.id}
              href={`/products/${p.id}`}
              className="card"
              style={{
                gridColumn: "span 3",
                display: "grid",
                gap: 10,
              }}
            >
              <div
                style={{
                  borderRadius: 16,
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                  background: "#fff",
                }}
              >
                <img
                  src={p.thumbnail}
                  alt={p.title}
                  style={{ width: "100%", height: 180, objectFit: "cover" }}
                />
              </div>

              <div style={{ display: "grid", gap: 6 }}>
                <div style={{ fontWeight: 800, letterSpacing: "-0.2px" }}>
                  {p.title}
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 12,
                    alignItems: "baseline",
                  }}
                >
                  <span className="muted" style={{ fontSize: 13 }}>
                    {p.category}
                  </span>
                  <span style={{ fontWeight: 900 }}>{p.price} kr</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

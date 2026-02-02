import Link from "next/link";
import AddButton from "@/components/AddButton";

async function getCategories() {
  const res = await fetch("https://dummyjson.com/products/categories", {
    cache: "no-store",
  });
  const data = await res.json();

  return (Array.isArray(data) ? data : []).map((c) => {
    if (typeof c === "string") return { slug: c, name: c };
    return { slug: c.slug, name: c.name ?? c.slug };
  });
}

async function getProducts({ category, q }) {
  let url = "https://dummyjson.com/products?limit=12";

  if (q) {
    url = `https://dummyjson.com/products/search?q=${encodeURIComponent(q)}&limit=12`;
  } else if (category && category !== "all") {
    url = `https://dummyjson.com/products/category/${category}?limit=12`;
  }

  const res = await fetch(url, { cache: "no-store" });
  const data = await res.json();
  return data.products ?? [];
}

export default async function ProductsPage({ searchParams }) {
  const category = searchParams?.category ?? "all";
  const q = searchParams?.q ?? "";

  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts({ category, q }),
  ]);

  return (
    <main className="container" style={{ display: "grid", gap: 16 }}>
      <div className="card" style={{ display: "grid", gap: 12 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "end",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "grid", gap: 8 }}>
            <div>
              <h1 style={{ margin: 0 }}>Produkter</h1>
              <p className="muted" style={{ margin: "6px 0 0 0" }}>
                Filtrér på kategori og søg efter produkter.
              </p>
            </div>

            {/* Aktivt filter / søg */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {q && <span className="badge">Søg: {q}</span>}
              {!q && category !== "all" && (
                <span className="badge">Kategori: {category}</span>
              )}
              {(q || category !== "all") && (
                <Link className="btn" href="/products">
                  Nulstil
                </Link>
              )}
            </div>
          </div>

          <Link className="btn" href="/payment">
            Gå til kurv
          </Link>
        </div>

        <form style={{ display: "grid", gap: 12 }}>
          <div className="grid">
            <div style={{ gridColumn: "span 4" }}>
              <label className="muted" style={{ fontSize: 12 }}>
                Kategori
              </label>
              <select
                className="select"
                name="category"
                defaultValue={category}
              >
                <option value="all">Alle</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ gridColumn: "span 6" }}>
              <label className="muted" style={{ fontSize: 12 }}>
                Søg
              </label>
              <input
                className="input"
                name="q"
                placeholder="Søg fx 'parfume'..."
                defaultValue={q}
              />
            </div>

            <div
              style={{
                gridColumn: "span 2",
                display: "grid",
                alignContent: "end",
              }}
            >
              <button className="btn btnPrimary" type="submit">
                Vis
              </button>
            </div>
          </div>

          <div className="muted" style={{ fontSize: 12 }}></div>
        </form>
      </div>

      <div className="grid">
        {products.map((product) => (
          <div key={product.id} style={{ gridColumn: "span 3" }}>
            <div className="card">
              <img
                src={product.thumbnail}
                alt={product.title}
                style={{
                  borderRadius: 12,
                  marginBottom: 8,
                  height: 160,
                  objectFit: "cover",
                }}
              />

              <h3 style={{ margin: "8px 0 6px 0" }}>{product.title}</h3>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 12,
                }}
              >
                <p className="muted" style={{ margin: 0, fontSize: 13 }}>
                  {product.category}
                </p>
                <div style={{ fontWeight: 900, letterSpacing: "-0.2px" }}>
                  {product.price} kr
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 10,
                  marginTop: 10,
                  flexWrap: "wrap",
                }}
              >
                <Link className="btn" href={`/products/${product.id}`}>
                  Se produkt
                </Link>
                <AddButton product={product} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="card">
          <div style={{ fontWeight: 800 }}>Ingen resultater</div>
          <div className="muted">Prøv en anden kategori eller søgning.</div>
        </div>
      )}
    </main>
  );
}

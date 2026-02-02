export const runtime = "nodejs";

import Link from "next/link";
import AddToCartButton from "./ui";

async function getProduct(id) {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function ProductDetailPage(props) {
  const params = await props.params;
  const id = params?.id;

  const product = await getProduct(id);

  if (!product) {
    return (
      <main className="container" style={{ display: "grid", gap: 16 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <Link className="btn" href="/products">
            ← Tilbage
          </Link>
          <Link className="btn" href="/payment">
            Gå til kurv
          </Link>
        </div>

        <div className="card">
          <h1 style={{ margin: 0 }}>Produkt ikke fundet</h1>
          <p className="muted" style={{ marginTop: 8 }}>
            MiniShop kunne ikke levere produktdata. Prøv igen, eller gå tilbage
            til products.
          </p>
          <Link className="btn btnPrimary" href="/products">
            Til produkter
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container" style={{ display: "grid", gap: 16 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <Link className="btn" href="/products">
          ← Tilbage
        </Link>
        <Link className="btn" href="/payment">
          Gå til kurv
        </Link>
      </div>

      <div
        className="card"
        style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 18 }}
      >
        <div
          style={{
            borderRadius: 16,
            overflow: "hidden",
            border: "1px solid var(--border)",
          }}
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            style={{
              width: "100%",
              height: 420,
              objectFit: "cover",
              background: "#fff",
            }}
          />
        </div>

        <div style={{ display: "grid", gap: 10, alignContent: "start" }}>
          <div className="badge">{product.category}</div>
          <h1 style={{ margin: 0 }}>{product.title}</h1>
          <div className="muted">{product.brand ?? "Ukendt brand"}</div>

          <div
            style={{
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: "-0.2px",
              marginTop: 6,
            }}
          >
            {product.price} kr
          </div>

          <p className="muted" style={{ margin: 0, lineHeight: 1.6 }}>
            {product.description}
          </p>

          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              marginTop: 10,
            }}
          >
            <AddToCartButton product={product} />
            <Link className="btn" href="/products">
              Se flere
            </Link>
          </div>

          <hr className="hr" />

          <div className="muted" style={{ fontSize: 13 }}>
            Bedømmelser: {product.rating ?? "-"} / 5 • Lager:{" "}
            {product.stock ?? "-"}
          </div>
        </div>
      </div>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export default function Header() {
  const count = useCartStore((s) => s.count());

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        background: "rgba(245,245,247,.75)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(0,0,0,.06)",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <strong style={{ letterSpacing: "-0.4px" }}>MiniShop</strong>

        <nav style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Link className="btn" href="/">
            Hjem
          </Link>
          <Link className="btn" href="/products">
            Produkter
          </Link>
          <Link className="btn" href="/payment">
            Kurv <span className="badge">{count}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

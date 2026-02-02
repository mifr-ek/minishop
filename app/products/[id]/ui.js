"use client";
import { useCartStore } from "@/store/cartStore";

export default function AddToCartButton({ product }) {
  const add = useCartStore((s) => s.add);

  return (
    <button className="btn btnPrimary" onClick={() => add(product)}>
      + Læg i kurv
    </button>
  );
}

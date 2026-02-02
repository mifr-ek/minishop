import { create } from "zustand";

export const useCartStore = create((set, get) => ({
  items: {},

  add: (product) => {
    const { id, title, price, thumbnail } = product;

    set((state) => {
      const existing = state.items[id];
      const qty = existing ? existing.qty + 1 : 1;

      return {
        items: {
          ...state.items,
          [id]: { id, title, price, thumbnail, qty },
        },
      };
    });
  },

  dec: (id) => {
    set((state) => {
      const existing = state.items[id];
      if (!existing) return state;

      const next = { ...state.items };
      const nextQty = existing.qty - 1;

      if (nextQty <= 0) delete next[id];
      else next[id] = { ...existing, qty: nextQty };

      return { items: next };
    });
  },

  remove: (id) => {
    set((state) => {
      const next = { ...state.items };
      delete next[id];
      return { items: next };
    });
  },

  clear: () => set({ items: {} }),

  count: () => Object.values(get().items).reduce((sum, i) => sum + i.qty, 0),
  total: () =>
    Object.values(get().items).reduce((sum, i) => sum + i.price * i.qty, 0),
}));

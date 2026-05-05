import { create } from 'zustand';
import { CartItem, Cart } from '@/types';

interface CartStore {
  cart: Cart;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (couponCode: string, discountAmount: number) => void;
  calculateTotals: () => void;
}

const initialCart: Cart = {
  items: [],
  subtotal: 0,
  tax: 0,
  shipping: 0,
  discount: 0,
  total: 0,
};

export const useCart = create<CartStore>((set) => ({
  cart: initialCart,

  addToCart: (item: CartItem) =>
    set((state) => {
      const existingItem = state.cart.items.find((i) => i.productId === item.productId);

      let items = state.cart.items;
      if (existingItem) {
        items = items.map((i) =>
          i.productId === item.productId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      } else {
        items = [...items, item];
      }

      const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const tax = subtotal * 0.1; // 10% tax
      const shipping = subtotal > 500 ? 0 : 50; // Free shipping above 500
      const total = subtotal + tax + shipping - state.cart.discount;

      return {
        cart: {
          ...state.cart,
          items,
          subtotal,
          tax,
          shipping,
          total,
        },
      };
    }),

  removeFromCart: (productId: string) =>
    set((state) => {
      const items = state.cart.items.filter((i) => i.productId !== productId);
      const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const tax = subtotal * 0.1;
      const shipping = subtotal > 500 ? 0 : 50;
      const total = subtotal + tax + shipping - state.cart.discount;

      return {
        cart: {
          ...state.cart,
          items,
          subtotal,
          tax,
          shipping,
          total,
        },
      };
    }),

  updateQuantity: (productId: string, quantity: number) =>
    set((state) => {
      let items = state.cart.items;

      if (quantity <= 0) {
        items = items.filter((i) => i.productId !== productId);
      } else {
        items = items.map((i) =>
          i.productId === productId ? { ...i, quantity } : i
        );
      }

      const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const tax = subtotal * 0.1;
      const shipping = subtotal > 500 ? 0 : 50;
      const total = subtotal + tax + shipping - state.cart.discount;

      return {
        cart: {
          ...state.cart,
          items,
          subtotal,
          tax,
          shipping,
          total,
        },
      };
    }),

  applyCoupon: (couponCode: string, discountAmount: number) =>
    set((state) => {
      const total = state.cart.subtotal + state.cart.tax + state.cart.shipping - discountAmount;

      return {
        cart: {
          ...state.cart,
          discount: discountAmount,
          total,
        },
      };
    }),

  clearCart: () =>
    set({
      cart: initialCart,
    }),

  calculateTotals: () => set((state) => {
    const subtotal = state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.1;
    const shipping = subtotal > 500 ? 0 : 50;
    const total = subtotal + tax + shipping - state.cart.discount;

    return {
      cart: {
        ...state.cart,
        subtotal,
        tax,
        shipping,
        total,
      },
    };
  }),
}));

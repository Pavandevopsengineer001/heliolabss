import { create } from 'zustand';

interface UIStore {
  isSidebarOpen: boolean;
  isSearchOpen: boolean;
  isCartOpen: boolean;
  toggleSidebar: () => void;
  toggleSearch: () => void;
  toggleCart: () => void;
  closeSidebar: () => void;
  closeSearch: () => void;
  closeCart: () => void;
}

export const useUI = create<UIStore>((set) => ({
  isSidebarOpen: false,
  isSearchOpen: false,
  isCartOpen: false,

  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

  closeSidebar: () => set({ isSidebarOpen: false }),
  closeSearch: () => set({ isSearchOpen: false }),
  closeCart: () => set({ isCartOpen: false }),
}));

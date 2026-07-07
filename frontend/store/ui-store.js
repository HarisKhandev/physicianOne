import { create } from 'zustand';

/**
 * Global UI store placeholder — no feature state.
 * Feature-specific stores will be added in later phases.
 */
export const useUIStore = create((set) => ({
  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
}));

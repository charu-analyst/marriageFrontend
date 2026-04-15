import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      role: null,

      login: (user, token) => {
        // Map backend userType to frontend role and normalize user object
        const role = user.userType === 'ADMIN' ? 'admin' : 'user';
        const normalizedUser = {
          ...user,
          _id: user.id || user._id, // Ensure _id exists
          role,
        };
        set({
          user: normalizedUser,
          token,
          isAuthenticated: true,
          role,
        });
        localStorage.setItem('authToken', token);
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          role: null,
        });
        localStorage.removeItem('authToken');
      },

      setUser: (user) => set({ user }),
    }),
    {
      name: 'auth-store',
    }
  )
);

export const useTemplateStore = create((set, get) => ({
  templates: [],
  favorites: [],
  customizations: {},

  setTemplates: (templates) => set({ templates }),
  
  addFavorite: (templateId) => {
    const { favorites } = get();
    if (!favorites.includes(templateId)) {
      set({ favorites: [...favorites, templateId] });
    }
  },

  removeFavorite: (templateId) => {
    const { favorites } = get();
    set({ favorites: favorites.filter((id) => id !== templateId) });
  },

  saveCustomization: (templateId, data) => {
    const { customizations } = get();
    set({
      customizations: {
        ...customizations,
        [templateId]: data,
      },
    });
  },

  getCustomization: (templateId) => {
    const { customizations } = get();
    return customizations[templateId] || {};
  },
}));

export const useOrderStore = create((set, get) => ({
  orders: [],
  currentOrder: null,

  setOrders: (orders) => set({ orders }),
  
  setCurrentOrder: (order) => set({ currentOrder: order }),

  addOrder: (order) => {
    const { orders } = get();
    set({ orders: [order, ...orders] });
  },
}));

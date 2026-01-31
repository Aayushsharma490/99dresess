import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockItems } from '../data/mockItems';

export const useSwapStore = create(
    persist(
        (set, get) => ({
            wallet: 0, // Wallet will be set on login
            user: null, // Current simulated user
            cart: [],   // Shopping cart
            userItems: [],
            availableItems: mockItems,
            swaps: [],
            notifications: [],

            // Auth Actions
            login: (userData) => set({ user: userData, wallet: userData.wallet }),
            logout: () => set({ user: null, wallet: 0, cart: [] }),

            // Cart Actions
            addToCart: (item) => set((state) => {
                if (state.cart.find(i => i.id === item.id)) return state;
                return { cart: [...state.cart, item] };
            }),
            removeFromCart: (itemId) => set((state) => ({
                cart: state.cart.filter(i => i.id !== itemId)
            })),
            clearCart: () => set({ cart: [] }),

            // Actions
            addToWallet: (amount) => set((state) => ({ wallet: state.wallet + amount })),

            uploadItem: (item) => set((state) => ({
                userItems: [...state.userItems, { ...item, id: Date.now(), owner: 'You', likes: 0 }]
            })),

            requestSwap: (itemId) => {
                const item = get().availableItems.find(i => i.id === itemId);
                if (!item) return;

                set((state) => ({
                    swaps: [...state.swaps, { id: Date.now(), item, status: 'pending', timestamp: Date.now() }],
                    notifications: [
                        { id: Date.now(), text: `Swap requested for ${item.title}`, type: 'info', read: false },
                        ...state.notifications
                    ]
                }));

                // Simulate response
                setTimeout(() => {
                    get().addNotification({
                        text: `Offer accepted for ${item.title}!`,
                        type: 'success'
                    });
                    set((state) => ({
                        swaps: state.swaps.map(s => s.item.id === itemId ? { ...s, status: 'accepted' } : s)
                    }));
                }, 5000);
            },

            addNotification: (notification) => set((state) => ({
                notifications: [{ id: Date.now(), read: false, ...notification }, ...state.notifications]
            })),

            markNotificationsRead: () => set((state) => ({
                notifications: state.notifications.map(n => ({ ...n, read: true }))
            })),

            // Simulation Trigger
            triggerRandomMatch: () => {
                const titles = ['Vintage Jacket', 'Boho Dress', 'Leather Bag', 'Silk Top'];
                const randomTitle = titles[Math.floor(Math.random() * titles.length)];
                get().addNotification({
                    text: `New match found: ${randomTitle}`,
                    type: 'match'
                });
            }
        }),
        {
            name: 'fashion-swap-storage',
        }
    )
);

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from './api';

const useStore = create(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            login: async (email, password) => {
                try {
                    const formData = new FormData();
                    formData.append('username', email);
                    formData.append('password', password);
                    const response = await api.post('/auth/login', formData);
                    set({
                        token: response.data.access_token,
                        isAuthenticated: true,
                        user: { email }, // Ideally decode token or fetch user profile
                    });
                    localStorage.setItem('token', response.data.access_token);
                } catch (error) {
                    throw error;
                }
            },
            logout: () => {
                set({ user: null, token: null, isAuthenticated: false });
                localStorage.removeItem('token');
            },
            // Document State
            documents: [],
            currentDocument: null,
            fetchDocuments: async () => {
                const response = await api.get('/documents/');
                set({ documents: response.data });
            },
            addDocument: (doc) => set((state) => ({ documents: [...state.documents, doc] })),
            setCurrentDocument: (doc) => set({ currentDocument: doc }),
        }),
        {
            name: 'text-intelligence-storage',
        }
    )
);

export default useStore;

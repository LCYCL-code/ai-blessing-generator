import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface HistoryItem {
  id: string;
  content: string;
  target: string;
  holiday: string;
  style: string;
  theme: string;
  createdAt: number;
}

interface AppState {
  apiKey: string;
  apiUrl: string;
  model: string;
  useMock: boolean;
  history: HistoryItem[];
  setApiKey: (key: string) => void;
  setApiUrl: (url: string) => void;
  setModel: (model: string) => void;
  setUseMock: (useMock: boolean) => void;
  addHistory: (item: Omit<HistoryItem, 'id' | 'createdAt'>) => void;
  removeHistory: (id: string) => void;
  clearHistory: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      apiKey: '',
      apiUrl: 'https://api.openai.com/v1',
      model: 'gpt-3.5-turbo',
      useMock: true,
      history: [],
      setApiKey: (apiKey) => set({ apiKey }),
      setApiUrl: (apiUrl) => set({ apiUrl }),
      setModel: (model) => set({ model }),
      setUseMock: (useMock) => set({ useMock }),
      addHistory: (item) => set((state) => ({
        history: [
          {
            ...item,
            id: Date.now().toString(),
            createdAt: Date.now(),
          },
          ...state.history,
        ].slice(0, 50), // 最多保存 50 条
      })),
      removeHistory: (id) => set((state) => ({
        history: state.history.filter((h) => h.id !== id),
      })),
      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'app-storage',
    }
  )
);

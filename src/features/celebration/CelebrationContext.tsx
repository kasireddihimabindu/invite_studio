import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { createCelebration, fetchCelebrations, type SavedCelebration } from './api';
import { type CelebrationFormData } from './types';

const STORAGE_KEY = 'invite_studio_celebrations_v1';

interface CelebrationContextValue {
  celebrations: SavedCelebration[];
  loading: boolean;
  addCelebration: (payload: CelebrationFormData) => Promise<SavedCelebration>;
}

const CelebrationContext = createContext<CelebrationContextValue | null>(null);

export function CelebrationProvider({ children }: { children: ReactNode }) {
  const [celebrations, setCelebrations] = useState<SavedCelebration[]>(() => {
    const cached = localStorage.getItem(STORAGE_KEY);
    return cached ? (JSON.parse(cached) as SavedCelebration[]) : [];
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchCelebrations()
      .then((remote) => {
        if (!active) return;
        if (remote.length > 0) {
          setCelebrations(remote);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(remote));
        }
      })
      .catch(() => {
        // Static / offline mode fallback
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function addCelebration(payload: CelebrationFormData): Promise<SavedCelebration> {
    let saved: SavedCelebration;
    try {
      saved = await createCelebration(payload);
    } catch {
      saved = { id: `cel_local_${Date.now()}`, ...payload };
    }
    setCelebrations((prev) => {
      const next = [saved, ...prev];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
    return saved;
  }

  return (
    <CelebrationContext.Provider value={{ celebrations, loading, addCelebration }}>
      {children}
    </CelebrationContext.Provider>
  );
}

export function useCelebrations() {
  const ctx = useContext(CelebrationContext);
  if (!ctx) {
    throw new Error('useCelebrations must be used inside <CelebrationProvider>');
  }
  return ctx;
}
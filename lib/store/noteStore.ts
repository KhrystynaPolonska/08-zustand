'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const initialDraft = {
  title: '',
  content: '',
  tag: 'Todo',
};

interface DraftState {
  draft: typeof initialDraft;
  setDraft: (fields: Partial<typeof initialDraft>) => void;
  clearDraft: () => void;
}

export const useNoteStore = create<DraftState>()(
  persist(
    (set) => ({
      draft: initialDraft,

      setDraft: (fields) =>
        set((state) => ({
          draft: {
            ...state.draft,
            ...fields,
          },
        })),

      clearDraft: () => set(() => ({ draft: initialDraft })),
    }),
    {
      name: 'note-draft-storage',
    }
  )
);

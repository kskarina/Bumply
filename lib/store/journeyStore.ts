import { create } from 'zustand';

type Person = 'baby' | 'mom';

interface JourneyStore {
  person: Person;
  setPerson: (person: Person) => void;
}

export const useJourneyStore = create<JourneyStore>()(set => ({
  person: 'baby',
  setPerson: person => set({ person }),
}));

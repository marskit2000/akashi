import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { Answer, GuidanceRecord } from "@/types/guidance";

type GuidanceState = {
  records: GuidanceRecord[];
  joinedAt: string | null;
  addRecord: (answer: Answer) => GuidanceRecord;
  ensureJoined: () => void;
  clearRecords: () => void;
};

export const useGuidanceStore = create<GuidanceState>()(
  persist(
    (set, get) => ({
      records: [],
      joinedAt: null,
      addRecord: (answer) => {
        const record: GuidanceRecord = {
          id: `${Date.now()}-${answer.id}`,
          answerId: answer.id,
          sentence: answer.sentence,
          createdAt: new Date().toISOString(),
        };
        set({ records: [record, ...get().records] });
        return record;
      },
      ensureJoined: () => {
        if (get().joinedAt === null) {
          set({ joinedAt: new Date().toISOString() });
        }
      },
      clearRecords: () => set({ records: [] }),
    }),
    {
      name: "akashi-guidance",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ records: state.records, joinedAt: state.joinedAt }),
    },
  ),
);

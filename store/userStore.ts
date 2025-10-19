import { create } from "zustand";
import { MetricEntry, UserProfile } from "@/types";
import { sampleMetrics } from "@/lib/mockData";

interface UserState {
  profile: UserProfile | null;
  metrics: MetricEntry[];
  setProfile: (profile: UserProfile | null) => void;
  setMetrics: (entries: MetricEntry[]) => void;
  upsertMetric: (entry: MetricEntry) => void;
  updateProfile: (partial: Partial<UserProfile>) => void;
}

export const useUserStore = create<UserState>((set) => ({
  profile: null,
  metrics: sampleMetrics,
  setProfile: (profile) => set({ profile }),
  setMetrics: (entries) => set({ metrics: entries }),
  upsertMetric: (entry) =>
    set((state) => {
      const withoutCurrent = state.metrics.filter(
        (item) => item.date !== entry.date
      );
      return { metrics: [...withoutCurrent, entry].sort(sortByDate) };
    }),
  updateProfile: (partial) =>
    set((state) => {
      if (!state.profile) {
        return {};
      }
      return { profile: { ...state.profile, ...partial } };
    })
}));

const sortByDate = (a: MetricEntry, b: MetricEntry) =>
  a.date.localeCompare(b.date);

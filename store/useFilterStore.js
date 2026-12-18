import { create } from "zustand";

/**
 * Single Zustand store managing client-side product listing filters.
 * Both search text and selected category are applied together.
 */
const useFilterStore = create((set) => ({
  search: "",
  category: "All",
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  resetFilters: () => set({ search: "", category: "All" }),
}));

export default useFilterStore;

"use client";

import useFilterStore from "@/store/useFilterStore";

/**
 * Search and category filter controls backed by the Zustand filter store.
 */
export default function FilterBar({ categories, totalCount, filteredCount }) {
  const search = useFilterStore((state) => state.search);
  const category = useFilterStore((state) => state.category);
  const setSearch = useFilterStore((state) => state.setSearch);
  const setCategory = useFilterStore((state) => state.setCategory);
  const resetFilters = useFilterStore((state) => state.resetFilters);

  const hasActiveFilters = search.trim() !== "" || category !== "All";

  return (
    <section
      aria-label="Filter products"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
        <div className="sm:col-span-6">
          <label
            htmlFor="product-search"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or category..."
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>

        <div className="sm:col-span-4">
          <label
            htmlFor="product-category-filter"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Category
          </label>
          <select
            id="product-category-filter"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <button
            type="button"
            onClick={resetFilters}
            disabled={!hasActiveFilters}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Reset
          </button>
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        Showing{" "}
        <span className="font-semibold text-slate-700 dark:text-slate-200">{filteredCount}</span> of{" "}
        <span className="font-semibold text-slate-700 dark:text-slate-200">{totalCount}</span>{" "}
        {totalCount === 1 ? "product" : "products"}
      </p>
    </section>
  );
}

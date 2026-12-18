"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import AddProductForm from "@/components/AddProductForm";
import FilterBar from "@/components/FilterBar";
import ProductList from "@/components/ProductList";
import useFilterStore from "@/store/useFilterStore";

/**
 * Coordinates product fetching, loading/error states, Zustand-powered
 * filtering, and instant UI updates when a new product is created.
 */
export default function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const search = useFilterStore((state) => state.search);
  const category = useFilterStore((state) => state.category);
  const resetFilters = useFilterStore((state) => state.resetFilters);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/products", { cache: "no-store" });
      const payload = await response.json();

      if (!response.ok) {
        setError(payload?.error || "Failed to load products.");
        return;
      }

      setProducts(Array.isArray(payload) ? payload : []);
    } catch {
      setError(
        "Unable to reach the server. Check that Next.js and PostgreSQL are running."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Build unique category dropdown options with "All" first.
  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((item) => item.category)))
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b));
    return ["All", ...unique];
  }, [products]);

  // Filter client-side by both the search text and selected category.
  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      if (!matchesCategory) {
        return false;
      }

      if (!normalizedSearch) {
        return true;
      }

      return (
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch)
      );
    });
  }, [products, search, category]);

  function handleProductAdded(createdProduct) {
    // Prepend so the newly created item appears first, matching ORDER BY created_at DESC.
    setProducts((prev) => [createdProduct, ...prev]);
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-4">
        <AddProductForm
          existingCategories={categories}
          onProductAdded={handleProductAdded}
        />
      </div>

      <div className="space-y-4 lg:col-span-8">
        <FilterBar
          categories={categories}
          totalCount={products.length}
          filteredCount={filteredProducts.length}
        />

        {loading && (
          <div
            role="status"
            className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent dark:border-indigo-400 dark:border-t-transparent" />
            <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-300">
              Loading products...
            </p>
          </div>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
          >
            <p className="text-sm font-semibold">Could not load products</p>
            <p className="mt-1 text-xs text-red-700 dark:text-red-300">{error}</p>
            <button
              type="button"
              onClick={loadProducts}
              className="mt-3 rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <ProductList
            products={filteredProducts}
            totalCount={products.length}
            onResetFilters={resetFilters}
          />
        )}
      </div>
    </div>
  );
}

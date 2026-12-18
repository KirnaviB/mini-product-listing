"use client";

import { useState } from "react";

const SUGGESTED_CATEGORIES = [
  "Accessories",
  "Displays",
  "Audio",
  "Storage",
  "Networking",
];

/**
 * Form to create a new product via POST /api/products.
 * Updates the parent list immediately upon success without a full page reload.
 */
export default function AddProductForm({ existingCategories = [], onProductAdded }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Combine default suggestions with any custom categories already in the list.
  const categorySuggestions = Array.from(
    new Set([
      ...SUGGESTED_CATEGORIES,
      ...existingCategories.filter((cat) => cat !== "All"),
    ])
  ).sort((a, b) => a.localeCompare(b));

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccessMessage("");

    const trimmedName = name.trim();
    const trimmedCategory = category.trim();
    const parsedPrice = Number(price);

    // Quick client-side checks mirror the API's validation rules.
    if (!trimmedName) {
      setError("Product name is required.");
      return;
    }
    if (!trimmedCategory) {
      setError("Category is required.");
      return;
    }
    if (price.trim() === "" || !Number.isFinite(parsedPrice) || parsedPrice < 0) {
      setError("Price must be a valid number greater than or equal to 0.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          category: trimmedCategory,
          price: parsedPrice,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload?.error || "Failed to add product.");
        return;
      }

      onProductAdded(payload);
      setName("");
      setCategory("");
      setPrice("");
      setSuccessMessage(`Added "${payload.name}" to the catalog.`);
    } catch {
      setError("Network error while saving the product. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      aria-label="Add a new product"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">Add Product</h2>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        New items are saved to PostgreSQL and appear immediately.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
        <div>
          <label
            htmlFor="new-product-name"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Product Name
          </label>
          <input
            id="new-product-name"
            type="text"
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ergonomic Laptop Stand"
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
            required
          />
        </div>

        <div>
          <label
            htmlFor="new-product-category"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Category
          </label>
          <input
            id="new-product-category"
            type="text"
            list="category-suggestions"
            maxLength={50}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. Accessories"
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
            required
          />
          <datalist id="category-suggestions">
            {categorySuggestions.map((cat) => (
              <option key={cat} value={cat} />
            ))}
          </datalist>
        </div>

        <div>
          <label
            htmlFor="new-product-price"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Price (INR)
          </label>
          <input
            id="new-product-price"
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g. 1499.00"
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
            required
          />
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
          >
            {error}
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
          >
            {successMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Saving..." : "Add Product"}
        </button>
      </form>
    </section>
  );
}

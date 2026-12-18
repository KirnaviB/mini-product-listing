"use client";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatPrice(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? priceFormatter.format(numeric) : "—";
}

/**
 * Responsive product display:
 * - Card stack on mobile phones (< md)
 * - Clean table on tablets/laptops (md+)
 */
export default function ProductList({
  products,
  totalCount,
  onResetFilters,
}) {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
          {totalCount === 0
            ? "No products found in the database."
            : "No products match your current search or category filter."}
        </p>
        {totalCount > 0 && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-3 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Clear filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div>
      {/* Mobile card layout */}
      <ul className="space-y-3 md:hidden">
        {products.map((product) => (
          <li
            key={product.id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {product.name}
                </h3>
                <span className="mt-1.5 inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                  {product.category}
                </span>
              </div>
              <p className="shrink-0 text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {formatPrice(product.price)}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {/* Desktop table layout */}
      <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs md:block dark:border-slate-800 dark:bg-slate-900">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-800/60">
            <tr>
              <th
                scope="col"
                className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
              >
                Name
              </th>
              <th
                scope="col"
                className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
              >
                Category
              </th>
              <th
                scope="col"
                className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
              >
                Price
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-900">
            {products.map((product) => (
              <tr key={product.id} className="transition hover:bg-slate-50/70 dark:hover:bg-slate-800/50">
                <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-slate-100">
                  {product.name}
                </td>
                <td className="px-5 py-3.5">
                  <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                    {product.category}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {formatPrice(product.price)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

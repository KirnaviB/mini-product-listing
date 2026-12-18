import ProductCatalog from "@/components/ProductCatalog";
import ThemeToggle from "@/components/ThemeToggle";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-start sm:justify-between dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            Mini Product Listing
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Browse products stored in PostgreSQL, filter by keyword and category
            in real time, or add new items without reloading the page.
          </p>
        </div>

        <ThemeToggle />
      </header>

      <ProductCatalog />
    </main>
  );
}

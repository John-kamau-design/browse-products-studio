import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  SlidersHorizontal,
  Sun,
  Moon,
  Heart,
  X,
  MapPin,
  Store,
  RotateCcw,
  ExternalLink,
} from 'lucide-react';
import {
  CATEGORIES,
  CATALOG_PRODUCTS,
  CatalogProduct,
  CategoryFilter,
  ROUTEFORGE_BASE_URL,
  SortOption,
} from './data/catalog';
import { ProductCard } from './components/ProductCard';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [savedIds, setSavedIds] = useState<string[]>(['prod-01']);
  const [onlySaved, setOnlySaved] = useState<boolean>(false);
  const [inspectedProduct, setInspectedProduct] = useState<CatalogProduct | null>(null);
  const [drawerImgFailed, setDrawerImgFailed] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    setDrawerImgFailed(false);
  }, [inspectedProduct]);

  useEffect(() => {
    if (!inspectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectedProduct]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = CATALOG_PRODUCTS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (onlySaved && !savedIds.includes(item.id)) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.merchant.toLowerCase().includes(query) ||
        item.variantLabel.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceKsh - b.priceKsh);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceKsh - a.priceKsh);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy, savedIds, onlySaved]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('featured');
    setOnlySaved(false);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-lg font-extrabold tracking-tight">
              browse<span className="text-[var(--accent-primary)]">.</span>studio
            </span>
            <span className="rounded-md border border-[var(--border-accent)] bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[var(--accent-strong)] uppercase">
              Standalone Sandbox
            </span>
            <a
              href={ROUTEFORGE_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-bold text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
            >
              <span>routeforge.co.ke</span>
              <ExternalLink className="h-3 w-3 text-[var(--accent-primary)]" />
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-pressed={onlySaved}
              onClick={() => setOnlySaved((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                onlySaved
                  ? 'border-[var(--border-accent)] bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
              }`}
            >
              <Heart className="h-3.5 w-3.5" />
              <span>Saved ({savedIds.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-bold text-[var(--text-primary)] transition hover:border-[var(--border-accent)]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span>Daylight</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-emerald-700" />
                  <span>Forest</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-extrabold tracking-wider text-[var(--accent-strong)] uppercase">
              Curated Discovery Grid
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-4xl">
              Browse Products
            </h1>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              Clean card hierarchy, disciplined spacing, instant filtering, and direct links to{' '}
              <a
                href={ROUTEFORGE_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--accent-strong)] underline decoration-[var(--border-accent)] underline-offset-4 hover:opacity-90"
              >
                routeforge.co.ke
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative min-w-[220px] flex-1 sm:flex-initial">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[var(--text-muted)]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search item, store, or variant..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 pr-3 pl-9 text-xs font-medium text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:outline-none"
              />
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-xs font-bold text-[var(--text-primary)] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
          <div role="group" aria-label="Product categories" className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-semibold text-[var(--text-muted)]">
            Showing {filteredProducts.length} of {CATALOG_PRODUCTS.length} items
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="my-12 flex flex-col items-center justify-center rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-14 text-center">
            <p className="text-base font-extrabold">No matching products in this view</p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Try clearing your search query or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-extrabold text-[var(--accent-contrast)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          </div>
        ) : (
          <section
            aria-label="Product catalog grid"
            className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isSaved={savedIds.includes(product.id)}
                onToggleSave={toggleSave}
                onInspect={setInspectedProduct}
              />
            ))}
          </section>
        )}
      </main>

      <footer className="mt-12 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6 lg:px-8">
          <span>Browse Products Studio · Independent UI Exploration</span>
          <a
            href={ROUTEFORGE_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-[var(--accent-strong)] hover:underline"
          >
            <span>Visit routeforge.co.ke</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>

      {inspectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={inspectedProduct.title}
          className="fixed inset-0 z-50 flex items-end justify-end bg-black/60 backdrop-blur-xs sm:items-stretch"
          onClick={() => setInspectedProduct(null)}
        >
          <div
            className="w-full max-w-md overflow-y-auto border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:border-t-0 sm:border-l"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <span className="text-xs font-extrabold tracking-wider text-[var(--accent-strong)] uppercase">
                {inspectedProduct.category}
              </span>
              <button
                type="button"
                onClick={() => setInspectedProduct(null)}
                aria-label="Close product preview"
                className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {inspectedProduct.imageUrl && !drawerImgFailed && (
              <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]">
                <img
                  src={inspectedProduct.imageUrl}
                  alt={inspectedProduct.title}
                  onError={() => setDrawerImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <h2 className="mt-5 text-xl font-extrabold">{inspectedProduct.title}</h2>
            <p className="mt-1 text-2xl font-extrabold text-[var(--accent-primary)]">
              KSh {inspectedProduct.priceKsh.toLocaleString()}
            </p>

            <div className="mt-5 space-y-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4 text-xs">
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <Store className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>Merchant: {inspectedProduct.merchant}</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <MapPin className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>Dispatch Corridor: {inspectedProduct.corridor}</span>
              </div>
            </div>

            <p className="mt-4 text-xs text-[var(--text-muted)]">
              Variant Specification:{' '}
              <strong className="text-[var(--text-primary)]">{inspectedProduct.variantLabel}</strong>
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={inspectedProduct.routeForgeUrl || ROUTEFORGE_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-extrabold text-[var(--accent-contrast)] transition hover:opacity-90"
              >
                <span>Open on routeforge.co.ke</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
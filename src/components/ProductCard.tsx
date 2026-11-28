import { useState, useEffect } from 'react';
import {
  Heart,
  Star,
  ArrowUpRight,
  Armchair,
  UtensilsCrossed,
  Sparkles,
  ShoppingBag,
  Lamp,
  Boxes,
} from 'lucide-react';
import { CatalogProduct } from '../data/catalog';

interface ProductCardProps {
  product: CatalogProduct;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onInspect: (product: CatalogProduct) => void;
}

function ProductGlyph({ kind }: { kind: CatalogProduct['iconKind'] }) {
  const props = {
    className: 'h-10 w-10 text-white/95 transition-transform duration-300 group-hover:scale-110',
    'aria-hidden': true as const,
  };
  switch (kind) {
    case 'chair':
      return <Armchair {...props} />;
    case 'kitchen':
      return <UtensilsCrossed {...props} />;
    case 'care':
      return <Sparkles {...props} />;
    case 'bag':
      return <ShoppingBag {...props} />;
    case 'lamp':
      return <Lamp {...props} />;
    default:
      return <Boxes {...props} />;
  }
}

export function ProductCard({ product, isSaved, onToggleSave, onInspect }: ProductCardProps) {
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  useEffect(() => {
    setImgFailed(false);
  }, [product.imageUrl]);

  const showImage = Boolean(product.imageUrl) && !imgFailed;

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-accent)] hover:shadow-xl">
      {/* Dedicated Media Header — Zero Text Collision */}
      <div>
        <div
          style={{
            background: `linear-gradient(135deg, ${product.accentFrom}33, ${product.accentTo}1a)`,
          }}
          className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-[var(--border-subtle)]"
        >
          {showImage ? (
            <img
              src={product.imageUrl}
              alt={product.title}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-black/20 shadow-inner">
              <ProductGlyph kind={product.iconKind} />
            </div>
          )}

          {product.badge && (
            <span className="absolute top-3 left-3 z-10 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)]/90 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-[var(--accent-strong)] uppercase backdrop-blur-md">
              {product.badge}
            </span>
          )}

          <button
            type="button"
            aria-label={isSaved ? `Remove ${product.title} from saved` : `Save ${product.title}`}
            aria-pressed={isSaved}
            onClick={() => onToggleSave(product.id)}
            className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] backdrop-blur-md transition hover:border-[var(--border-accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:outline-none"
          >
            <Heart
              className={`h-4 w-4 ${isSaved ? 'fill-emerald-400 text-emerald-400' : 'text-[var(--text-muted)]'}`}
            />
          </button>
        </div>

        {/* Clean Metadata Stack */}
        <div className="p-4">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--text-muted)]">
            <span className="truncate">{product.merchant}</span>
            <span className="inline-flex shrink-0 items-center gap-1 text-[var(--accent-strong)]">
              <Star className="h-3 w-3 fill-current" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <h3 className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm font-extrabold leading-snug text-[var(--text-primary)]">
            {product.title}
          </h3>

          <p className="mt-2 inline-block rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
            {product.variantLabel}
          </p>
        </div>
      </div>

      {/* Price & Action Footer */}
      <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-4 py-3">
        <div>
          <p className="text-sm font-extrabold tabular-nums text-[var(--text-primary)]">
            KSh {product.priceKsh.toLocaleString()}
          </p>
          {product.compareAtKsh && (
            <p className="text-[11px] tabular-nums text-[var(--text-muted)] line-through">
              KSh {product.compareAtKsh.toLocaleString()}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onInspect(product)}
          className="inline-flex items-center gap-1 rounded-xl bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-extrabold text-[var(--accent-contrast)] transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:outline-none"
        >
          <span>View</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
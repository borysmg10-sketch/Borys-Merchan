import React, { useMemo, useState } from 'react';
import { CategoryId, Product } from '../types/store';
import { ResilientProductImage } from '../components/BrandVisuals';

interface CatalogScreenProps {
  products: Product[];
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const CATALOG_TABS: { id: CategoryId; label: string }[] = [
  { id: 'todo', label: 'Todos' },
  { id: 'refrigeracion', label: 'Refrigeración' },
  { id: 'lavado', label: 'Lavado' },
  { id: 'cocina', label: 'Cocina' },
  { id: 'climatizacion', label: 'Climatización' },
  { id: 'pequenos', label: 'Pequeños Electro' },
];

export const CatalogScreen: React.FC<CatalogScreenProps> = ({
  products,
  onOpenProduct,
  onAddToCart,
}) => {
  const [category, setCategory] = useState<CategoryId>('todo');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>(
    'featured'
  );

  const filtered = useMemo(() => {
    const list =
      category === 'todo'
        ? [...products]
        : products.filter((p) => p.category === category);

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, category, sortBy]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-xl md:text-2xl text-on-surface">
            Catálogo Completo ElectroHogar
          </h1>
          <p className="text-xs md:text-sm text-on-surface-variant">
            {filtered.length} electrodomésticos con garantía oficial de fábrica
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="catalog-sort" className="text-xs text-on-surface-variant">
            Ordenar:
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="h-9 px-3 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs font-medium text-on-surface focus:outline-none"
          >
            <option value="featured">Destacados</option>
            <option value="price-asc">Menor precio</option>
            <option value="price-desc">Mayor precio</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATALOG_TABS.map((tab) => {
          const active = category === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`h-9 px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-primary text-on-primary shadow-xs'
                  : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant/25 hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
        {filtered.map((product) => (
          <div
            key={product.id}
            onClick={() => onOpenProduct(product)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenProduct(product);
              }
            }}
            className="bg-surface-container-lowest rounded-2xl p-3.5 md:p-4 shadow-sm border border-outline-variant/20 hover:shadow-md transition-all flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="relative w-full aspect-square rounded-xl bg-surface-container-low overflow-hidden mb-3 flex items-center justify-center">
                {product.discountBadge && (
                  <span className="absolute top-2 left-2 bg-secondary-container text-on-secondary text-[11px] font-bold px-2 py-0.5 rounded-md z-10">
                    {product.discountBadge}
                  </span>
                )}
                <ResilientProductImage
                  src={product.image}
                  alt={product.name}
                  visualKind={product.visualKind}
                  className="w-full h-full object-contain p-2.5"
                />
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-outline">
                {product.brand} · {product.sku}
              </div>
              <h4 className="font-display font-semibold text-sm md:text-base text-on-surface line-clamp-2 mt-0.5">
                {product.name}
              </h4>
              <p className="text-xs text-tertiary mt-1">{product.stockLabel}</p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-outline-variant/15 flex items-center justify-between gap-2">
              <div>
                <span className="text-xs text-outline line-through block tabular-nums">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="font-display font-bold text-lg text-primary tabular-nums">
                  ${product.price.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                aria-label={`Agregar ${product.shortName} al carrito`}
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(product);
                }}
                className="w-10 h-10 rounded-xl bg-secondary-container hover:bg-secondary text-on-secondary flex items-center justify-center shadow-xs transition-colors shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]">
                  add_shopping_cart
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

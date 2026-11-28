import React, { useEffect, useMemo, useState } from 'react';
import { ASSET_IMAGES, STORE_CITIES } from '../data/mockStoreData';
import { CategoryId, Product, ScreenId } from '../types/store';
import { ResilientProductImage } from '../components/BrandVisuals';

interface HomeScreenProps {
  products: Product[];
  selectedCityId: string;
  onSelectCity: (cityId: string) => void;
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onNavigate: (screen: ScreenId) => void;
}

const CATEGORIES: { id: CategoryId; label: string; icon: string }[] = [
  { id: 'todo', label: 'Todo', icon: 'apps' },
  { id: 'refrigeracion', label: 'Refrigeración', icon: 'kitchen' },
  { id: 'lavado', label: 'Lavado & Secado', icon: 'local_laundry_service' },
  { id: 'cocina', label: 'Cocina', icon: 'skillet' },
  { id: 'climatizacion', label: 'Climatización', icon: 'ac_unit' },
  { id: 'pequenos', label: 'Pequeños Electro', icon: 'coffee_maker' },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  products,
  selectedCityId,
  onSelectCity,
  onOpenProduct,
  onAddToCart,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('todo');
  const [secondsLeft, setSecondsLeft] = useState(4 * 3600 + 18 * 60 + 22);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const [showCityModal, setShowCityModal] = useState(false);
  const [showUtilityModal, setShowUtilityModal] = useState<'voice' | 'barcode' | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 4 * 3600 + 18 * 60 + 22));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const formattedCountdown = useMemo(() => {
    const hrs = Math.floor(secondsLeft / 3600);
    const mins = Math.floor((secondsLeft % 3600) / 60);
    const secs = secondsLeft % 60;
    return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
  }, [secondsLeft]);

  const activeCity = useMemo(
    () => STORE_CITIES.find((c) => c.id === selectedCityId) || STORE_CITIES[0],
    [selectedCityId]
  );

  // Show the 4 primary flash deals by default, or filtered results when searching/filtering
  const visibleProducts = useMemo(() => {
    const base =
      selectedCategory === 'todo' && !searchQuery.trim()
        ? products.slice(0, 4)
        : products.filter((p) => {
            const matchesCategory =
              selectedCategory === 'todo' || p.category === selectedCategory;
            const q = searchQuery.trim().toLowerCase();
            const matchesSearch =
              !q ||
              p.name.toLowerCase().includes(q) ||
              p.brand.toLowerCase().includes(q) ||
              p.sku.toLowerCase().includes(q);
            return matchesCategory && matchesSearch;
          });
    return base;
  }, [products, selectedCategory, searchQuery]);

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedProductId(product.id);
    window.setTimeout(() => {
      setAddedProductId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  return (
    <div className="flex flex-col w-full space-y-5">
      {/* Top Search & Delivery Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
        <div className="lg:col-span-7">
          <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/25 flex items-center px-3.5 py-2 gap-2.5 h-12 focus-within:border-primary transition-colors">
            <span className="material-symbols-outlined text-primary text-[22px] shrink-0">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar lavadoras, neveras, freidoras..."
              aria-label="Buscar electrodomésticos"
              className="bg-transparent w-full text-on-surface text-sm placeholder:text-outline focus:outline-none truncate"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Limpiar búsqueda"
                onClick={() => setSearchQuery('')}
                className="w-8 h-8 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label="Búsqueda por voz"
                onClick={() => setShowUtilityModal('voice')}
                className="w-9 h-9 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-high active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-[20px]">mic</span>
              </button>
              <button
                type="button"
                aria-label="Escanear código de barras"
                onClick={() => setShowUtilityModal('barcode')}
                className="w-9 h-9 flex items-center justify-center rounded-full text-primary hover:bg-surface-container-high active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-[20px]">barcode_scanner</span>
              </button>
            </div>
          </div>
        </div>

        {/* Delivery Guarantee Micro Banner */}
        <div className="lg:col-span-5">
          <button
            type="button"
            onClick={() => setShowCityModal(true)}
            className="w-full flex items-center justify-between bg-surface-container-low hover:bg-surface-container px-4 py-2.5 h-12 rounded-xl border border-outline-variant/20 transition-colors text-left"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="material-symbols-outlined text-secondary text-[19px] shrink-0">
                location_on
              </span>
              <span className="text-xs md:text-sm text-on-surface truncate">
                Entrega en <strong className="font-semibold text-primary">{activeCity.name}</strong>
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-tertiary shrink-0 pl-2">
              <span className="material-symbols-outlined material-symbols-filled text-[16px] text-tertiary-container">
                bolt
              </span>
              <span className="text-xs font-semibold text-tertiary whitespace-nowrap">
                {activeCity.eta}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Hero Promo Banner */}
      <section className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-br from-primary via-primary-container to-[#07265c] text-on-primary shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch min-h-[190px] md:min-h-[240px]">
          <div className="md:col-span-7 p-5 md:p-8 flex flex-col justify-between gap-4 z-10">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-secondary-fixed">
                <span className="material-symbols-outlined text-[16px] text-secondary-container">
                  local_fire_department
                </span>
                <span>Cyber Hogar</span>
                <span aria-hidden="true">·</span>
                <span className="text-primary-fixed">Válido hoy</span>
              </div>
              <h1 className="font-display font-bold text-2xl md:text-4xl text-white leading-tight text-balance">
                Hasta <span className="text-secondary-fixed">40% OFF</span> en Gran Electro
              </h1>
              <p className="text-xs md:text-sm text-primary-fixed-dim max-w-md leading-relaxed">
                Envío e Instalación Gratis hoy en referencias seleccionadas con respaldo oficial de fábrica.
              </p>
            </div>
            <div className="flex items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onOpenProduct(products[0])}
                className="bg-secondary-container hover:bg-secondary text-on-secondary text-sm font-semibold px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              >
                <span>Aprovechar</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('catalogo')}
                className="text-xs md:text-sm font-medium text-primary-fixed hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Ver catálogo completo
              </button>
            </div>
          </div>

          <div className="hidden md:block md:col-span-5 relative overflow-hidden">
            <img
              src={ASSET_IMAGES.heroCombo}
              alt="Combo Nevera French Door y Lavadora Carga Frontal ElectroHogar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-container/80 via-transparent to-transparent" />
          </div>

          {/* Mobile compact visual accent */}
          <div className="md:hidden absolute right-2 bottom-2 w-28 h-28 rounded-xl overflow-hidden opacity-90 pointer-events-none shadow-sm border border-white/15">
            <img
              src={ASSET_IMAGES.heroCombo}
              alt="Electrodomésticos Cyber Hogar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="w-full">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="font-display font-semibold text-sm md:text-base text-on-surface">
            Categorías
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('catalogo')}
            className="text-xs md:text-sm font-medium text-primary hover:underline flex items-center gap-0.5 whitespace-nowrap shrink-0"
          >
            <span>Ver catálogo</span>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`category-chip shrink-0 h-10 px-4 rounded-xl flex items-center gap-2 text-xs md:text-sm font-medium transition-all whitespace-nowrap active:scale-95 ${
                  active
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant/30 hover:border-primary/40 hover:text-primary'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${
                    active ? 'text-on-primary' : 'text-primary'
                  }`}
                >
                  {cat.icon}
                </span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Flash Deals Section */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-secondary-container text-on-secondary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">timer</span>
            </div>
            <div>
              <h3 className="font-display font-bold text-lg md:text-xl text-on-surface leading-tight">
                Ofertas Relámpago
              </h3>
              <p className="text-xs font-medium text-secondary">
                Stock en tiempo real · {activeCity.metro}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 bg-surface-container-high px-3 py-1.5 rounded-lg text-primary font-mono font-bold text-xs md:text-sm tabular-nums shrink-0">
            <span className="material-symbols-outlined text-[16px] text-secondary">schedule</span>
            <span>{formattedCountdown}</span>
          </div>
        </div>

        {visibleProducts.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-2xl p-8 text-center border border-outline-variant/25 space-y-2">
            <span className="material-symbols-outlined text-4xl text-outline">search_off</span>
            <p className="font-display font-semibold text-on-surface">
              No encontramos electrodomésticos con "{searchQuery}"
            </p>
            <p className="text-xs text-on-surface-variant">
              Intenta con otro término o restablece los filtros para ver nuestras ofertas activas.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('todo');
              }}
              className="mt-2 px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-semibold"
            >
              Mostrar todo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {visibleProducts.map((product) => {
              const isJustAdded = addedProductId === product.id;
              return (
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
                  className="bg-surface-container-lowest rounded-2xl p-3 md:p-4 shadow-sm border border-outline-variant/20 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between relative group cursor-pointer text-left"
                >
                  <div>
                    {/* Thumbnail & Single Top Tag */}
                    <div className="relative w-full aspect-square rounded-xl bg-surface-container-low overflow-hidden mb-3 flex items-center justify-center">
                      {product.discountBadge && (
                        <span
                          className={`absolute top-2 left-2 text-[11px] font-bold px-2 py-0.5 rounded-md z-10 flex items-center gap-1 ${
                            product.badgeType === 'warning'
                              ? 'bg-error text-on-error'
                              : product.badgeType === 'smart'
                              ? 'bg-primary text-on-primary'
                              : product.badgeType === 'eco'
                              ? 'bg-tertiary text-on-tertiary'
                              : 'bg-secondary-container text-on-secondary'
                          }`}
                        >
                          {product.badgeType === 'warning' && (
                            <span className="material-symbols-outlined text-[12px]">warning</span>
                          )}
                          {product.discountBadge}
                        </span>
                      )}
                      <ResilientProductImage
                        src={product.image}
                        alt={product.name}
                        visualKind={product.visualKind}
                        className="w-full h-full object-contain p-2"
                      />
                    </div>

                    {/* Clean Unboxed Metadata */}
                    <div className="flex items-center gap-1.5 text-[11px] font-medium mb-1">
                      <span
                        className={
                          product.stockTone === 'low' ? 'text-error font-semibold' : 'text-tertiary'
                        }
                      >
                        {product.stockLabel}
                      </span>
                      <span aria-hidden="true" className="text-outline-variant">
                        ·
                      </span>
                      <span className="uppercase tracking-wider text-outline font-semibold">
                        {product.brand}
                      </span>
                    </div>

                    <h4 className="font-display font-semibold text-sm md:text-[15px] text-on-surface line-clamp-2 leading-snug">
                      {product.name}
                    </h4>
                  </div>

                  <div className="mt-3 pt-2 border-t border-outline-variant/15">
                    <span className="text-xs text-outline line-through tabular-nums">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="font-display font-bold text-lg md:text-xl text-primary tabular-nums leading-none">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] font-medium block mt-1 ${
                        product.stockTone === 'low' ? 'text-secondary' : 'text-tertiary-container'
                      }`}
                    >
                      {product.installmentText}
                    </span>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-on-surface-variant flex items-center gap-1 truncate">
                        {product.specBadgeIcon && (
                          <span className="material-symbols-outlined text-[14px] text-primary">
                            {product.specBadgeIcon}
                          </span>
                        )}
                        <span className="truncate">{product.specBadge}</span>
                      </span>

                      <button
                        type="button"
                        aria-label={`Agregar ${product.shortName} al carrito`}
                        onClick={(e) => handleQuickAdd(e, product)}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm active:scale-90 transition-all shrink-0 ${
                          isJustAdded
                            ? 'bg-tertiary-container text-on-tertiary'
                            : 'bg-secondary-container hover:bg-secondary text-on-secondary'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          {isJustAdded ? 'check' : 'add_shopping_cart'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Trust & Extended Warranty Fast Action Card */}
      <section className="bg-surface-container-low rounded-2xl p-4 md:p-5 border border-outline-variant/25 flex items-center justify-between gap-4">
        <div className="flex items-start md:items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-[24px]">verified_user</span>
          </div>
          <div className="min-w-0">
            <h4 className="font-display font-semibold text-sm md:text-base text-on-surface leading-snug">
              Garantía Total ElectroHogar
            </h4>
            <p className="text-xs md:text-sm text-on-surface-variant mt-0.5 line-clamp-2">
              Devoluciones protegidas hasta 30 días y cobertura extendida directa de fábrica en todo el país.
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Conocer más sobre garantías"
          onClick={() => onNavigate('garantias-y-soporte')}
          className="w-11 h-11 rounded-xl bg-surface-container-highest hover:bg-primary hover:text-on-primary text-primary flex items-center justify-center shrink-0 transition-colors"
        >
          <span className="material-symbols-outlined text-[22px]">arrow_forward</span>
        </button>
      </section>

      {/* City Picker Modal */}
      {showCityModal && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setShowCityModal(false)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-base text-on-surface">
                  Selecciona tu ciudad de entrega
                </h3>
                <p className="text-xs text-on-surface-variant">
                  Actualizamos inventario y tiempos de envío en vivo
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCityModal(false)}
                className="w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="space-y-2">
              {STORE_CITIES.map((city) => {
                const selected = city.id === selectedCityId;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => {
                      onSelectCity(city.id);
                      setShowCityModal(false);
                    }}
                    className={`w-full p-3.5 rounded-xl text-left flex items-center justify-between border transition-colors ${
                      selected
                        ? 'bg-surface-container-high border-primary'
                        : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                    }`}
                  >
                    <div>
                      <div className="font-display font-semibold text-sm text-on-surface">
                        {city.name}
                      </div>
                      <div className="text-xs text-on-surface-variant mt-0.5">
                        {city.storeBranch}
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-tertiary whitespace-nowrap pl-2">
                      {city.eta}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Voice / Barcode Quick Lookup Modal */}
      {showUtilityModal && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setShowUtilityModal(null)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  {showUtilityModal === 'voice' ? 'mic' : 'barcode_scanner'}
                </span>
                <h3 className="font-display font-bold text-base text-on-surface">
                  {showUtilityModal === 'voice'
                    ? 'Búsqueda rápida por voz'
                    : 'Consulta rápida por SKU / Código'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowUtilityModal(null)}
                className="w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <p className="text-xs text-on-surface-variant">
              {showUtilityModal === 'voice'
                ? 'Selecciona una sugerencia de búsqueda frecuente para filtrar al instante:'
                : 'Prueba un código SKU de etiqueta de tienda para ir directo al electrodoméstico:'}
            </p>
            <div className="grid grid-cols-1 gap-2">
              {[
                { label: 'Nevera No Frost Inverter (SKU: EH-98241)', query: 'Nevera' },
                { label: 'Lavadora LG 20kg AI DD (SKU: EH-77412)', query: 'Lavadora' },
                { label: 'Freidora de Aire Philips 7.2L (SKU: EH-43108)', query: 'Freidora' },
              ].map((preset) => (
                <button
                  key={preset.query}
                  type="button"
                  onClick={() => {
                    setSearchQuery(preset.query);
                    setShowUtilityModal(null);
                  }}
                  className="w-full p-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-left text-xs font-medium text-on-surface flex items-center justify-between"
                >
                  <span>{preset.label}</span>
                  <span className="material-symbols-outlined text-[18px] text-primary">
                    arrow_forward
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

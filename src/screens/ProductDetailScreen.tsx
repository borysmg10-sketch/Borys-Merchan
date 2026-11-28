import React, { useState } from 'react';
import { ASSET_IMAGES, STORE_CITIES } from '../data/mockStoreData';
import { Product, WarrantyPlan } from '../types/store';
import {
  FridgeDispenserDetailGraphic,
  ResilientProductImage,
} from '../components/BrandVisuals';

interface ProductDetailScreenProps {
  product: Product;
  selectedCityId: string;
  onSelectCity: (cityId: string) => void;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onAddAndGoToCart: (product: Product, quantity: number, warranty: WarrantyPlan) => void;
  onShowToast: (message: string) => void;
}

export const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({
  product,
  selectedCityId,
  onSelectCity,
  isFavorite,
  onToggleFavorite,
  onAddAndGoToCart,
  onShowToast,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [warrantyPlan, setWarrantyPlan] = useState<WarrantyPlan>('basic');
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    cap: true,
  });
  const [showTechChat, setShowTechChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<
    { sender: 'tech' | 'user'; text: string }[]
  >([
    {
      sender: 'tech',
      text: `Hola, soy Andrés del equipo técnico certificado. ¿Tienes alguna duda sobre las medidas, voltaje 110V o punto de agua para tu ${product.shortName}?`,
    },
  ]);

  const activeCity =
    STORE_CITIES.find((c) => c.id === selectedCityId) || STORE_CITIES[0];

  const totalSlides = 3;

  const handleCycleCity = () => {
    const idx = STORE_CITIES.findIndex((c) => c.id === selectedCityId);
    const next = STORE_CITIES[(idx + 1) % STORE_CITIES.length];
    onSelectCity(next.id);
    onShowToast(`Disponibilidad actualizada para ${next.metro}`);
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSendTechQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const question = chatInput.trim();
    setChatMessages((prev) => [
      ...prev,
      { sender: 'user', text: question },
      {
        sender: 'tech',
        text: 'Confirmado: la instalación básica incluye nivelación, verificación de voltaje 110V/60Hz y conexión al punto de agua existente sin costo adicional.',
      },
    ]);
    setChatInput('');
  };

  const subtotalPreview =
    product.price * quantity + (warrantyPlan === 'full' ? 39.99 : 0);

  return (
    <div className="flex flex-col w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Visual Carousel & Technical Specs */}
        <div className="lg:col-span-7 space-y-5">
          {/* Interactive Visual Carousel */}
          <div className="relative w-full rounded-2xl overflow-hidden bg-surface-container-lowest shadow-sm border border-outline-variant/20">
            <div
              className="flex transition-transform duration-300 ease-out w-full"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {/* Slide 1 */}
              <div className="w-full shrink-0 flex items-center justify-center p-6 bg-surface-container-lowest min-h-[280px] md:min-h-[380px]">
                <ResilientProductImage
                  src={product.image}
                  alt={`${product.name} Vista Frontal`}
                  visualKind={product.visualKind}
                  className="w-full h-64 md:h-80 object-contain"
                />
              </div>

              {/* Slide 2 */}
              <div className="w-full shrink-0 flex items-center justify-center p-6 bg-surface-container-lowest min-h-[280px] md:min-h-[380px]">
                {product.visualKind === 'fridge' ? (
                  <ResilientProductImage
                    src={ASSET_IMAGES.fridgeInterior}
                    alt="Nevera Vista Interior Espaciosa con iluminación LED"
                    visualKind="fridge"
                    className="w-full h-64 md:h-80 object-contain rounded-xl"
                  />
                ) : (
                  <div className="w-full h-64 md:h-80 rounded-xl bg-surface-container-low p-6 flex flex-col items-center justify-center text-center gap-3">
                    <span className="material-symbols-outlined text-5xl text-primary">
                      verified_user
                    </span>
                    <h3 className="font-display font-bold text-lg text-on-surface">
                      {product.warrantySummary}
                    </h3>
                    <p className="text-sm text-on-surface-variant max-w-sm">
                      Cada unidad pasa inspección multipunto en bodega central antes del despacho a tu domicilio.
                    </p>
                  </div>
                )}
              </div>

              {/* Slide 3 */}
              <div className="w-full shrink-0 flex items-center justify-center p-4 md:p-6 bg-surface-container-lowest min-h-[280px] md:min-h-[380px]">
                {product.visualKind === 'fridge' ? (
                  <FridgeDispenserDetailGraphic />
                ) : (
                  <div className="w-full h-64 md:h-80 rounded-xl bg-gradient-to-br from-primary to-primary-container text-white p-6 flex flex-col justify-between">
                    <span className="text-xs font-mono uppercase tracking-widest text-primary-fixed">
                      Servicio Certificado
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-xl">
                        Instalación y prueba en sitio
                      </h3>
                      <p className="text-sm text-primary-fixed-dim mt-1">
                        {product.deliverySummary}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Efficiency Badge */}
            <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-tertiary text-on-tertiary px-2.5 py-1 rounded-lg shadow-xs text-xs font-semibold">
              <span className="material-symbols-outlined text-[14px]">bolt</span>
              <span>{product.specBadge || 'Inverter A+++'}</span>
            </div>

            {/* Favorite Toggle */}
            <button
              type="button"
              aria-label="Guardar en favoritos"
              onClick={() => onToggleFavorite(product.id)}
              className="absolute top-3 right-3 z-10 w-11 h-11 bg-surface-container-lowest/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm border border-outline-variant/20 active:scale-95 transition-transform"
            >
              <span
                className={`material-symbols-outlined text-[22px] transition-colors ${
                  isFavorite
                    ? 'material-symbols-filled text-secondary-container'
                    : 'text-on-surface-variant'
                }`}
              >
                favorite
              </span>
            </button>

            {/* Prev / Next Desktop Controls */}
            <button
              type="button"
              aria-label="Foto anterior"
              onClick={() =>
                setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
              }
              className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface-container-lowest/90 shadow-sm items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <button
              type="button"
              aria-label="Foto siguiente"
              onClick={() => setCurrentSlide((prev) => (prev + 1) % totalSlides)}
              className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface-container-lowest/90 shadow-sm items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>

            {/* Dots Pagination */}
            <div className="absolute bottom-3 inset-x-0 flex justify-center items-center gap-1.5 z-10">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Ir a foto ${idx + 1}`}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentSlide === idx ? 'w-6 bg-primary' : 'w-2 bg-outline-variant'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Trust & Backing Line (Unboxed clean metadata) */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs md:text-sm font-medium text-primary px-1">
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[17px]">local_shipping</span>
              Envío Gratis Nacional
            </span>
            <span aria-hidden="true" className="text-outline-variant">
              ·
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined material-symbols-filled text-[17px]">
                verified
              </span>
              {product.warrantySummary}
            </span>
          </div>

          {/* Technical Specifications Accordions */}
          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-base text-on-surface px-0.5">
              Ficha de Especificaciones
            </h2>
            {product.specs.map((section) => {
              const isOpen = !!openAccordions[section.id];
              return (
                <div
                  key={section.id}
                  className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/20 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(section.id)}
                    aria-expanded={isOpen}
                    className="w-full p-4 flex items-center justify-between text-left hover:bg-surface-container-low/60 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-primary text-[20px]">
                        {section.icon}
                      </span>
                      <span className="font-display font-semibold text-sm text-on-surface">
                        {section.title}
                      </span>
                    </div>
                    <span
                      className={`material-symbols-outlined text-on-surface-variant transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 space-y-2 border-t border-outline-variant/15">
                      {section.items.map((item) => (
                        <div
                          key={item.label}
                          className="flex justify-between items-center py-1 gap-4 text-xs md:text-sm"
                        >
                          <span className="text-on-surface-variant">{item.label}</span>
                          <span className="font-medium text-on-surface text-right tabular-nums">
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Contiguous Purchase Module */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-20">
          {/* Header & SKU */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                {product.brand}
              </span>
              <span className="font-mono text-xs text-on-surface-variant">
                SKU: {product.sku}
              </span>
            </div>
            <h1 className="font-display font-bold text-2xl text-on-surface leading-tight text-balance">
              {product.name}
            </h1>
          </div>

          {/* Pricing & Installments */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/20 space-y-2">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display font-bold text-3xl text-on-surface tracking-tight tabular-nums">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-sm text-on-surface-variant line-through tabular-nums">
                ${product.originalPrice.toFixed(2)}
              </span>
              {product.discountBadge && (
                <span className="ml-auto text-xs font-bold bg-secondary-fixed text-on-secondary-fixed px-2.5 py-0.5 rounded-md">
                  {product.discountBadge}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant text-sm">
              <span className="material-symbols-outlined text-[18px] text-tertiary">
                credit_card
              </span>
              <p>
                <strong className="font-semibold text-on-surface">
                  12 cuotas sin interés
                </strong>{' '}
                de ${(product.price / 12).toFixed(2)}
              </p>
            </div>
          </div>

          {/* Store Availability */}
          <div className="bg-surface-container p-4 rounded-xl space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-on-surface">
                <span className="material-symbols-outlined text-[18px] text-primary">
                  storefront
                </span>
                <span className="font-display font-semibold text-sm">
                  Disponibilidad en Tiendas
                </span>
              </div>
              <button
                type="button"
                onClick={handleCycleCity}
                className="text-xs font-semibold text-primary flex items-center gap-1 hover:underline"
              >
                <span>Cambiar ciudad</span>
                <span className="material-symbols-outlined text-[14px]">tune</span>
              </button>
            </div>

            <div className="flex items-start gap-2.5 bg-surface-container-lowest p-3 rounded-lg">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[18px]">bolt</span>
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-on-surface">
                  Entrega express mañana
                </div>
                <div className="text-xs text-on-surface-variant truncate">
                  Disponible para {activeCity.metro}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 bg-surface-container-lowest p-3 rounded-lg">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[18px]">location_on</span>
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-on-surface">
                  Retiro inmediato hoy
                </div>
                <div className="text-xs text-on-surface-variant">
                  {activeCity.storeBranch}
                </div>
              </div>
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/20 flex items-center justify-between">
            <div>
              <span className="font-display font-semibold text-sm text-on-surface block">
                Cantidad a adquirir
              </span>
              <span className="text-xs text-on-surface-variant">
                Máximo 3 unidades por cliente
              </span>
            </div>
            <div className="flex items-center gap-1 bg-surface-container-high p-1 rounded-xl">
              <button
                type="button"
                aria-label="Restar una unidad"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-on-surface hover:bg-surface-container-highest transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">remove</span>
              </button>
              <span className="font-mono font-bold text-base text-on-surface w-8 text-center tabular-nums select-none">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Sumar una unidad"
                onClick={() => setQuantity((q) => Math.min(3, q + 1))}
                className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-on-surface hover:bg-surface-container-highest transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
              </button>
            </div>
          </div>

          {/* Warranty & Protection Plan */}
          <div className="space-y-2.5">
            <div>
              <h2 className="font-display font-bold text-base text-on-surface">
                Protección de tu Electrodoméstico
              </h2>
              <p className="text-xs text-on-surface-variant">
                Asegura tu tranquilidad con cobertura especializada autorizada
              </p>
            </div>

            <div className="space-y-2.5">
              <label
                className={`flex items-start gap-3 p-3.5 rounded-xl cursor-pointer border transition-colors ${
                  warrantyPlan === 'basic'
                    ? 'bg-surface-container-lowest border-primary shadow-sm'
                    : 'bg-surface-container-lowest border-outline-variant/25'
                }`}
              >
                <input
                  type="radio"
                  name="warranty"
                  value="basic"
                  checked={warrantyPlan === 'basic'}
                  onChange={() => setWarrantyPlan('basic')}
                  className="mt-1 w-4 h-4 accent-primary shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-semibold text-sm text-on-surface">
                      Garantía Estándar Fábrica
                    </span>
                    <span className="text-xs font-bold text-tertiary">Gratis</span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    12 meses contra defectos mecánicos o fallas de fábrica.
                  </p>
                </div>
              </label>

              <label
                className={`relative flex items-start gap-3 p-3.5 rounded-xl cursor-pointer border transition-colors ${
                  warrantyPlan === 'full'
                    ? 'bg-surface-container-high border-secondary shadow-sm'
                    : 'bg-surface-container-high/50 border-outline-variant/25'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="warranty"
                      value="full"
                      checked={warrantyPlan === 'full'}
                      onChange={() => {
                        setWarrantyPlan('full');
                        onShowToast('Protección Total agregada al resumen');
                      }}
                      className="mt-1 w-4 h-4 accent-secondary shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-semibold text-sm text-on-surface">
                          Protección Total ElectroHogar
                        </span>
                        <span className="font-mono text-sm font-bold text-secondary tabular-nums">
                          +$39.99
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant mt-1">
                        Recomendado · Cobertura contra picos de voltaje, caídas accidentales, soporte técnico 24/7 y reemplazo exprés a domicilio.
                      </p>
                    </div>
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Desktop Inline Primary Purchase Bar */}
          <div className="hidden lg:flex flex-col gap-2 pt-2">
            <div className="flex items-center justify-between text-xs text-on-surface-variant px-1">
              <span>Subtotal seleccionado</span>
              <span className="font-mono font-bold text-base text-primary tabular-nums">
                ${subtotalPreview.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Añadir al carrito"
                onClick={() => onAddAndGoToCart(product, quantity, warrantyPlan)}
                className="h-12 px-4 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-primary font-semibold text-sm flex items-center justify-center gap-2 transition-colors shrink-0"
              >
                <span className="material-symbols-outlined text-[21px]">shopping_cart</span>
                <span>Al carrito</span>
              </button>
              <button
                type="button"
                onClick={() => onAddAndGoToCart(product, quantity, warrantyPlan)}
                className="flex-1 h-12 rounded-xl bg-secondary-container hover:bg-secondary text-on-secondary font-semibold text-sm flex items-center justify-center gap-2 shadow-md active:scale-[0.99] transition-all"
              >
                <span className="material-symbols-outlined material-symbols-filled text-[20px]">
                  bolt
                </span>
                <span>Comprar Ahora</span>
              </button>
            </div>
          </div>

          {/* Technician Support Card */}
          <button
            type="button"
            onClick={() => setShowTechChat(true)}
            className="w-full text-left bg-surface-container-low hover:bg-surface-container p-4 rounded-xl flex items-center gap-3.5 transition-colors border border-outline-variant/20"
          >
            <div className="w-11 h-11 rounded-xl bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined text-[24px]">support_agent</span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-display font-semibold text-sm text-on-surface">
                ¿Dudas de instalación en tu hogar?
              </div>
              <div className="text-xs text-on-surface-variant">
                Chatea ahora con un técnico oficial certificado.
              </div>
            </div>
            <span className="material-symbols-outlined text-primary text-[20px]">
              chevron_right
            </span>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Sticky Bottom CTA Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-surface-container-lowest/95 backdrop-blur-lg px-4 py-3 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] border-t border-outline-variant/25 z-40 pb-safe">
        <div className="flex items-center gap-2.5 max-w-md mx-auto">
          <button
            type="button"
            aria-label="Añadir al carrito"
            onClick={() => onAddAndGoToCart(product, quantity, warrantyPlan)}
            className="w-14 h-12 rounded-xl bg-surface-container-high text-primary flex items-center justify-center active:scale-95 transition-transform shrink-0"
          >
            <span className="material-symbols-outlined text-[24px]">shopping_cart</span>
          </button>
          <button
            type="button"
            onClick={() => onAddAndGoToCart(product, quantity, warrantyPlan)}
            className="flex-1 h-12 rounded-xl bg-secondary-container text-on-secondary flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-md font-semibold text-sm"
          >
            <span className="material-symbols-outlined material-symbols-filled text-[20px]">
              bolt
            </span>
            <span>Comprar Ahora</span>
          </button>
        </div>
      </div>

      {/* Technician Quick Chat Modal */}
      {showTechChat && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setShowTechChat(false)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xl flex flex-col max-h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-primary text-on-primary p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[22px]">support_agent</span>
                <div>
                  <h3 className="font-display font-bold text-sm">
                    Soporte Técnico Certificado
                  </h3>
                  <p className="text-[11px] text-primary-fixed-dim">
                    Respuesta inmediata sobre instalación
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowTechChat(false)}
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="p-4 space-y-3 overflow-y-auto flex-1 bg-surface">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl text-xs leading-relaxed max-w-[85%] ${
                    msg.sender === 'tech'
                      ? 'bg-surface-container-lowest text-on-surface border border-outline-variant/20'
                      : 'bg-primary text-on-primary ml-auto'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>
            <form
              onSubmit={handleSendTechQuestion}
              className="p-3 bg-surface-container-lowest border-t border-outline-variant/20 flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Escribe medidas o consulta eléctrica..."
                className="flex-1 h-10 px-3 rounded-xl bg-surface-container-low text-xs focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 px-4 rounded-xl bg-secondary-container text-on-secondary text-xs font-semibold"
              >
                Enviar
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

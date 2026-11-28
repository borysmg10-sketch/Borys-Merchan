import React, { useState } from 'react';
import {
  CartItem,
  DeliveryAddress,
  PaymentMethod,
  ScreenId,
} from '../types/store';
import { ResilientProductImage } from '../components/BrandVisuals';

interface CartCheckoutScreenProps {
  items: CartItem[];
  addresses: DeliveryAddress[];
  selectedAddressId: string;
  onSelectAddress: (addressId: string) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onConfirmOrder: (paymentMethod: PaymentMethod, couponApplied: boolean) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const CartCheckoutScreen: React.FC<CartCheckoutScreenProps> = ({
  items,
  addresses,
  selectedAddressId,
  onSelectAddress,
  onUpdateQuantity,
  onRemoveItem,
  onConfirmOrder,
  onNavigate,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [couponApplied, setCouponApplied] = useState(true);
  const [paymentState, setPaymentState] = useState<'idle' | 'processing' | 'approved'>(
    'idle'
  );
  const [showAddressModal, setShowAddressModal] = useState(false);

  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const discount = couponApplied && subtotal > 50 ? 25.0 : 0;
  const total = Math.max(0, subtotal - discount);
  const totalItemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const handlePaymentClick = () => {
    if (items.length === 0 || paymentState !== 'idle') return;
    setPaymentState('processing');
    window.setTimeout(() => {
      setPaymentState('approved');
      window.setTimeout(() => {
        onConfirmOrder(paymentMethod, couponApplied && subtotal > 50);
      }, 650);
    }, 900);
  };

  if (items.length === 0) {
    return (
      <div className="bg-surface-container-lowest rounded-2xl p-8 md:p-12 text-center border border-outline-variant/25 max-w-lg mx-auto my-8 space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-surface-container text-primary flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-[32px]">
            remove_shopping_cart
          </span>
        </div>
        <h2 className="font-display font-bold text-xl text-on-surface">
          Tu carrito está vacío
        </h2>
        <p className="text-sm text-on-surface-variant">
          Explora nuestras ofertas relámpago en neveras, lavadoras y climatización con envío gratis.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="px-6 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors"
        >
          Explorar Electrodomésticos
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full space-y-5">
      {/* Stepper Indicator */}
      <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-outline-variant/20 max-w-2xl w-full mx-auto">
        <div className="flex items-center justify-between relative px-4">
          <div className="absolute left-10 right-10 top-4 h-1 bg-surface-container-high z-0" />
          <div
            className={`absolute left-10 top-4 h-1 bg-primary z-0 transition-all duration-300 ${
              paymentState !== 'idle' ? 'right-10' : 'w-1/2'
            }`}
          />

          <div className="flex flex-col items-center relative z-10">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-xs">
              <span className="material-symbols-outlined material-symbols-filled text-[16px]">
                check
              </span>
            </div>
            <span className="text-[11px] font-semibold text-primary mt-1">Carrito</span>
          </div>

          <div className="flex flex-col items-center relative z-10">
            <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary shadow-sm">
              <span className="material-symbols-outlined text-[16px]">local_shipping</span>
            </div>
            <span className="text-[11px] font-bold text-secondary mt-1">Despacho</span>
          </div>

          <div className="flex flex-col items-center relative z-10">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                paymentState !== 'idle'
                  ? 'bg-tertiary-container text-on-tertiary'
                  : 'bg-surface-container-high text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">credit_card</span>
            </div>
            <span className="text-[11px] font-medium text-on-surface-variant mt-1">
              Pago
            </span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Products, Address, Payment Methods */}
        <div className="lg:col-span-7 space-y-5">
          {/* Cart Items */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2 text-sm">
                <h2 className="font-display font-bold text-base text-on-surface">
                  Productos
                </h2>
                <span aria-hidden="true" className="text-outline-variant">
                  ·
                </span>
                <span className="text-xs font-semibold text-primary tabular-nums">
                  {totalItemCount} {totalItemCount === 1 ? 'ítem' : 'ítems'}
                </span>
              </div>
              <span className="text-tertiary text-xs font-medium flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">verified</span>
                Garantía directa
              </span>
            </div>

            <div className="space-y-2.5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-surface-container-lowest rounded-xl p-3.5 shadow-sm border border-outline-variant/20 flex gap-3 items-center"
                >
                  <div className="w-20 h-20 rounded-xl bg-surface-container shrink-0 relative overflow-hidden">
                    <ResilientProductImage
                      src={item.image}
                      alt={item.title}
                      visualKind={item.visualKind}
                      className="w-full h-full object-contain p-1.5"
                    />
                    {item.badge && (
                      <span className="absolute top-1 left-1 bg-tertiary-container text-on-tertiary font-mono text-[9px] font-bold px-1.5 py-0.5 rounded">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider block">
                          {item.brand}
                        </span>
                        <h3 className="font-display font-semibold text-sm text-on-surface truncate">
                          {item.title}
                        </h3>
                        {item.subtitle && (
                          <p className="text-xs text-on-surface-variant truncate">
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        aria-label={`Eliminar ${item.title}`}
                        onClick={() => onRemoveItem(item.id)}
                        className="w-8 h-8 -mr-1 -mt-1 flex items-center justify-center text-on-surface-variant hover:text-error rounded-lg transition-colors shrink-0"
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>

                    <div className="flex items-end justify-between mt-2.5">
                      <div>
                        <span className="font-display font-bold text-base md:text-lg text-primary tabular-nums">
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                        {item.quantity > 1 && (
                          <span className="text-[11px] text-on-surface-variant block tabular-nums">
                            ${item.unitPrice.toFixed(2)} c/u
                          </span>
                        )}
                      </div>

                      {item.isService ? (
                        <span className="text-xs font-semibold text-tertiary">
                          Cobertura Activa
                        </span>
                      ) : (
                        <div className="flex items-center bg-surface-container-low rounded-lg p-0.5 border border-outline-variant/20">
                          <button
                            type="button"
                            aria-label={`Disminuir cantidad de ${item.title}`}
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container-high rounded-md transition-colors"
                          >
                            <span className="material-symbols-outlined text-[16px]">
                              remove
                            </span>
                          </button>
                          <span className="font-mono font-semibold text-xs text-on-surface w-7 text-center tabular-nums select-none">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Aumentar cantidad de ${item.title}`}
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container-high rounded-md transition-colors"
                          >
                            <span className="material-symbols-outlined text-[16px]">add</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Delivery Address Section */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <h2 className="font-display font-bold text-base text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  pin_drop
                </span>
                Dirección de Entrega
              </h2>
              <button
                type="button"
                onClick={() => setShowAddressModal(true)}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Cambiar
              </button>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-outline-variant/20 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-on-surface shrink-0">
                  <span className="material-symbols-outlined text-[20px]">home</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-display font-semibold text-on-surface">
                      {selectedAddress.label}
                    </span>
                    {selectedAddress.isDefault && (
                      <>
                        <span aria-hidden="true" className="text-outline-variant">
                          ·
                        </span>
                        <span className="text-xs font-medium text-primary">
                          Predeterminada
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-xs md:text-sm text-on-surface font-medium mt-0.5">
                    {selectedAddress.street}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {selectedAddress.city} · Cel: {selectedAddress.phone}
                  </p>
                </div>
              </div>

              <div className="bg-surface-container-low rounded-lg p-3 flex gap-3 items-center">
                <div className="w-8 h-8 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed shrink-0">
                  <span className="material-symbols-outlined text-[18px]">
                    calendar_clock
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-semibold text-on-surface block">
                    Entrega Programada Express
                  </span>
                  <p className="text-[11px] text-tertiary font-medium flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-[14px]">
                      check_circle
                    </span>
                    <span>{selectedAddress.expressNote}</span>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Payment Methods */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <h2 className="font-display font-bold text-base text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  payments
                </span>
                Método de Pago
              </h2>
              <span className="text-xs text-on-surface-variant flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px] text-tertiary">
                  lock
                </span>
                Encriptado
              </span>
            </div>

            <div className="space-y-2.5">
              {/* Card */}
              <label
                className={`flex items-center justify-between p-3.5 rounded-xl cursor-pointer border transition-colors ${
                  paymentMethod === 'card'
                    ? 'bg-surface-container-high/70 border-primary shadow-sm'
                    : 'bg-surface-container-lowest border-outline-variant/20'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <input
                    type="radio"
                    name="payment_method"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="w-4 h-4 accent-primary shrink-0"
                  />
                  <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">
                      credit_card
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="font-display font-semibold text-sm text-on-surface block">
                      Tarjeta Crédito / Débito
                    </span>
                    <span className="text-xs text-on-surface-variant">
                      Hasta 12 cuotas sin interés (Visa, Mastercard, Diners Club, Banco Pichincha, Banco Guayaquil)
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0 pl-2 font-mono text-[10px] font-bold text-on-surface-variant">
                  <span>VISA</span>
                  <span>/</span>
                  <span>MC</span>
                </div>
              </label>

              {/* DeUna / PSE */}
              <label
                className={`flex items-center justify-between p-3.5 rounded-xl cursor-pointer border transition-colors ${
                  paymentMethod === 'pse'
                    ? 'bg-surface-container-high/70 border-primary shadow-sm'
                    : 'bg-surface-container-lowest border-outline-variant/20'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <input
                    type="radio"
                    name="payment_method"
                    value="pse"
                    checked={paymentMethod === 'pse'}
                    onChange={() => setPaymentMethod('pse')}
                    className="w-4 h-4 accent-primary shrink-0"
                  />
                  <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-secondary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">
                      account_balance
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="font-display font-semibold text-sm text-on-surface block">
                      DeUna / Transferencia Directa
                    </span>
                    <span className="text-xs text-on-surface-variant">
                      Paga rápido con DeUna, Banco Pichincha o Produbanco
                    </span>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-secondary shrink-0 pl-2">
                  Ágil
                </span>
              </label>

              {/* Cash on Delivery */}
              <label
                className={`flex items-center justify-between p-3.5 rounded-xl cursor-pointer border transition-colors ${
                  paymentMethod === 'cod'
                    ? 'bg-surface-container-high/70 border-primary shadow-sm'
                    : 'bg-surface-container-lowest border-outline-variant/20'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <input
                    type="radio"
                    name="payment_method"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="w-4 h-4 accent-primary shrink-0"
                  />
                  <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-tertiary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">
                      point_of_sale
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="font-display font-semibold text-sm text-on-surface block">
                      Pago Contra Entrega
                    </span>
                    <span className="text-xs text-on-surface-variant">
                      Paga en efectivo o tarjeta con datáfono al recibir en casa
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant text-[20px] shrink-0">
                  chevron_right
                </span>
              </label>
            </div>
          </section>
        </div>

        {/* Right Column: Order Summary & Confirm CTA */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-20">
          <section className="bg-surface-container-lowest rounded-2xl p-4 md:p-5 shadow-sm border border-outline-variant/20 space-y-3">
            <h2 className="font-display font-bold text-base text-on-surface">
              Resumen del Pedido
            </h2>

            <div className="flex items-center justify-between text-sm text-on-surface-variant">
              <span>Subtotal electrodomésticos</span>
              <span className="font-mono font-medium text-on-surface tabular-nums">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm text-tertiary">
              <button
                type="button"
                onClick={() => setCouponApplied((prev) => !prev)}
                className="flex items-center gap-1.5 hover:underline text-left"
              >
                <span className="material-symbols-outlined text-[16px]">sell</span>
                <span>
                  Cupón HOGAREXPRESS{' '}
                  <span className="text-[11px] text-on-surface-variant">
                    ({couponApplied ? 'aplicado' : 'aplicar'})
                  </span>
                </span>
              </button>
              <span className="font-mono font-semibold tabular-nums">
                {discount > 0 ? `-$${discount.toFixed(2)}` : '$0.00'}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm text-on-surface-variant">
              <span>Envío especializado</span>
              <span className="text-tertiary font-bold uppercase tracking-wider text-xs">
                GRATIS
              </span>
            </div>

            <div className="pt-2 bg-surface-container-low p-3.5 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-xs text-on-surface-variant block">
                  Total a Facturar
                </span>
                {discount > 0 && (
                  <span className="text-xs text-tertiary font-medium">
                    Ahorraste ${discount.toFixed(2)} hoy
                  </span>
                )}
              </div>
              <span className="font-display font-bold text-2xl text-primary tabular-nums">
                ${total.toFixed(2)}
              </span>
            </div>
          </section>

          <div className="flex items-center justify-center gap-2 text-on-surface-variant text-xs">
            <span className="material-symbols-outlined text-[16px] text-primary">
              verified_user
            </span>
            <span>Compra Protegida · Garantía Oficial ElectroHogar</span>
          </div>

          {/* Single Responsive Confirm CTA Container (Sticky Bottom on Mobile, Inline on Desktop) */}
          <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md px-4 py-3 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] border-t border-outline-variant/25 lg:static lg:bg-transparent lg:backdrop-blur-none lg:px-0 lg:py-0 lg:shadow-none lg:border-t-0">
            <div className="max-w-md mx-auto lg:max-w-none flex flex-col gap-1.5">
              <button
                type="button"
                disabled={paymentState !== 'idle'}
                onClick={handlePaymentClick}
                className={`w-full h-12 px-4 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all ${
                  paymentState === 'approved'
                    ? 'bg-tertiary-container text-on-tertiary'
                    : 'bg-secondary-container hover:bg-secondary active:scale-[0.99] text-on-secondary'
                }`}
              >
                {paymentState === 'idle' && (
                  <>
                    <span className="material-symbols-outlined material-symbols-filled text-[20px]">
                      lock
                    </span>
                    <span>Confirmar y Pagar ${total.toFixed(2)}</span>
                  </>
                )}
                {paymentState === 'processing' && (
                  <>
                    <span className="material-symbols-outlined animate-spin text-[20px]">
                      progress_activity
                    </span>
                    <span>Procesando pago seguro...</span>
                  </>
                )}
                {paymentState === 'approved' && (
                  <>
                    <span className="material-symbols-outlined text-[20px]">check</span>
                    <span>¡Pago Aprobado!</span>
                  </>
                )}
              </button>
              <div className="flex items-center justify-center gap-1.5 text-on-surface-variant text-[11px]">
                <span className="material-symbols-outlined text-[13px] text-tertiary">
                  check_circle
                </span>
                <span>Transacción segura cifrada SSL 256-bit</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Address Picker Modal */}
      {showAddressModal && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setShowAddressModal(false)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-base text-on-surface">
                Seleccionar dirección de entrega
              </h3>
              <button
                type="button"
                onClick={() => setShowAddressModal(false)}
                className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="space-y-2.5">
              {addresses.map((addr) => {
                const selected = addr.id === selectedAddress.id;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => {
                      onSelectAddress(addr.id);
                      setShowAddressModal(false);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors ${
                      selected
                        ? 'bg-surface-container-high border-primary'
                        : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                    }`}
                  >
                    <div className="font-display font-semibold text-sm text-on-surface">
                      {addr.label}
                    </div>
                    <div className="text-xs text-on-surface-variant mt-0.5">
                      {addr.street}
                    </div>
                    <div className="text-[11px] text-primary font-medium mt-1">
                      {addr.city} · {addr.phone}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

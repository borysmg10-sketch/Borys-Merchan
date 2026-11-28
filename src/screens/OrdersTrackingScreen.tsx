import React, { useMemo, useState } from 'react';
import { Order } from '../types/store';
import {
  ResilientProductImage,
  TechnicianAvatarBadge,
} from '../components/BrandVisuals';

interface OrdersTrackingScreenProps {
  orders: Order[];
  onReportDamage: (order: Order) => void;
  onRequestWarranty: (order: Order) => void;
  onBuyAgain: (order: Order) => void;
}

export const OrdersTrackingScreen: React.FC<OrdersTrackingScreenProps> = ({
  orders,
  onReportDamage,
  onRequestWarranty,
  onBuyAgain,
}) => {
  const [filter, setFilter] = useState<'active' | 'delivered' | 'cancelled'>('active');
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);
  const [carrierModalOrder, setCarrierModalOrder] = useState<Order | null>(null);
  const [showAllHistory, setShowAllHistory] = useState(false);

  const activeOrders = useMemo(
    () => orders.filter((o) => o.status === 'active'),
    [orders]
  );
  const deliveredOrders = useMemo(
    () => orders.filter((o) => o.status === 'delivered'),
    [orders]
  );
  const cancelledOrders = useMemo(
    () => orders.filter((o) => o.status === 'cancelled'),
    [orders]
  );

  const primaryActive = activeOrders[0];

  return (
    <div className="flex flex-col w-full space-y-5">
      {/* Top Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        <button
          type="button"
          onClick={() => setFilter('active')}
          className={`flex items-center gap-1.5 px-4 h-10 rounded-xl text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 transition-all ${
            filter === 'active'
              ? 'bg-primary text-on-primary shadow-sm'
              : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">local_shipping</span>
          <span>Activos ({activeOrders.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setFilter('delivered')}
          className={`flex items-center gap-1.5 px-4 h-10 rounded-xl text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 transition-all ${
            filter === 'delivered'
              ? 'bg-primary text-on-primary shadow-sm'
              : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">history</span>
          <span>Historial ({deliveredOrders.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setFilter('cancelled')}
          className={`flex items-center gap-1.5 px-4 h-10 rounded-xl text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 transition-all ${
            filter === 'cancelled'
              ? 'bg-primary text-on-primary shadow-sm'
              : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">cancel</span>
          <span>Cancelados ({cancelledOrders.length})</span>
        </button>
      </div>

      {/* Active Tab View */}
      {filter === 'active' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Live Tracking */}
          <div className="lg:col-span-7 space-y-4">
            {primaryActive ? (
              <>
                {/* Active Delivery Banner */}
                <div className="relative overflow-hidden bg-primary-container text-on-primary rounded-2xl p-4 md:p-5 shadow-md flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 z-10 min-w-0">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary-fixed text-on-primary-fixed shrink-0">
                      <span className="material-symbols-outlined text-[22px]">
                        electric_bolt
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-sm md:text-base text-white">
                        ¡Tu pedido está en camino!
                      </div>
                      <div className="text-xs text-primary-fixed-dim truncate">
                        Llegada estimada: {primaryActive.etaText}
                      </div>
                    </div>
                  </div>
                  <div className="z-10 bg-secondary-container px-3 py-1 rounded-lg text-[11px] text-on-secondary uppercase tracking-wider font-bold shrink-0">
                    En Vivo
                  </div>
                </div>

                {/* Active Order Tracking Card */}
                {activeOrders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-surface-container-lowest rounded-2xl p-4 md:p-5 shadow-sm border border-outline-variant/20 space-y-5"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-primary font-semibold">
                          <span>{order.priorityLabel || 'Pedido activo'}</span>
                          <span aria-hidden="true" className="text-outline-variant">
                            ·
                          </span>
                          <span className="text-on-surface-variant font-normal">
                            {order.createdAtText}
                          </span>
                        </div>
                        <h2 className="font-mono font-bold text-lg text-on-surface mt-0.5 tabular-nums">
                          {order.id}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => setInvoiceOrder(order)}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-semibold transition-colors shrink-0"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          receipt_long
                        </span>
                        <span>Factura PDF</span>
                      </button>
                    </div>

                    {/* Product Details */}
                    <div className="flex items-center gap-3 p-3 bg-surface-container-low rounded-xl">
                      <div className="w-16 h-16 rounded-xl bg-surface-container-lowest flex items-center justify-center overflow-hidden shrink-0">
                        <ResilientProductImage
                          src={order.itemImage}
                          alt={order.itemTitle}
                          visualKind={order.itemVisualKind}
                          className="w-full h-full object-contain p-1.5"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] text-primary uppercase font-bold tracking-wider block">
                          {order.itemBrand}
                        </span>
                        <h3 className="font-display font-semibold text-sm text-on-surface truncate">
                          {order.itemTitle}
                        </h3>
                        <p className="text-xs text-on-surface-variant truncate">
                          {order.itemSpecs}
                        </p>
                        <span className="inline-flex items-center gap-1 text-tertiary-container text-[11px] font-semibold mt-0.5">
                          <span className="material-symbols-outlined material-symbols-filled text-[14px]">
                            verified
                          </span>
                          {order.warrantyText}
                        </span>
                      </div>
                    </div>

                    {/* Stepper de Seguimiento */}
                    <div className="pt-1">
                      <div className="font-display font-semibold text-sm text-on-surface mb-3.5 flex items-center justify-between">
                        <span>Estado de la Entrega</span>
                        <span className="font-mono text-xs text-primary font-bold">
                          Paso 3 de 4
                        </span>
                      </div>

                      <div className="relative pl-7 space-y-5">
                        <div className="absolute left-2.5 top-3 bottom-3 w-0.5 bg-surface-container-highest" />
                        {(order.steps || []).map((step) => (
                          <div
                            key={step.step}
                            className={`relative flex items-start gap-3 ${
                              step.status === 'pending' ? 'opacity-60' : ''
                            }`}
                          >
                            <div
                              className={`absolute -left-7 flex items-center justify-center w-5 h-5 rounded-full ${
                                step.status === 'completed'
                                  ? 'bg-tertiary text-on-tertiary'
                                  : step.status === 'active'
                                  ? 'bg-primary text-on-primary ring-4 ring-primary-fixed'
                                  : 'bg-surface-container-highest text-on-surface-variant'
                              }`}
                            >
                              <span className="material-symbols-outlined text-[13px]">
                                {step.icon}
                              </span>
                            </div>

                            {step.status === 'active' ? (
                              <div className="flex-1 bg-surface-container-low p-3 rounded-xl border border-primary/20">
                                <div className="flex items-center justify-between gap-2">
                                  <p className="font-display font-bold text-sm text-primary leading-none">
                                    {step.title}
                                  </p>
                                  <span className="text-[11px] font-bold text-secondary">
                                    Activo
                                  </span>
                                </div>
                                <p className="text-xs text-on-surface font-medium mt-1.5">
                                  Hora estimada: {order.etaText}
                                </p>
                                <p className="text-xs text-on-surface-variant mt-0.5">
                                  {step.subtitle}
                                </p>
                              </div>
                            ) : (
                              <div className="flex-1">
                                <p className="font-display font-semibold text-sm text-on-surface leading-none">
                                  {step.title}
                                </p>
                                <p className="text-xs text-on-surface-variant mt-1">
                                  {step.subtitle}
                                </p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Carrier / Installer Info */}
                    {order.carrier && (
                      <div className="p-3.5 bg-surface-container-low rounded-xl space-y-2.5">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <TechnicianAvatarBadge />
                            <div className="min-w-0">
                              <div className="font-display font-semibold text-sm text-on-surface">
                                {order.carrier.name}
                              </div>
                              <div className="text-xs text-on-surface-variant flex items-center gap-1 truncate">
                                <span className="material-symbols-outlined text-[14px]">
                                  directions_car
                                </span>
                                <span>{order.carrier.plate}</span>
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setCarrierModalOrder(order)}
                            className="min-h-[44px] px-4 py-2 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors shrink-0"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              call
                            </span>
                            <span>Llamar</span>
                          </button>
                        </div>

                        <div className="flex items-start gap-2 pt-1">
                          <span className="material-symbols-outlined text-secondary text-[16px] mt-0.5 shrink-0">
                            info
                          </span>
                          <p className="text-xs text-on-surface-variant leading-relaxed">
                            {order.carrier.note}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Report Issue Button */}
                    <button
                      type="button"
                      onClick={() => onReportDamage(order)}
                      className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-error-container hover:bg-error-container/80 text-on-error-container flex items-center justify-between text-xs md:text-sm font-semibold transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[20px]">
                          report_problem
                        </span>
                        <span className="text-left">
                          ¿Llegó con algún daño o problema?
                        </span>
                      </div>
                      <span className="font-bold underline flex items-center shrink-0 pl-2">
                        Reportar aquí
                        <span className="material-symbols-outlined text-[16px] ml-0.5">
                          chevron_right
                        </span>
                      </span>
                    </button>
                  </div>
                ))}
              </>
            ) : (
              <div className="bg-surface-container-lowest rounded-2xl p-8 text-center border border-outline-variant/20">
                <p className="font-display font-semibold text-on-surface">
                  No tienes pedidos en camino ahora mismo.
                </p>
              </div>
            )}
          </div>

          {/* Right: Order History */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between px-0.5">
              <h3 className="font-display font-bold text-base text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  inventory_2
                </span>
                Pedidos Anteriores
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowAllHistory((prev) => !prev);
                  if (!showAllHistory) setFilter('delivered');
                }}
                className="text-xs font-bold text-primary hover:underline"
              >
                Ver todos ({deliveredOrders.length})
              </button>
            </div>

            {deliveredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-outline-variant/20 space-y-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-on-surface">
                        {order.id}
                      </span>
                      <span aria-hidden="true" className="text-outline-variant">
                        ·
                      </span>
                      <span className="text-tertiary-container font-medium flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">
                          check_circle
                        </span>
                        {order.createdAtText}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {order.deliveredDateText}
                    </p>
                  </div>
                  <span className="font-display font-bold text-lg text-primary tabular-nums">
                    ${order.totalAmount.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center gap-3 py-1">
                  <div className="w-14 h-14 rounded-xl bg-surface-container-low flex items-center justify-center overflow-hidden shrink-0">
                    <ResilientProductImage
                      src={order.itemImage}
                      alt={order.itemTitle}
                      visualKind={order.itemVisualKind}
                      className="w-full h-full object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display font-semibold text-sm text-on-surface truncate">
                      {order.itemTitle}
                    </h4>
                    <p className="text-xs text-on-surface-variant truncate">
                      {order.itemSpecs}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5 text-tertiary-container text-[11px] font-medium">
                      <span className="material-symbols-outlined text-[13px]">
                        shield
                      </span>
                      <span>{order.warrantyText}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onRequestWarranty(order)}
                    className="min-h-[44px] px-3 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      verified_user
                    </span>
                    <span>Pedir Garantía</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onBuyAgain(order)}
                    className="min-h-[44px] px-3 py-2 rounded-xl bg-secondary hover:bg-secondary/90 text-on-secondary text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      shopping_cart_checkout
                    </span>
                    <span>Comprar de nuevo</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Delivered History Tab */}
      {filter === 'delivered' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {deliveredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-outline-variant/20 space-y-3.5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono font-bold text-sm text-on-surface">
                    {order.id}
                  </span>
                  <p className="text-xs text-tertiary-container font-medium">
                    {order.deliveredDateText || order.createdAtText}
                  </p>
                </div>
                <span className="font-display font-bold text-lg text-primary tabular-nums">
                  ${order.totalAmount.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-xl bg-surface-container-low shrink-0 overflow-hidden">
                  <ResilientProductImage
                    src={order.itemImage}
                    alt={order.itemTitle}
                    visualKind={order.itemVisualKind}
                    className="w-full h-full object-contain p-1.5"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="font-display font-semibold text-sm text-on-surface truncate">
                    {order.itemTitle}
                  </h4>
                  <p className="text-xs text-on-surface-variant">{order.itemSpecs}</p>
                  <p className="text-xs text-tertiary mt-1">{order.warrantyText}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onRequestWarranty(order)}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-surface-container text-primary text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    verified_user
                  </span>
                  <span>Pedir Garantía</span>
                </button>
                <button
                  type="button"
                  onClick={() => onBuyAgain(order)}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-secondary text-on-secondary text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    shopping_cart_checkout
                  </span>
                  <span>Comprar de nuevo</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cancelled Tab */}
      {filter === 'cancelled' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cancelledOrders.map((order) => (
            <div
              key={order.id}
              className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-outline-variant/20 space-y-3"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono font-bold text-sm text-on-surface">
                    {order.id}
                  </span>
                  <p className="text-xs text-error font-medium">{order.createdAtText}</p>
                </div>
                <span className="font-display font-bold text-lg text-on-surface-variant tabular-nums">
                  ${order.totalAmount.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-xl bg-surface-container-low shrink-0 overflow-hidden">
                  <ResilientProductImage
                    src={order.itemImage}
                    alt={order.itemTitle}
                    visualKind={order.itemVisualKind}
                    className="w-full h-full object-contain p-1.5"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="font-display font-semibold text-sm text-on-surface truncate">
                    {order.itemTitle}
                  </h4>
                  <p className="text-xs text-on-surface-variant">{order.etaText}</p>
                  <p className="text-xs text-tertiary mt-1">
                    {order.deliveredDateText}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onBuyAgain(order)}
                className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">
                  shopping_cart_checkout
                </span>
                <span>Volver a pedir</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Digital Invoice Modal */}
      {invoiceOrder && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setInvoiceOrder(null)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3">
              <div>
                <span className="font-mono text-xs text-primary font-bold">
                  COMPROBANTE ELECTRÓNICO
                </span>
                <h3 className="font-display font-bold text-lg text-on-surface">
                  Factura {invoiceOrder.id}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInvoiceOrder(null)}
                className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Emisor</span>
                <span className="font-semibold text-on-surface">
                  ElectroHogar Ecuador S.A.
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Producto</span>
                <span className="font-semibold text-on-surface text-right max-w-[60%]">
                  {invoiceOrder.itemTitle}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Ciudad de Entrega</span>
                <span className="font-semibold text-on-surface">
                  {invoiceOrder.deliveryCity}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Forma de Pago</span>
                <span className="font-semibold text-on-surface">
                  {invoiceOrder.paymentLabel}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-outline-variant/20 text-sm">
                <span className="font-bold text-on-surface">Total Facturado</span>
                <span className="font-mono font-bold text-primary tabular-nums">
                  ${invoiceOrder.totalAmount.toFixed(2)}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                window.print();
              }}
              className="w-full h-11 rounded-xl bg-primary text-on-primary text-xs font-semibold flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">print</span>
              <span>Imprimir / Guardar PDF</span>
            </button>
          </div>
        </div>
      )}

      {/* Carrier Contact Modal */}
      {carrierModalOrder?.carrier && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setCarrierModalOrder(null)}
        >
          <div
            className="w-full max-w-sm bg-surface-container-lowest rounded-2xl p-5 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TechnicianAvatarBadge />
                <div>
                  <h3 className="font-display font-bold text-base text-on-surface">
                    {carrierModalOrder.carrier.name}
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    {carrierModalOrder.carrier.plate}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCarrierModalOrder(null)}
                className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="bg-surface-container-low p-3.5 rounded-xl text-xs text-on-surface space-y-1">
              <div className="font-semibold">Contacto directo de despacho</div>
              <div className="font-mono text-sm font-bold text-primary">
                {carrierModalOrder.carrier.phone}
              </div>
              <p className="text-on-surface-variant pt-1">
                Tu unidad está a 4 paradas de tu domicilio. Puedes coordinar ingreso a garita o ascensor de carga.
              </p>
            </div>
            <a
              href={`tel:${carrierModalOrder.carrier.phone.replace(/\s+/g, '')}`}
              className="w-full h-11 rounded-xl bg-primary text-on-primary text-xs font-semibold flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">call</span>
              <span>Iniciar llamada telefónica</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

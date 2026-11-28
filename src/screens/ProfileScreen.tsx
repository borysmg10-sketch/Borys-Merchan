import React from 'react';
import {
  DeliveryAddress,
  Order,
  Product,
  ScreenId,
  WarrantyTicket,
} from '../types/store';
import { ResilientProductImage, UserAvatarBadge } from '../components/BrandVisuals';

interface ProfileScreenProps {
  favoriteProducts: Product[];
  addresses: DeliveryAddress[];
  selectedAddressId: string;
  onSelectAddress: (id: string) => void;
  orders: Order[];
  tickets: WarrantyTicket[];
  onOpenProduct: (product: Product) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  favoriteProducts,
  addresses,
  selectedAddressId,
  onSelectAddress,
  orders,
  tickets,
  onOpenProduct,
  onNavigate,
}) => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* User Summary Card */}
      <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <UserAvatarBadge className="w-14 h-14 text-lg" />
          <div>
            <h1 className="font-display font-bold text-lg text-on-surface">
              Borys M. · Cuenta Verificada
            </h1>
            <p className="text-xs text-on-surface-variant">
              borysmg10@gmail.com · Quito D.M.
            </p>
            <div className="flex items-center gap-3 mt-1.5 text-xs font-semibold text-primary">
              <span>{orders.length} pedidos</span>
              <span aria-hidden="true" className="text-outline-variant">
                ·
              </span>
              <span>{tickets.length} casos soporte</span>
              <span aria-hidden="true" className="text-outline-variant">
                ·
              </span>
              <span>{favoriteProducts.length} favoritos</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('mis-pedidos')}
            className="px-4 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-semibold transition-colors"
          >
            Ver mis pedidos
          </button>
          <button
            type="button"
            onClick={() => onNavigate('garantias-y-soporte')}
            className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors"
          >
            Soporte y garantías
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Saved Addresses */}
        <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/20 space-y-3">
          <h2 className="font-display font-bold text-base text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">
              location_on
            </span>
            Mis Direcciones de Entrega
          </h2>
          <div className="space-y-2.5">
            {addresses.map((addr) => {
              const active = addr.id === selectedAddressId;
              return (
                <button
                  key={addr.id}
                  type="button"
                  onClick={() => onSelectAddress(addr.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-colors ${
                    active
                      ? 'bg-surface-container-high border-primary'
                      : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-semibold text-sm text-on-surface">
                      {addr.label}
                    </span>
                    {active && (
                      <span className="text-[11px] font-bold text-primary">
                        Activa
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {addr.street}
                  </p>
                  <p className="text-[11px] text-primary mt-1">
                    {addr.city} · {addr.phone}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Favorites */}
        <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/20 space-y-3">
          <h2 className="font-display font-bold text-base text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-[20px]">
              favorite
            </span>
            Electrodomésticos Guardados
          </h2>
          {favoriteProducts.length === 0 ? (
            <div className="p-6 text-center bg-surface-container-low rounded-xl space-y-2">
              <p className="text-xs text-on-surface-variant">
                Aún no tienes productos guardados en favoritos.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('inicio')}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Explorar ofertas
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {favoriteProducts.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onOpenProduct(product)}
                  className="w-full text-left p-3 rounded-xl bg-surface-container-low hover:bg-surface-container flex items-center gap-3 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-surface-container-lowest overflow-hidden shrink-0">
                    <ResilientProductImage
                      src={product.image}
                      alt={product.name}
                      visualKind={product.visualKind}
                      className="w-full h-full object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display font-semibold text-xs text-on-surface truncate">
                      {product.name}
                    </div>
                    <div className="font-mono text-xs font-bold text-primary mt-0.5 tabular-nums">
                      ${product.price.toFixed(2)}
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-primary text-[18px]">
                    chevron_right
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

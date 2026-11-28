import React from 'react';
import { ScreenId } from '../types/store';
import { ElectroHogarLogo, UserAvatarBadge } from './BrandVisuals';

interface AppShellProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onBack: () => void;
  cartCount: number;
  onShareClick: () => void;
  children: React.ReactNode;
}

const SCREEN_TITLES: Record<ScreenId, string> = {
  inicio: 'Inicio',
  catalogo: 'Catálogo',
  'detalle-producto': 'Detalle De Producto',
  'carrito-pago': 'Proceso De Pago',
  'mis-pedidos': 'Mis Pedidos',
  'garantias-y-soporte': 'Garantías Y Soporte',
  perfil: 'Mi Perfil',
};

const NAV_ITEMS: { path: ScreenId; label: string; icon: string }[] = [
  { path: 'inicio', label: 'Inicio', icon: 'storefront' },
  { path: 'catalogo', label: 'Catálogo', icon: 'grid_view' },
  { path: 'mis-pedidos', label: 'Mis Pedidos', icon: 'local_shipping' },
  { path: 'garantias-y-soporte', label: 'Garantías', icon: 'verified_user' },
  { path: 'perfil', label: 'Perfil', icon: 'person' },
];

export const AppShell: React.FC<AppShellProps> = ({
  currentScreen,
  onNavigate,
  onBack,
  cartCount,
  onShareClick,
  children,
}) => {
  const isStackScreen =
    currentScreen === 'detalle-producto' || currentScreen === 'carrito-pago';

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 w-full bg-surface/92 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] pt-safe border-b border-outline-variant/25">
        <div className="max-w-6xl mx-auto h-14 px-4 md:px-6 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand or Stack Back + Title */}
          <div className="flex items-center gap-2.5 min-w-0 shrink-0">
            {isStackScreen ? (
              <>
                <button
                  type="button"
                  aria-label="Volver"
                  onClick={onBack}
                  className="w-10 h-10 -ml-1.5 flex items-center justify-center text-on-surface rounded-full hover:bg-surface-container-high active:bg-surface-container-highest transition-colors"
                >
                  <span className="material-symbols-outlined text-[24px]">arrow_back</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('inicio')}
                  className="flex items-center gap-2 min-w-0 text-left"
                >
                  <ElectroHogarLogo className="h-7 w-7 shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="font-display font-semibold text-sm md:text-base text-on-surface leading-tight truncate">
                      {SCREEN_TITLES[currentScreen]}
                    </span>
                    <span className="text-[11px] font-medium text-on-surface-variant leading-tight truncate md:hidden">
                      ElectroHogar
                    </span>
                  </div>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('inicio')}
                className="flex items-center gap-2.5 min-w-0 text-left focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
              >
                <ElectroHogarLogo className="h-8 w-8 shrink-0" />
                <div className="flex flex-col min-w-0">
                  <span className="font-display font-bold text-base md:text-lg tracking-tight text-primary leading-none whitespace-nowrap">
                    ElectroHogar
                  </span>
                  <span className="text-[11px] font-medium text-on-surface-variant leading-tight truncate md:hidden">
                    {SCREEN_TITLES[currentScreen]}
                  </span>
                </div>
              </button>
            )}
          </div>

          {/* Zone 2: Single Responsive <nav> (Bottom Tab Bar on Mobile, Center Horizontal Nav on Desktop) */}
          {!isStackScreen && (
            <nav
              aria-label="Navegación principal"
              className="fixed bottom-0 inset-x-0 z-50 bg-surface-container-lowest/95 backdrop-blur-xl shadow-[0_-2px_12px_rgba(0,0,0,0.06)] pb-safe border-t border-outline-variant/25 md:static md:bg-transparent md:backdrop-blur-none md:shadow-none md:border-t-0 md:pb-0"
            >
              <div className="flex items-center justify-around h-16 px-1 md:h-auto md:px-0 md:gap-6">
                {NAV_ITEMS.map((item) => {
                  const isActive = currentScreen === item.path;
                  return (
                    <a
                      key={item.path}
                      href={`#${item.path}`}
                      data-path={item.path}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.path);
                      }}
                      className={`flex flex-col md:flex-row items-center justify-center min-w-[56px] min-h-[44px] md:min-w-0 md:min-h-[40px] py-1 md:py-1.5 px-1 md:px-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-primary font-semibold'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      <span
                        className={`md:hidden flex items-center justify-center w-12 h-7 rounded-full transition-colors ${
                          isActive ? 'bg-surface-container-high text-primary' : ''
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-[21px] ${
                            isActive ? 'material-symbols-filled' : ''
                          }`}
                        >
                          {item.icon}
                        </span>
                      </span>
                      <span className="text-[11px] md:text-sm mt-0.5 md:mt-0 whitespace-nowrap">
                        {item.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </nav>
          )}

          {/* Zone 3: Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            {isStackScreen ? (
              <button
                type="button"
                aria-label="Compartir"
                onClick={onShareClick}
                className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors"
              >
                <span className="material-symbols-outlined text-[21px]">share</span>
              </button>
            ) : null}

            {currentScreen !== 'carrito-pago' ? (
              <button
                type="button"
                onClick={() => onNavigate('carrito-pago')}
                aria-label="Abrir carrito de compras"
                className="h-10 px-3.5 md:px-4 rounded-xl bg-primary text-on-primary text-xs md:text-sm font-semibold flex items-center gap-2 shadow-xs hover:bg-primary-container active:scale-95 transition-all whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
                <span className="hidden sm:inline">Ver carrito</span>
                <span className="font-mono tabular-nums bg-secondary-container text-on-secondary text-[11px] font-bold px-1.5 py-0.5 rounded-md min-w-[20px] text-center">
                  {cartCount}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('perfil')}
                aria-label="Ir a perfil"
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors"
              >
                <UserAvatarBadge className="w-8 h-8" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 pt-5 ${
          isStackScreen ? 'pb-32' : 'pb-24 md:pb-12'
        }`}
      >
        {children}
      </main>
    </div>
  );
};

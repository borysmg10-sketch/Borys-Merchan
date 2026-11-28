import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppShell } from './components/AppShell';
import {
  FEATURED_PRODUCTS,
  FRENCH_DOOR_HERO_PRODUCT,
  INITIAL_ADDRESSES,
  INITIAL_CART_ITEMS,
  INITIAL_ORDERS,
  INITIAL_WARRANTY_TICKETS,
} from './data/mockStoreData';
import { CartCheckoutScreen } from './screens/CartCheckoutScreen';
import { CatalogScreen } from './screens/CatalogScreen';
import { HomeScreen } from './screens/HomeScreen';
import { OrdersTrackingScreen } from './screens/OrdersTrackingScreen';
import { ProductDetailScreen } from './screens/ProductDetailScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { WarrantiesClaimsScreen } from './screens/WarrantiesClaimsScreen';
import {
  CartItem,
  ClaimQuickType,
  Order,
  PaymentMethod,
  Product,
  ScreenId,
  WarrantyPlan,
  WarrantyTicket,
} from './types/store';

interface ClaimPrefill {
  type: ClaimQuickType;
  productTitle?: string;
  orderRef?: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('inicio');
  const [historyStack, setHistoryStack] = useState<ScreenId[]>(['inicio']);

  const [selectedCityId, setSelectedCityId] = useState<string>('quito');
  const [selectedProduct, setSelectedProduct] = useState<Product>(
    FRENCH_DOOR_HERO_PRODUCT
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>([
    FRENCH_DOOR_HERO_PRODUCT.id,
  ]);
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    INITIAL_ADDRESSES[0].id
  );
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [warrantyTickets, setWarrantyTickets] = useState<WarrantyTicket[]>(
    INITIAL_WARRANTY_TICKETS
  );
  const [claimPrefill, setClaimPrefill] = useState<ClaimPrefill>({
    type: 'danio',
  });

  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    showCartAction: boolean;
  }>({
    visible: false,
    message: '¡Producto agregado al carrito!',
    showCartAction: false,
  });
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string, showCartAction = false) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ visible: true, message, showCartAction });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const navigateTo = useCallback((nextScreen: ScreenId, pushToHistory = true) => {
    setCurrentScreen(nextScreen);
    if (pushToHistory) {
      setHistoryStack((prev) => {
        if (prev[prev.length - 1] === nextScreen) return prev;
        return [...prev, nextScreen];
      });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBack = useCallback(() => {
    setHistoryStack((prev) => {
      if (prev.length <= 1) {
        setCurrentScreen('inicio');
        return ['inicio'];
      }
      const nextStack = prev.slice(0, -1);
      const target = nextStack[nextStack.length - 1] || 'inicio';
      setCurrentScreen(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return nextStack;
    });
  }, []);

  const handleOpenProduct = useCallback(
    (product: Product) => {
      if (product.id === 'nevera-samsung-400') {
        setSelectedProduct(FRENCH_DOOR_HERO_PRODUCT);
      } else {
        setSelectedProduct(product);
      }
      navigateTo('detalle-producto');
    },
    [navigateTo]
  );

  const addProductToCart = useCallback(
    (product: Product, quantity = 1, warranty: WarrantyPlan = 'basic') => {
      setCartItems((prev) => {
        const next = [...prev];
        const existingIdx = next.findIndex((i) => i.productId === product.id);
        if (existingIdx >= 0) {
          const curr = next[existingIdx];
          next[existingIdx] = {
            ...curr,
            quantity: Math.min(curr.maxQuantity || 5, curr.quantity + quantity),
          };
        } else {
          next.unshift({
            id: `cart-${product.id}-${Date.now()}`,
            productId: product.id,
            brand: product.brand,
            title: product.shortName || product.name,
            unitPrice: product.price,
            quantity,
            maxQuantity: 3,
            image: product.image,
            visualKind: product.visualKind,
            badge: product.discountBadge,
          });
        }

        if (
          warranty === 'full' &&
          !next.some((i) => i.productId === 'proteccion-total-3a')
        ) {
          next.push({
            id: 'cart-item-warranty',
            productId: 'proteccion-total-3a',
            brand: 'Servicio Oficial',
            title: 'Protección Total ElectroHogar',
            subtitle: 'Garantía extendida por 3 años',
            unitPrice: 39.99,
            quantity: 1,
            maxQuantity: 1,
            visualKind: 'warranty',
            isService: true,
          });
        }
        return next;
      });
    },
    []
  );

  const handleQuickAddFromHome = useCallback(
    (product: Product) => {
      addProductToCart(product, 1, 'basic');
      showToast(`${product.shortName} añadido`, true);
    },
    [addProductToCart, showToast]
  );

  const handleAddAndGoToCart = useCallback(
    (product: Product, quantity: number, warranty: WarrantyPlan) => {
      addProductToCart(product, quantity, warranty);
      navigateTo('carrito-pago');
    },
    [addProductToCart, navigateTo]
  );

  const handleUpdateCartQty = useCallback((itemId: string, delta: number) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const nextQty = item.quantity + delta;
        if (nextQty < 1) return item;
        if (item.maxQuantity && nextQty > item.maxQuantity) return item;
        return { ...item, quantity: nextQty };
      })
    );
  }, []);

  const handleRemoveCartItem = useCallback((itemId: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== itemId));
  }, []);

  const handleConfirmOrder = useCallback(
    (paymentMethod: PaymentMethod, couponApplied: boolean) => {
      const subtotal = cartItems.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
      );
      const total = Math.max(0, subtotal - (couponApplied ? 25 : 0));
      const mainProduct =
        cartItems.find((i) => !i.isService) || cartItems[0];
      const addr =
        INITIAL_ADDRESSES.find((a) => a.id === selectedAddressId) ||
        INITIAL_ADDRESSES[0];

      const paymentLabelMap: Record<PaymentMethod, string> = {
        card: 'Tarjeta Crédito • 12 cuotas sin interés',
        pse: 'DeUna / Transferencia Directa',
        cod: 'Pago Contra Entrega',
      };

      const newOrderNumber = 84921 + orders.length;
      const newOrder: Order = {
        id: `#EH-${newOrderNumber}`,
        status: 'active',
        priorityLabel: 'Recién confirmado',
        createdAtText: 'Comprado justo ahora',
        etaText: 'Hoy entre 4:00 PM y 6:30 PM',
        itemBrand: mainProduct?.brand || 'ElectroHogar',
        itemTitle: mainProduct?.title || 'Pedido ElectroHogar',
        itemSpecs: `${cartItems.reduce((s, i) => s + i.quantity, 0)} ítems · Despacho Express ${addr.city}`,
        itemImage: mainProduct?.image,
        itemVisualKind:
          mainProduct?.visualKind === 'warranty'
            ? 'fridge'
            : mainProduct?.visualKind,
        warrantyText: cartItems.some((i) => i.isService)
          ? 'Protección Total ElectroHogar 3 Años Activa'
          : 'Garantía Oficial ElectroHogar',
        totalAmount: total,
        deliveryCity: addr.city,
        paymentLabel: paymentLabelMap[paymentMethod],
        steps: [
          {
            step: 1,
            title: '1. Pedido Confirmado',
            subtitle: 'Pago aprobado y verificado • Ahora',
            status: 'completed',
            icon: 'check',
          },
          {
            step: 2,
            title: '2. Preparado en Almacén',
            subtitle: 'Embalaje con protección de impacto • En curso',
            status: 'completed',
            icon: 'check',
          },
          {
            step: 3,
            title: '3. En Ruta de Entrega',
            subtitle: 'Despacho prioritario asignado a tu zona',
            status: 'active',
            icon: 'local_shipping',
          },
          {
            step: 4,
            title: '4. Entregado e Instalado',
            subtitle: 'Desempaque, nivelación y prueba eléctrica',
            status: 'pending',
            icon: 'handyman',
          },
        ],
        carrier: {
          name: 'Carlos M.',
          plate: 'Camión Placa PBA-4821',
          phone: '+593 99 842 1903',
          note: 'El equipo incluye verificación de voltaje de 110V/220V e instalación estándar certificada gratuita.',
        },
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCartItems([]);
      navigateTo('mis-pedidos');
      showToast(`Pedido ${newOrder.id} confirmado`);
    },
    [cartItems, navigateTo, orders.length, selectedAddressId, showToast]
  );

  const handleToggleFavorite = useCallback(
    (productId: string) => {
      setFavoriteIds((prev) => {
        const exists = prev.includes(productId);
        showToast(
          exists ? 'Eliminado de favoritos' : 'Guardado en tus favoritos'
        );
        return exists
          ? prev.filter((id) => id !== productId)
          : [...prev, productId];
      });
    },
    [showToast]
  );

  const handleReportDamage = useCallback(
    (order: Order) => {
      setClaimPrefill({
        type: 'danio',
        productTitle: order.itemTitle,
        orderRef: order.id,
      });
      navigateTo('garantias-y-soporte');
    },
    [navigateTo]
  );

  const handleRequestWarranty = useCallback(
    (order: Order) => {
      setClaimPrefill({
        type: 'garantia',
        productTitle: order.itemTitle,
        orderRef: order.id,
      });
      navigateTo('garantias-y-soporte');
    },
    [navigateTo]
  );

  const handleBuyAgain = useCallback(
    (order: Order) => {
      const matched =
        FEATURED_PRODUCTS.find((p) =>
          order.itemTitle.toLowerCase().includes(p.brand.toLowerCase())
        ) || FEATURED_PRODUCTS[0];
      addProductToCart(matched, 1, 'basic');
      navigateTo('carrito-pago');
    },
    [addProductToCart, navigateTo]
  );

  const handleSubmitTicket = useCallback((ticket: WarrantyTicket) => {
    setWarrantyTickets((prev) => [ticket, ...prev]);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.quantity, 0),
    [cartItems]
  );

  const favoriteProducts = useMemo(() => {
    const all = [FRENCH_DOOR_HERO_PRODUCT, ...FEATURED_PRODUCTS];
    const unique = new Map<string, Product>();
    all.forEach((p) => {
      if (favoriteIds.includes(p.id) && !unique.has(p.id)) {
        unique.set(p.id, p);
      }
    });
    return Array.from(unique.values());
  }, [favoriteIds]);

  return (
    <AppShell
      currentScreen={currentScreen}
      onNavigate={(screen) => navigateTo(screen)}
      onBack={handleBack}
      cartCount={cartCount}
      onShareClick={() =>
        showToast('Enlace de ElectroHogar copiado al portapapeles')
      }
    >
      {currentScreen === 'inicio' && (
        <HomeScreen
          products={FEATURED_PRODUCTS}
          selectedCityId={selectedCityId}
          onSelectCity={setSelectedCityId}
          onOpenProduct={handleOpenProduct}
          onAddToCart={handleQuickAddFromHome}
          onNavigate={(s) => navigateTo(s)}
        />
      )}

      {currentScreen === 'catalogo' && (
        <CatalogScreen
          products={[FRENCH_DOOR_HERO_PRODUCT, ...FEATURED_PRODUCTS]}
          onOpenProduct={handleOpenProduct}
          onAddToCart={handleQuickAddFromHome}
        />
      )}

      {currentScreen === 'detalle-producto' && (
        <ProductDetailScreen
          product={selectedProduct}
          selectedCityId={selectedCityId}
          onSelectCity={setSelectedCityId}
          isFavorite={favoriteIds.includes(selectedProduct.id)}
          onToggleFavorite={handleToggleFavorite}
          onAddAndGoToCart={handleAddAndGoToCart}
          onShowToast={(msg) => showToast(msg)}
        />
      )}

      {currentScreen === 'carrito-pago' && (
        <CartCheckoutScreen
          items={cartItems}
          addresses={INITIAL_ADDRESSES}
          selectedAddressId={selectedAddressId}
          onSelectAddress={setSelectedAddressId}
          onUpdateQuantity={handleUpdateCartQty}
          onRemoveItem={handleRemoveCartItem}
          onConfirmOrder={handleConfirmOrder}
          onNavigate={(s) => navigateTo(s)}
        />
      )}

      {currentScreen === 'mis-pedidos' && (
        <OrdersTrackingScreen
          orders={orders}
          onReportDamage={handleReportDamage}
          onRequestWarranty={handleRequestWarranty}
          onBuyAgain={handleBuyAgain}
        />
      )}

      {currentScreen === 'garantias-y-soporte' && (
        <WarrantiesClaimsScreen
          tickets={warrantyTickets}
          initialClaimType={claimPrefill.type}
          initialProductTitle={claimPrefill.productTitle}
          initialOrderRef={claimPrefill.orderRef}
          onSubmitTicket={handleSubmitTicket}
          onShowToast={(msg) => showToast(msg)}
        />
      )}

      {currentScreen === 'perfil' && (
        <ProfileScreen
          favoriteProducts={favoriteProducts}
          addresses={INITIAL_ADDRESSES}
          selectedAddressId={selectedAddressId}
          onSelectAddress={(id) => {
            setSelectedAddressId(id);
            showToast('Dirección de entrega predeterminada actualizada');
          }}
          orders={orders}
          tickets={warrantyTickets}
          onOpenProduct={handleOpenProduct}
          onNavigate={(s) => navigateTo(s)}
        />
      )}

      {/* Interactive Toast Notification Container */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 md:w-96 bg-inverse-surface text-inverse-on-surface py-3 px-4 rounded-xl shadow-xl flex items-center justify-between gap-3 transition-all duration-200 z-50 ${
          toast.visible
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-10 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="material-symbols-outlined text-tertiary-fixed text-[20px] shrink-0">
            check_circle
          </span>
          <span className="text-xs md:text-sm font-medium truncate">
            {toast.message}
          </span>
        </div>
        {toast.showCartAction && (
          <button
            type="button"
            onClick={() => {
              setToast((prev) => ({ ...prev, visible: false }));
              navigateTo('carrito-pago');
            }}
            className="text-xs text-primary-fixed uppercase tracking-wider font-bold hover:underline shrink-0"
          >
            <span>Ver carrito</span>
          </button>
        )}
      </div>
    </AppShell>
  );
}

export type ScreenId =
  | 'inicio'
  | 'catalogo'
  | 'detalle-producto'
  | 'carrito-pago'
  | 'mis-pedidos'
  | 'garantias-y-soporte'
  | 'perfil';

export type CategoryId =
  | 'todo'
  | 'refrigeracion'
  | 'lavado'
  | 'cocina'
  | 'climatizacion'
  | 'pequenos';

export type PaymentMethod = 'card' | 'pse' | 'cod';

export type WarrantyPlan = 'basic' | 'full';

export type ClaimQuickType = 'danio' | 'garantia' | 'retracto';

export type ClaimReason = 'damage' | 'power' | 'parts' | 'wrong';

export type DesiredOutcome = 'replace' | 'repair' | 'refund';

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface ProductSpecSection {
  id: string;
  title: string;
  icon: string;
  items: ProductSpecItem[];
}

export interface Product {
  id: string;
  sku: string;
  brand: string;
  name: string;
  shortName: string;
  category: Exclude<CategoryId, 'todo'>;
  price: number;
  originalPrice: number;
  discountBadge?: string;
  badgeType?: 'discount' | 'smart' | 'warning' | 'eco';
  stockLabel: string;
  stockTone: 'ok' | 'low';
  installmentText: string;
  specBadge: string;
  specBadgeIcon?: string;
  image?: string;
  visualKind?: 'fridge' | 'washer' | 'airfryer' | 'ac' | 'filter' | 'microwave';
  warrantySummary: string;
  deliverySummary: string;
  pickupSummary: string;
  specs: ProductSpecSection[];
}

export interface CartItem {
  id: string;
  productId: string;
  brand: string;
  title: string;
  subtitle?: string;
  unitPrice: number;
  quantity: number;
  maxQuantity?: number;
  image?: string;
  visualKind?: 'fridge' | 'washer' | 'airfryer' | 'ac' | 'filter' | 'microwave' | 'warranty';
  badge?: string;
  isService?: boolean;
}

export interface DeliveryAddress {
  id: string;
  label: string;
  isDefault?: boolean;
  street: string;
  city: string;
  phone: string;
  expressNote: string;
}

export interface OrderStep {
  step: number;
  title: string;
  subtitle: string;
  status: 'completed' | 'active' | 'pending';
  icon: string;
}

export interface Order {
  id: string;
  status: 'active' | 'delivered' | 'cancelled';
  priorityLabel?: string;
  createdAtText: string;
  etaText: string;
  itemBrand: string;
  itemTitle: string;
  itemSpecs: string;
  itemImage?: string;
  itemVisualKind?: Product['visualKind'];
  warrantyText: string;
  totalAmount: number;
  deliveryCity: string;
  paymentLabel: string;
  steps?: OrderStep[];
  carrier?: {
    name: string;
    plate: string;
    phone: string;
    note: string;
  };
  deliveredDateText?: string;
}

export interface ClaimPhoto {
  id: string;
  tag: string;
  kind: 'empaque' | 'detalle' | 'serie';
}

export interface WarrantyTicket {
  id: string;
  title: string;
  productName: string;
  orderRef: string;
  statusLabel: string;
  type: ClaimQuickType;
  reason: ClaimReason;
  outcome: DesiredOutcome;
  description: string;
  appointmentText: string;
  technicianName: string;
  createdAt: string;
  timeline: { time: string; detail: string }[];
}

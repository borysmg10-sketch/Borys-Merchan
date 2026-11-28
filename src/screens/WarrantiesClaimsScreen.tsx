import React, { useEffect, useRef, useState } from 'react';
import { INITIAL_CLAIM_PRODUCTS } from '../data/mockStoreData';
import {
  ClaimPhoto,
  ClaimQuickType,
  ClaimReason,
  DesiredOutcome,
  WarrantyTicket,
} from '../types/store';
import {
  DamageEvidenceGraphic,
  ResilientProductImage,
} from '../components/BrandVisuals';

interface WarrantiesClaimsScreenProps {
  tickets: WarrantyTicket[];
  initialClaimType?: ClaimQuickType;
  initialProductTitle?: string;
  initialOrderRef?: string;
  onSubmitTicket: (ticket: WarrantyTicket) => void;
  onShowToast: (message: string) => void;
}

export const WarrantiesClaimsScreen: React.FC<WarrantiesClaimsScreenProps> = ({
  tickets,
  initialClaimType = 'danio',
  initialProductTitle,
  initialOrderRef,
  onSubmitTicket,
  onShowToast,
}) => {
  const [quickType, setQuickType] = useState<ClaimQuickType>(initialClaimType);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(() => {
    if (initialProductTitle) {
      const match = INITIAL_CLAIM_PRODUCTS.find((p) =>
        p.title.toLowerCase().includes(initialProductTitle.toLowerCase().slice(0, 10))
      );
      if (match) return match;
      return {
        id: 'claim-custom',
        title: initialProductTitle,
        shortTitle: initialProductTitle,
        orderText: `Pedido ${initialOrderRef || '#EH-84920'} · Garantía Activa`,
        warrantyText: `${initialOrderRef || '#EH-84920'} · Cobertura Oficial`,
        icon: 'inventory_2',
      };
    }
    return INITIAL_CLAIM_PRODUCTS[0];
  });

  const [reason, setReason] = useState<ClaimReason>(
    initialClaimType === 'garantia' ? 'power' : 'damage'
  );
  const [outcome, setOutcome] = useState<DesiredOutcome>(
    initialClaimType === 'garantia'
      ? 'repair'
      : initialClaimType === 'retracto'
      ? 'refund'
      : 'replace'
  );
  const [description, setDescription] = useState(
    'Al retirar el plástico protector frontal noté una hendidura en la esquina superior izquierda del panel digital y no emite sonido al enchufarse.'
  );
  const [photos, setPhotos] = useState<ClaimPhoto[]>([
    { id: 'ph-1', tag: 'EMPAQUE', kind: 'empaque' },
    { id: 'ph-2', tag: 'DETALLE', kind: 'detalle' },
  ]);
  const [submittedTicketId, setSubmittedTicketId] = useState<string | null>(null);
  const [activeBitacoraTicket, setActiveBitacoraTicket] =
    useState<WarrantyTicket | null>(null);
  const [activeChatTicket, setActiveChatTicket] =
    useState<WarrantyTicket | null>(null);
  const [serialHelpOpen, setSerialHelpOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setQuickType(initialClaimType);
    if (initialClaimType === 'garantia') {
      setReason('power');
      setOutcome('repair');
    } else if (initialClaimType === 'retracto') {
      setOutcome('refund');
    } else {
      setReason('damage');
      setOutcome('replace');
    }
  }, [initialClaimType]);

  const handleSelectQuickType = (type: ClaimQuickType) => {
    setQuickType(type);
    if (type === 'danio') {
      setReason('damage');
      setOutcome('replace');
    } else if (type === 'garantia') {
      setReason('power');
      setOutcome('repair');
    } else {
      setReason('wrong');
      setOutcome('refund');
    }
  };

  const handleAddMockPhoto = () => {
    if (photos.length >= 4) {
      onShowToast('Máximo 4 fotografías permitidas por solicitud');
      return;
    }
    const nextIdx = photos.length + 1;
    const nextKind: ClaimPhoto['kind'] =
      nextIdx === 3 ? 'serie' : nextIdx === 4 ? 'detalle' : 'empaque';
    const nextTag = nextIdx === 3 ? 'N° SERIE' : `FOTO ${nextIdx}`;
    setPhotos((prev) => [
      ...prev,
      { id: `ph-${Date.now()}-${nextIdx}`, tag: nextTag, kind: nextKind },
    ]);
    onShowToast(`Evidencia "${nextTag}" adjuntada (${nextIdx} de 4)`);
  };

  const handleRemovePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSubmitClaim = () => {
    const newNumber = 5182 + tickets.length - 1;
    const newId = `#REC-${newNumber}`;
    const orderMatch = selectedProduct.orderText.match(/#EH-\d+/)?.[0] || '#EH-84920';

    const titleByReason: Record<ClaimReason, string> = {
      damage: 'Reporte por daño físico en entrega o empaque',
      power: 'Revisión técnica por fallo eléctrico o encendido',
      parts: 'Solicitud de piezas o accesorios faltantes',
      wrong: 'Cambio o retracto por referencia incorrecta',
    };

    const newTicket: WarrantyTicket = {
      id: newId,
      title: titleByReason[reason],
      productName: selectedProduct.shortTitle,
      orderRef: orderMatch,
      statusLabel: 'En Progreso',
      type: quickType,
      reason,
      outcome,
      description:
        description.trim() || 'Solicitud radicada desde centro de soporte ElectroHogar.',
      appointmentText:
        outcome === 'repair'
          ? 'Técnico Carlos M. · Mañana, 10:00 AM'
          : outcome === 'replace'
          ? 'Cambio Express Programado · Mañana, 2:00 PM'
          : 'Recolección en Domicilio · Mañana, 9:00 AM',
      technicianName: 'Carlos M.',
      createdAt: 'Justo ahora',
      timeline: [
        {
          time: 'Hoy · Ahora',
          detail: `Solicitud ${newId} radicada con ${photos.length} evidencias adjuntas`,
        },
        {
          time: 'Hoy · En curso',
          detail: 'Confirmación enviada a WhatsApp y correo electrónico registrado',
        },
      ],
    };

    onSubmitTicket(newTicket);
    setSubmittedTicketId(newId);
    onShowToast(`Solicitud ${newId} radicada con éxito`);
  };

  return (
    <div className="flex flex-col w-full space-y-5">
      {/* Friendly Reassurance Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-surface-container-high p-4 md:p-6 shadow-sm border border-outline-variant/25">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 max-w-2xl">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary shadow-sm">
              <span className="material-symbols-outlined text-[24px]">
                verified_user
              </span>
            </div>
            <div className="min-w-0">
              <span className="text-[11px] uppercase tracking-wider text-primary font-bold">
                Respaldo Oficial
              </span>
              <h1 className="font-display font-bold text-lg md:text-xl text-on-surface leading-tight mt-0.5">
                Centro de Soporte y Devoluciones
              </h1>
              <p className="text-xs md:text-sm text-on-surface-variant mt-1 leading-relaxed">
                Tu tranquilidad está 100% garantizada. Gestiona recambios por daño en envío, fallas técnicas certificadas o retracto de compra sin fricciones.
              </p>
            </div>
          </div>

          <div className="flex items-center md:flex-col md:items-end justify-between gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-outline-variant/25">
            <div className="flex items-center gap-1.5 text-tertiary text-xs font-semibold">
              <span className="material-symbols-outlined text-[18px]">verified</span>
              <span>Garantía Directa de Fábrica</span>
            </div>
            <span className="text-xs font-bold text-primary">
              Respuesta en &lt; 24h
            </span>
          </div>
        </div>
      </section>

      {/* Quick Action Cards */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="font-display font-bold text-sm md:text-base text-on-surface">
            ¿Qué necesitas gestionar hoy?
          </h2>
          <span className="text-xs text-on-surface-variant">Selección rápida</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Card A */}
          <button
            type="button"
            id="card-danio"
            onClick={() => handleSelectQuickType('danio')}
            className={`quick-card text-left transition-all w-full rounded-2xl p-4 shadow-sm border flex items-center justify-between gap-3 ${
              quickType === 'danio'
                ? 'bg-surface-container-high border-primary'
                : 'bg-surface-container-lowest border-outline-variant/20 hover:bg-surface-container-low'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-error-container text-on-error-container">
                <span className="material-symbols-outlined text-[24px]">
                  package_2
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-display font-semibold text-sm text-on-surface truncate">
                    Producto Dañado o Golpeado
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant mt-0.5 line-clamp-2">
                  Urgente · Cambio express en 24h por daño en entrega
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant shrink-0">
              chevron_right
            </span>
          </button>

          {/* Card B */}
          <button
            type="button"
            id="card-garantia"
            onClick={() => handleSelectQuickType('garantia')}
            className={`quick-card text-left transition-all w-full rounded-2xl p-4 shadow-sm border flex items-center justify-between gap-3 ${
              quickType === 'garantia'
                ? 'bg-surface-container-high border-primary'
                : 'bg-surface-container-lowest border-outline-variant/20 hover:bg-surface-container-low'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-fixed text-primary">
                <span className="material-symbols-outlined text-[24px]">
                  home_repair_service
                </span>
              </div>
              <div className="min-w-0">
                <span className="font-display font-semibold text-sm text-on-surface block truncate">
                  Falla Técnica o Garantía
                </span>
                <p className="text-xs text-on-surface-variant mt-0.5 line-clamp-2">
                  A Domicilio · Visita de técnico oficial sin costo
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant shrink-0">
              chevron_right
            </span>
          </button>

          {/* Card C */}
          <button
            type="button"
            id="card-retracto"
            onClick={() => handleSelectQuickType('retracto')}
            className={`quick-card text-left transition-all w-full rounded-2xl p-4 shadow-sm border flex items-center justify-between gap-3 ${
              quickType === 'retracto'
                ? 'bg-surface-container-high border-primary'
                : 'bg-surface-container-lowest border-outline-variant/20 hover:bg-surface-container-low'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-container-highest text-on-surface-variant">
                <span className="material-symbols-outlined text-[24px]">
                  swap_horizontal_circle
                </span>
              </div>
              <div className="min-w-0">
                <span className="font-display font-semibold text-sm text-on-surface block truncate">
                  Devolución o Cambio (Retracto)
                </span>
                <p className="text-xs text-on-surface-variant mt-0.5 line-clamp-2">
                  5 - 30 días · Satisfacción garantizada o reintegro
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant shrink-0">
              chevron_right
            </span>
          </button>
        </div>
      </section>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Guided Step-by-Step Form */}
        <div className="lg:col-span-7 space-y-4">
          {submittedTicketId && (
            <div className="rounded-2xl bg-tertiary-fixed/40 border border-tertiary/30 p-4 flex items-start gap-3">
              <span className="material-symbols-outlined material-symbols-filled text-tertiary text-[24px] shrink-0">
                check_circle
              </span>
              <div className="flex-1 min-w-0">
                <h4 className="font-display font-bold text-sm text-on-tertiary-fixed">
                  ¡Solicitud Radicada con Éxito! · Ticket {submittedTicketId}
                </h4>
                <p className="text-xs text-on-tertiary-fixed-variant mt-0.5">
                  Enviamos el comprobante y código de seguimiento a tu WhatsApp. Ya puedes verlo en la sección "Mis Reclamos y Solicitudes en Trámite".
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedTicketId(null)}
                className="text-on-tertiary-fixed hover:opacity-75"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
          )}

          <section className="flex flex-col space-y-5 rounded-2xl bg-surface-container-lowest p-4 md:p-6 shadow-sm border border-outline-variant/20">
            <div className="flex items-center justify-between pb-1 border-b border-outline-variant/15">
              <div>
                <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                  Paso a paso guiado
                </span>
                <h3 className="font-display font-bold text-base md:text-lg text-on-surface">
                  Radicar Solicitud Formal
                </h3>
              </div>
              <span className="font-mono text-xs font-bold text-primary bg-surface-container px-2.5 py-1 rounded-lg">
                5 pasos
              </span>
            </div>

            {/* 1. Product Selector */}
            <div className="space-y-2">
              <label className="text-xs md:text-sm text-on-surface font-semibold flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-on-primary text-[11px] font-mono">
                  1
                </span>
                Selecciona el electrodoméstico afectado
              </label>

              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-left transition-colors min-h-[56px]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-lg bg-surface-container-lowest overflow-hidden shrink-0 flex items-center justify-center">
                    <ResilientProductImage
                      src={selectedProduct.image}
                      alt={selectedProduct.title}
                      visualKind={
                        selectedProduct.id === 'claim-prod-2'
                          ? 'microwave'
                          : selectedProduct.id === 'claim-prod-3'
                          ? 'fridge'
                          : 'washer'
                      }
                      className="w-full h-full object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="font-display font-semibold text-sm text-on-surface block truncate">
                      {selectedProduct.title}
                    </span>
                    <span className="text-xs text-on-surface-variant block truncate">
                      {selectedProduct.orderText}
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-primary text-[22px] shrink-0">
                  unfold_more
                </span>
              </button>

              {dropdownOpen && (
                <div className="flex flex-col space-y-1.5 p-2.5 bg-surface-container rounded-xl">
                  <span className="text-[11px] text-on-surface-variant px-2 font-medium">
                    Tus compras recientes con garantía activa:
                  </span>
                  {INITIAL_CLAIM_PRODUCTS.map((item) => {
                    const isSelected = item.id === selectedProduct.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedProduct(item);
                          setDropdownOpen(false);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container-high text-left transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="material-symbols-outlined text-primary text-[20px]">
                            {item.icon}
                          </span>
                          <div className="min-w-0">
                            <span className="text-xs font-semibold text-on-surface block truncate">
                              {item.shortTitle}
                            </span>
                            <span className="text-[11px] text-on-surface-variant block truncate">
                              {item.warrantyText}
                            </span>
                          </div>
                        </div>
                        {isSelected ? (
                          <span className="material-symbols-outlined text-primary text-[18px]">
                            check_circle
                          </span>
                        ) : (
                          <span className="text-[11px] text-secondary font-bold">
                            Cambiar
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 2. Reason */}
            <div className="space-y-2">
              <label className="text-xs md:text-sm text-on-surface font-semibold flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-on-primary text-[11px] font-mono">
                  2
                </span>
                ¿Cuál es el motivo principal?
              </label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  {
                    value: 'damage' as ClaimReason,
                    label: 'Llegó con abolladura, golpe o rayón físico',
                    icon: 'broken_image',
                  },
                  {
                    value: 'power' as ClaimReason,
                    label: 'No enciende o presenta fallo eléctrico',
                    icon: 'power_off',
                  },
                  {
                    value: 'parts' as ClaimReason,
                    label: 'Piezas, manuales o accesorios faltantes',
                    icon: 'extension',
                  },
                  {
                    value: 'wrong' as ClaimReason,
                    label: 'Producto incorrecto / no corresponde al pedido',
                    icon: 'inventory_2',
                  },
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex items-center justify-between p-3 rounded-xl cursor-pointer border transition-colors ${
                      reason === opt.value
                        ? 'bg-surface-container-high/60 border-primary'
                        : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <input
                        type="radio"
                        name="claim_reason"
                        value={opt.value}
                        checked={reason === opt.value}
                        onChange={() => setReason(opt.value)}
                        className="w-4 h-4 accent-primary shrink-0"
                      />
                      <span className="text-xs md:text-sm text-on-surface font-medium">
                        {opt.label}
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant shrink-0 ml-2">
                      {opt.icon}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* 3. Photo Evidence */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs md:text-sm text-on-surface font-semibold flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-on-primary text-[11px] font-mono">
                    3
                  </span>
                  Evidencia fotográfica o empaque
                </label>
                <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                  {photos.length} de 4 subidas
                </span>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={() => handleAddMockPhoto()}
              />

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleAddMockPhoto}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-surface-container-high hover:bg-primary-fixed text-primary flex items-center justify-center gap-2 text-xs font-semibold transition-colors"
                >
                  <span className="material-symbols-outlined text-[19px]">
                    photo_camera
                  </span>
                  <span>Tomar foto ahora</span>
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center gap-2 text-xs font-semibold transition-colors"
                >
                  <span className="material-symbols-outlined text-[19px]">
                    photo_library
                  </span>
                  <span>Subir de galería</span>
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2.5 pt-1">
                {photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="relative aspect-square rounded-xl overflow-hidden bg-surface-container shadow-xs border border-outline-variant/25"
                  >
                    <DamageEvidenceGraphic kind={photo.kind} />
                    <button
                      type="button"
                      aria-label={`Quitar foto ${photo.tag}`}
                      onClick={() => handleRemovePhoto(photo.id)}
                      className="absolute top-1 right-1 w-6 h-6 rounded-full bg-on-surface/80 text-surface flex items-center justify-center hover:bg-error transition-colors"
                    >
                      <span className="material-symbols-outlined text-[14px]">close</span>
                    </button>
                    <div className="absolute bottom-0 inset-x-0 bg-primary/85 py-0.5 text-center">
                      <span className="text-[9px] text-on-primary font-bold tracking-tight">
                        {photo.tag}
                      </span>
                    </div>
                  </div>
                ))}

                {Array.from({ length: Math.max(0, 4 - photos.length) }).map((_, i) => (
                  <button
                    key={`empty-${i}`}
                    type="button"
                    onClick={handleAddMockPhoto}
                    className="aspect-square rounded-xl bg-surface-container-low hover:bg-surface-container border border-dashed border-outline-variant flex flex-col items-center justify-center text-on-surface-variant transition-colors"
                  >
                    <span className="material-symbols-outlined text-[22px] text-primary">
                      add_circle
                    </span>
                    <span className="text-[10px] mt-1 font-medium">
                      Foto {photos.length + i + 1}
                    </span>
                  </button>
                ))}
              </div>

              <p className="text-[11px] text-on-surface-variant leading-relaxed">
                Tip: Asegúrate de mostrar la etiqueta de número de serie y la caja exterior para procesar el reclamo en menos de 24 horas.
              </p>
            </div>

            {/* 4. Description */}
            <div className="space-y-1.5">
              <label
                htmlFor="claim-description"
                className="text-xs md:text-sm text-on-surface font-semibold flex items-center gap-2"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-on-primary text-[11px] font-mono">
                  4
                </span>
                Descripción detallada
              </label>
              <textarea
                id="claim-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe brevemente qué ocurrió con el electrodoméstico al desembalarlo o encenderlo..."
                className="w-full rounded-xl bg-surface-container-low p-3 text-xs md:text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
              />
            </div>

            {/* 5. Desired Outcome */}
            <div className="space-y-2">
              <label className="text-xs md:text-sm text-on-surface font-semibold flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-on-primary text-[11px] font-mono">
                  5
                </span>
                ¿Qué solución prefieres?
              </label>
              <div className="space-y-2">
                {[
                  {
                    value: 'replace' as DesiredOutcome,
                    title: 'Reemplazo inmediato por un producto nuevo',
                    desc: 'Te enviamos una unidad sellada y recogemos la averiada sin costo.',
                  },
                  {
                    value: 'repair' as DesiredOutcome,
                    title: 'Reparación técnica oficial a domicilio',
                    desc: 'Un técnico certificado por la marca asiste a tu hogar.',
                  },
                  {
                    value: 'refund' as DesiredOutcome,
                    title: 'Reembolso total del dinero',
                    desc: 'Reintegro directo al medio de pago original en 48-72 horas.',
                  },
                ].map((item) => (
                  <label
                    key={item.value}
                    className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer border transition-colors ${
                      outcome === item.value
                        ? 'bg-surface-container-high/60 border-secondary'
                        : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                    }`}
                  >
                    <input
                      type="radio"
                      name="desired_outcome"
                      value={item.value}
                      checked={outcome === item.value}
                      onChange={() => setOutcome(item.value)}
                      className="mt-0.5 w-4 h-4 accent-secondary shrink-0"
                    />
                    <div>
                      <span className="font-display font-semibold text-xs md:text-sm text-on-surface block">
                        {item.title}
                      </span>
                      <span className="text-xs text-on-surface-variant">
                        {item.desc}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={handleSubmitClaim}
                className="w-full min-h-[50px] px-4 rounded-xl bg-secondary-container hover:bg-secondary text-on-secondary font-display font-bold text-sm flex items-center justify-center gap-2 shadow-md active:scale-[0.99] transition-all"
              >
                <span className="material-symbols-outlined text-[20px]">send</span>
                <span>Radicar Solicitud de Devolución / Garantía</span>
              </button>
              <div className="flex items-center justify-center gap-1.5 text-on-surface-variant text-xs">
                <span className="material-symbols-outlined text-[15px] text-tertiary">
                  lock
                </span>
                <span>Recibirás confirmación por WhatsApp y correo electrónico</span>
              </div>
            </div>
          </section>
        </div>

        {/* Right: Active Tickets & WhatsApp Help */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between px-0.5">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">
                assignment_turned_in
              </span>
              <h3 className="font-display font-bold text-base text-on-surface">
                Mis Reclamos y Solicitudes en Trámite
              </h3>
            </div>
            <span className="font-mono text-xs font-bold text-primary tabular-nums">
              {tickets.length} {tickets.length === 1 ? 'Activo' : 'Activos'}
            </span>
          </div>

          <div className="space-y-3">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="rounded-2xl bg-surface-container-lowest p-4 shadow-sm border border-outline-variant/20 space-y-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-primary">
                        Ticket {ticket.id}
                      </span>
                      <span aria-hidden="true" className="text-outline-variant">
                        ·
                      </span>
                      <span className="font-semibold text-secondary">
                        {ticket.statusLabel}
                      </span>
                    </div>
                    <h4 className="font-display font-semibold text-sm text-on-surface mt-1">
                      {ticket.title}
                    </h4>
                    <span className="text-xs text-on-surface-variant block mt-0.5">
                      {ticket.productName} · {ticket.orderRef}
                    </span>
                  </div>
                  <div className="h-10 w-10 rounded-xl bg-surface-container flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      engineering
                    </span>
                  </div>
                </div>

                {/* Appointment Box */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-tertiary-container text-on-tertiary-container">
                    <span className="material-symbols-outlined text-[20px]">
                      calendar_clock
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] text-tertiary font-bold uppercase tracking-wider block">
                      Cita Agendada a Domicilio
                    </span>
                    <span className="text-xs font-semibold text-on-surface block truncate">
                      {ticket.appointmentText}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveChatTicket(ticket)}
                    className="text-primary text-xs font-semibold flex items-center gap-1.5 hover:underline"
                  >
                    <span className="material-symbols-outlined text-[16px]">chat</span>
                    <span>Contactar Técnico</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveBitacoraTicket(ticket)}
                    className="text-on-surface-variant text-xs font-semibold flex items-center gap-1 hover:text-primary"
                  >
                    <span>Ver Bitácora</span>
                    <span className="material-symbols-outlined text-[16px]">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Help & WhatsApp Direct Support */}
          <div className="rounded-2xl bg-surface-container p-4 flex items-center justify-between gap-3 border border-outline-variant/20">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-tertiary text-on-tertiary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  support_agent
                </span>
              </div>
              <div className="min-w-0">
                <span className="font-display font-semibold text-sm text-on-surface block truncate">
                  ¿Dudas con tu número de serie?
                </span>
                <span className="text-xs text-on-surface-variant block truncate">
                  Escríbele a nuestro especialista en línea
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSerialHelpOpen(true)}
              className="shrink-0 px-4 py-2 rounded-xl bg-surface-container-lowest hover:bg-surface-container-high text-primary text-xs font-bold shadow-xs transition-colors"
            >
              Chatear
            </button>
          </div>
        </div>
      </div>

      {/* Ticket Bitácora Modal */}
      {activeBitacoraTicket && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setActiveBitacoraTicket(null)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-primary">
                  {activeBitacoraTicket.id}
                </span>
                <h3 className="font-display font-bold text-base text-on-surface">
                  Bitácora del Caso
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveBitacoraTicket(null)}
                className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="space-y-3 border-l-2 border-primary/25 pl-4 ml-1">
              {activeBitacoraTicket.timeline.map((ev, i) => (
                <div key={i} className="space-y-0.5">
                  <div className="font-mono text-[11px] font-semibold text-primary">
                    {ev.time}
                  </div>
                  <div className="text-xs text-on-surface">{ev.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Technician Contact Modal */}
      {activeChatTicket && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setActiveChatTicket(null)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-base text-on-surface">
                Técnico asignado: {activeChatTicket.technicianName}
              </h3>
              <button
                type="button"
                onClick={() => setActiveChatTicket(null)}
                className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <p className="text-xs text-on-surface-variant">
              Cita confirmada para {activeChatTicket.appointmentText}. Puedes enviar una nota adicional para la visita técnica.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveChatTicket(null);
                onShowToast('Confirmación de visita enviada al técnico Carlos M.');
              }}
              className="w-full h-11 rounded-xl bg-primary text-on-primary text-xs font-semibold"
            >
              Confirmar disponibilidad en domicilio
            </button>
          </div>
        </div>
      )}

      {/* Serial Number Help Modal */}
      {serialHelpOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setSerialHelpOpen(false)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-base text-on-surface">
                ¿Dónde ubicar el número de serie?
              </h3>
              <button
                type="button"
                onClick={() => setSerialHelpOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <ul className="text-xs text-on-surface-variant space-y-2 list-disc pl-4">
              <li>
                <strong>Neveras:</strong> En la pared interior superior derecha del compartimiento refrigerador.
              </li>
              <li>
                <strong>Lavadoras:</strong> En el marco interior de la puerta frontal o en la etiqueta posterior.
              </li>
              <li>
                <strong>Aires y Microondas:</strong> En el lateral derecho del chasis o en tu factura digital ElectroHogar.
              </li>
            </ul>
            <button
              type="button"
              onClick={() => setSerialHelpOpen(false)}
              className="w-full h-10 rounded-xl bg-primary text-on-primary text-xs font-semibold mt-2"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

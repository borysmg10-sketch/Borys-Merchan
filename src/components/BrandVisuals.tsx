import React, { useState } from 'react';
import { Product } from '../types/store';

export const ElectroHogarLogo: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="10" fill="#003178" />
    <path
      d="M9 19.5L20 10L31 19.5V30C31 31.1046 30.1046 32 29 32H11C9.89543 32 9 31.1046 9 30V19.5Z"
      fill="#0D47A1"
      stroke="#A1BBFF"
      strokeWidth="1.5"
    />
    <path
      d="M21.8 14L15.5 22H20.2L18.4 28.5L25 20H20.1L21.8 14Z"
      fill="#FB6D00"
      stroke="#FFDBCB"
      strokeWidth="1"
      strokeLinejoin="round"
    />
  </svg>
);

export const UserAvatarBadge: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <div
    className={`${className} rounded-full bg-primary-fixed text-primary font-display font-bold text-xs flex items-center justify-center border border-outline-variant/40 select-none`}
    aria-label="Perfil de usuario BM"
  >
    BM
  </div>
);

export const TechnicianAvatarBadge: React.FC<{ className?: string }> = ({
  className = 'w-11 h-11',
}) => (
  <div
    className={`${className} rounded-full bg-primary text-on-primary flex items-center justify-center font-display font-bold text-sm shadow-xs select-none relative`}
  >
    CM
    <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-tertiary-container text-on-tertiary flex items-center justify-center">
      <span className="material-symbols-outlined text-[11px]">verified</span>
    </span>
  </div>
);

export const FilterCartridgeGraphic: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Filtro de Agua de Repuesto Carbón Activado"
  >
    <rect width="120" height="120" rx="16" fill="#E7EEFF" />
    <ellipse cx="60" cy="96" rx="26" ry="5" fill="#CFDAF2" />
    <rect x="40" y="26" width="40" height="66" rx="8" fill="#FFFFFF" stroke="#C3C6D4" strokeWidth="2" />
    <rect x="46" y="18" width="28" height="10" rx="3" fill="#003178" />
    <rect x="40" y="42" width="40" height="18" fill="#D9E2FF" />
    <path d="M60 45C60 45 54 52 54 56C54 59.3137 56.6863 62 60 62C63.3137 62 66 59.3137 66 56C66 52 60 45 60 45Z" fill="#0D47A1" />
    <rect x="48" y="68" width="24" height="4" rx="2" fill="#4EDEA3" />
    <rect x="48" y="76" width="16" height="3" rx="1.5" fill="#C3C6D4" />
  </svg>
);

export const MicrowaveGraphic: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Microondas Grill 30L Whirlpool"
  >
    <rect width="120" height="120" rx="16" fill="#F0F3FF" />
    <rect x="16" y="34" width="88" height="54" rx="8" fill="#263143" stroke="#737783" strokeWidth="1.5" />
    <rect x="22" y="40" width="56" height="42" rx="4" fill="#111C2D" stroke="#434652" strokeWidth="1.5" />
    <path d="M28 46L44 76M36 46L52 76" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="3" strokeLinecap="round" />
    <rect x="83" y="42" width="15" height="10" rx="2" fill="#003178" />
    <text x="90.5" y="49.5" textAnchor="middle" fill="#6FFBBE" fontSize="6" fontFamily="monospace" fontWeight="bold">
      900W
    </text>
    <circle cx="90.5" cy="61" r="3" fill="#C3C6D4" />
    <circle cx="90.5" cy="70" r="3" fill="#C3C6D4" />
    <rect x="85" y="77" width="11" height="4" rx="1.5" fill="#FB6D00" />
    <rect x="24" y="88" width="10" height="4" rx="1.5" fill="#434652" />
    <rect x="86" y="88" width="10" height="4" rx="1.5" fill="#434652" />
  </svg>
);

export const FridgeDispenserDetailGraphic: React.FC = () => {
  const [mode, setMode] = useState<'agua' | 'cubos' | 'picado'>('agua');

  return (
    <div className="w-full h-64 rounded-xl bg-gradient-to-br from-[#1b2433] via-[#263143] to-[#111c2d] text-white p-4 flex items-center justify-between gap-4 relative overflow-hidden">
      <div className="flex flex-col justify-between h-full z-10 max-w-[55%]">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-primary-fixed-dim">
            Panel SmartControl
          </span>
          <h3 className="font-display font-bold text-base text-white mt-0.5">
            Dispensador & Control Táctil
          </h3>
          <p className="text-xs text-primary-fixed/80 mt-1">
            Filtro purificador integrado con selección instantánea de hielo y temperatura dual.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-1.5 mt-2">
          {(['agua', 'cubos', 'picado'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMode(item)}
              className={`px-2 py-1.5 rounded-lg text-[11px] font-medium capitalize transition-colors ${
                mode === item
                  ? 'bg-secondary-container text-on-secondary font-semibold'
                  : 'bg-white/10 text-primary-fixed hover:bg-white/20'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Tactile Digital Dispenser Mockup */}
      <div className="w-36 h-52 rounded-xl bg-gradient-to-b from-slate-300 via-slate-200 to-slate-300 p-2.5 shadow-lg flex flex-col justify-between border border-white/40 shrink-0">
        <div className="bg-[#0a1324] rounded-lg p-2 text-center border border-slate-700">
          <div className="flex items-center justify-between text-[9px] font-mono text-tertiary-fixed-dim">
            <span>ECO</span>
            <span>WI-FI</span>
          </div>
          <div className="font-mono font-bold text-lg text-white tabular-nums leading-tight mt-0.5">
            3°C / -18°C
          </div>
          <div className="text-[9px] text-primary-fixed-dim uppercase tracking-wider mt-0.5">
            Modo: {mode}
          </div>
        </div>

        <div className="flex-1 mt-2 rounded-lg bg-gradient-to-b from-[#172133] to-[#2c394f] relative flex flex-col items-center justify-end p-2 border border-slate-500/40">
          <div className="w-8 h-2 rounded-b bg-slate-400 absolute top-0" />
          <div className="w-1.5 h-8 rounded-full bg-sky-300/70 blur-[1px] mb-1" />
          <div className="w-10 h-12 rounded-b-md border-2 border-sky-200/70 bg-sky-300/20 flex items-end justify-center overflow-hidden">
            <div className="w-full h-7 bg-sky-400/50" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const DamageEvidenceGraphic: React.FC<{ kind: 'empaque' | 'detalle' | 'serie' }> = ({
  kind,
}) => {
  if (kind === 'empaque') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full" aria-label="Evidencia empaque">
        <rect width="100" height="100" fill="#E7EEFF" />
        <path d="M18 28L50 14L82 28V74L50 88L18 74V28Z" fill="#D5B895" stroke="#9E7B56" strokeWidth="2" />
        <path d="M50 14V88M18 28L50 42L82 28" stroke="#9E7B56" strokeWidth="1.5" />
        <path d="M64 34L78 44L68 54L60 44Z" fill="#BA1A1A" fillOpacity="0.28" stroke="#BA1A1A" strokeWidth="1.5" />
        <rect x="26" y="48" width="16" height="10" rx="1" fill="#FFFFFF" />
      </svg>
    );
  }
  if (kind === 'detalle') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full" aria-label="Evidencia detalle rayón">
        <defs>
          <linearGradient id="metalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D8E0EB" />
            <stop offset="50%" stopColor="#B8C2D1" />
            <stop offset="100%" stopColor="#8F9BAD" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#metalGrad)" />
        <path d="M22 25C38 40 52 46 76 68" stroke="#434652" strokeWidth="3" strokeLinecap="round" />
        <path d="M26 23C42 38 56 44 80 66" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="52" cy="48" r="14" stroke="#BA1A1A" strokeWidth="2" strokeDasharray="3 2" fill="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" aria-label="Evidencia número de serie">
      <rect width="100" height="100" fill="#F0F3FF" />
      <rect x="14" y="26" width="72" height="48" rx="6" fill="#FFFFFF" stroke="#C3C6D4" strokeWidth="2" />
      <rect x="22" y="34" width="38" height="5" rx="2" fill="#003178" />
      <path d="M22 46H78M22 52H78M22 58H62" stroke="#111C2D" strokeWidth="3" strokeDasharray="4 2 2 2" />
      <text x="22" y="69" fill="#434652" fontSize="7" fontFamily="monospace">
        S/N: EH-98241-EC
      </text>
    </svg>
  );
};

interface ResilientProductImageProps {
  src?: string;
  alt: string;
  visualKind?: Product['visualKind'] | 'warranty';
  className?: string;
}

export const ResilientProductImage: React.FC<ResilientProductImageProps> = ({
  src,
  alt,
  visualKind = 'fridge',
  className = 'w-full h-full object-contain',
}) => {
  const [failed, setFailed] = useState(false);

  if (visualKind === 'filter') {
    return <FilterCartridgeGraphic className={className} />;
  }
  if (visualKind === 'microwave') {
    return <MicrowaveGraphic className={className} />;
  }
  if (visualKind === 'warranty') {
    return (
      <div className="w-full h-full bg-surface-container-high flex items-center justify-center text-primary">
        <span className="material-symbols-outlined material-symbols-filled text-[36px]">
          security
        </span>
      </div>
    );
  }

  if (!src || failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-surface-container-low to-surface-container flex flex-col items-center justify-center p-2 text-center">
        <span className="material-symbols-outlined text-primary text-[32px]">
          {visualKind === 'washer'
            ? 'local_laundry_service'
            : visualKind === 'airfryer'
            ? 'skillet'
            : visualKind === 'ac'
            ? 'ac_unit'
            : 'kitchen'}
        </span>
        <span className="text-[10px] font-medium text-on-surface-variant mt-1 line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

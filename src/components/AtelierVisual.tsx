import React, { useState } from 'react';
import { PlateVisualKey } from '../types';

interface AtelierVisualProps {
  imageSrc?: string;
  plateKey?: PlateVisualKey;
  alt: string;
  sku?: string;
  dimensions?: string;
  title?: string;
  className?: string;
  aspectClass?: string;
}

const ArchitecturalPlate: React.FC<{
  plateKey: PlateVisualKey;
  sku?: string;
  dimensions?: string;
}> = ({ plateKey, sku, dimensions }) => {
  return (
    <div className="relative w-full h-full bg-[#fffdf8] flex flex-col justify-between p-5 select-none overflow-hidden">
      {/* Fine architectural drafting grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(216,208,194,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(216,208,194,0.45) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Top drafting sheet header */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono tracking-widest text-[#656a63] uppercase border-b border-[#d8d0c2] pb-2">
        <span>Atelier Elevation · {sku ?? 'EGD-SPEC'}</span>
        <span className="text-[#b47b32]">Scale 1:10</span>
      </div>

      {/* Measured vector elevation */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-3">
        {plateKey === 'armchair_elevation' && (
          <svg
            viewBox="0 0 320 240"
            className="w-full h-full max-h-56 text-[#173d31]"
            fill="none"
            aria-hidden="true"
          >
            {/* Floor line */}
            <line x1="36" y1="205" x2="284" y2="205" stroke="#d8d0c2" strokeWidth="1" />
            {/* Dimension lines */}
            <line x1="72" y1="220" x2="248" y2="220" stroke="#b47b32" strokeWidth="1" />
            <line x1="72" y1="215" x2="72" y2="225" stroke="#b47b32" strokeWidth="1" />
            <line x1="248" y1="215" x2="248" y2="225" stroke="#b47b32" strokeWidth="1" />
            <text x="160" y="233" textAnchor="middle" fill="#656a63" fontSize="9" fontFamily="monospace">
              780mm W × 820mm D
            </text>
            {/* Height line */}
            <line x1="268" y1="36" x2="268" y2="205" stroke="#b47b32" strokeWidth="1" />
            <line x1="263" y1="36" x2="273" y2="36" stroke="#b47b32" strokeWidth="1" />
            <line x1="263" y1="205" x2="273" y2="205" stroke="#b47b32" strokeWidth="1" />
            <text
              x="282"
              y="124"
              fill="#656a63"
              fontSize="9"
              fontFamily="monospace"
              transform="rotate(90 282 124)"
              textAnchor="middle"
            >
              880mm H
            </text>

            {/* Chair silhouette & linen upholstery */}
            <path
              d="M92 52 C92 38, 228 38, 228 52 L222 126 L98 126 Z"
              fill="#f4efe5"
              stroke="#173d31"
              strokeWidth="1.6"
            />
            {/* Piped cushion & backrest stitching */}
            <path d="M108 58 Q160 52 212 58" stroke="#b47b32" strokeWidth="1" strokeDasharray="3 3" />
            <rect
              x="82"
              y="124"
              width="156"
              height="30"
              rx="4"
              fill="#f4efe5"
              stroke="#173d31"
              strokeWidth="1.6"
            />
            {/* Carved Stinkwood armrests */}
            <path
              d="M72 108 C72 98, 96 98, 96 108 L96 154 L76 154 Z"
              fill="#e9dfd0"
              stroke="#173d31"
              strokeWidth="1.5"
            />
            <path
              d="M224 108 C224 98, 248 98, 248 108 L244 154 L224 154 Z"
              fill="#e9dfd0"
              stroke="#173d31"
              strokeWidth="1.5"
            />
            {/* Turned timber legs */}
            <path d="M84 154 L78 205 L88 205 L94 154 Z" fill="#173d31" />
            <path d="M226 154 L232 205 L242 205 L236 154 Z" fill="#173d31" />
            <rect x="94" y="154" width="132" height="10" fill="#d8c8b0" stroke="#173d31" strokeWidth="1.2" />
            {/* Brass tack callouts */}
            <circle cx="85" cy="148" r="2.2" fill="#b47b32" />
            <circle cx="235" cy="148" r="2.2" fill="#b47b32" />
          </svg>
        )}

        {plateKey === 'fireplace_elevation' && (
          <svg
            viewBox="0 0 320 240"
            className="w-full h-full max-h-56 text-[#173d31]"
            fill="none"
            aria-hidden="true"
          >
            <line x1="28" y1="204" x2="292" y2="204" stroke="#d8d0c2" strokeWidth="1" />
            {/* Screen frame */}
            <rect
              x="54"
              y="44"
              width="148"
              height="146"
              stroke="#173d31"
              strokeWidth="2.5"
              fill="#f4efe5"
              fillOpacity="0.55"
            />
            <rect x="64" y="54" width="128" height="126" stroke="#173d31" strokeWidth="1" />
            {/* Mesh crosshatch */}
            {Array.from({ length: 11 }).map((_, idx) => (
              <line
                key={`v-${idx}`}
                x1={74 + idx * 11}
                y1="54"
                x2={74 + idx * 11}
                y2="180"
                stroke="#656a63"
                strokeWidth="0.5"
                strokeOpacity="0.45"
              />
            ))}
            {Array.from({ length: 10 }).map((_, idx) => (
              <line
                key={`h-${idx}`}
                x1="64"
                y1={64 + idx * 12}
                x2="192"
                y2={64 + idx * 12}
                stroke="#656a63"
                strokeWidth="0.5"
                strokeOpacity="0.45"
              />
            ))}
            {/* Brass corner rivets */}
            <circle cx="59" cy="49" r="3" fill="#b47b32" />
            <circle cx="197" cy="49" r="3" fill="#b47b32" />
            <circle cx="59" cy="185" r="3" fill="#b47b32" />
            <circle cx="197" cy="185" r="3" fill="#b47b32" />
            {/* Forged scroll feet */}
            <path d="M54 190 L42 204 M68 190 L68 204 M188 190 L188 204 M202 190 L214 204" stroke="#173d31" strokeWidth="2.2" />

            {/* Hearth tool stand */}
            <line x1="252" y1="48" x2="252" y2="200" stroke="#173d31" strokeWidth="2.2" />
            <rect x="230" y="198" width="44" height="6" fill="#173d31" />
            <line x1="234" y1="68" x2="270" y2="68" stroke="#b47b32" strokeWidth="2" />
            {/* Poker, shovel, brush */}
            <line x1="238" y1="68" x2="238" y2="186" stroke="#173d31" strokeWidth="1.4" />
            <circle cx="238" cy="63" r="3" stroke="#b47b32" strokeWidth="1.4" />
            <line x1="252" y1="68" x2="252" y2="182" stroke="#173d31" strokeWidth="1.4" />
            <path d="M247 182 L257 182 L259 194 L245 194 Z" fill="#173d31" />
            <line x1="266" y1="68" x2="266" y2="186" stroke="#173d31" strokeWidth="1.4" />
            <rect x="261" y="182" width="10" height="11" fill="#b47b32" fillOpacity="0.7" />
            {/* Dimension */}
            <line x1="54" y1="220" x2="202" y2="220" stroke="#b47b32" strokeWidth="1" />
            <text x="128" y="233" textAnchor="middle" fill="#656a63" fontSize="9" fontFamily="monospace">
              950mm W × 750mm H
            </text>
          </svg>
        )}

        {plateKey === 'console_elevation' && (
          <svg
            viewBox="0 0 320 240"
            className="w-full h-full max-h-56 text-[#173d31]"
            fill="none"
            aria-hidden="true"
          >
            <line x1="24" y1="196" x2="296" y2="196" stroke="#d8d0c2" strokeWidth="1" />
            {/* Live-edge Oregon Pine slab */}
            <path
              d="M36 74 L284 74 C288 80, 286 89, 282 92 L38 92 C33 88, 33 78, 36 74 Z"
              fill="#e6d3b8"
              stroke="#173d31"
              strokeWidth="1.8"
            />
            {/* Wood grain contours */}
            <path d="M52 80 Q120 77 190 83 T270 80" stroke="#b47b32" strokeWidth="0.9" strokeOpacity="0.65" />
            <path d="M48 87 Q140 84 230 88" stroke="#b47b32" strokeWidth="0.8" strokeOpacity="0.5" />
            {/* Through-mortise tenon markers */}
            <rect x="68" y="79" width="12" height="7" fill="#173d31" />
            <rect x="240" y="79" width="12" height="7" fill="#173d31" />
            {/* Apron & splayed legs */}
            <rect x="64" y="92" width="192" height="14" fill="#d8c1a1" stroke="#173d31" strokeWidth="1.4" />
            <path d="M68 92 L54 196 L68 196 L82 92 Z" fill="#d8c1a1" stroke="#173d31" strokeWidth="1.5" />
            <path d="M238 92 L252 196 L266 196 L252 92 Z" fill="#d8c1a1" stroke="#173d31" strokeWidth="1.5" />
            {/* Lower stretcher */}
            <rect x="66" y="158" width="188" height="8" fill="#173d31" />
            {/* Dimension lines */}
            <line x1="36" y1="214" x2="284" y2="214" stroke="#b47b32" strokeWidth="1" />
            <text x="160" y="229" textAnchor="middle" fill="#656a63" fontSize="9" fontFamily="monospace">
              1600mm L × 420mm D × 800mm H
            </text>
          </svg>
        )}

        {plateKey === 'plaque_elevation' && (
          <svg
            viewBox="0 0 320 240"
            className="w-full h-full max-h-56 text-[#173d31]"
            fill="none"
            aria-hidden="true"
          >
            {/* Forged steel backplate */}
            <rect
              x="54"
              y="62"
              width="212"
              height="104"
              rx="3"
              fill="#1d211e"
              stroke="#173d31"
              strokeWidth="2"
            />
            <rect
              x="64"
              y="72"
              width="192"
              height="84"
              stroke="#b47b32"
              strokeWidth="0.9"
              strokeOpacity="0.7"
            />
            {/* Corner brass standoff bolts */}
            <circle cx="72" cy="80" r="3.2" fill="#b47b32" />
            <circle cx="248" cy="80" r="3.2" fill="#b47b32" />
            <circle cx="72" cy="148" r="3.2" fill="#b47b32" />
            <circle cx="248" cy="148" r="3.2" fill="#b47b32" />
            {/* Burnished Brass Numerals */}
            <text
              x="160"
              y="124"
              textAnchor="middle"
              fill="#f4efe5"
              fontSize="44"
              fontFamily="Georgia, serif"
              fontWeight="600"
              letterSpacing="6"
            >
              22
            </text>
            <text
              x="160"
              y="144"
              textAnchor="middle"
              fill="#b47b32"
              fontSize="9.5"
              fontFamily="sans-serif"
              letterSpacing="3.5"
            >
              LONG ST · HERMANUS
            </text>
            {/* Dimensions */}
            <line x1="54" y1="194" x2="266" y2="194" stroke="#b47b32" strokeWidth="1" />
            <line x1="54" y1="189" x2="54" y2="199" stroke="#b47b32" strokeWidth="1" />
            <line x1="266" y1="189" x2="266" y2="199" stroke="#b47b32" strokeWidth="1" />
            <text x="160" y="211" textAnchor="middle" fill="#656a63" fontSize="9" fontFamily="monospace">
              450mm × 220mm × 6mm Forged Plate
            </text>
          </svg>
        )}
      </div>

      {/* Bottom drafting stamp */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#656a63] border-t border-[#d8d0c2] pt-2">
        <span>22 Long St · Victoria Square</span>
        <span>{dimensions ?? 'Custom Spec'}</span>
      </div>
    </div>
  );
};

export const AtelierVisual: React.FC<AtelierVisualProps> = ({
  imageSrc,
  plateKey,
  alt,
  sku,
  dimensions,
  title,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (plateKey && !imageSrc) {
    return (
      <div className={`relative overflow-hidden bg-[#fffdf8] ${aspectClass} ${className}`}>
        <ArchitecturalPlate plateKey={plateKey} sku={sku} dimensions={dimensions} />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#f6f4f0] ${aspectClass} ${className}`}
    >
      {imageSrc && !imgFailed ? (
        <img
          src={imageSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#f4efe5] to-[#e6ddcd]">
          <svg
            viewBox="0 0 48 48"
            className="w-8 h-8 text-[#b47b32] mb-2"
            fill="none"
            aria-hidden="true"
          >
            <rect x="6" y="10" width="36" height="28" stroke="currentColor" strokeWidth="1.5" />
            <path d="M6 32 L18 20 L28 29 L35 23 L42 32" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <p className="font-serif text-base text-[#173d31]">{title || alt}</p>
          {sku && <p className="text-[11px] font-mono text-[#656a63] mt-1">{sku}</p>}
        </div>
      )}
    </div>
  );
};

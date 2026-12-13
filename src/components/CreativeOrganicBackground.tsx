import React from 'react';

export const CreativeOrganicBackground: React.FC = () => {
  return (
    <div 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 1. Artisanal Khadi / Linen Paper Grain Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `radial-gradient(rgba(176, 123, 55, 0.12) 1px, transparent 1px), radial-gradient(rgba(0, 88, 75, 0.08) 1px, transparent 1px)`,
          backgroundSize: '32px 32px, 48px 48px',
          backgroundPosition: '0 0, 16px 16px'
        }}
      />

      {/* 2. Ambient Radiant Aura Glow Nodes (pure radial gradients — zero expensive GPU blur filters) */}
      {/* Top Left: Warm Honey Amber Glow */}
      <div 
        className="absolute -top-40 -left-40 w-[820px] h-[820px] rounded-full opacity-55"
        style={{
          background: 'radial-gradient(circle, rgba(235, 178, 76, 0.24) 0%, rgba(212, 160, 23, 0.08) 45%, transparent 70%)'
        }}
      />

      {/* Top Right: Forest Emerald Botanical Glow */}
      <div 
        className="absolute top-0 -right-40 w-[860px] h-[860px] rounded-full opacity-45"
        style={{
          background: 'radial-gradient(circle, rgba(0, 88, 75, 0.2) 0%, rgba(3, 82, 43, 0.06) 45%, transparent 70%)'
        }}
      />

      {/* Mid Center: Pure Vedic Golden Ghee Glow */}
      <div 
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[920px] h-[620px] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(ellipse, rgba(245, 197, 85, 0.18) 0%, rgba(250, 220, 130, 0.05) 55%, transparent 75%)'
        }}
      />

      {/* Bottom Left: Earthy Clay & Turmeric Warmth */}
      <div 
        className="absolute -bottom-48 -left-28 w-[820px] h-[820px] rounded-full opacity-45"
        style={{
          background: 'radial-gradient(circle, rgba(220, 150, 50, 0.18) 0%, rgba(176, 123, 55, 0.06) 50%, transparent 72%)'
        }}
      />

      {/* Bottom Right: Deep Vedic Emerald Halo */}
      <div 
        className="absolute -bottom-32 -right-28 w-[860px] h-[860px] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(0, 88, 75, 0.18) 0%, rgba(7, 120, 64, 0.06) 50%, transparent 72%)'
        }}
      />

      {/* 3. Traditional Vedic Sacred Geometry (Mandala Watermark) - Top Right */}
      <svg
        className="absolute -top-16 -right-16 w-[480px] h-[480px] text-[#B07B37] opacity-[0.065] transform-gpu pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <circle cx="100" cy="100" r="95" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="82" />
        <circle cx="100" cy="100" r="68" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="54" />
        <circle cx="100" cy="100" r="40" />
        <circle cx="100" cy="100" r="24" strokeWidth="1.8" />
        <circle cx="100" cy="100" r="8" fill="currentColor" fillOpacity="0.3" />
        {/* 12 Floral Petals */}
        {[...Array(12)].map((_, i) => (
          <path
            key={i}
            d="M 100 100 Q 115 55 100 20 Q 85 55 100 100"
            transform={`rotate(${i * 30} 100 100)`}
            strokeWidth="0.9"
            fill="currentColor"
            fillOpacity="0.04"
          />
        ))}
        {/* 12 Secondary Petals */}
        {[...Array(12)].map((_, i) => (
          <path
            key={`sec-${i}`}
            d="M 100 100 Q 110 70 100 45 Q 90 70 100 100"
            transform={`rotate(${i * 30 + 15} 100 100)`}
            strokeWidth="0.8"
          />
        ))}
      </svg>

      {/* 4. Traditional Vedic Sacred Geometry (Kolam / Mandala Watermark) - Mid Left */}
      <svg
        className="absolute top-1/2 -left-28 -translate-y-1/2 w-[440px] h-[440px] text-[#00584B] opacity-[0.055] transform-gpu pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <circle cx="100" cy="100" r="90" strokeDasharray="5 4" />
        <circle cx="100" cy="100" r="72" />
        <circle cx="100" cy="100" r="50" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="30" />
        <circle cx="100" cy="100" r="10" fill="currentColor" fillOpacity="0.25" />
        {/* 8-pointed star / lotus */}
        {[...Array(8)].map((_, i) => (
          <g key={i} transform={`rotate(${i * 45} 100 100)`}>
            <path d="M 100 100 Q 120 60 100 15 Q 80 60 100 100" strokeWidth="1" fill="currentColor" fillOpacity="0.03" />
            <circle cx="100" cy="22" r="2.5" fill="currentColor" fillOpacity="0.4" />
          </g>
        ))}
      </svg>

      {/* 5. Hand-Drawn Botanical Wheat Stalk (Left Flank) */}
      <svg
        className="absolute top-[20%] left-2 w-28 h-96 text-[#B07B37] opacity-[0.08] hidden lg:block"
        viewBox="0 0 80 260"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Main curved stem */}
        <path d="M 35 250 Q 42 160 38 30" />
        {/* Wheat Grain Ears */}
        <path d="M 38 40 Q 22 28 20 18 Q 30 26 38 34" fill="currentColor" fillOpacity="0.3" />
        <path d="M 38 40 Q 54 28 56 18 Q 46 26 38 34" fill="currentColor" fillOpacity="0.3" />
        <path d="M 39 65 Q 20 52 18 40 Q 28 50 38 58" fill="currentColor" fillOpacity="0.3" />
        <path d="M 39 65 Q 58 52 60 40 Q 50 50 40 58" fill="currentColor" fillOpacity="0.3" />
        <path d="M 40 90 Q 22 76 20 64 Q 30 74 39 82" fill="currentColor" fillOpacity="0.3" />
        <path d="M 40 90 Q 58 76 60 64 Q 50 74 41 82" fill="currentColor" fillOpacity="0.3" />
        <path d="M 40 115 Q 24 102 22 90 Q 32 100 39 108" fill="currentColor" fillOpacity="0.3" />
        <path d="M 40 115 Q 56 102 58 90 Q 48 100 41 108" fill="currentColor" fillOpacity="0.3" />
        <path d="M 41 140 Q 26 128 24 116 Q 34 126 40 134" fill="currentColor" fillOpacity="0.3" />
        <path d="M 41 140 Q 56 128 58 116 Q 48 126 42 134" fill="currentColor" fillOpacity="0.3" />
        {/* Side leaf */}
        <path d="M 40 170 Q 15 150 10 125 Q 22 155 39 180" strokeWidth="1.8" />
        <path d="M 38 200 Q 65 180 70 150 Q 55 185 36 210" strokeWidth="1.8" />
      </svg>

      {/* 6. Botanical Mustard Sprig with Flowers & Leaves (Right Flank) */}
      <svg
        className="absolute top-[35%] right-2 w-28 h-96 text-[#00584B] opacity-[0.08] hidden lg:block"
        viewBox="0 0 80 260"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Sinuous mustard branch */}
        <path d="M 45 250 Q 32 170 42 30" />
        {/* Mustard flower cluster at top */}
        <circle cx="42" cy="25" r="4.5" fill="currentColor" fillOpacity="0.35" />
        <circle cx="34" cy="32" r="4" fill="currentColor" fillOpacity="0.35" />
        <circle cx="50" cy="32" r="4" fill="currentColor" fillOpacity="0.35" />
        <circle cx="42" cy="39" r="4" fill="currentColor" fillOpacity="0.35" />
        <circle cx="42" cy="32" r="2.5" fill="#E5A823" fillOpacity="0.6" />
        {/* Mustard seed pods (siliques) */}
        <path d="M 40 60 Q 20 52 14 38" strokeWidth="1.8" />
        <path d="M 41 78 Q 62 70 68 54" strokeWidth="1.8" />
        <path d="M 39 105 Q 18 98 12 82" strokeWidth="1.8" />
        <path d="M 38 125 Q 60 118 66 102" strokeWidth="1.8" />
        {/* Serrated mustard leaves */}
        <path d="M 38 150 Q 15 130 8 100 Q 20 135 37 165" fill="currentColor" fillOpacity="0.08" strokeWidth="1.8" />
        <path d="M 37 185 Q 65 165 72 135 Q 58 170 35 200" fill="currentColor" fillOpacity="0.08" strokeWidth="1.8" />
      </svg>

      {/* 7. Concentric Golden Droplet Ripples (Watermark - Bottom Left) */}
      <div className="absolute bottom-24 left-10 opacity-[0.065] hidden md:block">
        <svg className="w-56 h-56 text-[#E5A823]" viewBox="0 0 160 160" fill="none" stroke="currentColor">
          <circle cx="80" cy="80" r="70" strokeWidth="1.2" strokeDasharray="6 4" />
          <circle cx="80" cy="80" r="54" strokeWidth="1.4" />
          <circle cx="80" cy="80" r="38" strokeWidth="1.6" strokeDasharray="3 3" />
          <circle cx="80" cy="80" r="22" strokeWidth="1.8" />
          {/* Central Golden Droplet */}
          <path
            d="M 80 62 C 80 62 72 74 72 82 C 72 87 75.5 91 80 91 C 84.5 91 88 87 88 82 C 88 74 80 62 80 62 Z"
            fill="currentColor"
            fillOpacity="0.45"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* 8. Vintage Circular Heritage Stamp Watermark (Bottom Right) */}
      <div className="absolute bottom-16 right-12 opacity-[0.06] hidden md:block rotate-[-12deg]">
        <svg className="w-48 h-48 text-[#00584B]" viewBox="0 0 160 160" fill="none" stroke="currentColor">
          <circle cx="80" cy="80" r="74" strokeWidth="2.2" strokeDasharray="4 2" />
          <circle cx="80" cy="80" r="66" strokeWidth="1.4" />
          <circle cx="80" cy="80" r="48" strokeWidth="1.2" />
          <path id="curve" d="M 26 80 A 54 54 0 1 1 134 80 A 54 54 0 1 1 26 80" fill="none" />
          <text fontSize="8.5" fontWeight="bold" letterSpacing="2.8" fill="currentColor" fillOpacity="0.8">
            <textPath href="#curve" startOffset="5%">
              ★ BS NUTRI • 100% VEDIC BILONA • COLD PRESSED ★
            </textPath>
          </text>
          {/* Inner Symbol: Clay Pot & Leaves */}
          <g transform="translate(80, 80) scale(0.65) translate(-32, -32)">
            <path d="M 20 48 C 16 38 18 28 32 26 C 46 28 48 38 44 48 Z" strokeWidth="2" fill="currentColor" fillOpacity="0.15" />
            <path d="M 26 26 L 26 20 L 38 20 L 38 26" strokeWidth="2" />
            <path d="M 32 18 Q 32 8 40 4 Q 38 14 32 18" fill="currentColor" fillOpacity="0.4" strokeWidth="1.5" />
            <path d="M 32 18 Q 32 8 24 4 Q 26 14 32 18" fill="currentColor" fillOpacity="0.4" strokeWidth="1.5" />
          </g>
        </svg>
      </div>

      {/* 9. Subtle Golden Essence Accent Dots */}
      <div className="absolute top-[18%] left-[22%] w-2 h-2 rounded-full bg-[#E5A823] opacity-20" />
      <div className="absolute top-[45%] left-[8%] w-2.5 h-2.5 rounded-full bg-[#B07B37] opacity-25" />
      <div className="absolute top-[28%] right-[18%] w-2 h-2 rounded-full bg-[#00584B] opacity-20" />
      <div className="absolute top-[68%] right-[10%] w-3 h-3 rounded-full bg-[#E5A823] opacity-20" />
      <div className="absolute top-[75%] left-[30%] w-2 h-2 rounded-full bg-[#E5A823] opacity-15" />
      <div className="absolute top-[88%] right-[32%] w-2 h-2 rounded-full bg-[#00584B] opacity-20" />
    </div>
  );
};

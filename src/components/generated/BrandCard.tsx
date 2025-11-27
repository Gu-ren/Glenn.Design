import React, { memo } from "react";
import { Check } from "lucide-react";
interface BrandCardProps {
  name: string;
  isActive?: boolean;
}
export const BrandCard = memo(({
  name,
  isActive = false
}: BrandCardProps) => <div className={`
      h-32 border border-white/10 flex items-center justify-center relative group overflow-hidden transition-all duration-300
      ${isActive ? 'border-orange-500/50' : 'hover:border-white/20'}
    `}>
    <div className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <div className="flex items-center gap-2 z-10">
      {isActive && <div className="bg-white text-black p-0.5 rounded-sm">
          <Check className="w-3 h-3" />
        </div>}
      <span className={`text-2xl font-bold tracking-tight transition-colors ${isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'}`}>
        {name}
      </span>
    </div>
  </div>);
BrandCard.displayName = "BrandCard";
import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React, { memo } from "react";
import { Check } from "lucide-react";
interface BrandCardProps {
  name: string;
  isActive?: boolean;
  mpid?: string;
}
export const BrandCard = memo(({
  name,
  isActive = false
}: BrandCardProps) => <SortableContainer dndKitId="6510b97b-2f1c-4202-a1a2-be0ddcc8d453" containerType="regular" prevTag="div" className={`
      h-32 border border-white/10 flex items-center justify-center relative group overflow-hidden transition-all duration-300
      ${isActive ? 'border-orange-500/50' : 'hover:border-white/20'}
    `} data-magicpath-id="0" data-magicpath-path="BrandCard.tsx">
    <div className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" data-magicpath-id="1" data-magicpath-path="BrandCard.tsx" />
    <SortableContainer dndKitId="d2e9f336-25ee-4867-8f7a-b581b8de7e7c" containerType="regular" prevTag="div" className="flex items-center gap-2 z-10" data-magicpath-id="2" data-magicpath-path="BrandCard.tsx">
      {isActive && <SortableContainer dndKitId="632420a2-8231-4840-ba13-ab9b053aebee" containerType="regular" prevTag="div" className="bg-white text-black p-0.5 rounded-sm" data-magicpath-id="3" data-magicpath-path="BrandCard.tsx">
          <Check className="w-3 h-3" data-magicpath-id="4" data-magicpath-path="BrandCard.tsx" />
        </SortableContainer>}
      <span className={`text-2xl font-bold tracking-tight transition-colors ${isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'}`} data-magicpath-id="5" data-magicpath-path="BrandCard.tsx">
        {name}
      </span>
    </SortableContainer>
  </SortableContainer>);
BrandCard.displayName = "BrandCard";
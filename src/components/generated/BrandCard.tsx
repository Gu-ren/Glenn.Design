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
}: BrandCardProps) => <SortableContainer dndKitId="a53dd54e-78a1-4e25-854f-89b36cb7709e" containerType="regular" prevTag="div" className={`
      h-32 border border-white/10 flex items-center justify-center relative group overflow-hidden transition-all duration-300
      ${isActive ? 'border-orange-500/50' : 'hover:border-white/20'}
    `} data-magicpath-id="0" data-magicpath-path="BrandCard.tsx">
    <div className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" data-magicpath-id="1" data-magicpath-path="BrandCard.tsx" />
    <SortableContainer dndKitId="62e55abe-740f-469a-be27-dcb69da7865a" containerType="regular" prevTag="div" className="flex items-center gap-2 z-10" data-magicpath-id="2" data-magicpath-path="BrandCard.tsx">
      {isActive && <SortableContainer dndKitId="43f915bc-22fb-42ab-9ab3-562253717fe5" containerType="regular" prevTag="div" className="bg-white text-black p-0.5 rounded-sm" data-magicpath-id="3" data-magicpath-path="BrandCard.tsx">
          <Check className="w-3 h-3" data-magicpath-id="4" data-magicpath-path="BrandCard.tsx" />
        </SortableContainer>}
      <span className={`text-2xl font-bold tracking-tight transition-colors ${isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'}`} data-magicpath-id="5" data-magicpath-path="BrandCard.tsx">
        {name}
      </span>
    </SortableContainer>
  </SortableContainer>);
BrandCard.displayName = "BrandCard";
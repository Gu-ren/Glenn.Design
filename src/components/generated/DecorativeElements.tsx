import React, { memo } from "react";
export const DecorativeElements = memo(() => {
  return <div className="absolute inset-0 pointer-events-none flex justify-center w-full max-w-[1400px] mx-auto opacity-10" aria-hidden="true">
      <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-1/4" />
      <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-3/4" />
    </div>;
});
DecorativeElements.displayName = "DecorativeElements";
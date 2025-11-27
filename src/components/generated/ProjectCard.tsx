import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React, { memo } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
interface ProjectCardProps {
  title: string;
  category: string;
  imageUrl: string;
  link?: string;
  mpid?: string;
}
export const ProjectCard = memo(({
  title,
  category,
  imageUrl,
  link
}: ProjectCardProps) => {
  const content = <>
      <SortableContainer dndKitId="6baa21c0-d78e-470b-a9c8-3b9eb537d52d" containerType="regular" prevTag="div" className="aspect-[4/3] overflow-hidden" data-magicpath-id="0" data-magicpath-path="ProjectCard.tsx">
        <img src={imageUrl} alt={title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-magicpath-id="1" data-magicpath-path="ProjectCard.tsx" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" data-magicpath-id="2" data-magicpath-path="ProjectCard.tsx" />
      </SortableContainer>
      <SortableContainer dndKitId="ae0da02b-68ab-454a-8eb8-f049df853667" containerType="regular" prevTag="div" className="absolute bottom-0 left-0 right-0 p-6 z-10" data-magicpath-id="3" data-magicpath-path="ProjectCard.tsx">
        <SortableContainer dndKitId="6546e9bd-b3c2-421e-9d53-4afc01b51a83" containerType="regular" prevTag="div" className="flex items-start justify-between" data-magicpath-id="4" data-magicpath-path="ProjectCard.tsx">
          <SortableContainer dndKitId="6a06ae60-995b-47bc-9c7f-984efa47c8b8" containerType="regular" prevTag="div" data-magicpath-id="5" data-magicpath-path="ProjectCard.tsx">
            <p className="text-orange-500 text-xs uppercase tracking-wider mb-2" data-magicpath-id="6" data-magicpath-path="ProjectCard.tsx">
              {category}
            </p>
            <h3 className="text-white text-xl font-semibold" data-magicpath-id="7" data-magicpath-path="ProjectCard.tsx">{title}</h3>
          </SortableContainer>
          <SortableContainer dndKitId="588f4949-eaaf-4cd8-a006-586096cdbb62" containerType="regular" prevTag="div" className="bg-white/10 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" data-magicpath-id="8" data-magicpath-path="ProjectCard.tsx">
            <ExternalLink className="w-4 h-4 text-white" aria-hidden="true" data-magicpath-id="9" data-magicpath-path="ProjectCard.tsx" />
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>
    </>;
  const Component = link ? motion.a : motion.article;
  const props = link ? {
    href: link,
    target: "_blank",
    rel: "noopener noreferrer"
  } : {};
  return <Component {...props} initial={{
    opacity: 0,
    y: 30
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true,
    amount: 0.3
  }} transition={{
    duration: 0.6
  }} className="group relative overflow-hidden cursor-pointer bg-white/5 backdrop-blur-sm border border-white/10 hover:border-orange-500/50 transition-all duration-300 focus-within:ring-2 focus-within:ring-orange-500" data-magicpath-id="10" data-magicpath-path="ProjectCard.tsx">
      {content}
    </Component>;
}) as any;
ProjectCard.displayName = "ProjectCard";
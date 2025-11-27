import React, { memo } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
interface ProjectCardProps {
  title: string;
  category: string;
  imageUrl: string;
  link?: string;
}
export const ProjectCard = memo(({
  title,
  category,
  imageUrl,
  link
}: ProjectCardProps) => {
  const content = <>
      <div className="aspect-[4/3] overflow-hidden">
        <img src={imageUrl} alt={title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-10">

  {/* GRADIENT BACKGROUND WRAPPER */}
  <div className="bg-gradient-to-t from-black/100 via-black/80 to-transparent p-6 ">

    <div className="flex items-start justify-between">
      <div>
        <p className="text-orange-500 text-xs uppercase tracking-wider mb-2">
          {category}
        </p>
        <h3 className="text-white text-xl font-semibold">{title}</h3>
      </div>

      <div className="bg-white/10 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
        <ExternalLink className="w-4 h-4 text-white" aria-hidden="true" />
      </div>
    </div>

  </div>

</div>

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
  }} className="group relative overflow-hidden cursor-pointer bg-white/5 backdrop-blur-sm border border-white/10 hover:border-orange-500/50 transition-all duration-300 focus-within:ring-2 focus-within:ring-orange-500">
      {content}
    </Component>;
}) as any;
ProjectCard.displayName = "ProjectCard";
import React from 'react';
import { Link } from 'react-router-dom';
import { DynamicIcon } from './DynamicIcon';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface CategoryCardProps {
  title: string;
  description: string;
  path: string;
  iconName: string;
  badge?: string;
  featured?: boolean;
  className?: string;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  title,
  description,
  path,
  iconName,
  badge = "8 Core Products",
  featured = false,
  className = ""
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      className={`group relative bento-card ${
        featured ? 'bento-card-featured' : ''
      } ${className}`}
    >
      {/* Absolute glow backing */}
      <div className="absolute -inset-px bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />

      {/* Decorative accent circle for featured cards */}
      {featured && (
        <div className="accent-glow-circle -top-12 -right-12 group-hover:scale-125 transition-transform duration-500" />
      )}

      <div className="relative z-10 space-y-6">
        {/* Top bar with icon and count */}
        <div className="flex items-center justify-between">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
            <DynamicIcon name={iconName} className="stroke-[1.5]" size={26} />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-muted group-hover:text-primary transition-colors">
            {badge}
          </span>
        </div>

        {/* Info */}
        <div className="space-y-2">
          <span className="bento-eyebrow block">
            {featured ? 'FEATURED AGRI-SOLUTION' : 'CORE DIVISION'}
          </span>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-primary transition-colors leading-tight">
            {title}
          </h3>
          <p className="text-muted text-sm sm:text-base font-sans leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Button footer */}
      <div className="relative z-10 pt-6 mt-6 border-t border-white/5">
        <Link
          to={path}
          className="inline-flex items-center gap-2 text-primary font-display font-bold text-xs uppercase tracking-wider group/link"
        >
          <span>Explore Catalog</span>
          <ArrowRight size={14} className="group-hover/link:translate-x-1.5 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};

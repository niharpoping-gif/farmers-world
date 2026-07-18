import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { DynamicIcon } from './DynamicIcon';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();

  const handleEnquire = () => {
    navigate('/contact', { state: { productName: product.name, productCategory: product.category } });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      className="group relative flex flex-col justify-between bg-surface border border-white/5 rounded-2xl p-6 glow-on-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden"
    >
      {/* Glow highlight on hover */}
      <div className="absolute -inset-px bg-gradient-to-br from-primary/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

      {/* Product Content */}
      <div className="relative z-10 space-y-4">
        {/* Top Header: Icon & Badge */}
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
            <DynamicIcon name={product.iconName} className="stroke-[1.75]" size={22} />
          </div>
          
          {product.badge && (
            <span className="font-mono text-[9px] uppercase tracking-wider text-bgdark bg-secondary px-2.5 py-1 rounded-full font-bold">
              {product.badge}
            </span>
          )}
        </div>

        {/* Title & Desc */}
        <div className="space-y-1.5">
          <h3 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-primary transition-colors duration-200 leading-tight">
            {product.name}
          </h3>
          <p className="text-muted text-sm font-sans leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Specifications List */}
        <div className="pt-3 border-t border-white/5 space-y-2">
          <span className="block font-mono text-[10px] text-primary/85 tracking-widest uppercase">
            Specifications:
          </span>
          <ul className="space-y-1.5">
            {product.specifications.map((spec, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-muted/90 font-sans">
                <CheckCircle size={13} className="text-primary shrink-0 mt-0.5" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA Button */}
      <div className="relative z-10 pt-6 mt-6 border-t border-white/5">
        <button
          onClick={handleEnquire}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 group-hover:bg-primary border border-white/10 group-hover:border-transparent text-white group-hover:text-bgdark font-display font-bold text-xs uppercase tracking-wider transition-all duration-200"
        >
          <span>Enquire About Specs</span>
          <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};

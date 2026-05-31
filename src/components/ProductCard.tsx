import React from "react";
import { ExternalLink, Star } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onBuyNow: (meeshoUrl: string, event: React.MouseEvent) => void;
  isDarkMode: boolean;
  key?: React.Key;
}

export default function ProductCard({
  product,
  onViewDetails,
  onBuyNow,
  isDarkMode
}: ProductCardProps) {
  // Use first image or a premium placeholder
  const displayImage = product.images && product.images.length > 0 
    ? product.images[0] 
    : "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80";

  return (
    <article
      id={`product-card-${product.id}`}
      className={`group rounded-2xl overflow-hidden transition-all duration-300 border flex flex-col h-full transform hover:scale-[1.01] hover:shadow-lg ${
        isDarkMode
          ? "bg-neutral-900 border-neutral-800 text-white hover:border-purple-500/30"
          : "bg-white border-purple-50 text-neutral-850 hover:border-purple-300 shadow-sm"
      }`}
    >
      {/* Product Image Stage */}
      <div className="relative aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-950">
        <img
          src={displayImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Categories tag top-left */}
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs dark:bg-neutral-900/95 text-purple-900 dark:text-purple-300 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs">
          {product.category}
        </span>

        {/* Feature Badges top-right */}
        <div className="absolute top-3 right-3 flex flex-col space-y-1 items-end">
          {product.isBestSeller && (
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-md shadow-xs uppercase tracking-wide flex items-center space-x-0.5">
              <Star size={10} className="fill-current" />
              <span>Best Seller</span>
            </span>
          )}
          {product.isFeatured && (
            <span className="bg-purple-800 text-white text-[9px] font-bold px-2 py-0.5 rounded-md shadow-xs uppercase tracking-wide">
              Featured
            </span>
          )}
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        {/* Title */}
        <h3 className="font-display font-semibold text-base sm:text-lg mb-1 line-clamp-1 group-hover:text-purple-700 dark:group-hover:text-purple-400 duration-200" title={product.name}>
          {product.name}
        </h3>

        {/* Short Description */}
        <p className={`text-xs ${isDarkMode ? "text-neutral-400" : "text-neutral-500"} line-clamp-2 mb-4 leading-relaxed flex-1`}>
          {product.description}
        </p>

        {/* Pricing tag */}
        <div className="flex items-baseline space-x-1.5 mb-4">
          <span className="text-xl font-display font-extrabold text-purple-850 dark:text-purple-400">
            ₹{product.price}
          </span>
          <span className="text-xs text-neutral-400 line-through">
            ₹{Math.round(product.price * 1.5)}
          </span>
          <span className="text-[10px] text-green-500 font-bold bg-green-50 dark:bg-green-950/20 px-1.5 py-0.5 rounded-sm">
            Save 33%
          </span>
        </div>

        {/* Product Cards Actions CTA */}
        <div className="grid grid-cols-2 gap-2 mt-auto">
          <button
            id={`details-btn-${product.id}`}
            onClick={() => onViewDetails(product)}
            className={`w-full py-2 px-3 rounded-lg text-xs font-semibold text-center transition-colors cursor-pointer ${
              isDarkMode
                ? "bg-neutral-800 hover:bg-neutral-750 text-white"
                : "bg-purple-50 hover:bg-purple-100 text-purple-800"
            }`}
          >
            View Details
          </button>
          
          <button
            id={`buy-btn-${product.id}`}
            onClick={(e) => onBuyNow(product.meeshoUrl, e)}
            className="w-full bg-purple-800 hover:bg-purple-900 active:bg-purple-950 text-white py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1 cursor-pointer transition-colors shadow-sm"
          >
            <span>Buy Now</span>
            <ExternalLink size={12} />
          </button>
        </div>
      </div>
    </article>
  );
}

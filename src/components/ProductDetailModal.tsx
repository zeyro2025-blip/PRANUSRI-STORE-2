import React, { useState, useEffect } from "react";
import { X, ExternalLink, Star } from "lucide-react";
import { Product } from "../types";

interface ProductDetailModalProps {
  product: Product;
  allProducts: Product[];
  onClose: () => void;
  onBuyNow: (meeshoUrl: string, event: React.MouseEvent) => void;
  onViewProduct: (product: Product) => void;
  isDarkMode: boolean;
}

export default function ProductDetailModal({
  product,
  allProducts,
  onClose,
  onBuyNow,
  onViewProduct,
  isDarkMode
}: ProductDetailModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Reset active image index when the active product changes
  useEffect(() => {
    setActiveImageIndex(0);
  }, [product]);

  // Find related products in the same category, excluding the current one
  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const images = product.images && product.images.length > 0 
    ? product.images 
    : ["https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80"];

  return (
    <div
      id="product-details-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-neutral-900/60 backdrop-blur-xs flex items-center justify-center p-4 pointer-events-auto"
      onClick={onClose}
    >
      <div
        id="product-details-modal-container"
        className={`w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl relative transition-all duration-300 max-h-[90vh] overflow-y-auto ${
          isDarkMode ? "bg-neutral-950 text-white border border-neutral-850" : "bg-white text-neutral-800"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button Trigger */}
        <button
          id="close-details-modal"
          onClick={onClose}
          className={`absolute top-4 right-4 z-10 p-2 rounded-full cursor-pointer transition-colors ${
            isDarkMode ? "bg-neutral-850 hover:bg-neutral-800 text-white" : "bg-neutral-100 hover:bg-neutral-200 text-neutral-600"
          }`}
          title="Close details view"
        >
          <X size={20} />
        </button>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Left: Images Gallery Grid */}
            <div className="space-y-4">
              <div className="aspect-square bg-neutral-100 dark:bg-neutral-900 rounded-xl overflow-hidden relative border border-neutral-200 dark:border-neutral-800">
                <img
                  src={images[activeImageIndex]}
                  alt={`${product.name} active`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnails row if multiple images exist */}
              {images.length > 1 && (
                <div className="flex flex-wrap gap-2.5">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                        activeImageIndex === idx 
                          ? "border-purple-800 scale-102" 
                          : "border-transparent opacity-85 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Explanatory Content Details */}
            <div className="flex flex-col h-full">
              {/* Category Breadcrumb */}
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-[10px] uppercase font-bold tracking-widest bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 px-2.5 py-1 rounded-full">
                  {product.category}
                </span>
                
                {product.isBestSeller && (
                  <span className="flex items-center space-x-0.5 text-[9px] uppercase font-black text-amber-500 bg-amber-50 dark:bg-amber-950/20 px-2 py-0.5 rounded">
                    <Star size={10} className="fill-current" />
                    <span>Best Seller</span>
                  </span>
                )}
              </div>

              {/* Product Heading */}
              <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-3">
                {product.name}
              </h1>

              {/* Direct Price blocks */}
              <div className="flex items-baseline space-x-2.5 mb-6">
                <span className="text-3xl font-display font-extrabold text-purple-850 dark:text-purple-400">
                  ₹{product.price}
                </span>
                <span className="text-md text-neutral-400 line-through">
                  ₹{Math.round(product.price * 1.5)}
                </span>
                <span className="text-sm text-green-500 font-bold bg-green-5 w-auto px-2 py-0.5 rounded-sm">
                  Save 33% (Inclusive of Taxes)
                </span>
              </div>

              {/* Descriptive details */}
              <div className="mb-6">
                <h3 className="text-xs uppercase tracking-wider font-semibold text-neutral-400 dark:text-neutral-500 mb-2">
                  Product Description
                </h3>
                <p className={`text-sm leading-relaxed ${isDarkMode ? "text-neutral-300" : "text-neutral-600"}`}>
                  {product.description}
                </p>
              </div>

              {/* Delivery and returns trust lines */}
              <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-purple-50 dark:border-neutral-800/60 mb-6">
                <div>
                  <span className="block text-[10px] text-neutral-400 uppercase tracking-widest">Meesho Delivery</span>
                  <span className="text-xs font-semibold text-green-600">Free Home Delivery</span>
                </div>
                <div>
                  <span className="block text-[10px] text-neutral-400 uppercase tracking-widest">Return Policy</span>
                  <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-300">7 Days Easy Retails (Meesho standard)</span>
                </div>
              </div>

              {/* Purchase Trigger (Direct Meesho external tabs redirection) */}
              <button
                id="modal-purchase-now-cta"
                onClick={(e) => onBuyNow(product.meeshoUrl, e)}
                className="w-full bg-purple-800 hover:bg-purple-900 active:bg-purple-950 text-white font-semibold py-4 px-6 rounded-xl hover:scale-[1.01] transition-all flex items-center justify-center space-x-2.5 shadow-md cursor-pointer"
              >
                <span>Buy Now on Meesho</span>
                <ExternalLink size={18} />
              </button>
            </div>

          </div>

          {/* Bottom: Related Products inside current collection category */}
          {relatedProducts.length > 0 && (
            <div className="mt-12 pt-8 border-t border-purple-50 dark:border-neutral-800/80">
              <h2 className="font-display font-semibold text-base sm:text-xl tracking-tight mb-5 flex items-center space-x-2">
                <span className="block h-5 w-1 bg-purple-800 rounded-full" />
                <span>You May Also Like</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedProducts.map((relProduct) => {
                  const relCover = relProduct.images && relProduct.images.length > 0 
                    ? relProduct.images[0] 
                    : "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80";
                  return (
                    <div
                      key={relProduct.id}
                      onClick={() => onViewProduct(relProduct)}
                      className={`group p-3 rounded-xl border flex flex-col cursor-pointer transition-all hover:border-purple-300 hover:shadow-xs ${
                        isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-neutral-50 border-purple-100"
                      }`}
                    >
                      <div className="aspect-square rounded-lg overflow-hidden bg-white/40 mb-3 relative">
                        <img
                          src={relCover}
                          alt={relProduct.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-104 duration-300"
                        />
                      </div>
                      <h3 className="text-xs sm:text-sm font-semibold line-clamp-1 mb-1 group-hover:text-purple-700 dark:group-hover:text-purple-400">
                        {relProduct.name}
                      </h3>
                      <span className="text-sm font-display font-bold text-purple-850 dark:text-purple-400 text-left mt-auto">
                        ₹{relProduct.price}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

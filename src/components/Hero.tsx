import React from "react";
import { ArrowRight, ShoppingBag, Sparkles, ShieldCheck, HeartHandshake } from "lucide-react";

interface HeroProps {
  onShopNowClick: () => void;
  isDarkMode: boolean;
}

export default function Hero({ onShopNowClick, isDarkMode }: HeroProps) {
  return (
    <header
      id="premium-hero-header"
      className={`relative overflow-hidden py-16 sm:py-24 transition-colors duration-300 ${
        isDarkMode 
          ? "bg-gradient-to-b from-neutral-900 to-neutral-950 text-white" 
          : "bg-gradient-to-b from-purple-50/70 via-white to-white text-neutral-800"
      }`}
    >
      {/* Structural background decorations */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-purple-300 dark:bg-purple-900 filter blur-3xl" />
        <div className="absolute -right-40 bottom-10 w-96 h-96 rounded-full bg-pink-100 dark:bg-pink-950 filter blur-3xl opacity-60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Sparkle badge */}
        <div className="inline-flex items-center space-x-1.5 bg-purple-100/80 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 shadow-sm border border-purple-200/50">
          <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-purple-600 dark:text-purple-400" />
          <span>Curated Meesho Selections</span>
        </div>

        {/* Branding Label */}
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight mb-6 leading-tight">
          Welcome to{" "}
          <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-850 via-purple-700 to-fuchsia-600 font-black">
            PRANUSRI STORE
          </span>
        </h1>

        {/* Primary Tagline */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl md:text-2xl font-light text-neutral-500 dark:text-neutral-300 mb-8 font-sans leading-relaxed">
          "Quality Products at Affordable Prices"
        </p>

        {/* Secondary description */}
        <p className="max-w-xl mx-auto text-xs sm:text-sm text-neutral-400 dark:text-neutral-400 mb-10">
          Discover a hand-picked collection of premium Sarees, Designer Kurti sets, Jewelry, stylish Handbags, and Home Decor. Click checkout to buy securely on Meesho!
        </p>

        {/* Call To Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
          <button
            id="hero-shop-now-cta"
            onClick={onShopNowClick}
            className="w-full sm:w-auto bg-purple-800 hover:bg-purple-900 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-purple-400/20 hover:scale-[1.02] active:scale-95 transition-all text-base flex items-center justify-center space-x-2.5 cursor-pointer group"
          >
            <span>Shop Premium Catalog</span>
            <ArrowRight size={18} className="translate-x-0 group-hover:translate-x-1 duration-200" />
          </button>
        </div>

        {/* Store Trust Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto pt-10 border-t border-purple-100/70 dark:border-neutral-800/80">
          <div className="flex items-start space-x-3 text-left">
            <div className="p-2 sm:p-2.5 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 rounded-xl">
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-sm sm:text-md">Meesho Verified Links</h3>
              <p className="text-xs text-neutral-400 leading-normal mt-0.5">
                Authentic catalog connections ensuring best discount prices and direct supplier shipments.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3 text-left">
            <div className="p-2 sm:p-2.5 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 rounded-xl">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-sm sm:text-md">Quality Assured</h3>
              <p className="text-xs text-neutral-400 leading-normal mt-0.5">
                We curate products with average customer ratings above 4 stars to guarantee maximum satisfaction.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3 text-left">
            <div className="p-2 sm:p-2.5 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 rounded-xl">
              <HeartHandshake className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-sm sm:text-md">Direct WhatsApp Help</h3>
              <p className="text-xs text-neutral-400 leading-normal mt-0.5">
                Got questions? Chat directly with our customer representative on WhatsApp anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

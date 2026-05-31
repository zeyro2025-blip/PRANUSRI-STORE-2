import React from "react";
import { Facebook, Instagram, Twitter, MessageCircle, Heart, Phone } from "lucide-react";

interface FooterProps {
  categories: string[];
  onSelectCategory: (category: string) => void;
  onAdminClick: () => void;
  isDarkMode: boolean;
}

export default function Footer({
  categories,
  onSelectCategory,
  onAdminClick,
  isDarkMode
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="store-footer-view"
      className={`border-t transition-colors duration-300 ${
        isDarkMode 
          ? "bg-neutral-950 border-neutral-900 text-neutral-400" 
          : "bg-white border-purple-100 text-neutral-500 shadow-inner"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-purple-800 text-white p-2 rounded-lg font-bold">PS</div>
              <span className="font-display font-bold text-xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-800 to-purple-500">
                PRANUSRI STORE
              </span>
            </div>
            
            <p className="text-xs sm:text-xs leading-relaxed">
              Serving our beloved community with Handpicked Sarees, Bridal Jewellery, Hand crafted Kurta Sets, and stylish accessories direct from wholesale creators.
            </p>

            {/* Social Links elements as requested */}
            <div className="flex items-center space-x-3.5 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 bg-neutral-100 dark:bg-neutral-900 hover:bg-purple-800 hover:text-white rounded-full transition-colors cursor-pointer" title="Facebook">
                <Facebook size={16} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 bg-neutral-100 dark:bg-neutral-900 hover:bg-purple-800 hover:text-white rounded-full transition-colors cursor-pointer" title="Instagram">
                <Instagram size={16} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 bg-neutral-100 dark:bg-neutral-900 hover:bg-purple-800 hover:text-white rounded-full transition-colors cursor-pointer" title="X (Twitter)">
                <Twitter size={16} />
              </a>
              <a href="https://wa.me/+919100000000" target="_blank" rel="noreferrer" className="p-2 bg-neutral-100 dark:bg-neutral-900 hover:bg-purple-800 hover:text-white rounded-full transition-colors cursor-pointer" title="WhatsApp Business Help">
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Categories quick exploration */}
          <div>
            <h4 className="font-display font-semibold text-neutral-800 dark:text-neutral-200 text-sm tracking-wider uppercase mb-4">
              Our Collections
            </h4>
            <ul className="space-y-2 text-xs">
              {categories.slice(0, 5).map((category) => (
                <li key={category}>
                  <button
                    onClick={() => {
                      onSelectCategory(category);
                      window.scrollTo({ top: 350, behavior: "smooth" });
                    }}
                    className="hover:text-purple-800 dark:hover:text-purple-300 transition-colors text-left font-medium cursor-pointer"
                  >
                    {category === "All" ? "All Premium Catalogs" : `${category} Hub`}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Care & Admin */}
          <div>
            <h4 className="font-display font-semibold text-neutral-800 dark:text-neutral-200 text-sm tracking-wider uppercase mb-4">
              Information Hub
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <a href="#customer-reviews-section" className="hover:text-purple-800 dark:hover:text-purple-300 transition-colors">
                  Customer Testimonials
                </a>
              </li>
              <li>
                <a href="#contact-section" className="hover:text-purple-800 dark:hover:text-purple-300 transition-colors">
                  Inquire/Bulk Orders Pricing
                </a>
              </li>
              <li>
                <button
                  onClick={onAdminClick}
                  className="hover:text-purple-800 dark:hover:text-purple-300 transition-colors text-left flex items-center space-x-1 underline cursor-pointer"
                >
                  <span>Merchant Login / DB Panel</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Meesho checkout details */}
          <div className="space-y-3">
            <h4 className="font-display font-semibold text-neutral-800 dark:text-neutral-200 text-sm tracking-wider uppercase mb-4">
              Meesho Checkout Guide
            </h4>
            <div className={`p-3 rounded-lg text-[10px] leading-relaxed border ${
              isDarkMode ? "bg-neutral-900/50 border-neutral-850" : "bg-purple-50/50 border-purple-100"
            }`}>
              <p className="mb-2">
                <strong>Showcase Policy:</strong> We catalog premium handcrafted styles. Clicking <strong>'Buy Now'</strong> forwards your inquiry safely to product listings on the Meesho Mobile App or website.
              </p>
              <p>
                Payments, packing, quick tracking & standard 7-day returns are safely administered by the verified Meesho platform natively.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-purple-50 dark:border-neutral-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <p>© {currentYear} PRANUSRI STORE. All rights reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Made with</span>
            <Heart size={12} className="text-red-500 fill-current" />
            <span>for elite Indian Wholesale Handiwork</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

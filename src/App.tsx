import React, { useState, useEffect, useRef } from "react";
import { Sparkles, Star, LayoutGrid, RotateCw, AlertTriangle } from "lucide-react";
import { Product } from "./types";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import ProductDetailModal from "./components/ProductDetailModal";
import AdminPanel from "./components/AdminPanel";
import ReviewsSection from "./components/ReviewsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  // Store listing states
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>("");

  // Search and Filtering states
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Interactive UI overlays controls
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState<boolean>(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);

  // Reference for scrolling to catalog items
  const catalogSectionRef = useRef<HTMLDivElement>(null);

  // Fetch initial stocks catalog from the backend API
  const fetchProducts = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/products");
      if (!res.ok) {
        throw new Error("Failed to load catalog products");
      }
      const data = await res.json();
      setProducts(data);
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong while connecting with the store backend.");
    } finally {
      setLoading(false);
    }
  };

  // Determine admin login status from localStorage token on load
  useEffect(() => {
    const token = localStorage.getItem("pranusri-store-token");
    if (token === "pranusri-store-admin-jwt-token-2026") {
      setIsAdminLoggedIn(true);
    }
    // Load initial stock items 
    fetchProducts();
  }, []);

  // Sync dark theme with document.body classlist
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Compute unique categories dynamically based on actual products database
  const categories: string[] = ["All", ...(Array.from(new Set(products.map((p) => p.category))) as string[])];

  // Primary Action: Open Meesho link in standard blank frame
  const handleBuyNowRedirect = (meeshoUrl: string, event: React.MouseEvent) => {
    event.stopPropagation(); // Avoid activating card selection trigger
    if (!meeshoUrl) return;
    window.open(meeshoUrl, "_blank", "noopener,noreferrer");
  };

  // Action: Add new product to Express DB
  const handleAddProduct = async (productData: Omit<Product, "id" | "createdAt">): Promise<boolean> => {
    try {
      const token = localStorage.getItem("pranusri-store-token");
      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(productData)
      });

      if (res.ok) {
        await fetchProducts(); // Refresh listings
        return true;
      }
    } catch (err) {
      console.error("Add item failed: ", err);
    }
    return false;
  };

  // Action: Edit existing product
  const handleEditProduct = async (id: string, productData: Partial<Product>): Promise<boolean> => {
    try {
      const token = localStorage.getItem("pranusri-store-token");
      const res = await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(productData)
      });

      if (res.ok) {
        await fetchProducts();
        // If updating the viewing product, update the modal details too
        if (viewingProduct?.id === id) {
          const updated = await res.json();
          setViewingProduct(updated);
        }
        return true;
      }
    } catch (err) {
      console.error("Edit item failed: ", err);
    }
    return false;
  };

  // Action: Delete product
  const handleDeleteProduct = async (id: string): Promise<boolean> => {
    try {
      const token = localStorage.getItem("pranusri-store-token");
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (res.ok) {
        await fetchProducts();
        if (viewingProduct?.id === id) {
          setViewingProduct(null);
        }
        return true;
      }
    } catch (err) {
      console.error("Delete item failed: ", err);
    }
    return false;
  };

  // Action: Logout Admin
  const handleAdminLogout = () => {
    localStorage.removeItem("pranusri-store-token");
    setIsAdminLoggedIn(false);
    setIsAdminPanelOpen(false);
  };

  // UI Event: Scroll smoothly to store section
  const handleShopNowScroll = () => {
    catalogSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Filter products by category AND search input
  const filteredProducts = products.filter((p) => {
    const term = searchQuery.toLowerCase().trim();
    const matchesSearch =
      p.name.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term);

    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Split filtered selections for structured Home shelves
  const featuredProducts = filteredProducts.filter((p) => p.isFeatured);
  const bestSellers = filteredProducts.filter((p) => p.isBestSeller);

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${
      isDarkMode ? "bg-neutral-950 text-white" : "bg-white text-neutral-850"
    }`}>
      
      {/* Navbar segment */}
      <Navbar
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onAdminClick={() => setIsAdminPanelOpen(true)}
        isAdminLoggedIn={isAdminLoggedIn}
        onAdminLogout={handleAdminLogout}
      />

      {/* Main Banner Hero */}
      <Hero onShopNowClick={handleShopNowScroll} isDarkMode={isDarkMode} />

      {/* Primary Retail Grid Section */}
      <main ref={catalogSectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 scroll-mt-20">
        
        {loading ? (
          /* Visual App Spinner */
          <div className="py-24 text-center space-y-4">
            <RotateCw className="w-10 h-10 animate-spin text-purple-800 mx-auto" />
            <p className="text-neutral-400 text-sm">Synchronizing store inventory, please wait...</p>
          </div>
        ) : errorMsg ? (
          /* Failure screen alert */
          <div className="py-20 text-center max-w-md mx-auto space-y-4">
            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto" />
            <h3 className="font-semibold text-lg">Failed to establish connection</h3>
            <p className="text-neutral-450 text-xs leading-normal">{errorMsg}</p>
            <button
              onClick={fetchProducts}
              className="px-5 py-2 bg-purple-800 text-white rounded-lg text-xs font-semibold hover:bg-purple-900 cursor-pointer"
            >
              Try Reconnecting
            </button>
          </div>
        ) : (
          /* Loaded storefront contents */
          <div className="space-y-16">

            {/* Shelf A: FEATURED Collection Slider (Only shown if filtering is "All" or if products matches criteria) */}
            {selectedCategory === "All" && featuredProducts.length > 0 && !searchQuery && (
              <section id="featured-products-shelf" className="space-y-6">
                <div className="flex items-center space-x-2 pb-2 border-b border-purple-50 dark:border-neutral-900">
                  <div className="p-1.5 bg-amber-50 dark:bg-amber-950/20 text-amber-500 rounded-lg">
                    <Sparkles size={18} className="animate-pulse" />
                  </div>
                  <div>
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl tracking-tight">
                      Featured Masterpieces
                    </h2>
                    <p className="text-neutral-400 text-[10px] sm:text-xs tracking-wider uppercase font-semibold">
                      Luxury premium selections hand-crafted for you
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredProducts.slice(0, 3).map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onViewDetails={setViewingProduct}
                      onBuyNow={handleBuyNowRedirect}
                      isDarkMode={isDarkMode}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Shelf B: BEST SELLERS Section */}
            {selectedCategory === "All" && bestSellers.length > 0 && !searchQuery && (
              <section id="bestseller-products-shelf" className="space-y-6 pt-2">
                <div className="flex items-center space-x-2 pb-2 border-b border-purple-50 dark:border-neutral-900">
                  <div className="p-1.5 bg-green-50 dark:bg-green-950/20 text-green-600 rounded-lg">
                    <Star size={18} className="fill-current" />
                  </div>
                  <div>
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl tracking-tight">
                      Weekly Best Sellers
                    </h2>
                    <p className="text-neutral-400 text-[10px] sm:text-xs tracking-wider uppercase font-semibold">
                      Fastest moving apparel highly rated by verified buyers
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {bestSellers.slice(0, 3).map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onViewDetails={setViewingProduct}
                      onBuyNow={handleBuyNowRedirect}
                      isDarkMode={isDarkMode}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Shelf C: ENTIRE CUSTOMER CATALOG GRID */}
            <section id="general-catalog-shelf" className="space-y-6 pt-2">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2 border-b border-purple-50 dark:border-neutral-900">
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 bg-purple-50 dark:bg-purple-950/20 text-purple-700 dark:text-purple-400 rounded-lg">
                    <LayoutGrid size={18} />
                  </div>
                  <div>
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl tracking-tight">
                      {selectedCategory === "All" ? "Explore Full Catalog" : `${selectedCategory} Collection`}
                    </h2>
                    <p className="text-neutral-400 text-[10px] sm:text-xs tracking-wider uppercase font-semibold">
                      Showing {filteredProducts.length} premium design structures
                    </p>
                  </div>
                </div>

                {searchQuery && (
                  <span className="text-xs bg-purple-50 dark:bg-purple-950/25 px-3 py-1.5 rounded-full text-purple-800 dark:text-purple-300">
                    Search result for: <strong>"{searchQuery}"</strong>
                  </span>
                )}
              </div>

              {filteredProducts.length === 0 ? (
                <div className="py-20 text-center text-neutral-500 bg-neutral-50 dark:bg-neutral-900/40 rounded-3xl border border-dashed border-purple-100 dark:border-neutral-850">
                  <p className="font-medium">No products match your active search or category filters.</p>
                  <button
                    onClick={() => {
                      setSelectedCategory("All");
                      setSearchQuery("");
                    }}
                    className="text-purple-755 hover:underline text-xs mt-2 font-bold focus:outline-none"
                  >
                    Reset all filters & search
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onViewDetails={setViewingProduct}
                      onBuyNow={handleBuyNowRedirect}
                      isDarkMode={isDarkMode}
                    />
                  ))}
                </div>
              )}
            </section>

          </div>
        )}
      </main>

      {/* Customer review panels */}
      <ReviewsSection isDarkMode={isDarkMode} />

      {/* Professional Message Inquiry Form and map details */}
      <ContactSection isDarkMode={isDarkMode} />

      {/* Footer view */}
      <Footer
        categories={categories}
        onSelectCategory={setSelectedCategory}
        onAdminClick={() => setIsAdminPanelOpen(true)}
        isDarkMode={isDarkMode}
      />

      {/* Floating support widget */}
      <WhatsAppButton />

      {/* MODAL WORKSPAES */}

      {/* Workspace A: Product Details Viewer Overlay */}
      {viewingProduct && (
        <ProductDetailModal
          product={viewingProduct}
          allProducts={products}
          onClose={() => setViewingProduct(null)}
          onBuyNow={handleBuyNowRedirect}
          onViewProduct={setViewingProduct}
          isDarkMode={isDarkMode}
        />
      )}

      {/* Workspace B: Admin Dashboard Portal Panel overlay */}
      {isAdminPanelOpen && (
        <AdminPanel
          products={products}
          categories={categories}
          onAddProduct={handleAddProduct}
          onEditProduct={handleEditProduct}
          onDeleteProduct={handleDeleteProduct}
          onClose={() => setIsAdminPanelOpen(false)}
          isDarkMode={isDarkMode}
          isAdminLoggedIn={isAdminLoggedIn}
          setAdminLoggedIn={setIsAdminLoggedIn}
        />
      )}

    </div>
  );
}

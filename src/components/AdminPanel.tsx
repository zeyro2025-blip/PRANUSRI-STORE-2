import React, { useState, useEffect } from "react";
import { Lock, Eye, Check, X, Trash2, Plus, Edit2, Upload, AlertCircle, Sparkles, BarChart2, Star, CheckSquare, ExternalLink } from "lucide-react";
import { Product, DashboardStats } from "../types";

interface AdminPanelProps {
  products: Product[];
  categories: string[];
  onAddProduct: (product: Omit<Product, "id" | "createdAt">) => Promise<boolean>;
  onEditProduct: (id: string, product: Partial<Product>) => Promise<boolean>;
  onDeleteProduct: (id: string) => Promise<boolean>;
  onClose: () => void;
  isDarkMode: boolean;
  isAdminLoggedIn: boolean;
  setAdminLoggedIn: (status: boolean) => void;
}

export default function AdminPanel({
  products,
  categories,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onClose,
  isDarkMode,
  isAdminLoggedIn,
  setAdminLoggedIn
}: AdminPanelProps) {
  // Login input states
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isSubmittingLogin, setIsSubmittingLogin] = useState(false);

  // Editing workbench states
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [submitError, setSubmitError] = useState("");

  // Product Form states
  const [formName, setFormName] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [formCategory, setFormCategory] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formMeeshoUrl, setFormMeeshoUrl] = useState("");
  const [formImages, setFormImages] = useState<string[]>([]);
  const [formIsFeatured, setFormIsFeatured] = useState(false);
  const [formIsBestSeller, setFormIsBestSeller] = useState(false);

  // New item input box for pasting manual URLs
  const [pasteUrlInput, setPasteUrlInput] = useState("");

  // Stats calculation
  const stats: DashboardStats = {
    totalProducts: products.length,
    featuredCount: products.filter((p) => p.isFeatured).length,
    bestSellerCount: products.filter((p) => p.isBestSeller).length,
    categoryCount: Array.from(new Set(products.map((p) => p.category))).length
  };

  // Canvas-based base64 image compression helper to keep payloads light
  const compressImage = (base64Url: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64Url;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const maxDim = 500; // Limit base64 max dimension to 500px for high density and lightweight storage
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        canvas.width = width;
        canvas.height = height;
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.75)); // save as 75% quality JPEG
        } else {
          resolve(base64Url);
        }
      };
      img.onerror = () => resolve(base64Url);
    });
  };

  // Upload trigger handler
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const base64Promises = (Array.from(files) as File[]).map((file) => {
      return new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = (err) => reject(err);
      });
    });

    try {
      const rawBase64s = await Promise.all(base64Promises);
      // Compress and append to states
      const compressedBase64s = await Promise.all(rawBase64s.map(b64 => compressImage(b64)));
      setFormImages((prev) => [...prev, ...compressedBase64s]);
      setSubmitError("");
    } catch (err) {
      console.error("Base64 reading error: ", err);
      setSubmitError("Failed to read uploaded photo assets.");
    }
  };

  // Add pasted manual HTTP Image URL
  const handleAddPasteUrl = () => {
    if (!pasteUrlInput.trim()) return;
    if (!pasteUrlInput.startsWith("http://") && !pasteUrlInput.startsWith("https://") && !pasteUrlInput.startsWith("data:image")) {
      setSubmitError("Please insert a valid HTTP/HTTPS or Data URI image address.");
      return;
    }
    setFormImages((p) => [...p, pasteUrlInput.trim()]);
    setPasteUrlInput("");
    setSubmitError("");
  };

  // Remove single image overlay callback
  const handleRemoveImageIdx = (index: number) => {
    setFormImages((p) => p.filter((_, idx) => idx !== index));
  };

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsSubmittingLogin(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        localStorage.setItem("pranusri-store-token", data.token);
        setAdminLoggedIn(true);
      } else {
        setLoginError(data.message || "Invalid username or passcode credentials.");
      }
    } catch (err) {
      setLoginError("Server communication failed. Please run on local server.");
    } finally {
      setIsSubmittingLogin(false);
    }
  };

  // Open creation form
  const handleOpenCreateForm = () => {
    setEditingProduct(null);
    setFormName("");
    setFormPrice("");
    setFormCategory(categories.find(c => c !== "All") || "Sarees");
    setCustomCategory("");
    setFormDesc("");
    setFormMeeshoUrl("https://www.meesho.com");
    setFormImages([]);
    setFormIsFeatured(false);
    setFormIsBestSeller(false);
    setSubmitError("");
    setIsFormOpen(true);
  };

  // Open update form with selected product keys
  const handleOpenEditForm = (product: Product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormPrice(String(product.price));
    setFormCategory(product.category);
    setCustomCategory("");
    setFormDesc(product.description);
    setFormMeeshoUrl(product.meeshoUrl);
    setFormImages([...product.images]);
    setFormIsFeatured(product.isFeatured);
    setFormIsBestSeller(product.isBestSeller);
    setSubmitError("");
    setIsFormOpen(true);
  };

  // Product save handler (creates or updates)
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setIsSaving(true);

    const priceNum = Number(formPrice);
    if (!formName.trim()) {
      setSubmitError("Product name cannot be empty.");
      setIsSaving(false);
      return;
    }
    if (isNaN(priceNum) || priceNum <= 0) {
      setSubmitError("Please insert a valid pricing count.");
      setIsSaving(false);
      return;
    }
    const finalCategory = formCategory === "CUSTOM" ? customCategory.trim() : formCategory;
    if (!finalCategory) {
      setSubmitError("Please select or enter a valid category label.");
      setIsSaving(false);
      return;
    }

    const compiledImages = formImages.length > 0 
      ? formImages 
      : ["https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80"];

    const payload = {
      name: formName.trim(),
      description: formDesc.trim(),
      price: priceNum,
      category: finalCategory,
      meeshoUrl: formMeeshoUrl.trim() || "https://www.meesho.com",
      images: compiledImages,
      isFeatured: formIsFeatured,
      isBestSeller: formIsBestSeller
    };

    try {
      let status = false;
      if (editingProduct) {
        status = await onEditProduct(editingProduct.id, payload);
      } else {
        status = await onAddProduct(payload);
      }

      if (status) {
        setSuccessMsg(editingProduct ? "Product modified successfully!" : "Product added successfully!");
        setIsFormOpen(false);
        setTimeout(() => setSuccessMsg(""), 3000);
      } else {
        setSubmitError("Action failed. Ensure admin authorization.");
      }
    } catch {
      setSubmitError("Product save failed.");
    } finally {
      setIsSaving(false);
    }
  };

  // Action: Deletion
  const handleDeleteTrigger = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      const resp = await onDeleteProduct(id);
      if (resp) {
        setSuccessMsg("Product deleted successfully!");
        setTimeout(() => setSuccessMsg(""), 3000);
      }
    }
  };

  // 1. Render Admin LOGIN Screen if not logged in
  if (!isAdminLoggedIn) {
    return (
      <div className="fixed inset-0 z-50 bg-neutral-900/40 backdrop-blur-xs flex items-center justify-center p-4">
        <div className={`w-full max-w-md rounded-2xl overflow-hidden shadow-2xl p-6 sm:p-8 border ${
          isDarkMode ? "bg-neutral-950 border-neutral-850 text-white" : "bg-white text-neutral-850"
        }`}>
          {/* Close administrative popup */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-display font-semibold text-lg sm:text-xl flex items-center space-x-2">
              <Lock size={18} className="text-purple-800 dark:text-purple-400" />
              <span>Admin Authentication</span>
            </h2>
            <button onClick={onClose} className="p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500">
              <X size={20} />
            </button>
          </div>

          <p className="text-xs text-neutral-400 mb-6">
            Please log in with your administrative credentials to manage store catalogs, create listings, edit Meesho URLs, and check traffic.
          </p>

          {loginError && (
            <div className="bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-300 border border-red-200 dark:border-red-900 text-xs p-3.5 rounded-xl flex items-start space-x-2.5 mb-4">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1.5 font-semibold">Username</label>
              <input
                id="admin-username-input"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className={`w-full text-xs p-3 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                  isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-neutral-50 border-neutral-100"
                }`}
              />
            </div>

            <div>
              <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1.5 font-semibold">Passcode</label>
              <input
                id="admin-password-input"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className={`w-full text-xs p-3 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                  isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-neutral-50 border-neutral-100"
                }`}
              />
            </div>

            <button
              id="admin-login-submit"
              type="submit"
              disabled={isSubmittingLogin}
              className="w-full bg-purple-800 hover:bg-purple-900 text-white font-semibold py-3 px-4 rounded-lg text-xs mt-2 uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer"
            >
              {isSubmittingLogin ? "Verifying..." : "Login Securely"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 2. Render Main Admin Dashboard layout if logged in
  return (
    <div className="fixed inset-0 z-50 bg-neutral-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className={`w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] border md:flex-row ${
        isDarkMode ? "bg-neutral-950 border-neutral-850 text-white" : "bg-white text-neutral-850"
      }`}>
        
        {/* Left Drawer Rails: statistics and actions */}
        <div className={`p-6 md:w-80 shrink-0 border-b md:border-b-0 md:border-r flex flex-col justify-between ${
          isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-purple-50/30 border-purple-100"
        }`}>
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-display font-extrabold text-xl flex items-center gap-1.5 text-purple-800 dark:text-purple-400">
                  <BarChart2 size={20} />
                  <span>Dashboard</span>
                </h2>
                <span className="text-[10px] text-neutral-400 uppercase tracking-widest block font-bold">Admin Workspace</span>
              </div>
              <button onClick={onClose} className="p-1 rounded-full bg-white dark:bg-neutral-800 hover:scale-105 shadow-sm block md:hidden cursor-pointer">
                <X size={18} />
              </button>
            </div>

            {/* Notification alert banner */}
            {successMsg && (
              <div className="bg-green-100 dark:bg-green-950/20 text-green-700 dark:text-green-300 p-3 rounded-lg text-xs font-semibold flex items-center space-x-1 border border-green-200">
                <Check size={14} />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Quick counters */}
            <div className="grid grid-cols-2 md:grid-cols-1 gap-2.5">
              <div className={`p-3.5 rounded-xl border text-left ${
                isDarkMode ? "bg-neutral-950 border-neutral-800" : "bg-white border-purple-50/50 shadow-xs"
              }`}>
                <span className="text-[10px] text-neutral-400 block uppercase font-semibold">Total Stock</span>
                <span className="text-2xl font-display font-bold text-purple-850 dark:text-purple-400">{stats.totalProducts}</span>
              </div>

              <div className={`p-3.5 rounded-xl border text-left ${
                isDarkMode ? "bg-neutral-950 border-neutral-800" : "bg-white border-purple-50/50 shadow-xs"
              }`}>
                <span className="text-[10px] text-neutral-400 block uppercase font-semibold">Featured</span>
                <span className="text-2xl font-display font-bold text-amber-500">{stats.featuredCount}</span>
              </div>

              <div className={`p-3.5 rounded-xl border text-left ${
                isDarkMode ? "bg-neutral-950 border-neutral-800" : "bg-white border-purple-50/50 shadow-xs"
              }`}>
                <span className="text-[10px] text-neutral-400 block uppercase font-semibold">Best Sellers</span>
                <span className="text-2xl font-display font-bold text-green-550">{stats.bestSellerCount}</span>
              </div>

              <div className={`p-3.5 rounded-xl border text-left ${
                isDarkMode ? "bg-neutral-950 border-neutral-800" : "bg-white border-purple-50/50 shadow-xs"
              }`}>
                <span className="text-[10px] text-neutral-400 block uppercase font-semibold">Categories</span>
                <span className="text-2xl font-display font-bold text-neutral-600 dark:text-neutral-400">{stats.categoryCount}</span>
              </div>
            </div>
          </div>

          <div className="hidden md:block pt-6 border-t border-purple-100 dark:border-neutral-800">
            <button
              onClick={onClose}
              className="w-full bg-neutral-200 hover:bg-neutral-300 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-neutral-700 dark:text-white font-medium text-xs py-2.5 rounded-lg flex items-center justify-center space-x-1 cursor-pointer transition-colors"
            >
              <span>Back to Store Catalog</span>
            </button>
          </div>
        </div>

        {/* Right Content Space: dynamic form or product listing table */}
        <div className="flex-1 p-6 sm:p-8 overflow-y-auto flex flex-col">
          
          {isFormOpen ? (
            /* Creation/Modification Form View */
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-purple-50 dark:border-neutral-850">
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl">
                    {editingProduct ? `Edit Catalog Product` : "Create New Product"}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    {editingProduct ? `Now updating details for: ${editingProduct.name}` : "Configure new apparel or jewelry to show on our store."}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsFormOpen(false);
                    setEditingProduct(null);
                  }}
                  className="p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  <X size={20} />
                </button>
              </div>

              {submitError && (
                <div className="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-300 border border-red-200 dark:border-red-900 text-xs p-3.5 rounded-xl flex items-start space-x-2 mb-4">
                  <AlertCircle size={14} className="shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <form onSubmit={handleSaveProduct} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Name field */}
                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1 font-semibold">Product Name *</label>
                    <input
                      id="form-product-name"
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. Traditional Silk Silk Sarees"
                      className={`w-full text-xs p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                        isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-neutral-50 border-neutral-100"
                      }`}
                    />
                  </div>

                  {/* Price field */}
                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1 font-semibold">Price (INR) *</label>
                    <input
                      id="form-product-price"
                      type="number"
                      required
                      value={formPrice}
                      onChange={(e) => setFormPrice(e.target.value)}
                      placeholder="e.g. 499"
                      className={`w-full text-xs p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                        isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-neutral-50 border-neutral-100"
                      }`}
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Category Selection */}
                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1 font-semibold">Product Category *</label>
                    <select
                      id="form-product-category-select"
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className={`w-full text-xs p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                        isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-neutral-50 border-neutral-100"
                      }`}
                    >
                      {categories.filter(c => c !== "All").map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                      <option value="CUSTOM">+ Add Custom Category</option>
                    </select>

                    {/* Custom Category Input if toggled */}
                    {formCategory === "CUSTOM" && (
                      <input
                        id="form-product-custom-category"
                        type="text"
                        required
                        value={customCategory}
                        onChange={(e) => setCustomCategory(e.target.value)}
                        placeholder="Enter custom new category label"
                        className={`w-full text-xs p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 mt-2 ${
                          isDarkMode ? "bg-neutral-900 border-neutral-850" : "bg-neutral-50 border-purple-50"
                        }`}
                      />
                    )}
                  </div>

                  {/* Meesho checkout link */}
                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1 font-semibold">Meesho Product URL *</label>
                    <input
                      id="form-product-meesho-url"
                      type="url"
                      required
                      value={formMeeshoUrl}
                      onChange={(e) => setFormMeeshoUrl(e.target.value)}
                      placeholder="https://www.meesho.com/..."
                      className={`w-full text-xs p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                        isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-neutral-50 border-neutral-100"
                      }`}
                    />
                  </div>

                </div>

                {/* Badges toggling row */}
                <div className="flex items-center space-x-6 py-1">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formIsFeatured}
                      onChange={(e) => setFormIsFeatured(e.target.checked)}
                      className="rounded border-purple-300 dark:border-neutral-800 text-purple-850 focus:ring-purple-500"
                    />
                    <span className="text-xs font-semibold select-none">Mark as Featured</span>
                  </label>

                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formIsBestSeller}
                      onChange={(e) => setFormIsBestSeller(e.target.checked)}
                      className="rounded border-purple-300 dark:border-neutral-800 text-purple-850 focus:ring-purple-500"
                    />
                    <span className="text-xs font-semibold select-none">Mark as Best Seller</span>
                  </label>
                </div>

                {/* Description textbox */}
                <div>
                  <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1 font-semibold">Full Description</label>
                  <textarea
                    id="form-product-description"
                    rows={4}
                    value={formDesc}
                    onChange={(e) => setFormDesc(e.target.value)}
                    placeholder="Enter detailed fabric type, measurements, embroidery patterns, and border styles..."
                    className={`w-full text-xs p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 resize-none ${
                        isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-neutral-50 border-neutral-100"
                    }`}
                  />
                </div>

                {/* Multiple Images Upload & Paste URL Controls */}
                <div className="border border-dashed border-purple-200 dark:border-neutral-800 p-4 rounded-2xl space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
                        Product Photo Gallery Manager
                      </h4>
                      <p className="text-[10px] text-neutral-400">Upload multiple photos or input direct Unsplash/HTTP image URLs.</p>
                    </div>

                    {/* File uploading triggers */}
                    <label className="bg-purple-800 hover:bg-purple-900 hover:scale-[1.02] text-white px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all flex items-center space-x-1 justify-center shadow-xs">
                      <Upload size={14} />
                      <span>Upload Local Images</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Manual Paste asset inputs */}
                  <div className="flex gap-2">
                    <input
                      id="image-url-paste-input"
                      type="text"
                      placeholder="Or paste external Unsplash or HTTP image URL..."
                      value={pasteUrlInput}
                      onChange={(e) => setPasteUrlInput(e.target.value)}
                      className={`flex-1 text-xs p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                        isDarkMode ? "bg-neutral-950 border-neutral-850" : "bg-white border-purple-100"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={handleAddPasteUrl}
                      className="bg-purple-50 dark:bg-purple-950/20 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-850 hover:bg-purple-100 px-3 py-2.5 rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Add Url
                    </button>
                  </div>

                  {/* Previews Thumbnails Grid */}
                  {formImages.length > 0 && (
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 pt-2">
                      {formImages.map((img, idx) => (
                        <div key={idx} className="aspect-square rounded-lg overflow-hidden border border-purple-50 dark:border-neutral-850 relative group/thumb">
                          <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <button
                            type="button"
                            onClick={() => handleRemoveImageIdx(idx)}
                            className="absolute inset-0 bg-red-650/80 text-white opacity-0 group-hover/thumb:opacity-100 flex items-center justify-center transition-opacity rounded-lg cursor-pointer"
                            title="Remove Photo"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom actions triggers */}
                <div className="flex gap-3 justify-end pt-4 border-t border-purple-50 dark:border-neutral-850">
                  <button
                    type="button"
                    onClick={() => {
                      setIsFormOpen(false);
                      setEditingProduct(null);
                    }}
                    className={`px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      isDarkMode ? "hover:bg-neutral-900 text-white" : "bg-neutral-100 hover:bg-neutral-200 text-neutral-600"
                    }`}
                  >
                    Cancel
                  </button>

                  <button
                    id="save-form-product-btn"
                    type="submit"
                    disabled={isSaving}
                    className="bg-purple-800 hover:bg-purple-900 text-white font-semibold px-6 py-2.5 rounded-lg text-xs tracking-wider uppercase transition-colors disabled:opacity-55 cursor-pointer shadow-sm"
                  >
                    {isSaving ? "Saving..." : "Save Product Details"}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Stock Catalog List View */
            <div className="flex-1 flex flex-col h-full space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-purple-50 dark:border-neutral-850">
                <div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl">Store Product Catalogs Manager</h3>
                  <p className="text-xs text-neutral-400 mt-0.5">Edit layouts, update pricing, update Meesho listings, or remove outdated stock.</p>
                </div>

                <button
                  id="admin-create-new-trigger"
                  onClick={handleOpenCreateForm}
                  className="bg-purple-800 hover:bg-purple-900 text-white font-semibold py-2 px-3.5 rounded-xl text-xs flex items-center space-x-1 cursor-pointer transition-transform hover:scale-[1.01]"
                >
                  <Plus size={14} />
                  <span>Add Product</span>
                </button>
              </div>

              {/* Grid of existing products inside stock list */}
              <div className="flex-1 overflow-y-auto space-y-2 max-h-[500px] pr-2">
                {products.length === 0 ? (
                  <div className="py-16 text-center text-neutral-500">
                    <AlertCircle className="mx-auto mb-3 text-neutral-400" size={32} />
                    <p className="text-sm font-medium">No products catalogued in the database yet.</p>
                    <button onClick={handleOpenCreateForm} className="text-purple-650 hover:underline mt-2 text-xs font-bold">
                      Add your first item
                    </button>
                  </div>
                ) : (
                  products.map((p) => {
                    const cover = p.images && p.images.length > 0 
                      ? p.images[0] 
                      : "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80";
                    return (
                      <div
                        key={p.id}
                        className={`p-4 rounded-2xl border flex items-center justify-between gap-4 transition-colors ${
                          isDarkMode ? "bg-neutral-900 border-neutral-850 hover:bg-neutral-850" : "bg-neutral-50/50 border-purple-50/70 hover:bg-neutral-50 text-neutral-800"
                        }`}
                      >
                        {/* Thumbnail details description lines */}
                        <div className="flex items-center space-x-3 min-w-0">
                          <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-purple-100 bg-white">
                            <img src={cover} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-semibold text-xs sm:text-sm line-clamp-1" title={p.name}>
                              {p.name}
                            </h4>
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-neutral-400 mt-0.5">
                              <span className="bg-purple-100 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 font-bold px-1.5 rounded uppercase">
                                {p.category}
                              </span>
                              <span className="font-bold text-purple-850 dark:text-purple-400">
                                ₹{p.price}
                              </span>
                              {p.isFeatured && <span className="text-amber-500 font-bold">★ Featured</span>}
                              {p.isBestSeller && <span className="text-green-500 font-bold">✔ Best Seller</span>}
                            </div>
                          </div>
                        </div>

                        {/* Direct action triggers row */}
                        <div className="flex items-center space-x-1.5 shrink-0">
                          {/* Anchor validation view */}
                          <a
                            href={p.meeshoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 hover:bg-neutral-200 dark:hover:bg-neutral-850 rounded-lg text-neutral-500 transition-colors cursor-pointer"
                            title="Verify Meesho Link"
                          >
                            <ExternalLink size={14} />
                          </a>

                          <button
                            id={`admin-edit-product-${p.id}`}
                            onClick={() => handleOpenEditForm(p)}
                            className="p-1.5 bg-blue-50 dark:bg-blue-950/20 hover:bg-blue-100 border border-blue-200 dark:border-blue-900 rounded-lg text-blue-600 dark:text-blue-400 cursor-pointer"
                            title="Edit details"
                          >
                            <Edit2 size={14} />
                          </button>

                          <button
                            id={`admin-delete-product-${p.id}`}
                            onClick={() => handleDeleteTrigger(p.id, p.name)}
                            className="p-1.5 bg-red-50 dark:bg-red-950/20 hover:bg-red-100 border border-red-200 dark:border-red-900 rounded-lg text-red-650 cursor-pointer"
                            title="Delete item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

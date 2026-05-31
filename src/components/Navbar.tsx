import React, { useState } from "react";
import { Search, ShoppingBag, Sun, Moon, Lock, Unlock, Menu, X, Filter } from "lucide-react";

interface NavbarProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onAdminClick: () => void;
  isAdminLoggedIn: boolean;
  onAdminLogout: () => void;
}

export default function Navbar({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  isDarkMode,
  onToggleDarkMode,
  onAdminClick,
  isAdminLoggedIn,
  onAdminLogout
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav
      id="main-nav-bar"
      className={`sticky top-0 z-40 transition-colors duration-300 border-b ${
        isDarkMode 
          ? "bg-neutral-900 border-neutral-800 text-white" 
          : "bg-white/95 backdrop-blur-md border-purple-100 text-neutral-800 shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          
          {/* Logo Brand */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onSelectCategory("All")}>
            <div className="bg-purple-800 text-white p-2 sm:p-2.5 rounded-xl shadow-md flex items-center justify-center transform hover:rotate-6 transition-transform">
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <span className="font-display font-bold text-lg sm:text-2xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-800 to-purple-500">
                PRANUSRI
              </span>{" "}
              <span className={`text-xs sm:text-sm font-semibold tracking-widest block uppercase -mt-1 ${
                isDarkMode ? "text-purple-300" : "text-purple-600"
              }`}>
                STORE
              </span>
            </div>
          </div>

          {/* Search Inputs (Desktop) */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                id="desktop-search-input"
                type="text"
                placeholder="Search premium product collection..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className={`w-full py-2 pl-4 pr-10 rounded-full text-sm border focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                  isDarkMode
                    ? "bg-neutral-800 border-neutral-750 text-white placeholder-neutral-400"
                    : "bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400"
                }`}
              />
              <Search className="absolute right-3.5 top-2.5 text-neutral-400 w-4 h-4 pointer-events-none" />
            </div>
          </div>

          {/* Action Tools (Desktop) */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              id="theme-toggler"
              onClick={onToggleDarkMode}
              className={`p-2 rounded-full hover:bg-neutral-100 transition-colors ${
                isDarkMode ? "hover:bg-neutral-800 text-purple-300" : "text-neutral-500"
              }`}
              title="Toggle theme mode"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {isAdminLoggedIn ? (
              <div className="flex items-center space-x-2 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 py-1.5 px-3.5 rounded-full text-xs font-semibold border border-purple-100 dark:border-purple-900">
                <span className="bg-green-500 h-2 w-2 rounded-full animate-pulse" />
                <span>Admin Mode</span>
                <button
                  id="navbar-admin-logout"
                  onClick={onAdminLogout}
                  className="ml-2 underline cursor-pointer text-red-500 hover:text-red-600 font-bold"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                id="navbar-admin-login-link"
                onClick={onAdminClick}
                className="flex items-center space-x-1.5 py-1.5 px-3.5 text-xs font-semibold border border-dashed border-purple-300 hover:border-purple-600 rounded-full text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-all cursor-pointer"
              >
                <Lock size={12} />
                <span>Admin Login</span>
              </button>
            )}
          </div>

          {/* Mobile hamburger toggle */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              id="theme-toggler-mobile"
              onClick={onToggleDarkMode}
              className={`p-2 rounded-full transition-colors ${
                isDarkMode ? "text-purple-300" : "text-neutral-500"
              }`}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 rounded-lg text-neutral-500 focus:outline-none"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu panel */}
      {mobileMenuOpen && (
        <div className={`lg:hidden px-4 pt-2 pb-6 space-y-4 border-t ${
          isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-neutral-50 border-neutral-100"
        }`}>
          {/* Mobile Search */}
          <div className="md:hidden relative w-full pt-1">
            <input
              id="mobile-search-input"
              type="text"
              placeholder="Search product collection..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className={`w-full py-2 pl-4 pr-10 rounded-full text-sm border focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                isDarkMode
                  ? "bg-neutral-800 border-neutral-700 text-white"
                  : "bg-white border-neutral-200 text-neutral-900"
              }`}
            />
            <Search className="absolute right-3.5 top-3.5 text-neutral-400 w-4 h-4 pointer-events-none" />
          </div>

          {/* Category listings in mobile */}
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-neutral-400 pl-1">
              Categories
            </span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    onSelectCategory(cat);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                    selectedCategory === cat
                      ? "bg-purple-800 text-white"
                      : isDarkMode
                      ? "bg-neutral-800 hover:bg-neutral-750 text-neutral-300"
                      : "bg-purple-50 hover:bg-purple-100 text-purple-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Admin actions in mobile */}
          <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800">
            {isAdminLoggedIn ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-purple-700 dark:text-purple-300 text-sm font-semibold">
                  <span className="bg-green-500 h-2 w-2 rounded-full animate-pulse" />
                  <span>Logged in as Admin</span>
                </div>
                <button
                  id="mobile-admin-logout"
                  onClick={() => {
                    onAdminLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs text-red-500 hover:text-red-600 font-bold flex items-center space-x-1 border border-red-200 hover:border-red-500 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/20"
                >
                  <Unlock size={12} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                id="mobile-admin-login"
                onClick={() => {
                  onAdminClick();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center space-x-2 py-2 px-4 text-sm font-medium border border-purple-300 dark:border-purple-800 rounded-full text-purple-700 dark:text-purple-300 hover:bg-purple-50 transition-all bg-transparent"
              >
                <Lock size={14} />
                <span>Access Admin Panel</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Category Bar (Desktop menu horizontal) */}
      <div className={`hidden lg:block border-t ${
        isDarkMode ? "bg-neutral-950 border-neutral-800" : "bg-neutral-50/50 border-purple-50"
      }`}>
        <div className="max-w-7xl mx-auto px-8 py-3 flex items-center space-x-2 overflow-x-auto">
          <span className={`text-xs mr-4 font-bold flex items-center gap-1 uppercase tracking-wider ${
            isDarkMode ? "text-neutral-400" : "text-neutral-500"
          }`}>
            <Filter size={12} /> Filter Products:
          </span>
          <div className="flex space-x-1.5 scrollbar-thin overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap transition-all duration-250 ${
                  selectedCategory === cat
                    ? "bg-purple-800 text-white shadow-sm"
                    : isDarkMode
                    ? "bg-neutral-850 text-neutral-300 hover:bg-neutral-800 hover:text-white"
                    : "bg-white border border-purple-100 text-purple-900 hover:bg-purple-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

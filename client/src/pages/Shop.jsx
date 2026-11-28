import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import PaginationProductList from "../components/products/PaginationProductList";
import { config } from "../../config";
import { getData } from "../helpers";
import {
  FaTshirt,
  FaCouch,
  FaRunning,
  FaBlender,
  FaMobileAlt,
  FaSprayCan,
  FaGamepad,
  FaShoppingBasket,
  FaBook,
  FaEllipsisH,
  FaShoppingCart,
} from "react-icons/fa";

const Shop = () => {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    priceRange: "",
    search: "",
  });
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid"); // grid or list
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [categories, setCategories] = useState([]);

  // Fetch all products with _perPage=1000 so all categories are available
  const endpoint = `${config?.baseUrl}/api/products?_page=1&_perPage=1000`;

  // Get icons matching the reference screenshot exactly
  const getCategoryIcon = (categoryName) => {
    const name = categoryName.toLowerCase();
    if (name.includes("fashion") || name.includes("clothing") || name.includes("shirt")) {
      return <FaTshirt className="text-xl" />;
    }
    if (name.includes("furnit") || name.includes("sofa")) {
      return <FaCouch className="text-xl" />;
    }
    if (name.includes("sport") || name.includes("fitness")) {
      return <FaRunning className="text-xl" />;
    }
    if (name.includes("home") || name.includes("kitchen")) {
      return <FaBlender className="text-xl" />;
    }
    if (name.includes("beauty") || name.includes("cosmetic")) {
      return <FaSprayCan className="text-xl" />;
    }
    if (name.includes("electr") || name.includes("mobile") || name.includes("phone")) {
      return <FaMobileAlt className="text-xl" />;
    }
    if (name.includes("toy") || name.includes("game")) {
      return <FaGamepad className="text-xl" />;
    }
    if (name.includes("grocer") || name.includes("food")) {
      return <FaShoppingBasket className="text-xl" />;
    }
    if (name.includes("book") || name.includes("education")) {
      return <FaBook className="text-xl" />;
    }
    return <FaEllipsisH className="text-xl" />;
  };

  // Handle URL parameters for category filtering
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const categoryParam = searchParams.get("category");

    if (categoryParam) {
      setFilters((prev) => ({
        ...prev,
        category: categoryParam,
      }));
    }
  }, [location.search]);

  useEffect(() => {
    const getCategories = async () => {
      try {
        const data = await getData(`${config?.baseUrl}/api/category`);
        if (data?.success) {
          setCategories(data.categories);
        } else {
          setCategories([]);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
        setCategories([]);
      }
    };
    getCategories();
  }, []);

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      try {
        const data = await getData(endpoint);
        setProducts(data?.products || []);
        setFilteredProducts(data?.products || []);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
        setFilteredProducts([]);
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, [endpoint]);

  // Filter and sort products
  useEffect(() => {
    let filtered = [...products];

    // Apply filters
    if (filters.category) {
      filtered = filtered.filter((product) =>
        product.category?.toLowerCase().includes(filters.category.toLowerCase())
      );
    }

    if (filters.brand) {
      filtered = filtered.filter((product) =>
        product.brand?.toLowerCase().includes(filters.brand.toLowerCase())
      );
    }

    if (filters.search) {
      filtered = filtered.filter(
        (product) =>
          product.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
          product.description
            ?.toLowerCase()
            .includes(filters.search.toLowerCase())
      );
    }

    // Apply sorting
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
      default:
        break;
    }

    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [products, filters, sortBy]);

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  return (
    <div className="min-h-screen bg-gray-50/70">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          
          {/* Categories Sidebar - Exact Match to Reference Image */}
          <aside className="w-full lg:w-32 flex-shrink-0 z-10 lg:sticky lg:top-16">
            <div className="flex flex-col items-center w-full">
              {/* Heading */}
              <h2 className="text-base font-bold text-gray-900 tracking-tight mb-3 self-center">
                Categories
              </h2>

              {/* All Products Button with Shopping Cart Icon */}
              <button
                onClick={() => handleFilterChange({ category: "" })}
                className={`w-full h-11 mb-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 border ${
                  !filters.category
                    ? "bg-[#2563EB] text-white border-[#2563EB] shadow-md shadow-blue-200"
                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:border-gray-300"
                }`}
              >
                <FaShoppingCart className="w-3.5 h-3.5" />
                <span>All Products</span>
              </button>

              {/* Categories Cards - Fitting the Screen Exactly without Scrolling */}
              <div className="flex flex-row lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 w-full scrollbar-hide">
                {categories.map((cat) => {
                  const isSelected = filters.category === cat.name;
                  return (
                    <button
                      key={cat._id}
                      onClick={() => handleFilterChange({ category: cat.name })}
                      className={`flex-shrink-0 flex flex-col items-center justify-center w-24 h-16 lg:w-full lg:h-16 px-2 py-1 rounded-2xl bg-white border transition-all ${
                        isSelected
                          ? "border-blue-500 ring-2 ring-blue-100 shadow-sm"
                          : "border-gray-200 hover:border-gray-300 shadow-xs hover:shadow-sm"
                      }`}
                    >
                      <div
                        className={`mb-1 transition-colors ${
                          isSelected ? "text-blue-600" : "text-gray-900"
                        }`}
                      >
                        {getCategoryIcon(cat.name)}
                      </div>
                      <span
                        className={`text-[11px] font-medium text-center truncate w-full ${
                          isSelected ? "text-blue-600 font-bold" : "text-gray-800"
                        }`}
                      >
                        {cat.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 w-full min-w-0">
            {/* Top Toolbar matching user's reference image */}
            <div className="bg-white px-5 py-3 rounded-2xl shadow-xs border border-gray-100 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              {/* Left: Section Title */}
              <h2 className="text-lg font-bold text-gray-900 whitespace-nowrap">
                {filters.category ? `${filters.category} Items` : "All Items"}
              </h2>

              {/* Center: Search input */}
              <div className="relative flex-1 max-w-md w-full mx-auto sm:mx-6">
                <svg
                  className="absolute left-3.5 top-2.5 w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => handleFilterChange({ search: e.target.value })}
                  placeholder="Search products..."
                  className="w-full pl-9 pr-4 py-1.5 bg-gray-50/80 border border-gray-200 rounded-lg text-xs text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all"
                />
              </div>

              {/* Right: Showing results count, Sort & View Mode */}
              <div className="flex items-center gap-3 text-xs w-full sm:w-auto justify-between sm:justify-end">
                <span className="text-gray-500 whitespace-nowrap font-medium">
                  Showing {filteredProducts.length} results
                </span>

                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none pl-3 pr-7 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer text-xs"
                  >
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A-Z</option>
                  </select>
                  <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {/* View Mode Toggle */}
                <div className="flex bg-gray-100 rounded-lg p-0.5 border border-gray-200">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-1.5 rounded-md transition-all ${
                      viewMode === "grid"
                        ? "bg-white shadow-xs text-blue-600"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                    aria-label="Grid View"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-1.5 rounded-md transition-all ${
                      viewMode === "list"
                        ? "bg-white shadow-xs text-blue-600"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                    aria-label="List View"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid: 5 Products in One Row */}
            <div className="min-h-[500px]">
              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
                </div>
              ) : (
                <PaginationProductList
                  products={filteredProducts}
                  currentPage={currentPage}
                  itemsPerPage={itemsPerPage}
                  onPageChange={setCurrentPage}
                  viewMode={viewMode}
                />
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;

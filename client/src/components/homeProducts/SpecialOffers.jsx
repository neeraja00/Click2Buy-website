import { useEffect, useState } from "react";
import Title from "../ui/title";
import ProductCard from "../ProductCard";
import { getData } from "../../helpers";
import { config } from "../../../config";
import { FaTag, FaGift, FaUserCheck, FaBolt } from "react-icons/fa";

const SpecialOffers = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const endpoint = `${config?.baseUrl}/api/products?offer=true`;

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      try {
        const data = await getData(endpoint);
        setProducts(data?.products || []);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  // Render skeleton loading state
  if (loading) {
    return (
      <div className="w-full py-10">
        <div className="flex items-center justify-between">
          <Title className="text-2xl mb-3 font-bold">Special Offers</Title>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden animate-pulse"
            >
              <div className="aspect-square bg-gray-200"></div>
              <div className="p-4">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-2 w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div>
          <Title className="text-2xl font-bold">Special Offers & Deals</Title>
          <p className="text-sm text-gray-500 mt-1">
            Exclusive discounts, first-time shopper promotions & BOGO deals
          </p>
        </div>

        {/* Highlight Badges */}
        <div className="flex flex-wrap gap-2 mt-3 md:mt-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
            <FaUserCheck className="w-3.5 h-3.5 text-amber-600" />
            40% Off for First Time Users
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200">
            <FaGift className="w-3.5 h-3.5 text-red-500" />
            Buy 1 Get 1 Free
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <FaBolt className="w-3.5 h-3.5 text-blue-500" />
            30% Off Members Exclusive
          </span>
        </div>
      </div>

      {/* Grid of Special Offer Products */}
      {products && products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map((item) => (
            <div key={item?._id} className="relative flex flex-col">
              {/* Promotional Ribbon for first-time or special offer */}
              {item?.offerType && (
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-lg border border-red-200 w-fit">
                  <FaTag className="w-3 h-3 text-red-500 flex-shrink-0" />
                  <span className="truncate">{item.offerType}</span>
                </div>
              )}
              <ProductCard item={item} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <p>No special offers available at the moment.</p>
        </div>
      )}
    </div>
  );
};

export default SpecialOffers;

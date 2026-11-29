import { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../../config";
import { FaFileInvoice, FaWallet } from "react-icons/fa";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Home = () => {
  const { token } = useSelector((state) => state.auth);
  const [chartPeriod, setChartPeriod] = useState("monthly");
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
    recentOrders: [],
    topProducts: [],
    loading: true,
    error: null,
  });

  const fetchStatistics = useCallback(async () => {
    try {
      setStats((prev) => ({ ...prev, loading: true, error: null }));

      const response = await axios.get(`${serverUrl}/api/dashboard/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.success) {
        const { stats: serverStats } = response.data;
        setStats({
          totalProducts: serverStats.totalProducts || 0,
          totalOrders: serverStats.totalOrders || 0,
          totalUsers: serverStats.totalUsers || 0,
          totalRevenue: serverStats.totalRevenue || 0,
          recentOrders: serverStats.recentOrders || [],
          topProducts: serverStats.topProducts || [],
          loading: false,
        });
      } else {
        throw new Error(response.data.message || "Failed to fetch stats");
      }
    } catch (error) {
      console.error("Error fetching statistics:", error);
      setStats((prev) => ({
        ...prev,
        loading: false,
        error: error.message || "Failed to load dashboard data",
      }));
    }
  }, [token]);

  useEffect(() => {
    fetchStatistics();
  }, [fetchStatistics]);

  // Currency Formatter
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Chart configuration matching user screenshot (Orders black, Revenue dark gray dots with dashed grid)
  const chartLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  const chartData = {
    labels: chartLabels,
    datasets: [
      {
        label: 'Orders',
        data: [0.3, 0.5, 0.5, null, null, null],
        borderColor: '#1e2025',
        backgroundColor: '#1e2025',
        pointBackgroundColor: '#1e2025',
        pointBorderColor: '#1e2025',
        pointRadius: 4,
        showLine: false, // Dotted scatter points as in reference screenshot
      },
      {
        label: 'Revenue',
        data: [null, 0.3, 0.3, null, null, 0.72],
        borderColor: '#71757f',
        backgroundColor: '#71757f',
        pointBackgroundColor: '#71757f',
        pointBorderColor: '#71757f',
        pointRadius: 4,
        showLine: false,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'center',
        labels: {
          boxWidth: 28,
          boxHeight: 10,
          usePointStyle: false,
          color: '#1e2025',
          font: {
            size: 11,
            weight: '500',
          },
        },
      },
      tooltip: {
        backgroundColor: '#1e2025',
        padding: 8,
        titleFont: { size: 11 },
        bodyFont: { size: 11 },
      },
    },
    scales: {
      y: {
        min: 0.2,
        max: 1.0,
        ticks: {
          stepSize: 0.1,
          color: '#6b7280',
          font: { size: 11 },
        },
        grid: {
          color: '#e5e7eb',
          borderDash: [3, 3],
          drawBorder: false,
        },
      },
      x: {
        ticks: {
          color: '#374151',
          font: { size: 11 },
        },
        grid: {
          color: '#e5e7eb',
          borderDash: [3, 3],
          drawBorder: false,
        },
      },
    },
  };

  if (stats.loading) {
    return <div className="p-12 text-center text-gray-500 text-sm">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Top 2 Metric Cards Row matching screenshot */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Total Orders Card */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100/80 shadow-xs relative flex flex-col justify-between h-44">
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 bg-[#f1f4f9] rounded-xl flex items-center justify-center text-gray-800 shadow-2xs">
              <FaFileInvoice className="w-5 h-5" />
            </div>
            <span className="bg-[#1e2025] text-white text-[11px] font-semibold px-3 py-1 rounded-full">
              Orders
            </span>
          </div>

          <div className="flex items-end justify-between mt-2">
            <div>
              <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                {stats.totalOrders}
              </h3>
              <p className="text-xs text-gray-500 font-medium mt-1">Total Orders</p>
            </div>

            {/* Subtle decorative sparkline matching screenshot */}
            <svg className="w-28 h-8 text-gray-300" viewBox="0 0 100 30" fill="none" stroke="currentColor">
              <path
                d="M 0,25 Q 15,22 25,24 T 45,18 T 60,20 T 75,12 T 90,16 T 100,8"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Total Revenue Card */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100/80 shadow-xs relative flex flex-col justify-between h-44">
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 bg-[#f1f4f9] rounded-xl flex items-center justify-center text-gray-800 shadow-2xs">
              <FaWallet className="w-5 h-5" />
            </div>
            <span className="bg-[#1e2025] text-white text-[11px] font-semibold px-3 py-1 rounded-full">
              Revenue
            </span>
          </div>

          <div className="mt-2">
            <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              {formatCurrency(stats.totalRevenue)}
            </h3>
            <p className="text-xs text-gray-500 font-medium mt-1">Total Revenue</p>
          </div>
        </div>
      </div>

      {/* Main Content Area: Sales Statistics Chart & Top Selling Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

        {/* Sales Statistics (Chart Card) */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-gray-100/80 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-gray-900">Sales Statistics</h3>
            <div className="relative">
              <select
                value={chartPeriod}
                onChange={(e) => setChartPeriod(e.target.value)}
                className="text-xs bg-[#f1f4f9] border-none rounded-lg px-3 py-1.5 text-gray-700 font-medium outline-none cursor-pointer"
              >
                <option value="monthly">Monthly</option>
                <option value="weekly">Weekly</option>
              </select>
            </div>
          </div>

          <div className="h-64 w-full">
            <Line options={chartOptions} data={chartData} />
          </div>
        </div>

        {/* Top Selling Products Card matching screenshot illustration */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-gray-100/80 shadow-xs flex flex-col justify-between min-h-[340px]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-gray-900">Top Selling Products</h3>
            <Link to="/list" className="text-xs text-gray-500 font-medium hover:text-black">
              See all
            </Link>
          </div>

          {stats.topProducts && stats.topProducts.length > 0 ? (
            <div className="space-y-3 flex-1">
              {stats.topProducts.slice(0, 4).map((product, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-400 overflow-hidden">
                    {product.image ? (
                      <img src={product.image[0]} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800 truncate">{product.name}</p>
                    <p className="text-[11px] text-gray-500">{formatCurrency(product.price)}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-6 text-center">
              <p className="text-xs text-gray-500 mb-6 font-medium">No top products yet.</p>
              
              {/* Isometric 3D wireframe illustration matching reference image */}
              <div className="w-36 h-28 text-gray-300 flex items-center justify-center">
                <svg viewBox="0 0 140 110" fill="none" stroke="currentColor" className="w-full h-full text-gray-300">
                  {/* Cube back */}
                  <polygon points="40,30 65,15 90,30 65,45" strokeWidth="1" fill="#f8fafc" />
                  {/* Isometric box left */}
                  <polygon points="15,65 35,50 60,65 40,80" strokeWidth="1" fill="#f1f5f9" />
                  <polygon points="15,65 40,80 40,105 15,90" strokeWidth="1" fill="#e2e8f0" />
                  <polygon points="40,80 60,65 60,90 40,105" strokeWidth="1" fill="#cbd5e1" />
                  {/* Picture frame card */}
                  <rect x="55" y="40" width="40" height="30" rx="3" strokeWidth="1.2" fill="white" />
                  <circle cx="67" cy="50" r="3" strokeWidth="1" />
                  <polyline points="57,65 68,54 78,63 85,58 93,65" strokeWidth="1" />
                  {/* Back ground pyramid line */}
                  <polyline points="75,15 110,65 110,95" strokeWidth="0.8" strokeDasharray="2 2" />
                </svg>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Home;

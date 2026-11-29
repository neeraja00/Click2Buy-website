import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { logout } from "../redux/authSlice";
import { IoMdAdd } from "react-icons/io";
import {
  FaList,
  FaUsers,
  FaChevronDown,
  FaChevronRight,
  FaFileInvoice,
  FaSignOutAlt,
  FaTags,
  FaBook,
  FaEnvelope,
} from "react-icons/fa";
import { MdDashboard, MdAnalytics, MdInventory } from "react-icons/md";
import { BiPackage } from "react-icons/bi";
import { HiOutlineClipboardList } from "react-icons/hi";

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [expandedCategories, setExpandedCategories] = useState({
    Products: false,
  });

  const toggleCategory = (categoryName) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryName]: !prev[categoryName],
    }));
  };

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const sidebarItems = [
    {
      title: "Dashboard",
      icon: <MdDashboard />,
      path: "/",
    },
    {
      title: "Orders",
      icon: <HiOutlineClipboardList />,
      path: "/orders",
    },
    {
      title: "Products",
      icon: <BiPackage />,
      path: "#",
      isCategory: true,
      children: [
        { title: "Add Product", icon: <IoMdAdd />, path: "/add" },
        { title: "List", icon: <FaList />, path: "/list" },
        { title: "Inventory", icon: <MdInventory />, path: "/inventory" },
        { title: "Categories", icon: <FaTags />, path: "/categories" },
      ],
    },
    {
      title: "Analytics",
      icon: <MdAnalytics />,
      path: "/analytics",
    },
    {
      title: "Users",
      icon: <FaUsers />,
      path: "/users",
    },
    {
      title: "Contacts",
      icon: <FaEnvelope />,
      path: "/contacts",
      label: "Contacts",
    },
    {
      title: "Docs",
      icon: <FaBook />,
      path: "/api-docs",
    },
    {
      title: "Invoice",
      icon: <FaFileInvoice />,
      path: "/invoice",
    },
  ];

  const renderNavItem = (item, isChild = false) => {
    if (item.isCategory) {
      const isExpanded = expandedCategories[item.title];
      return (
        <div key={item.title} className="mb-1">
          <button
            onClick={() => toggleCategory(item.title)}
            className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-gray-600 hover:text-gray-900 transition-colors group rounded-xl hover:bg-gray-50 text-xs font-semibold"
          >
            <div className="flex items-center gap-3">
              <span className="text-base text-gray-500 group-hover:text-gray-900">{item.icon}</span>
              <span>{item.title}</span>
            </div>
            <span className="text-gray-400 text-xs">{isExpanded ? <FaChevronDown /> : <FaChevronRight />}</span>
          </button>
          <div
            className={`ml-4 pl-2 border-l border-gray-100 space-y-1 overflow-hidden transition-all duration-300 ${
              isExpanded ? "max-h-96 opacity-100 mt-1" : "max-h-0 opacity-0"
            }`}
          >
            {item.children?.map((child) => renderNavItem(child, true))}
          </div>
        </div>
      );
    }

    return (
      <NavLink
        key={item.title}
        to={item.path}
        className={({ isActive }) =>
          `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-200 mb-1 ${
            isActive
              ? "bg-[#252830] text-white font-semibold shadow-md shadow-slate-900/10"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/70 font-medium"
          } ${isChild ? "text-xs py-2" : "text-xs"}`
        }
      >
        <span className="text-base">{item.icon}</span>
        <span>{item.label || item.title}</span>
      </NavLink>
    );
  };

  return (
    <div className="flex flex-col h-full bg-white text-gray-900 px-3 py-6">
      {/* Header / Logo */}
      <div className="px-2 mb-8">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full border-2 border-gray-900 flex items-center justify-center">
            <span className="font-bold text-sm text-gray-900">C</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900">Click2Buy</h1>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-hide px-1">
        {sidebarItems.map((item) => renderNavItem(item))}
      </nav>

      {/* Footer / Logout */}
      <div className="pt-4 border-t border-gray-100 px-1 mt-auto">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3.5 py-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100/80 rounded-xl transition-all w-full text-xs font-semibold"
        >
          <FaSignOutAlt className="text-base text-gray-500" />
          <span>Log out</span>
        </button>
        <div className="mt-3 px-3.5 text-[10px] text-gray-400 font-medium">
          © 2025 Click2Buy Admin
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

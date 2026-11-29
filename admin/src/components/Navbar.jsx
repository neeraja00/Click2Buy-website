import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white/90 backdrop-blur-md sticky top-0 z-50">
      {/* Welcome Message */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 tracking-tight">
          Welcome, {user?.name || "Admin User"}
        </h2>
        <p className="text-xs text-gray-500 font-medium">Here is what’s happening with your store today.</p>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="relative hidden md:block">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
          <input
            type="text"
            placeholder="Search for products..."
            className="pl-9 pr-4 py-2 bg-gray-50 hover:bg-gray-100/80 focus:bg-white rounded-xl border border-gray-200 focus:border-black focus:outline-none w-64 text-xs font-medium transition-all"
          />
        </div>

        {/* Icons */}
        <button className="relative p-2 text-gray-600 hover:text-black transition-colors rounded-xl hover:bg-gray-100">
          <FaBell className="text-lg" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-black rounded-full ring-2 ring-white"></span>
        </button>

        {/* Profile User */}
        <div className="flex items-center gap-3 pl-5 border-l border-gray-200">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-gray-900">{user?.name || "Admin User"}</p>
            <p className="text-[10px] text-gray-500 font-medium">Super Admin</p>
          </div>
          {user?.avatar ? (
            <img src={user.avatar} alt="User" className="w-9 h-9 rounded-full object-cover shadow-xs border border-gray-200" />
          ) : (
            <FaUserCircle className="w-9 h-9 text-gray-400" />
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;

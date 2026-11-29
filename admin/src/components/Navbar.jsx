import { useSelector } from "react-redux";
import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="flex items-center justify-between px-8 py-5">
      {/* Welcome Message */}
      <div>
        <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">
          Welcome, {user?.name || "Admin User"}
        </h2>
        <p className="text-xs text-gray-500 font-medium mt-0.5">
          Here&apos;s what&apos;s happening with your store today.
        </p>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-5">
        {/* Rounded Pill Search */}
        <div className="relative hidden md:block">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
          <input
            type="text"
            placeholder="Search products..."
            className="pl-9 pr-4 py-2 bg-white rounded-xl border border-gray-200/90 focus:border-gray-400 focus:outline-none w-64 text-xs font-medium placeholder:text-gray-400 shadow-xs transition-all"
          />
        </div>

        {/* Notification Bell */}
        <button className="relative p-2 text-gray-700 hover:text-black transition-colors rounded-xl">
          <FaBell className="text-base" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile User Info matching screenshot */}
        <div className="flex items-center gap-3 pl-4 border-l border-gray-300">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-gray-900">{user?.name || "Admin User"}</p>
            <p className="text-[10px] text-gray-400 font-medium">Super Admin</p>
          </div>
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt="User"
              className="w-9 h-9 rounded-full object-cover shadow-xs border border-gray-200"
            />
          ) : (
            <FaUserCircle className="w-9 h-9 text-gray-400" />
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;


import {
  Menu,
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

const Header = ({ onMenuClick }) => {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">

      {/* Left Side */}
      <div className="flex min-w-0 items-center gap-3">
        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="shrink-0 rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={23} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold text-gray-800 sm:text-xl">
            Dashboard
          </h1>

          <p className="hidden text-xs text-gray-500 sm:block">
            Welcome back My Dashboard
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">

        {/* Search */}
        <div className="hidden items-center gap-2 rounded-xl bg-gray-100 px-3 py-2 sm:flex">
          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search..."
            className="w-24 bg-transparent text-sm outline-none placeholder:text-gray-400 md:w-36 lg:w-48"
          />
        </div>

        {/* Notification */}
        <button
          className="relative rounded-xl p-2 text-gray-500 hover:bg-gray-100"
          aria-label="Notifications"
        >
          <Bell size={21} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* Profile */}
        <button className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-gray-50">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
            A
          </div>

          <div className="hidden text-left lg:block">
            <p className="text-sm font-semibold text-gray-800">
              Admin User
            </p>

            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>

          <ChevronDown
            size={16}
            className="hidden text-gray-400 lg:block"
          />
        </button>
      </div>
    </header>
  );
};

export default Header;

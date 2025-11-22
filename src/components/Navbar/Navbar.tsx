import React, { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Bell, Menu, Search, LogOut, User, Settings, ChevronDown } from "lucide-react";
import { useSidebar } from "../../hooks/useSidebar";
import { menuConfig } from "../../config/menu";
import { useAppSelector } from "../../store/hooks";
import { cn } from "../../utils/cn";

export const Navbar: React.FC = () => {
  const { toggleMobileSidebar, toggleSidebar } = useSidebar();
  const location = useLocation();
  const { userInfo } = useAppSelector((state) => state.user);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Simple logic to find current page title
  const getCurrentTitle = () => {
    for (const section of menuConfig) {
      for (const item of section.items) {
        if (item.path === location.pathname) return item.title;
        if (item.submenu) {
          const subItem = item.submenu.find(sub => sub.path === location.pathname);
          if (subItem) return subItem.title;
        }
      }
    }
    return "Dashboard"; // Default
  };

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between h-16 px-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleMobileSidebar}
          className="p-2 md:hidden text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
        >
          <Menu size={24} />
        </button>

        <button 
          onClick={toggleSidebar}
          className="hidden md:block p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg mr-2"
        >
          <Menu size={24} />
        </button>
        
        <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
          {getCurrentTitle()}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Search (Optional) */}
        <div className="hidden md:flex items-center px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="ml-2 bg-transparent border-none focus:outline-none text-sm text-gray-700 dark:text-gray-200 w-48"
          />
        </div>

        <button className="relative p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
        </button>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <img
              src={userInfo?.profile_image || "https://ui-avatars.com/api/?name=User+Name&background=random"}
              alt="User"
              className="w-8 h-8 rounded-full object-cover border border-gray-200 dark:border-gray-700"
            />
            <ChevronDown size={16} className={cn("text-gray-500 transition-transform duration-200", isProfileOpen && "rotate-180")} />
          </button>

          {/* Dropdown Menu */}
          {isProfileOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
              <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {userInfo?.name?.givenName || "User"}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {userInfo?.userName || "user@example.com"}
                </p>
              </div>
              <div className="py-1">
                <a href="/profile" className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <User size={16} className="mr-2 text-gray-400" />
                  My Profile
                </a>
                <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <Settings size={16} className="mr-2 text-gray-400" />
                  Settings
                </a>
                <div className="border-t border-gray-200 dark:border-gray-800 my-1"></div>
                <a href="#" className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                  <LogOut size={16} className="mr-2" />
                  Logout
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

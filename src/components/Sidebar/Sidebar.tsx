import React from "react";
import { LogOut, MoreVertical } from "lucide-react";
import { useSidebar } from "../../hooks/useSidebar";
import { menuConfig } from "../../config/menu";
import { SidebarItem } from "./SidebarItem";
import { cn } from "../../utils/cn";
import { useAppSelector } from "../../store/hooks";

export const Sidebar: React.FC = () => {
  const { isExpanded, setIsExpanded, isMobile, isMobileOpen, toggleMobileSidebar } = useSidebar();
  const { userInfo, loading } = useAppSelector((state) => state.user);

  const sidebarClasses = cn(
    "fixed top-0 left-0 z-40 h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 ease-in-out flex flex-col",
    isExpanded ? "w-64" : "w-16",
    isMobile && !isMobileOpen && "-translate-x-full",
    isMobile && isMobileOpen && "translate-x-0 w-64"
  );

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isMobileOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm"
          onClick={toggleMobileSidebar}
        />
      )}

      <aside className={sidebarClasses}>
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-800">
          <div className={cn("flex items-center gap-2 overflow-hidden", !isExpanded && "justify-center w-full")}>
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-600 text-white shrink-0">
              <span className="font-bold text-lg">A</span>
            </div>
            {isExpanded && (
              <span className="text-xl font-bold text-gray-900 dark:text-white truncate">
                Antigravity
              </span>
            )}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className={cn("flex-1 py-4 overflow-y-auto overflow-x-hidden scrollbar-thin", isExpanded ? "px-3" : "px-2")}>
          {menuConfig.map((section, index) => (
            <div key={index} className="mb-6">
              {isExpanded && (
                <h3 className="px-4 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {section.title}
                </h3>
              )}
              <div className="space-y-1">
                {section.items.map((item, itemIndex) => (
                  <SidebarItem key={itemIndex} item={item} />
                ))}
              </div>
              {!isExpanded && <div className="my-4 border-t border-gray-200 dark:border-gray-800" />}
            </div>
          ))}
        </div>


        {/* Footer / User Profile */}
        <div className={cn("border-t border-gray-200 dark:border-gray-800 relative", isExpanded ? "p-4" : "py-4 px-0")}>
          <button 
            onClick={() => setIsExpanded(true)} // Ensure expanded if clicked in collapsed mode (optional, or handle differently)
            className={cn(
              "flex items-center gap-3 w-full p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-left group",
              !isExpanded && "justify-center p-0" // Remove padding in collapsed mode to fit avatar
            )}
          >
            <div className="relative shrink-0">
              {loading ? (
                <div className="w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse" />
              ) : (
                <img
                  src={userInfo?.profile_image || "https://ui-avatars.com/api/?name=User+Name&background=random"}
                  alt="User"
                  className="w-9 h-9 rounded-full object-cover border border-gray-200 dark:border-gray-700"
                />
              )}
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></span>
            </div>
            
            {isExpanded && (
              <div className="flex-1 min-w-0">
                {loading ? (
                  <div className="space-y-1">
                    <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                    <div className="h-3 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                  </div>
                ) : (
                  <>
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {userInfo?.name?.givenName || "User"}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {userInfo?.userName || "user@example.com"}
                    </p>
                  </>
                )}
              </div>
            )}

            {isExpanded && (
               <MoreVertical size={18} className="text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300" />
            )}
          </button>

          {/* User Popover Menu - Simplified for demo, usually controlled by state */}
          <div className="absolute bottom-full left-4 right-4 mb-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl overflow-hidden hidden group-focus-within:block">
            <div className="py-1">
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">Integrations</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">History</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">Update to Pro</a>
              <div className="border-t border-gray-200 dark:border-gray-800 my-1"></div>
              <a href="#" className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                <LogOut size={14} className="mr-2" />
                Logout
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

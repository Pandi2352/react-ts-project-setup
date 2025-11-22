import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronRight, ChevronDown } from "lucide-react";
import { useSidebar } from "../../hooks/useSidebar";
import type { MenuItem } from "../../types";
import { cn } from "../../utils/cn";
import { Tooltip } from "../ui/Tooltip";

interface SidebarItemProps {
  item: MenuItem;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({ item }) => {
  const { isExpanded } = useSidebar();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  
  const isActive = item.path ? location.pathname === item.path || location.pathname.startsWith(item.path + '/') : false;
  const hasSubmenu = item.submenu && item.submenu.length > 0;

  useEffect(() => {
    if (isActive && hasSubmenu) {
      setIsOpen(true);
    }
  }, [isActive, hasSubmenu]);

  const toggleSubmenu = (e: React.MouseEvent) => {
    if (hasSubmenu) {
      e.preventDefault();
      setIsOpen(!isOpen);
    }
  };

  const Icon = item.icon;

  const content = (
    <div
      className={cn(
        "flex items-center p-2 my-1 rounded-lg cursor-pointer transition-colors duration-200 group w-full",
        isActive 
          ? "bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400" 
          : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100",
        !isExpanded && "justify-center px-0" // Center icon and remove horizontal padding in collapsed mode
      )}
      onClick={hasSubmenu ? toggleSubmenu : undefined}
    >
      <Icon size={20} className={cn("min-w-[20px]", isActive ? "text-primary-600 dark:text-primary-400" : "text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200")} />
      
      {isExpanded && (
        <div className="flex items-center justify-between w-full ml-3 overflow-hidden">
          <span className="text-sm font-medium truncate">{item.title}</span>
          {hasSubmenu && (
            <div className="transition-transform duration-200">
              {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div className="w-full">
      {item.path && !hasSubmenu ? (
        <NavLink to={item.path} className="block">
          {isExpanded ? content : (
            <Tooltip content={item.title} position="right">
              {content}
            </Tooltip>
          )}
        </NavLink>
      ) : (
        <>
          {isExpanded ? content : (
             <Tooltip content={item.title} position="right">
               {content}
             </Tooltip>
          )}
        </>
      )}

      {/* Submenu */}
      {hasSubmenu && isExpanded && (
        <div 
          className={cn(
            "ml-4 pl-2 border-l border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 ease-in-out",
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          )}
        >
          {item.submenu!.map((subItem, index) => (
            <NavLink
              key={index}
              to={subItem.path}
              className={({ isActive }) => cn(
                "block py-2 pl-4 text-sm rounded-md transition-colors duration-200",
                isActive
                  ? "text-primary-600 font-medium dark:text-primary-400"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
              )}
            >
              {subItem.title}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
};

import {
    LayoutDashboard,
    ShoppingBag,
    MessageSquare,
    Settings,
    User,
    FileText,
    Table,
    HelpCircle
} from "lucide-react";
import type { MenuSection } from "../types";

export const menuConfig: MenuSection[] = [
    {
        title: "Overview",
        items: [
            {
                title: "Dashboard",
                path: "/dashboard",
                icon: LayoutDashboard,
            },
            {
                title: "Products",
                path: "/products",
                icon: ShoppingBag,
                submenu: [
                    { title: "List", path: "/products/list" },
                    { title: "Add New", path: "/products/new" },
                    { title: "Categories", path: "/products/categories" },
                ],
            },
            {
                title: "Messages",
                path: "/messages",
                icon: MessageSquare,
            },
        ],
    },
    {
        title: "Management",
        items: [
            {
                title: "Tables",
                path: "/tables",
                icon: Table,
            },
            {
                title: "Forms",
                path: "/forms",
                icon: FileText,
            },
        ],
    },
    {
        title: "Account",
        items: [
            {
                title: "Profile",
                path: "/profile",
                icon: User,
            },
            {
                title: "Settings",
                path: "/settings",
                icon: Settings,
            },
            {
                title: "Help",
                path: "/help",
                icon: HelpCircle,
            },
        ],
    },
];

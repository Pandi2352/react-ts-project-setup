import type { LucideIcon } from "lucide-react";

export interface SubMenuItem {
    title: string;
    path: string;
}

export interface MenuItem {
    title: string;
    path?: string;
    icon: LucideIcon;
    submenu?: SubMenuItem[];
}

export interface MenuSection {
    title: string;
    items: MenuItem[];
}

export interface User {
    name: string;
    email: string;
    avatar: string;
}

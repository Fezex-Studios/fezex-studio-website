
import { NavigationItem } from "@/types/NavigationItem.type";
import { ROUTE_PATHS } from "@/lib/routes";

import {
    LayoutDashboard,
    KeyRound,
    Download,
    Settings,
} from "lucide-react";

export const protectedNav: NavigationItem[] = [
    {
        path: ROUTE_PATHS.ACCOUNT.DASHBOARD,
        label: "Dashboard",
        icon: LayoutDashboard,
        description: "Overview of your Fezex Studio account",
    },
    {
        path: ROUTE_PATHS.ACCOUNT.LICENSES,
        label: "My Licenses",
        icon: KeyRound,
        description: "Manage your product licenses and activations",
    },
    {
        path: ROUTE_PATHS.ACCOUNT.DOWNLOADS,
        label: "Downloads",
        icon: Download,
        description: "Access your purchased products and updates",
    },
    {
        path: ROUTE_PATHS.ACCOUNT.SETTINGS,
        label: "Account Settings",
        icon: Settings,
        description: "Manage your account and security preferences",
    },
];

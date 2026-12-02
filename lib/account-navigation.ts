import {
    LayoutDashboard,
    KeyRound,
    Download,
    Settings,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { ROUTE_PATHS } from "@/lib/routes";

export interface AccountMenuItem {
    label: string;
    icon: LucideIcon;
    path: string;
}

export const ACCOUNT_NAVIGATION: AccountMenuItem[] = [
    {
        label: "Dashboard",
        icon: LayoutDashboard,
        path: ROUTE_PATHS.ACCOUNT.DASHBOARD,
    },
    {
        label: "My Licenses",
        icon: KeyRound,
        path: ROUTE_PATHS.ACCOUNT.LICENSES,
    },
    {
        label: "Downloads",
        icon: Download,
        path: ROUTE_PATHS.ACCOUNT.DOWNLOADS,
    },
    {
        label: "Account Settings",
        icon: Settings,
        path: ROUTE_PATHS.ACCOUNT.SETTINGS,
    },
];
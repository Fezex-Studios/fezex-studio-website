import {NavigationItem} from "@/types/NavigationItem.type";
import {ROUTE_PATHS} from "@/lib/routes";

export const primaryNav: NavigationItem[] = [
    { path: ROUTE_PATHS.HOME, label: "Home"},
    { path: ROUTE_PATHS.GAME_KITS, label: "Game Kits"},
    { path: ROUTE_PATHS.SERVICES, label: "Services"},
    { path: ROUTE_PATHS.DEVELOPER_TOOLS, label: "Developer Tools"},
    { path: ROUTE_PATHS.DOCUMENTATION, label: "Documentation"},
    { path: ROUTE_PATHS.ABOUT, label: "About"},
];

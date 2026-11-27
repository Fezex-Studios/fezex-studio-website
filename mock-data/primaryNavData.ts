import {NavigationItem} from "@/types/NavigationItem.type";
import {ROUTE_PATHS} from "@/lib/routes";

export const primaryNav: NavigationItem[] = [
    { path: ROUTE_PATHS.COMPANY.HOME, label: "Home"},
    { path: ROUTE_PATHS.COMPANY.ABOUT,    label: "About Us"},
];
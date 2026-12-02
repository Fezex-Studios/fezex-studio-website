import {NavigationItem} from "@/types/NavigationItem.type";
import {Swords, Users, Video} from "lucide-react";
import {ROUTE_PATHS} from "@/lib/routes";

export const esportsNav: NavigationItem[] = [
    {
        path: ROUTE_PATHS?.TOURNAMENTS,
        label: "Tournament",
        icon: Swords,
        description: "Current & Upcoming Tournaments",
    },
    {
        path: ROUTE_PATHS?.TEAMS,
        label: "Teams",
        icon: Users,
        description: "Arsha Esports Teams",
    },
    {
        path: ROUTE_PATHS?.STREAMS,
        label: "Streams",
        icon: Video,
        description: "Events & Tournament Streams",
    },
];
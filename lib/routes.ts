// In your routes.ts file, make sure you have:
export const ROUTE_PATHS = {

    COMPANY: {
        HOME: "/",
        ABOUT: "/company/about-us",
        CONTACT: "/company/contact-us",
        PRIVACY: "/company/privacy-policy",
        NEWSUPDATES: "/company/news-updates",
        TOURNAMENTS: "/company/tournaments",
        TEAMS: "/company/esports-teams",
        STREAMS: "/arsha/streams",

    },
    SERVICES: {
        DEDICATED_HOSTING: "/services/dedicated-hosting",
        AXIOM_CORE: "/services/axiom-core"
    }
} as const;
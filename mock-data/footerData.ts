import { LinkItem } from "@/types/FooterLinkItem.type";


export const footerSections: Record<
    string,
    { title: string; links: LinkItem[] }
> = {
    company: {
        title: "Company",
        links: [
            { name: "About Fezex", href: "/about" },
            { name: "Our Team", href: "/team" },
            { name: "Careers", href: "/careers" },
            { name: "Contact", href: "/contact-us" },
        ],
    },

    products: {
        title: "Products",
        links: [
            { name: "Game Kits", href: "/game-kits" },
            { name: "Developer Tools", href: "/developer-tools" },
            { name: "Software", href: "/software" },
            { name: "Downloads", href: "/downloads" },
        ],
    },

    developers: {
        title: "Developers",
        links: [
            { name: "Documentation", href: "/documentation" },
            { name: "Game Kits", href: "/game-kits" },
            { name: "Developer Tools", href: "/developer-tools" },
            { name: "Downloads", href: "/downloads" },
            { name: "Support", href: "/support" },
        ],
    },

    resources: {
        title: "Resources",
        links: [
            { name: "Blog", href: "/blog" },
            { name: "About", href: "/about" },
            { name: "Our Team", href: "/team" },
            { name: "Contact", href: "/contact-us" },
        ],
    },

    legal: {
        title: "Legal",
        links: [
            { name: "Privacy Policy", href: "/privacy-policy" },
            { name: "Terms of Service", href: "/tos" },
        ],
    },
};

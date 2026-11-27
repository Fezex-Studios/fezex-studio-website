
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
            { name: "Careers", href: "/careers", badge: "Hiring" },
            { name: "Contact", href: "/contact-us" },
        ],
    },

    products: {
        title: "Products",
        links: [
            { name: "Game Kits", href: "/game-kits" },
            { name: "Developer Tools", href: "/developer-tools" },
            { name: "Software", href: "/software" },
            { name: "Product Roadmap", href: "/roadmap" },
        ],
    },

    developers: {
        title: "Developers",
        links: [
            { name: "Documentation", href: "/docs" },
            { name: "Getting Started", href: "/docs/getting-started" },
            { name: "Tutorials", href: "/tutorials" },
            { name: "Changelog", href: "/changelog" },
            { name: "Support", href: "/support" },
        ],
    },

    resources: {
        title: "Resources",
        links: [
            { name: "Blog", href: "/blog" },
            { name: "Engineering", href: "/engineering" },
            { name: "Community", href: "/community" },
            { name: "Downloads", href: "/downloads" },
        ],
    },

    legal: {
        title: "Legal",
        links: [
            { name: "Privacy Policy", href: "/privacy-policy" },
            { name: "Terms of Service", href: "/terms" },
            { name: "Cookie Policy", href: "/cookies" },
        ],
    },
};

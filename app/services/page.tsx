
import {
    Activity,
    Cloud,
    Database,
    Gauge,
    Rocket,
    Server,
    ShieldCheck,
} from "lucide-react";

import {
    FeatureCard,
    LinkButton,
    PageHero,
    PageSection,
    SectionHeading,
} from "@/components/site/PagePrimitives";

const services = [
    {
        icon: Server,
        title: "Game Server Hosting",
        description:
            "Host your multiplayer game servers on infrastructure built to support online gameplay, persistent worlds, and connected players.",
        href: "/game-hosting",
    },
    {
        icon: Cloud,
        title: "Backend & Cloud Infrastructure",
        description:
            "Run the backend systems behind your game with cloud infrastructure for online services, player data, and supporting systems.",
        href: "/cloud-infrastructure",
    },
    {
        icon: Rocket,
        title: "Deployment & Setup",
        description:
            "Get your game server environment configured and deployed, with the infrastructure setup needed to move toward live operations.",
        href: "/deployment",
    },
    {
        icon: Activity,
        title: "Server Management",
        description:
            "Manage your game infrastructure with ongoing operational support, server monitoring, and maintenance.",
        href: "/server-management",
    },
];

const infrastructureFeatures = [
    {
        icon: Gauge,
        title: "Performance",
        description:
            "Infrastructure configured with your game's performance requirements and workloads in mind.",
    },
    {
        icon: ShieldCheck,
        title: "Reliability",
        description:
            "Operational practices focused on maintaining stable and dependable online services.",
    },
    {
        icon: Database,
        title: "Scalability",
        description:
            "Infrastructure designed to accommodate changing workloads as your game and player community grow.",
    },
];

export default function ServicesPage() {
    return (
        <>
            <PageHero
                eyebrow="HOSTING & INFRASTRUCTURE"
                title="Infrastructure built for online games."
                description="From game server hosting to backend infrastructure and deployment, we help developers establish and operate the systems behind their online games."
            >
                <LinkButton href="/contact-us">
                    Discuss your requirements
                </LinkButton>
            </PageHero>

            <PageSection>
                <SectionHeading
                    eyebrow="OUR SERVICES"
                    title="The infrastructure behind your game."
                    description="Explore hosting and infrastructure services designed to support the technical foundations of multiplayer games and online experiences."
                />

                <div className="mt-10 grid gap-5 md:grid-cols-2">
                    {services.map((service) => (
                        <FeatureCard
                            key={service.title}
                            icon={service.icon}
                            title={service.title}
                            description={service.description}
                            href={service.href}
                        />
                    ))}
                </div>
            </PageSection>

            <PageSection className="border-t border-border/60">
                <SectionHeading
                    eyebrow="OUR APPROACH"
                    title="Designed around your infrastructure needs."
                    description="Every online game has different technical and operational requirements. Our approach focuses on the foundations needed to host and operate multiplayer experiences."
                />

                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {infrastructureFeatures.map((feature) => (
                        <FeatureCard
                            key={feature.title}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </div>
            </PageSection>

            <PageSection className="border-t border-border/60">
                <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 sm:p-10">
                    <div className="pointer-events-none absolute -right-24 -top-32 size-72 rounded-full bg-primary/[0.08] blur-[90px]" />

                    <div className="relative max-w-2xl">
                        <p className="text-xs font-semibold tracking-[0.18em] text-primary">
                            LET&apos;S TALK INFRASTRUCTURE
                        </p>

                        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                            Preparing to launch an online game?
                        </h2>

                        <p className="mt-3 leading-7 text-muted-foreground">
                            Tell us about your project, hosting requirements, and
                            infrastructure needs. Let's discuss how Fezex Studio can
                            support your game.
                        </p>

                        <div className="mt-7">
                            <LinkButton href="/contact-us">
                                Contact our team
                            </LinkButton>
                        </div>
                    </div>
                </div>
            </PageSection>
        </>
    );
}

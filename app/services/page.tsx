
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
            "Host your multiplayer game servers on infrastructure designed to support persistent worlds, player sessions, and online gameplay.",
        href: "/game-hosting",
    },
    {
        icon: Cloud,
        title: "Backend & Cloud Infrastructure",
        description:
            "Build the infrastructure behind your game with backend hosting and cloud-based services that support your online systems.",
        href: "/cloud-infrastructure",
    },
    {
        icon: Rocket,
        title: "Deployment & Setup",
        description:
            "Get your game server infrastructure configured and deployed, helping you move from development environments to live operations.",
        href: "/deployment",
    },
    {
        icon: Activity,
        title: "Server Management",
        description:
            "Keep your infrastructure organized and operational with ongoing server management, monitoring, and maintenance.",
        href: "/server-management",
    },
];

const infrastructureFeatures = [
    {
        icon: Gauge,
        title: "Performance",
        description:
            "Infrastructure configured with performance and operational requirements in mind.",
    },
    {
        icon: ShieldCheck,
        title: "Reliability",
        description:
            "Infrastructure practices focused on keeping your game services stable and dependable.",
    },
    {
        icon: Database,
        title: "Scalability",
        description:
            "Infrastructure designed to accommodate changing workloads and growing player communities.",

    },
];

export default function ServicesPage() {
    return (
        <>
            <PageHero
                eyebrow="HOSTING & INFRASTRUCTURE"
                title="Infrastructure built for online games."
                description="From game server hosting to backend infrastructure and deployment, we help game developers build and operate the systems that power their games."
            >
                <LinkButton href="/contact-us">
                    Discuss your requirements
                </LinkButton>
            </PageHero>

            <PageSection>
                <SectionHeading
                    eyebrow="OUR SERVICES"
                    title="The infrastructure behind your game."
                    description="Running an online game requires more than a game client. We provide hosting and infrastructure services to help developers deploy, operate, and maintain their online systems."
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
                    eyebrow="INFRASTRUCTURE APPROACH"
                    title="Built around the needs of your game."
                    description="Every online game has different infrastructure requirements. Our approach focuses on the operational foundations needed to run multiplayer experiences."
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
                    <div className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full bg-primary/[0.08] blur-[90px]" />

                    <div className="relative max-w-2xl">
                        <p className="text-xs font-semibold tracking-[0.18em] text-primary">
                            LET&apos;S TALK INFRASTRUCTURE
                        </p>

                        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                            Planning to launch an online game?
                        </h2>

                        <p className="mt-3 leading-7 text-muted-foreground">
                            Tell us about your project, infrastructure requirements, and
                            hosting needs. Let&#39;s discuss how Fezex Studio can help support
                            your game.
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

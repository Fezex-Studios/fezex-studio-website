import {
  BookOpen,
  LifeBuoy,
  Newspaper,
} from "lucide-react";

import {
  FeatureCard,
  LinkButton,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/site/PagePrimitives";

export default function ResourcesPage() {
  return (
      <>
        <PageHero
            eyebrow="RESOURCES"
            title="Everything you need to build."
            description="Find product documentation, developer support, and the latest updates for Fezex Studio products."
        >
          <LinkButton href="/resources/documentation" secondary>
            Browse documentation
          </LinkButton>
        </PageHero>

        <PageSection>
          <SectionHeading
              eyebrow="RESOURCE CENTER"
              title="Find what you're looking for."
              description="Access documentation, connect with our developer community, and stay up to date with Fezex Studio."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <FeatureCard
                icon={BookOpen}
                title="Product Documentation"
                description="Explore dedicated documentation websites for installation, configuration, tutorials, and technical references."
                href="/resources/documentation"
            />

            <FeatureCard
                icon={LifeBuoy}
                title="Developer Support"
                description="Connect with the Fezex Studio community on Discord for assistance, technical discussions, and troubleshooting."
                href="/support"
            />

            <FeatureCard
                icon={Newspaper}
                title="Changelog"
                description="Stay informed about new features, improvements, bug fixes, and changes across our products."
                href="/changelog"
            />
          </div>
        </PageSection>

        <PageSection className="border-t border-border/60">
          <div className="rounded-2xl border border-border bg-card p-8 sm:p-10">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary">
              BUILD WITH FEZEX
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              The tools and resources to bring your ideas to life.
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
              Explore our game development kits and developer tools, each
              designed to simplify workflows and help you build better software.
            </p>

            <div className="mt-6">
              <LinkButton href="/game-kits">
                Explore our products
              </LinkButton>
            </div>
          </div>
        </PageSection>
      </>
  );
}
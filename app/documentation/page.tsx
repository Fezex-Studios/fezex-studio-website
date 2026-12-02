
import {
  BookOpen,
  Download,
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
            description="Explore product documentation, releases, updates, and support resources to help you get the most out of Fezex Studio products."
        >
          <LinkButton href="/support" secondary>
            Get support
          </LinkButton>
        </PageHero>

        <PageSection>
          <SectionHeading
              eyebrow="RESOURCE CENTER"
              title="Find what you're looking for."
              description="Access the resources you need to explore, install, learn, and get help with Fezex Studio products."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <FeatureCard
                icon={BookOpen}
                title="Product Documentation"
                description="Explore dedicated documentation websites for installation, configuration, tutorials, and technical references."
                href={"/doc-lists"}
            />

            <FeatureCard
                icon={Download}
                title="Downloads & Releases"
                description="Find product downloads, available versions, release information, and updates."
                href={"/downloads"}
            />

            <FeatureCard
                icon={LifeBuoy}
                title="Support"
                description="Get assistance with product questions, technical issues, and troubleshooting."
                href={"/support"}
            />

            <FeatureCard
                icon={Newspaper}
                title="Changelog"
                description="Stay informed about new features, improvements, fixes, and changes across our products."
                href={"/channel-log"}
            />
          </div>
        </PageSection>

        <PageSection className="border-t border-border/60">
          <div className="rounded-2xl border border-border bg-card p-8 sm:p-10">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary">
              PRODUCT DOCUMENTATION
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              Every product has its own documentation.
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
              Our products have dedicated documentation websites designed
              around their individual features, workflows, and technical
              requirements. Visit the documentation for the product you're
              working with to find the information you need.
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

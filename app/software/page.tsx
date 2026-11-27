import { CodeXml, RefreshCcw, ShieldCheck } from "lucide-react";

import { FeatureCard, LinkButton, PageHero, PageSection, SectionHeading } from "@/components/site/PagePrimitives";

export default function SoftwarePage() {
  return <><PageHero eyebrow="REUSABLE SOFTWARE" title="Build once. Carry it forward." description="Modular software components and engineering solutions that reduce repeated work across a game development practice."><LinkButton href="/developer-tools" secondary>Explore developer tools</LinkButton></PageHero><PageSection><SectionHeading eyebrow="THE FOUNDATION" title="Systems that hold up as a project grows." description="Reusable software should create useful consistency while remaining clear enough for a team to adapt to its own work." /><div className="mt-10 grid gap-5 md:grid-cols-3"><FeatureCard icon={CodeXml} title="Clear contracts" description="Straightforward boundaries make components easier to understand and replace." /><FeatureCard icon={RefreshCcw} title="Repeatable patterns" description="Move proven work from one project to the next without starting over." /><FeatureCard icon={ShieldCheck} title="Maintainable choices" description="Favor understandable systems that remain useful after the first release." /></div></PageSection></>;
}

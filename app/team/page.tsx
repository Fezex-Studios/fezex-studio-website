import { Code2, Handshake, UsersRound } from "lucide-react";

import { FeatureCard, LinkButton, PageHero, PageSection, SectionHeading } from "@/components/site/PagePrimitives";

export default function TeamPage() {
  return <><PageHero eyebrow="THE TEAM" title="A studio built around developers." description="Fezex Studio brings together people who care about the details of game development and the quality of the systems behind it."><LinkButton href="/careers" secondary>See careers</LinkButton></PageHero><PageSection><SectionHeading eyebrow="OUR PEOPLE" title="Close to the work, focused on the outcome." description="The studio is growing around a simple belief: game developers deserve tools that respect their time, craft, and creative direction." /><div className="mt-10 grid gap-5 md:grid-cols-3"><FeatureCard icon={Code2} title="Engineers" description="Design and build dependable systems with a clear developer experience." /><FeatureCard icon={UsersRound} title="Game makers" description="Bring practical insight from the work of making and shipping games." /><FeatureCard icon={Handshake} title="Collaborators" description="Partner with teams to understand the context behind a technical problem." /></div></PageSection></>;
}

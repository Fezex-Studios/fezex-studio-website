import Link from "next/link";
import { ArrowUpRight, BookOpen, Code2, Layers3 } from "lucide-react";

import { FeatureCard, PageHero, PageSection, SectionHeading } from "@/components/site/PagePrimitives";

const notes = [
  { category: "ENGINEERING", title: "Designing systems that survive a second project", summary: "A durable foundation makes its assumptions visible and leaves clear extension points.", icon: Layers3 },
  { category: "WORKFLOWS", title: "The case for boring developer tools", summary: "The best tools reduce decisions and make a familiar task feel lighter.", icon: Code2 },
  { category: "STUDIO NOTES", title: "What we look for before building a kit", summary: "Reusable software starts with patterns that have already proved themselves in production.", icon: BookOpen },
];

export default function BlogPage() {
  return <><PageHero eyebrow="FEZEX JOURNAL" title="Notes from the build." description="Ideas, patterns, and practical observations from our work on tools and foundations for game development." /><PageSection><SectionHeading eyebrow="LATEST" title="Engineering notes for game makers." description="Short reads about reusable systems, developer experience, and the craft behind development tooling." /><div className="mt-10 grid gap-5 lg:grid-cols-3">{notes.map(({ category, title, summary, icon }) => <article key={title} className="group rounded-2xl border border-border/70 bg-card/70 p-6 transition-colors hover:border-primary/40"><p className="text-xs font-semibold tracking-[0.16em] text-primary">{category}</p><div className="mt-8"><FeatureCard icon={icon} title={title} description={summary} /></div><Link href="/contact-us" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">Discuss an idea <ArrowUpRight className="size-4" /></Link></article>)}</div></PageSection></>;
}

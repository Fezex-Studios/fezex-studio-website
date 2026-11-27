import { Scale } from "lucide-react";

import { PageHero, PageSection } from "@/components/site/PagePrimitives";

const sections = [
  ["Acceptance of these terms", "By accessing or using the Fezex Studio website, you agree to these Terms of Service. If you do not agree, do not use the site."],
  ["Website content", "The website and its content are provided for general information about Fezex Studio and its products. We may change, suspend, or discontinue any part of the site at any time."],
  ["Intellectual property", "Unless stated otherwise, the site’s text, graphics, branding, software, and other materials are owned by Fezex Studio or its licensors and are protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works from these materials without permission."],
  ["Acceptable use", "You may not use the site in a way that interferes with its operation, attempts to gain unauthorized access to systems or data, violates applicable law, or infringes the rights of others."],
  ["Third party links", "The site may link to third party websites. Fezex Studio does not control those sites and is not responsible for their content, policies, or availability."],
  ["Disclaimers and liability", "The site is provided on an as available basis. To the extent permitted by law, Fezex Studio disclaims warranties about the site and is not liable for indirect, incidental, special, consequential, or punitive damages arising from its use."],
  ["Changes and contact", "We may update these terms from time to time. Continuing to use the site after an update means you accept the revised terms. Questions can be sent to hello@fezexstudio.com."],
] as const;

export default function TermsOfServicePage() {
  return <><PageHero eyebrow="LEGAL" title="Terms of service" description="The terms that govern use of the Fezex Studio website." /><PageSection className="max-w-4xl"><div className="mb-10 flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-muted-foreground"><Scale className="size-5 shrink-0 text-primary" />Last updated: November 27, 2026</div><div className="space-y-10">{sections.map(([title, content]) => <section key={title}><h2 className="text-2xl font-semibold tracking-tight">{title}</h2><p className="mt-3 leading-8 text-muted-foreground">{content}</p></section>)}</div></PageSection></>;
}

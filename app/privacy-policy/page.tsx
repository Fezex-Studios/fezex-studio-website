import { ShieldCheck } from "lucide-react";

import { PageHero, PageSection } from "@/components/site/PagePrimitives";

const sections = [
  ["Information we collect", "We collect information you choose to provide when you contact Fezex Studio, including your name, email address, company or project information, and the contents of your message. We may also collect limited technical information that is routinely sent by a browser, such as device type, browser type, pages visited, and approximate location."],
  ["How we use information", "We use information to respond to inquiries, operate and improve the website, understand how the site is used, and protect the security of our services. We do not sell personal information."],
  ["Sharing information", "We may share information with service providers that help us operate the website or communicate with you. Those providers may use information only to perform services for us. We may also disclose information when required by law or when necessary to protect our rights, users, or services."],
  ["Cookies and analytics", "The website may use cookies or similar technologies to remember preferences and understand site usage. You can control cookies through your browser settings, though some features may not work as intended if cookies are disabled."],
  ["Your choices", "You may request access to, correction of, or deletion of personal information we hold about you, subject to applicable law. To make a request, email hello@fezexstudio.com."],
  ["Changes and contact", "We may update this policy as our website or services evolve. Material changes will be reflected on this page. For privacy questions, contact hello@fezexstudio.com."],
] as const;

export default function PrivacyPolicyPage() {
  return <><PageHero eyebrow="LEGAL" title="Privacy policy" description="How Fezex Studio handles information collected through this website." /><PageSection className="max-w-4xl"><div className="mb-10 flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-muted-foreground"><ShieldCheck className="size-5 shrink-0 text-primary" />Last updated: November 27, 2026</div><div className="space-y-10">{sections.map(([title, content]) => <section key={title}><h2 className="text-2xl font-semibold tracking-tight">{title}</h2><p className="mt-3 leading-8 text-muted-foreground">{content}</p></section>)}</div></PageSection></>;
}

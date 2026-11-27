import type { Metadata } from "next";

import { AxiomCoreV2Checkout } from "@/components/checkout/AxiomCoreV2Checkout";

export const metadata: Metadata = {
  title: "AxiomCoreV2 Checkout",
  description: "Purchase an AxiomCoreV2 commercial license.",
};

export default function AxiomCoreV2CheckoutPage() {
  return <AxiomCoreV2Checkout />;
}

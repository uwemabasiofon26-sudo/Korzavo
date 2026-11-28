import { Truck, Lock, FlaskConical, Layers } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { FREE_SHIPPING_THRESHOLD, formatNZD } from "@/lib/brand";

const ITEMS = [
  { icon: Truck, title: "Shipped within NZ", text: `Free over ${formatNZD(FREE_SHIPPING_THRESHOLD).replace(".00", "")} NZD` },
  { icon: Lock, title: "Secure checkout", text: "Payments processed by Stripe" },
  { icon: FlaskConical, title: "Clearly labelled", text: "Ingredients and amounts on every product page" },
  { icon: Layers, title: "Ready-made stacks", text: "A full routine in one click" },
];

export default function TrustStrip() {
  return (
    <section aria-label="Why shop with Korzavo" className="relative border-y border-av-teal/40 bg-av-teal/10">
      <ScrollReveal className="mx-auto grid max-w-[1400px] grid-cols-2 gap-px px-5 md:px-10 md:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-3 py-5 md:py-6 md:px-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-av-gold/40 bg-av-gold/10 text-av-gold">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] md:text-xs font-bold uppercase tracking-[0.15em] text-av-alloy">{title}</p>
              <p className="mt-0.5 text-[11px] md:text-xs text-av-alloy/60 leading-snug">{text}</p>
            </div>
          </div>
        ))}
      </ScrollReveal>
    </section>
  );
}

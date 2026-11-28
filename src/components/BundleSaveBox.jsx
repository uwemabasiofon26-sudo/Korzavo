import { Link } from "react-router-dom";
import { ArrowRight, Lock, Truck, FlaskConical } from "lucide-react";
import { formatNZD, FREE_SHIPPING_THRESHOLD } from "@/lib/brand";
import { stackSaving, stacksContaining } from "@/lib/pricing";

// Product-page prompt: stacks that include this product, with the real saving.
export function BundleSaveBox({ product, all }) {
  if (product.category === "stack") return null;
  const picks = stacksContaining(product.id, all)
    .map((s) => ({ s, ...stackSaving(s, all) }))
    .filter((x) => x.saving > 0)
    .sort((a, b) => b.saving - a.saving)
    .slice(0, 2);
  if (!picks.length) return null;
  return (
    <div className="border border-av-gold/30 bg-av-gold/5 p-5">
      <p className="text-[11px] uppercase tracking-[0.3em] text-av-gold">Bundle &amp; save</p>
      <div className="mt-3 space-y-3">
        {picks.map(({ s, saving }) => (
          <Link key={s.id} to={`/product/${s.slug}`} className="group flex items-center gap-4 border border-av-teal/40 bg-av-deep/60 p-3 transition hover:border-av-gold/60">
            <img src={s.image} alt="" loading="lazy" className="h-16 w-16 shrink-0 bg-av-teal/20 object-contain" />
            <div className="min-w-0 flex-1">
              <p className="font-display font-bold text-av-alloy group-hover:text-av-gold transition">{s.display_name || s.name}</p>
              <p className="text-xs text-av-alloy/60 truncate">{s.tagline}</p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
                <span className="font-display font-bold text-av-gold">{formatNZD(s.price)}</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-400">Save {formatNZD(saving)}</span>
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-av-alloy/40 transition group-hover:translate-x-1 group-hover:text-av-gold" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}

// Small reassurance row shown under the Add to Cart button.
export function ReassuranceRow() {
  const items = [
    { icon: Lock, text: "Secure checkout" },
    { icon: Truck, text: `Free shipping over ${formatNZD(FREE_SHIPPING_THRESHOLD).replace(".00", "")}` },
    { icon: FlaskConical, text: "Clearly labelled" },
  ];
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.15em] text-av-alloy/60">
      {items.map(({ icon: Icon, text }) => (
        <li key={text} className="inline-flex items-center gap-2">
          <Icon className="h-4 w-4 text-av-gold" aria-hidden="true" />
          {text}
        </li>
      ))}
    </ul>
  );
}

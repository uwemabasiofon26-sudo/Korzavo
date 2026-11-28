import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useProducts } from "@/hooks/useProducts";
import { formatNZD } from "@/lib/brand";
import { stackSaving } from "@/lib/pricing";

// Cart cross-sell: stacks that contain products already in the cart and are
// genuinely cheaper than buying the parts separately.
export default function StackUpsell() {
  const { items } = useCart();
  const { data: products } = useProducts();
  const all = products || [];
  const inCart = new Set(items.map((i) => i.productId));
  const picks = all
    .filter((s) => s.category === "stack" && !inCart.has(s.id) && (s.includes || []).some((inc) => inCart.has(inc.id)))
    .map((s) => ({ s, have: s.includes.filter((inc) => inCart.has(inc.id)).length, ...stackSaving(s, all) }))
    .filter((x) => x.saving > 0)
    .sort((a, b) => b.have - a.have || b.saving - a.saving)
    .slice(0, 2);
  if (!picks.length) return null;

  return (
    <div className="mt-8 border border-av-gold/30 bg-av-gold/5 p-5 md:p-6">
      <p className="text-[11px] uppercase tracking-[0.3em] text-av-gold">Complete your routine</p>
      <h2 className="mt-1 font-display text-xl md:text-2xl font-bold text-av-alloy">Save more with a stack</h2>
      <div className="mt-5 space-y-4">
        {picks.map(({ s, have, saving }) => (
          <Link
            key={s.id}
            to={`/product/${s.slug}`}
            className="group flex items-center gap-4 border border-av-teal/40 bg-av-deep/60 p-3 transition hover:border-av-gold/60"
          >
            <img src={s.image} alt="" loading="lazy" className="h-20 w-20 shrink-0 bg-av-teal/20 object-contain" />
            <div className="min-w-0 flex-1">
              <p className="font-display font-bold text-av-alloy group-hover:text-av-gold transition">{s.display_name || s.name}</p>
              <p className="mt-0.5 text-xs text-av-alloy/60">
                {have} of {s.includes.length} products already in your cart
              </p>
              <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
                <span className="font-display text-lg font-bold text-av-gold">{formatNZD(s.price)}</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-400">Save {formatNZD(saving)} vs buying separately</span>
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-av-alloy/40 transition group-hover:translate-x-1 group-hover:text-av-gold" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}

import { Truck } from "lucide-react";

// Shipping is free in New Zealand on every order (see Shipping policy).
export default function FreeShippingBar() {
  return (
    <div className="mt-8 border border-av-teal/40 bg-av-teal/10 p-4 md:p-5" role="status">
      <p className="flex items-center gap-2.5 text-sm text-av-alloy">
        <Truck className="h-5 w-5 shrink-0 text-av-gold" aria-hidden="true" />
        <span><strong className="text-emerald-400">Free shipping in New Zealand</strong> on every order.</span>
      </p>
    </div>
  );
}

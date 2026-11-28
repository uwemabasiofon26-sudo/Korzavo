import { Link } from "react-router-dom";
import { Truck, PartyPopper } from "lucide-react";
import { motion } from "framer-motion";
import { FREE_SHIPPING_THRESHOLD, formatNZD } from "@/lib/brand";

// Progress toward the free-shipping threshold (see Shipping policy).
export default function FreeShippingBar({ subtotal }) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const unlocked = remaining === 0;
  return (
    <div className="mt-8 border border-av-teal/40 bg-av-teal/10 p-4 md:p-5" role="status" aria-live="polite">
      <div className="flex items-center justify-between gap-4 text-sm">
        <p className="flex items-center gap-2.5 text-av-alloy">
          {unlocked ? <PartyPopper className="h-5 w-5 text-emerald-400" aria-hidden="true" /> : <Truck className="h-5 w-5 text-av-gold" aria-hidden="true" />}
          {unlocked ? (
            <span><strong className="text-emerald-400">You’ve unlocked free shipping.</strong></span>
          ) : (
            <span>You’re <strong className="text-av-gold">{formatNZD(remaining)}</strong> away from free shipping</span>
          )}
        </p>
        {!unlocked && (
          <Link to="/shop" className="hidden sm:block text-[11px] uppercase tracking-[0.2em] text-av-alloy/60 hover:text-av-gold transition">
            Add more
          </Link>
        )}
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-av-teal/40">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={unlocked ? "h-full rounded-full bg-emerald-400" : "h-full rounded-full bg-gradient-to-r from-av-gold to-av-red"}
        />
      </div>
    </div>
  );
}

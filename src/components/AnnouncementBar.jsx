import { Link } from "react-router-dom";
import { Truck, ArrowRight } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import { FREE_SHIPPING_THRESHOLD, formatNZD } from "@/lib/brand";
import { maxStackSaving } from "@/lib/pricing";
import { cn } from "@/lib/utils";

// Slim bar above the header. Figures come from live data, so it never overstates a saving.
export default function AnnouncementBar({ collapsed }) {
  const { data: products } = useProducts();
  const maxSave = maxStackSaving(products || []);
  return (
    <div
      className={cn(
        "overflow-hidden bg-av-red text-white transition-all duration-300",
        collapsed ? "max-h-0 opacity-0" : "max-h-8 opacity-100"
      )}
    >
      <div className="mx-auto flex h-8 max-w-[1400px] items-center justify-center gap-x-6 px-5 text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap">
        <span className="inline-flex items-center gap-2">
          <Truck className="h-3.5 w-3.5" aria-hidden="true" />
          Free shipping over {formatNZD(FREE_SHIPPING_THRESHOLD).replace(".00", "")} NZD
        </span>
        {maxSave >= 1 && (
          <Link to="/stack" className="hidden sm:inline-flex items-center gap-1.5 hover:underline underline-offset-4">
            Save up to {formatNZD(maxSave).replace(".00", "")} with a stack <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}

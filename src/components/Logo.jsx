import { Image } from "@/components/ui/image";
import { LOGO_URL, LOGO_FULL_URL } from "@/lib/brand";
import { cn } from "@/lib/utils";

// `variant="full"` includes the "Built for strength. Driven by purpose." tagline.
export default function Logo({ className, imgClassName, variant = "mark" }) {
  const full = variant === "full";
  return (
    <div className={cn("flex items-center", className)}>
      <Image
        src={full ? LOGO_FULL_URL : LOGO_URL}
        alt="KORZAVO"
        fittingType="fit"
        className={cn(full ? "h-[54px] md:h-[64px] w-auto" : "h-[34px] md:h-[44px] w-auto drop-shadow-[0_0_14px_rgba(53,214,255,0.35)]", imgClassName)}
      />
    </div>
  );
}

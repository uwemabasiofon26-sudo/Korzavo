import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import { perServing, stackSaving } from "@/lib/pricing";
import { Image } from "@/components/ui/image";
import { formatNZD } from "@/lib/brand";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.image,
      price: product.price,
      purchaseType: "one_time",
    });
  };

  const { data: all } = useProducts();
  const saving = product.category === "stack" ? stackSaving(product, all || []).saving : 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col card-lift"
    >
      <Link to={`/product/${product.slug}`} className="relative block overflow-hidden frame-corner">
        {saving > 0 && (
          <span className="absolute left-3 top-3 z-10 bg-av-red px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-white shadow-lg">
            Save {formatNZD(saving)}
          </span>
        )}
        <div className="aspect-[4/5] overflow-hidden bg-av-teal/20">
          {product.category === "stack" ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <Image
              src={product.image}
              alt={product.name}
              fittingType="fill"
              className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}
        </div>
      </Link>

      <div className="mt-4 flex flex-col gap-3">
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-display text-base md:text-xl font-bold tracking-tight text-av-alloy group-hover:text-av-gold transition-colors">
            {product.name}
          </h3>
          {/* Category label: text-av-alloy/80 (not /60) to keep contrast
              readable on the dark background for low-vision users. */}
          <p className="text-xs md:text-sm text-av-alloy/80 mt-1">{product.tagline}</p>
          {perServing(product) && (
            <p className="mt-1.5 text-[11px] text-av-alloy/60">≈ {formatNZD(perServing(product))} per serving</p>
          )}
          {product.compare_at_price && product.compare_at_price > product.price && (
            <p className="mt-1.5 text-[11px] uppercase tracking-[0.15em]">
              <span className="text-av-alloy/40 line-through">{formatNZD(product.compare_at_price)}</span>
              <span className="ml-2 text-emerald-400 font-semibold">Launch Price</span>
            </p>
          )}
        </Link>

        {product.inStock === false ? (
          <div className="w-full rounded-full border border-av-teal/60 bg-av-teal/10 py-2.5 text-center text-[10px] sm:text-xs uppercase tracking-[0.15em] font-bold text-av-alloy/60">
            Out of Stock
          </div>
        ) : (
          <button
            onClick={handleAdd}
            className="w-full rounded-full bg-av-red text-white cta-glow py-2.5 text-[10px] sm:text-xs uppercase tracking-[0.15em] font-bold hover:brightness-110 transition"
          >
            Add to Cart · {formatNZD(product.price)}
          </button>
        )}
      </div>
    </motion.article>
  );
}

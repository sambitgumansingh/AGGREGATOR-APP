import { Link } from "react-router-dom";
import { ArrowRight, Tag } from "lucide-react";

export default function ProductCard({ product }) {
  const lowestPrice = Math.min(...product.prices.map((p) => p.price));

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5
                    hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
      <img
        src={product.image || "https://placehold.co/300x200?text=No+Image"}
        alt={product.name}
        className="w-full h-44 object-contain rounded-lg bg-slate-50 mb-4"
      />
      <h3 className="font-display font-semibold text-slate-800 text-base leading-snug mb-1 line-clamp-2">
        {product.name}
      </h3>
      <p className="text-xs text-slate-400 mb-3">{product.category}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-accent font-bold text-lg">
          <Tag size={15} />
          ₹{lowestPrice.toLocaleString()}
          <span className="text-xs text-slate-400 font-normal ml-1">lowest</span>
        </div>
        <Link
          to={`/product/${product._id}`}
          className="flex items-center gap-1 text-brand-500 hover:text-brand-600
                     text-sm font-medium transition-colors"
        >
          Compare <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
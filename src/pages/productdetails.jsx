import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/priceApi";
import PriceTable from "../components/PriceTable";
import LoadingSpinner from "../components/LoadingSpinner";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductById(id)
      .then(setProduct)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!product) return <p className="text-center py-20 text-slate-400">Product not found.</p>;

  const lowestPrice = Math.min(...product.prices.map((p) => p.price));

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8 mb-10">
        <img
          src={product.image || "https://placehold.co/300x300?text=No+Image"}
          alt={product.name}
          className="w-full md:w-64 h-64 object-contain rounded-2xl bg-slate-50 border border-slate-200 p-4"
        />
        <div className="flex-1">
          <span className="text-xs text-slate-400 uppercase tracking-widest">{product.category}</span>
          <h1 className="font-display text-3xl font-bold text-slate-900 mt-1 mb-4 leading-tight">
            {product.name}
          </h1>
          <div className="text-4xl font-display font-bold text-accent mb-1">
            ₹{lowestPrice.toLocaleString()}
          </div>
          <p className="text-slate-400 text-sm">Lowest price across {product.prices.length} stores</p>
          <p className="mt-4 text-slate-600 text-sm leading-relaxed">{product.description}</p>
        </div>
      </div>

      <h2 className="font-display text-xl font-bold text-slate-800 mb-4">Price Comparison</h2>
      <PriceTable prices={product.prices} />
    </div>
  );
}
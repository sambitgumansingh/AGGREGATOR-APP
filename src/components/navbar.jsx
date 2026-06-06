import { Link } from "react-router-dom";
import { TrendingUp } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <TrendingUp className="text-brand-500" size={24} />
          <span className="font-display text-xl font-bold text-brand-900">
            PriceSnap
          </span>
        </Link>
        <div className="flex gap-6 text-sm font-medium text-slate-600">
          <Link to="/" className="hover:text-brand-500 transition-colors">Home</Link>
          <Link to="/search" className="hover:text-brand-500 transition-colors">Search</Link>
        </div>
      </div>
    </nav>
  );
}
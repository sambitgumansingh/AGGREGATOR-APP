import SearchBar from "../components/searchBar";
import { Zap, BarChart2, RefreshCw } from "lucide-react";

const features = [
  { icon: <Zap size={22} />, title: "Instant Comparison", desc: "Compare prices across all major stores in seconds." },
  { icon: <BarChart2 size={22} />, title: "Price History", desc: "See how prices have changed over time." },
  { icon: <RefreshCw size={22} />, title: "Live Updates", desc: "Prices refreshed regularly from real stores." },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-900 to-brand-600 text-white py-24 px-4 text-center">
        <h1 className="font-display text-5xl font-bold mb-4 leading-tight">
          Find the <span className="text-accent">Best Price</span><br />Every Time
        </h1>
        <p className="text-brand-50 text-lg mb-10 font-body font-light">
          Compare prices from Amazon, Flipkart, Croma & more — instantly.
        </p>
        <div className="flex justify-center">
          <SearchBar />
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200 p-6 text-center hover:shadow-md transition-shadow">
            <div className="text-brand-500 flex justify-center mb-3">{f.icon}</div>
            <h3 className="font-display font-bold text-slate-800 mb-2">{f.title}</h3>
            <p className="text-slate-500 text-sm font-body">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
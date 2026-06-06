import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

export default function SearchBar({ initialQuery = "" }) {
  const [query, setQuery] = useState(initialQuery);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="flex w-full max-w-2xl">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a product (e.g. iPhone 15, Nike Air Max...)"
        className="flex-1 px-5 py-3 rounded-l-xl border border-slate-300
                   focus:outline-none focus:ring-2 focus:ring-brand-500
                   text-slate-800 font-body text-sm"
      />
      <button
        type="submit"
        className="bg-brand-500 hover:bg-brand-600 text-white px-6 py-3
                   rounded-r-xl transition-colors flex items-center gap-2
                   font-medium text-sm"
      >
        <Search size={18} />
        Search
      </button>
    </form>
  );
}
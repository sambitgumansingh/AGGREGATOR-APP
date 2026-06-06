import { useSearchParams } from "react-router-dom";
import { searchProducts } from "../api/priceApi";
import ProductCard from "../components/productcart";
import SearchBar from "../components/searchbar";
import LoadingSpinner from "../components/LoadingSpinner";


export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    setError("");
    searchProducts(query)
      .then(setProducts)
      .catch(() => setError("Failed to fetch results. Is the backend running?"))
      .finally(() => setLoading(false));
  }, [query]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8 flex justify-center">
        <SearchBar initialQuery={query} />
      </div>
      <p className="text-slate-500 text-sm mb-6">
        {!loading && `${products.length} results for `}
        <span className="font-semibold text-slate-800">"{query}"</span>
      </p>

      {loading && <LoadingSpinner />}
      {error && <p className="text-red-500 text-center">{error}</p>}
      {!loading && !error && products.length === 0 && (
        <p className="text-center text-slate-400 py-20">No products found.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
}
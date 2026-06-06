import { ExternalLink } from "lucide-react";

export default function PriceTable({ prices }) {
  const sorted = [...prices].sort((a, b) => a.price - b.price);

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
          <tr>
            <th className="px-5 py-3 text-left">Store</th>
            <th className="px-5 py-3 text-right">Price</th>
            <th className="px-5 py-3 text-right">Availability</th>
            <th className="px-5 py-3 text-right">Link</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {sorted.map((item, i) => (
            <tr
              key={i}
              className={`${i === 0 ? "bg-green-50" : "bg-white"} hover:bg-slate-50 transition-colors`}
            >
              <td className="px-5 py-4 font-medium text-slate-800 flex items-center gap-2">
                {i === 0 && (
                  <span className="text-[10px] bg-green-500 text-white px-2 py-0.5 rounded-full font-bold">
                    BEST
                  </span>
                )}
                {item.store}
              </td>
              <td className="px-5 py-4 text-right font-bold text-slate-900">
                ₹{item.price.toLocaleString()}
              </td>
              <td className="px-5 py-4 text-right">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    item.available
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {item.available ? "In Stock" : "Out of Stock"}
                </span>
              </td>
              <td className="px-5 py-4 text-right">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-500 hover:text-brand-600 inline-flex items-center gap-1"
                >
                  Visit <ExternalLink size={13} />
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
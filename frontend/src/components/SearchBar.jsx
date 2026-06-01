import { Search } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full sm:max-w-sm">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-md border border-slate-300 bg-white py-2 pl-10 pr-3 text-sm outline-none transition focus:border-healthcare-500 focus:ring-2 focus:ring-healthcare-100"
        placeholder="Search by name or email"
        type="search"
      />
    </div>
  );
}

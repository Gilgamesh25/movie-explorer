const SearchBar = ({ value, onChange }) => {
  return (
    <label className="block w-full">
      <span className="mb-2 block text-sm font-medium text-slate-300">
        Search title
      </span>
      <input
        type="text"
        placeholder="Batman, Interstellar, Parasite..."
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-white/10 bg-white px-4 py-4 text-base font-semibold text-slate-950 shadow-xl shadow-black/20 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-amber-300 focus:ring-4 focus:ring-amber-300/20"
      />
    </label>
  );
};

export default SearchBar;

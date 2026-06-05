import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/85 px-5 py-4 text-white backdrop-blur sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <NavLink to="/" className="text-base font-bold tracking-wide">
          Movie Explorer
        </NavLink>

        <NavLink
          to="/watchlist"
          className={({ isActive }) =>
            `rounded-md px-3 py-2 text-sm font-semibold transition ${
              isActive
                ? "bg-amber-300 text-slate-950"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`
          }
        >
          Watchlist
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;

import Icon from "./icons";

const links = [
  { label: "Overview", href: "#overview" },
  { label: "Transactions", href: "#transactions" },
  { label: "Add transaction", href: "#add-transaction" },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a
          href="#overview"
          className="group flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/25 transition-transform duration-300 group-hover:-rotate-6">
            <Icon name="wallet" className="h-5.5 w-5.5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-extrabold tracking-tight text-slate-950">
              Expenser
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-slate-500 sm:block">
              EXPENSE MANAGER
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-6">
          <ul className="hidden items-center gap-1 text-sm font-medium text-slate-600 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3.5 py-2 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 lg:inline-flex">
            <Icon name="lock" className="h-3.5 w-3.5" strokeWidth={2.2} />
            Local-first · saved in your browser
          </span>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

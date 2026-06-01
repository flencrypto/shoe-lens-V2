import Link from "next/link";

const links = [
  ["Dashboard", "/dashboard"],
  ["Capture", "/products/new"],
  ["Inventory", "/inventory"],
  ["Connectors", "/connectors"],
  ["Settings", "/settings"],
] as const;

export const Sidebar = () => (
  <aside className="w-full border-b border-zinc-200 p-4 md:w-56 md:border-b-0 md:border-r">
    <div className="mb-3 text-lg font-semibold">SOLELENS</div>
    <nav className="flex flex-wrap gap-2 md:flex-col">
      {links.map(([label, href]) => (
        <Link key={href} href={href} className="rounded px-2 py-1 text-sm hover:bg-zinc-100">
          {label}
        </Link>
      ))}
    </nav>
  </aside>
);

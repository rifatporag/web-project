"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiBell, FiMapPin, FiHome, FiBarChart2, FiList } from "react-icons/fi";

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: <FiHome />, badge: null },
  { label: "All Pets", href: "/admin/all-pets", icon: <FiList />, badge: null },
  { label: "Shelters", href: "/admin/shelters", icon: <FiMapPin />, badge: null },
  { label: "Analytics", href: "/admin/analytics", icon: <FiBarChart2 />, badge: null },
  { label: "Adoption Tracking", href: "/admin/adoption-tracking", icon: <FiBell />, badge: 8 },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-72 max-w-[300px] flex-col border-r border-[#dce7e2] bg-white/80 backdrop-blur shadow-lg shadow-emerald-100/40 rounded-tr-3xl">
      <div className="px-5 pt-6 pb-5 border-b border-[#e8f0eb]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#e7f8ff] text-[#0ea5e9] flex items-center justify-center text-xl">🐾</div>
            <div>
              <p className="text-base font-bold text-[#0f3526]">Paw Match</p>
              <p className="text-xs text-gray-500">Adoption hub</p>
            </div>
          </div>
          <button className="h-9 w-9 rounded-lg border border-[#e1e9e4] flex items-center justify-center text-gray-500 hover:text-[#0f3526]">
            <FiBell />
          </button>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-2 text-sm font-semibold">
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center justify-between rounded-2xl px-3 py-3 transition shadow-[inset_0_0_0_1px_#e6f2ee] hover:-translate-y-[1px] hover:shadow-[0_10px_30px_-18px_rgba(16,185,129,0.9)] ${active ? 'bg-gradient-to-r from-[#d7f7eb] via-[#cff1ff] to-[#e6fbff] text-[#0f5132] shadow-[inset_0_0_0_2px_#b5ecff]' : 'bg-white/80 text-[#0f3526]'}`}
            >
              <div className="flex items-center gap-3">
                <span className={`h-9 w-9 rounded-xl flex items-center justify-center shadow-inner ${active ? 'bg-white text-[#0ea5e9]' : 'bg-[#f3f7f5] text-gray-500'}`}>{item.icon}</span>
                <span>{item.label}</span>
              </div>
              {item.badge ? (
                <span className="min-w-[28px] px-2 py-1 rounded-full bg-[#0ea5e9] text-white text-xs font-bold text-center">{item.badge}</span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      {/* Footer removed per request */}
    </aside>
  );
}

import type { ReactNode } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#e7f6ef] via-[#dff4ea] to-[#d1eadf] text-gray-900 flex overflow-x-hidden overflow-y-visible">
      <div className="pointer-events-none absolute -top-24 -right-10 h-72 w-72 rounded-full bg-gradient-to-br from-[#22c55e]/25 via-[#0ea5e9]/25 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute top-32 -left-16 h-64 w-64 rounded-full bg-gradient-to-br from-[#6ee7b7]/25 via-[#a5f3fc]/25 to-transparent blur-3xl" />
      <AdminSidebar />
      <div className="flex-1 flex flex-col relative z-0">{children}</div>
    </div>
  );
}

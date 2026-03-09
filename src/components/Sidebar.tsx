"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/salary-review", label: "Salary Reviews", icon: "💰" },
  { href: "/mbo", label: "MBO Reviews", icon: "🎯" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-4 flex flex-col">
      <div className="mb-8 px-2">
        <h1 className="text-xl font-bold">CompFlow</h1>
        <p className="text-slate-400 text-sm">Compensation Workflow</p>
      </div>
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-slate-700 pt-4 px-2">
        <p className="text-sm text-slate-400">Logged in as</p>
        <p className="text-sm font-medium">Jan Nowak</p>
        <p className="text-xs text-slate-500">HR Manager</p>
      </div>
    </aside>
  );
}

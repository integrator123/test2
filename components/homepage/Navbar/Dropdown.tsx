"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { MenuItem } from "./MenuItem";
import { useAuth } from "@/lib/authcontext";
import { hasPermission } from "@/lib/permissionHelper";

export default function Dropdown({ items }: { items: MenuItem[] }) {
  const { user } = useAuth();
  const [openLabel, setOpenLabel] = useState<string | null>(null);

  if (!user) return null;

  return (
    <div className="min-w-[260px] rounded-xl bg-white border border-gray-200 shadow-xl p-1">
      {items.map((item) => {
        // 🔐 Permission check
        if (!hasPermission(user, item.permission)) return null;

        const hasChildren = !!item.children;
        const isOpen = openLabel === item.label;

        return (
          <div key={item.label} className="relative">
            {/* =====================
               PARENT (OPENS MENU)
            ===================== */}
            {hasChildren ? (
              <button
                type="button"
                onClick={() =>
                  setOpenLabel(isOpen ? null : item.label)
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:outline-none"
              >
                {item.label}
                <ChevronRight
                  size={16}
                  className={`transition-transform ${
                    isOpen ? "rotate-90" : ""
                  }`}
                />
              </button>
            ) : (
              /* =====================
                 LEAF (NAVIGATES)
              ===================== */
              <Link
                href={item.href!}
                className="block rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              >
                {item.label}
              </Link>
            )}

            {/* =====================
                SUB MENU (LEFT)
            ===================== */}
            {hasChildren && isOpen && (
              <div className="absolute top-0 right-full mr-2">
                <Dropdown items={item.children!} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

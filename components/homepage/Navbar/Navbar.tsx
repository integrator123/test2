"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Dropdown from "./Dropdown";
import { NAV_MENU } from "./MenuItem";
import UserAvatar from "./UseAvatar";

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur border-b border-gray-200"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-gray-900 hover:opacity-90"
          >
            My<span className="text-blue-600">Org</span>
          </Link>

          {/* Center Menu */}
          <div className="hidden md:flex items-center gap-2">
            {NAV_MENU.map((menu) => {
              const isActive = activeMenu === menu.label;

              return (
                <div key={menu.label} className="relative">
                  <button
                    onClick={() =>
                      setActiveMenu(isActive ? null : menu.label)
                    }
                    className={`
                      group flex items-center gap-1.5 rounded-lg px-4 py-2
                      text-sm font-medium transition-all
                      ${
                        isActive
                          ? "bg-blue-50 text-blue-600"
                          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      }
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
                    `}
                  >
                    {menu.label}
                    <ChevronDown
                      size={16}
                      className={`
                        transition-transform duration-200
                        ${isActive ? "rotate-180" : "rotate-0"}
                      `}
                    />
                  </button>

                  {/* Dropdown */}
                  {isActive && menu.children && (
                    <div className="absolute left-0 top-full mt-2">
                      <Dropdown items={menu.children} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* User Avatar */}
          <UserAvatar />
        </div>
      </div>
    </nav>
  );
}

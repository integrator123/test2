"use client";

import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/lib/authcontext";

export default function UserAvatar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!user) return null;

  return (
    <div ref={ref} className="relative">
      {/* Avatar */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="w-9 h-9 rounded-full bg-gray-800 text-white flex items-center justify-center font-medium focus:outline-none"
      >
        {user.name.charAt(0)}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 bg-white shadow-xl rounded-lg p-4 min-w-[260px] z-50">
          <p className="font-semibold">{user.name}</p>
          <p className="text-sm text-gray-500 mb-2">
            {user.designation}
          </p>

          <div className="mb-2">
            <p className="text-sm font-medium">Roles</p>
            <p className="text-xs text-gray-600">
              {user.roles.join(", ")}
            </p>
          </div>

          <div className="mb-3">
            <p className="text-sm font-medium">Permissions</p>
            <ul className="text-xs list-disc ml-4 text-gray-600">
              {user.permissions.map((perm) => (
                <li key={perm}>{perm}</li>
              ))}
            </ul>
          </div>

          <button
            onClick={() => {
              setOpen(false);
              logout();
            }}
            className="w-full text-sm bg-red-600 text-white py-1.5 rounded-md hover:bg-red-700 focus:outline-none
  focus-visible:ring-2
  focus-visible:ring-blue-500
  focus-visible:ring-offset-2"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

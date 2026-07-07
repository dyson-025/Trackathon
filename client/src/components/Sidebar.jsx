import React from "react";
import { Home, ListMusic, Settings, LogOut, X } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar({ isOpen, setIsOpen }) {
  const navItems = [
    {
      name: "Dashboard",
      icon: Home,
      path: "/dashboard",
    },
    {
      name: "Library",
      icon: ListMusic,
      path: "/library",
    },
    {
      name: "Settings",
      icon: Settings,
      path: "/settings",
    },
  ];

  const navigate = useNavigate();

  return (
    <>
      {/* Background Overlay when Sidebar is open */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sliding Sidebar Panel */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 border-r border-neutral-950/60 bg-neutral-950/40 backdrop-blur-2xl flex flex-col justify-between p-6 transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="space-y-8">
          {/* Header Panel Controls */}
          <div className="flex items-center justify-between px-2">
            <span className="text-sm font-bold tracking-wider text-neutral-400 uppercase">
              Navigation
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Links */}
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? "bg-neutral-900/60 border border-neutral-800 text-neutral-100"
                        : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900/30"
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </NavLink>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}

"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  ChevronDown,
  LogOut,
  User,
  Bell,
  Search,
} from "lucide-react";
import { useAuth } from "@/app/providers/AuthProvider";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <nav
      className="sticky top-0 z-50 flex items-center gap-4 px-6 py-3"
      style={{
        background: "rgba(15, 15, 26, 0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(108, 99, 255, 0.15)",
      }}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 mr-4">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow shadow-violet-500/30">
          <BookOpen className="text-white w-4 h-4" />
        </div>
        <span className="text-lg font-bold text-white tracking-tight hidden sm:block">
          Tutor<span className="text-violet-400">Space</span>
        </span>
      </Link>

      {/* Nav links */}
      <div className="hidden md:flex items-center gap-1">
        <Link
          href="/"
          className="px-4 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all"
        >
          คอร์สทั้งหมด
        </Link>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search bar */}
      <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-gray-500 cursor-text"
        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <Search className="w-4 h-4" />
        <span className="pr-16 text-xs">ค้นหาคอร์ส…</span>
      </div>

      {/* Bell */}
      <button className="relative p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-violet-500" />
      </button>

      {/* User Dropdown */}
      <div className="relative" ref={dropRef}>
        <button
          onClick={() => setDropdownOpen((p) => !p)}
          className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-white/5 transition-all"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-violet-500/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={user?.avatar ?? ""}
              alt={user?.name ?? "User"}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="hidden sm:block text-sm font-medium text-white max-w-24 truncate">
            {user?.name}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
          />
        </button>

        {/* Dropdown Menu */}
        {dropdownOpen && (
          <div
            className="absolute right-0 top-full mt-2 w-52 rounded-xl py-2 shadow-2xl"
            style={{
              background: "rgba(26, 26, 46, 0.95)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(108, 99, 255, 0.2)",
            }}
          >
            <div className="px-4 py-2 border-b border-white/10 mb-1">
              <p className="text-xs text-gray-500">เข้าสู่ระบบในชื่อ</p>
              <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            </div>
            <button
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-all"
            >
              <User className="w-4 h-4" />
              โปรไฟล์ของฉัน
            </button>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all"
            >
              <LogOut className="w-4 h-4" />
              ออกจากระบบ
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

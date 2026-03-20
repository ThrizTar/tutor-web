"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/providers/AuthProvider";
import { Eye, EyeOff, Mail, Lock, BookOpen, Loader2 } from "lucide-react";

export default function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("student@tutor.com");
  const [password, setPassword] = useState("password123");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    startTransition(() => {
      const ok = login(email.trim(), password);
      if (ok) {
        router.push("/");
      } else {
        setError("อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง");
      }
    });
  };

  return (
    <div className="w-full max-w-md">
      {/* Logo */}
      <div className="flex items-center gap-2 justify-center mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg shadow-violet-500/30">
          <BookOpen className="text-white w-5 h-5" />
        </div>
        <span className="text-2xl font-bold text-white tracking-tight">
          Tutor<span className="text-violet-400">Space</span>
        </span>
      </div>

      {/* Card */}
      <div
        className="rounded-2xl p-8 shadow-2xl"
        style={{
          background: "rgba(26, 26, 46, 0.8)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(108, 99, 255, 0.25)",
        }}
      >
        <h1 className="text-2xl font-bold text-white mb-1">ยินดีต้อนรับกลับมา 👋</h1>
        <p className="text-gray-400 text-sm mb-7">
          เข้าสู่ระบบเพื่อเริ่มเรียนต่อ
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              อีเมล
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="กรอกอีเมลของคุณ"
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all duration-200 focus:ring-2"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  // @ts-expect-error custom focus ring via style
                  "--tw-ring-color": "#6c63ff",
                }}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              รหัสผ่าน
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="กรอกรหัสผ่าน"
                required
                className="w-full pl-10 pr-12 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all duration-200 focus:ring-2"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              />
              <button
                type="button"
                onClick={() => setShowPw((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-lg px-4 py-3 text-sm text-red-400 bg-red-500/10 border border-red-500/20">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3 rounded-xl font-semibold text-white text-sm transition-all duration-200 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
            style={{
              background: isPending
                ? "rgba(108,99,255,0.5)"
                : "linear-gradient(135deg, #6c63ff, #a78bfa)",
              boxShadow: isPending ? "none" : "0 4px 24px rgba(108,99,255,0.4)",
            }}
          >
            {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
            {isPending ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
          </button>
        </form>

        {/* Hint */}
        <div className="mt-6 p-4 rounded-xl text-xs text-gray-500 space-y-1" style={{ background: "rgba(255,255,255,0.03)" }}>
          <p className="font-medium text-gray-400">🔑 ข้อมูลทดสอบ</p>
          <p>Email: <span className="text-violet-400">student@tutor.com</span></p>
          <p>Password: <span className="text-violet-400">password123</span></p>
        </div>
      </div>
    </div>
  );
}

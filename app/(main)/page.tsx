"use client";

import { useState } from "react";
import { MOCK_COURSES, CATEGORIES } from "@/lib/data";
import CourseCard from "@/components/CourseCard";
import { Rocket, TrendingUp, Grid3x3 } from "lucide-react";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? MOCK_COURSES
      : MOCK_COURSES.filter((c) => c.category === activeCategory);

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      {/* Hero Header */}
      <div
        className="relative rounded-3xl mb-10 p-8 md:p-12 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgba(108,99,255,0.3) 0%, rgba(167,139,250,0.15) 50%, rgba(15,15,26,0.8) 100%)",
          border: "1px solid rgba(108,99,255,0.2)",
        }}
      >
        {/* Background decoration */}
        <div
          className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #6c63ff, transparent 70%)" }}
        />
        <div className="relative">
          <div className="flex items-center gap-2 mb-4">
            <Rocket className="w-5 h-5 text-violet-400" />
            <span className="text-sm font-medium text-violet-400 uppercase tracking-wider">
              เรียนรู้ไม่มีขีดจำกัด
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            พัฒนาทักษะของคุณ
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, #6c63ff, #a78bfa, #c4b5fd)",
              }}
            >
              กับผู้เชี่ยวชาญตัวจริง
            </span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-xl">
            เรียนคอร์สออนไลน์คุณภาพสูง ครอบคลุม Web Dev, Data Science, Design และอีกมากมาย
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 mt-8">
            {[
              { icon: TrendingUp, label: "คอร์สทั้งหมด", value: `${MOCK_COURSES.length}+` },
              { icon: Grid3x3, label: "หมวดหมู่", value: `${CATEGORIES.length - 1}` },
              { icon: Rocket, label: "ผู้เรียน", value: "46k+" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-violet-400" />
                </div>
                <div>
                  <p className="text-white font-bold text-lg leading-none">{value}</p>
                  <p className="text-gray-500 text-xs">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
        <span className="text-xs text-gray-500 font-medium whitespace-nowrap mr-1">กรอง:</span>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
            style={{
              background:
                activeCategory === cat
                  ? "linear-gradient(135deg, #6c63ff, #a78bfa)"
                  : "rgba(255,255,255,0.05)",
              color: activeCategory === cat ? "#fff" : "#9ca3af",
              border:
                activeCategory === cat
                  ? "1px solid transparent"
                  : "1px solid rgba(255,255,255,0.08)",
              boxShadow:
                activeCategory === cat ? "0 4px 12px rgba(108,99,255,0.3)" : "none",
            }}
          >
            {cat === "All" ? "ทั้งหมด" : cat}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <Grid3x3 className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="text-lg">ไม่พบคอร์สในหมวดหมู่นี้</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

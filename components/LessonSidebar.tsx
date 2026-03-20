"use client";

import { useState } from "react";
import { Lesson } from "@/lib/data";
import LessonItem from "./LessonItem";
import { ListVideo, ChevronDown } from "lucide-react";

interface LessonSidebarProps {
  lessons: Lesson[];
  activeLessonId: string;
  courseId: string;
}

export default function LessonSidebar({
  lessons,
  activeLessonId,
  courseId,
}: LessonSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  const activeIndex = lessons.findIndex((l) => l.id === activeLessonId);

  return (
    <div
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{
        background: "rgba(26, 26, 46, 0.8)",
        border: "1px solid rgba(108, 99, 255, 0.2)",
        maxHeight: "calc(100vh - 120px)",
      }}
    >
      {/* Header */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="flex items-center justify-between px-5 py-4 hover:bg-white/5 transition-colors w-full"
        style={{ borderBottom: collapsed ? "none" : "1px solid rgba(255,255,255,0.05)" }}
      >
        <div className="flex items-center gap-2">
          <ListVideo className="w-5 h-5 text-violet-400" />
          <span className="font-semibold text-white text-sm">บทเรียนทั้งหมด</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">
            {activeIndex + 1}/{lessons.length}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
              collapsed ? "-rotate-90" : ""
            }`}
          />
        </div>
      </button>

      {/* Lesson List */}
      {!collapsed && (
        <div className="overflow-y-auto flex-1 divide-y divide-white/5">
          {lessons.map((lesson) => (
            <LessonItem
              key={lesson.id}
              lesson={lesson}
              courseId={courseId}
              isActive={lesson.id === activeLessonId}
            />
          ))}
        </div>
      )}
    </div>
  );
}

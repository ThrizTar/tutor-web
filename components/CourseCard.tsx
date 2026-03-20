import Link from "next/link";
import { Star, Clock, Users, BookOpen, Lock } from "lucide-react";
import { Course } from "@/lib/data";

interface CourseCardProps {
  course: Course;
}

const LEVEL_COLORS: Record<Course["level"], string> = {
  Beginner: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Intermediate: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Advanced: "bg-orange-500/20 text-orange-400 border-orange-500/30",
};

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.id}`} className="group block">
      <div
        className="rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
        style={{
          background: "rgba(26, 26, 46, 0.9)",
          border: "1px solid rgba(108, 99, 255, 0.15)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.borderColor =
            "rgba(108, 99, 255, 0.45)";
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            "0 20px 60px rgba(108,99,255,0.15)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.borderColor =
            "rgba(108, 99, 255, 0.15)";
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            "0 4px 24px rgba(0,0,0,0.3)";
        }}
      >
        {/* Thumbnail */}
        <div className="relative h-44 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          {/* Featured badge */}
          {course.isFeatured && (
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold bg-violet-500/90 text-white backdrop-blur-sm">
              ⭐ แนะนำ
            </div>
          )}

          {/* Level badge */}
          <div
            className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-medium border backdrop-blur-sm ${LEVEL_COLORS[course.level]}`}
          >
            {course.level}
          </div>

          {/* Price */}
          <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-sm font-bold text-white bg-black/50 backdrop-blur-sm">
            ฿{course.price.toLocaleString()}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          {/* Category */}
          <p className="text-xs font-medium text-violet-400 mb-2 uppercase tracking-wide">
            {course.category}
          </p>

          {/* Title */}
          <h3 className="text-white font-semibold text-sm leading-snug mb-3 line-clamp-2 group-hover:text-violet-300 transition-colors">
            {course.title}
          </h3>

          {/* Instructor */}
          <div className="flex items-center gap-2 mb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={course.instructorAvatar}
              alt={course.instructor}
              className="w-6 h-6 rounded-full border border-violet-500/30"
            />
            <span className="text-xs text-gray-400">{course.instructor}</span>
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Stats */}
          <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs text-gray-500">
            <div className="flex items-center gap-1 text-amber-400 font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              {course.rating}
            </div>
            <div className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              {course.lessonCount} บทเรียน
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {course.duration}
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {(course.students / 1000).toFixed(1)}k
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

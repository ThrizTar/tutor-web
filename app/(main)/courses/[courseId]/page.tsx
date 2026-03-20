import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourseById, getLessonsByCourseId } from "@/lib/data";
import {
  Star,
  Clock,
  Users,
  BookOpen,
  BarChart3,
  ArrowLeft,
} from "lucide-react";
import LessonItem from "@/components/LessonItem";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = getCourseById(courseId);
  if (!course) notFound();

  const lessons = getLessonsByCourseId(courseId);
  const freeLessons = lessons.filter((l) => !l.isLocked).length;

  const LEVEL_COLOR: Record<string, string> = {
    Beginner: "text-emerald-400",
    Intermediate: "text-blue-400",
    Advanced: "text-orange-400",
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      {/* Back */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        กลับที่หน้าหลัก
      </Link>

      {/* Hero */}
      <div
        className="rounded-2xl overflow-hidden mb-8"
        style={{
          border: "1px solid rgba(108, 99, 255, 0.2)",
          background: "rgba(26,26,46,0.8)",
        }}
      >
        {/* Thumbnail */}
        <div className="relative h-56 md:h-72">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <span className="px-3 py-1 rounded-full text-xs font-medium text-violet-300 bg-violet-500/25 border border-violet-500/30 mb-2 inline-block">
              {course.category}
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight">
              {course.title}
            </h1>
          </div>
        </div>

        {/* Info Bar */}
        <div className="px-6 py-5 flex flex-wrap gap-6 border-t border-white/5">
          {/* Instructor */}
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={course.instructorAvatar}
              alt={course.instructor}
              className="w-9 h-9 rounded-full border border-violet-500/30"
            />
            <div>
              <p className="text-xs text-gray-500">ผู้สอน</p>
              <p className="text-sm font-medium text-white">
                {course.instructor}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-5 ml-auto items-center text-sm">
            <Stat
              icon={<Star className="w-4 h-4 fill-amber-400 text-amber-400" />}
              value={String(course.rating)}
              label="คะแนน"
            />
            <Stat
              icon={<Users className="w-4 h-4 text-violet-400" />}
              value={`${(course.students / 1000).toFixed(1)}k`}
              label="ผู้เรียน"
            />
            <Stat
              icon={<BookOpen className="w-4 h-4 text-violet-400" />}
              value={`${course.lessonCount}`}
              label="บทเรียน"
            />
            <Stat
              icon={<Clock className="w-4 h-4 text-violet-400" />}
              value={course.duration}
              label="ระยะเวลา"
            />
            <Stat
              icon={<BarChart3 className="w-4 h-4 text-violet-400" />}
              value={course.level}
              label="ระดับ"
              className={LEVEL_COLOR[course.level]}
            />
          </div>
        </div>
      </div>

      {/* Description */}
      <div
        className="rounded-2xl p-6 mb-6"
        style={{
          background: "rgba(26,26,46,0.6)",
          border: "1px solid rgba(108,99,255,0.15)",
        }}
      >
        <h2 className="text-lg font-semibold text-white mb-2">
          เกี่ยวกับคอร์สนี้
        </h2>
        <p className="text-gray-400 leading-relaxed text-sm">
          {course.description}
        </p>
      </div>

      {/* Lesson List */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: "rgba(26,26,46,0.6)",
          border: "1px solid rgba(108,99,255,0.15)",
        }}
      >
        <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">บทเรียนทั้งหมด</h2>
          <span className="text-xs text-gray-500">
            เข้าเรียนฟรี {freeLessons} / {lessons.length} บทเรียน
          </span>
        </div>
        <div className="divide-y divide-white/5">
          {lessons.map((lesson) => (
            <LessonItem key={lesson.id} lesson={lesson} courseId={courseId} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({
  icon,
  value,
  label,
  className = "text-white",
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div className="flex items-center gap-1.5">
      {icon}
      <div>
        <p className={`font-semibold text-sm leading-none ${className}`}>
          {value}
        </p>
        <p className="text-xs text-gray-500 mt-0.5">{label}</p>
      </div>
    </div>
  );
}

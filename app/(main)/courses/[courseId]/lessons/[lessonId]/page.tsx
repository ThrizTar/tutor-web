import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getCourseById,
  getLessonById,
  getLessonsByCourseId,
} from "@/lib/data";
import VideoPlayer from "@/components/VideoPlayer";
import LessonSidebar from "@/components/LessonSidebar";
import { ArrowLeft, BookOpen, ChevronRight } from "lucide-react";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = await params;

  const course = getCourseById(courseId);
  const lesson = getLessonById(lessonId);
  if (!course || !lesson || lesson.courseId !== courseId) notFound();

  const lessons = getLessonsByCourseId(courseId);
  const currentIndex = lessons.findIndex((l) => l.id === lessonId);
  const nextLesson = lessons[currentIndex + 1];
  const prevLesson = lessons[currentIndex - 1];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-5">
        <Link href="/" className="hover:text-gray-300 transition-colors">หน้าหลัก</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href={`/courses/${courseId}`} className="hover:text-gray-300 transition-colors truncate max-w-xs">
          {course.title}
        </Link>
        <ChevronRight className="w-3 h-3 flex-shrink-0" />
        <span className="text-gray-400 truncate">{lesson.title}</span>
      </nav>

      {/* Main layout */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left: Video + info */}
        <div className="flex-1 min-w-0">
          <VideoPlayer youtubeId={lesson.youtubeId} title={lesson.title} />

          {/* Lesson info */}
          <div
            className="mt-5 rounded-2xl p-6"
            style={{
              background: "rgba(26,26,46,0.8)",
              border: "1px solid rgba(108,99,255,0.15)",
            }}
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-violet-400">
                    บทที่ {lesson.order}
                  </span>
                  <span className="text-gray-600">•</span>
                  <span className="text-xs text-gray-500">{lesson.duration}</span>
                </div>
                <h1 className="text-xl md:text-2xl font-bold text-white mb-3">
                  {lesson.title}
                </h1>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {lesson.description}
                </p>
              </div>
            </div>

            {/* Prev / Next navigation */}
            <div className="flex gap-3 mt-6">
              {prevLesson && !prevLesson.isLocked ? (
                <Link
                  href={`/courses/${courseId}/lessons/${prevLesson.id}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-gray-300 hover:text-white hover:bg-white/5 border border-white/10 transition-all"
                >
                  ← ก่อนหน้า
                </Link>
              ) : (
                <div />
              )}
              <div className="flex-1" />
              {nextLesson && !nextLesson.isLocked && (
                <Link
                  href={`/courses/${courseId}/lessons/${nextLesson.id}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-white font-medium transition-all"
                  style={{
                    background: "linear-gradient(135deg, #6c63ff, #a78bfa)",
                    boxShadow: "0 4px 12px rgba(108,99,255,0.3)",
                  }}
                >
                  ถัดไป →
                </Link>
              )}
            </div>
          </div>

          {/* Back to course */}
          <Link
            href={`/courses/${courseId}`}
            className="mt-4 flex items-center gap-2 text-sm text-gray-500 hover:text-gray-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <BookOpen className="w-4 h-4" />
            ดูรายละเอียดคอร์สทั้งหมด
          </Link>
        </div>

        {/* Right: Sidebar */}
        <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
          <LessonSidebar
            lessons={lessons}
            activeLessonId={lessonId}
            courseId={courseId}
          />
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { PlayCircle, Lock, Clock } from "lucide-react";
import { Lesson } from "@/lib/data";

interface LessonItemProps {
  lesson: Lesson;
  courseId: string;
  isActive?: boolean;
}

export default function LessonItem({
  lesson,
  courseId,
  isActive = false,
}: LessonItemProps) {
  const content = (
    <div
      className={`flex items-center gap-4 px-6 py-4 transition-all duration-200 ${
        isActive
          ? "bg-violet-500/15"
          : "hover:bg-white/5"
      } ${lesson.isLocked ? "cursor-not-allowed" : "cursor-pointer"}`}
      style={isActive ? { borderLeft: "3px solid #6c63ff" } : { borderLeft: "3px solid transparent" }}
    >
      {/* Order number */}
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
          isActive
            ? "bg-violet-500 text-white"
            : lesson.isLocked
            ? "bg-white/5 text-gray-600"
            : "bg-violet-500/20 text-violet-400"
        }`}
      >
        {lesson.order}
      </div>

      {/* Icon */}
      <div className="flex-shrink-0">
        {lesson.isLocked ? (
          <Lock className="w-4 h-4 text-gray-600" />
        ) : (
          <PlayCircle
            className={`w-5 h-5 ${
              isActive ? "text-violet-400" : "text-violet-500"
            }`}
          />
        )}
      </div>

      {/* Title & desc */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-medium truncate ${
            isActive
              ? "text-violet-300"
              : lesson.isLocked
              ? "text-gray-600"
              : "text-gray-200"
          }`}
        >
          {lesson.title}
        </p>
        {!isActive && (
          <p className="text-xs text-gray-600 truncate hidden sm:block mt-0.5">
            {lesson.description}
          </p>
        )}
      </div>

      {/* Duration */}
      <div className="flex items-center gap-1 flex-shrink-0 text-xs text-gray-500">
        <Clock className="w-3.5 h-3.5" />
        {lesson.duration}
      </div>

      {/* Lock badge */}
      {lesson.isLocked && (
        <span className="flex-shrink-0 px-2 py-0.5 rounded text-xs text-gray-600 bg-white/5">
          ล็อก
        </span>
      )}
    </div>
  );

  if (lesson.isLocked) return content;

  return (
    <Link href={`/courses/${courseId}/lessons/${lesson.id}`}>{content}</Link>
  );
}

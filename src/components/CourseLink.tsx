import { normalizeCourseCode } from "../data/courses";

export type HighlightMode = "yellow" | "green" | null;

export interface CourseLinkProps {
  code: string;
  name: string;
  highlightedCourses: Set<string>;
  highlightMode: HighlightMode;
  selectedCourse: string | null;
  onCourseClick: (code: string) => void;
}

export default function CourseLink({
  code,
  name,
  highlightedCourses,
  highlightMode,
  selectedCourse,
  onCourseClick,
}: CourseLinkProps) {
  const normalized = normalizeCourseCode(code);
  const isSelected = selectedCourse === normalized;
  const isHighlighted = highlightedCourses.has(normalized);

  let bgClass = "";
  if (isSelected) {
    bgClass = "bg-blue-200 ring-1 ring-blue-500";
  } else if (isHighlighted && highlightMode === "yellow") {
    bgClass = "bg-yellow-300";
  } else if (isHighlighted && highlightMode === "green") {
    bgClass = "bg-green-200";
  }

  return (
    <div
      onClick={() => onCourseClick(normalized)}
      className={`flex gap-1 text-xs leading-tight py-0.5 px-1 -mx-1 rounded cursor-pointer transition-colors hover:bg-gray-100 print:bg-transparent ${bgClass}`}
    >
      <span className="text-blue-700 underline whitespace-nowrap min-w-[60px]">{code}</span>
      <span>{name}</span>
    </div>
  );
}

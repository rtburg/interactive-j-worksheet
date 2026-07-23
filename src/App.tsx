import { useState, useMemo, useCallback } from "react";
import { Printer, Layers } from "lucide-react";
import Page2JRN from "./components/Page2JRN";
import Page3Conceptual from "./components/Page3Conceptual";
import { getTransitivePrerequisites, getNoPrerequisiteCourses } from "./data/courses";
import type { HighlightMode } from "./components/CourseLink";

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [showNoPrereqMode, setShowNoPrereqMode] = useState(false);

  const noPrereqCourses = useMemo(() => getNoPrerequisiteCourses(), []);

  const { highlightedCourses, highlightMode } = useMemo(() => {
    if (showNoPrereqMode) {
      return { highlightedCourses: noPrereqCourses, highlightMode: "green" as HighlightMode };
    }
    if (selectedCourse) {
      return {
        highlightedCourses: getTransitivePrerequisites(selectedCourse),
        highlightMode: "yellow" as HighlightMode,
      };
    }
    return { highlightedCourses: new Set<string>(), highlightMode: null as HighlightMode };
  }, [selectedCourse, showNoPrereqMode, noPrereqCourses]);

  const handleCourseClick = useCallback(
    (code: string) => {
      setShowNoPrereqMode(false);
      setSelectedCourse((prev) => (prev === code ? null : code));
    },
    []
  );

  const handleToggleNoPrereq = useCallback(() => {
    setShowNoPrereqMode((prev) => {
      const next = !prev;
      if (next) setSelectedCourse(null);
      return next;
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-200 print:bg-white">
      {/* Toolbar */}
      <div className="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200 px-6 py-2 flex items-center justify-between print:hidden">
        <div>
          <h1 className="font-bold text-gray-800 text-sm">
            UNC Hussman — Media &amp; Journalism B.A. Academic Worksheet
          </h1>
          <p className="text-xs text-gray-500">JRN Concentration · 120 Hours · Fall 2024 and Beyond</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs text-gray-500 mr-2">
            <span className="inline-block w-3 h-3 rounded bg-yellow-300" />
            <span>Prerequisite</span>
            <span className="inline-block w-3 h-3 rounded bg-green-200 ml-2" />
            <span>No prereq</span>
          </div>
          <button
            onClick={handleToggleNoPrereq}
            className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded transition-colors ${
              showNoPrereqMode
                ? "bg-[#3d6732] text-white"
                : "bg-[#4e8040] hover:bg-[#3d6732] text-white"
            }`}
          >
            <Layers size={14} />
            {showNoPrereqMode ? "Hide no-prerequisite classes" : "Show all classes without prerequisites"}
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-[#4e8040] hover:bg-[#3d6732] text-white text-xs font-semibold px-3 py-1.5 rounded transition-colors"
          >
            <Printer size={14} />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Document Pages */}
      <div className="max-w-[900px] mx-auto py-6 px-4 print:p-0 print:max-w-none">
        {/* Page 2 */}
        <div className="bg-white shadow-md print:shadow-none p-6 print:p-4">
          <Page2JRN
            highlightedCourses={highlightedCourses}
            highlightMode={highlightMode}
            selectedCourse={selectedCourse}
            onCourseClick={handleCourseClick}
          />
        </div>

        {/* Page divider */}
        <div className="flex items-center gap-3 my-6 print:hidden">
          <div className="flex-1 border-t-2 border-dashed border-gray-300" />
          <span className="text-xs text-gray-400 font-medium tracking-widest uppercase">Page 2</span>
          <div className="flex-1 border-t-2 border-dashed border-gray-300" />
        </div>

        {/* Page 3 */}
        <div className="bg-white shadow-md print:shadow-none p-6 print:p-4">
          <Page3Conceptual
            highlightedCourses={highlightedCourses}
            highlightMode={highlightMode}
            selectedCourse={selectedCourse}
            onCourseClick={handleCourseClick}
          />
        </div>
      </div>
    </div>
  );
}

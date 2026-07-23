import CourseLink from "./CourseLink";
import type { HighlightMode } from "./CourseLink";

const InputCell = ({ className = "" }: { className?: string }) => (
  <td className={`border border-gray-400 p-1 ${className}`}>
    <input type="text" className="w-full outline-none text-xs h-5" />
  </td>
);

const BlankUnderline = ({ width = "w-28" }: { width?: string }) => (
  <span className={`${width} border-b border-black inline-block`} />
);

interface PageProps {
  highlightedCourses: Set<string>;
  highlightMode: HighlightMode;
  selectedCourse: string | null;
  onCourseClick: (code: string) => void;
}

export default function Page3Conceptual({ highlightedCourses, highlightMode, selectedCourse, onCourseClick }: PageProps) {
  const linkProps = { highlightedCourses, highlightMode, selectedCourse, onCourseClick };

  return (
    <div className="w-full font-sans text-sm">
      {/* Conceptual */}
      <table className="w-full border-collapse border border-gray-400 mb-3 text-xs">
        <thead>
          <tr>
            <th colSpan={2} className="bg-[#c87b1a] text-white font-bold text-left px-2 py-1">
              CONCEPTUAL (6 HOURS)<sup>1,7</sup>
            </th>
          </tr>
          <tr className="bg-[#fdf3e3]">
            <td colSpan={2} className="border border-gray-400 px-2 py-1">
              Take at least two courses (6 hrs.) <BlankUnderline width="w-24" /> &{" "}
              <BlankUnderline width="w-24" />
            </td>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-white">
            <td className="border border-gray-400 px-2 py-1 align-top">
              <CourseLink code="MEJO 137" name="Principles of Advertising and PR" {...linkProps} />
              <CourseLink code="MEJO 141" name="Media Ethics⁷" {...linkProps} />
              <CourseLink code="MEJO 142" name="Cultural Competency in Journalism and Strategic Comm." {...linkProps} />
              <CourseLink code="MEJO 144" name="Introduction to Political Comm." {...linkProps} />
              <CourseLink code="MEJO 242" name="Gutenberg to Google: A Hist. of Media" {...linkProps} />
              <CourseLink code="MEJO 244" name="Public Issues in the Platform Era" {...linkProps} />
              <CourseLink code="MEJO 245" name="Sports and the Media ³" {...linkProps} />
              <CourseLink code="MEJO 342" name="The Black Press and U.S. History" {...linkProps} />
              <CourseLink code="MEJO 372" name="Advertising Media" {...linkProps} />
              <CourseLink code="MEJO 373" name="Account Planning" {...linkProps} />
              <CourseLink code="MEJO 374" name="Communications Consulting" {...linkProps} />
              <CourseLink code="MEJO 376" name="Sports Marketing and Advertising [NOT IN CATALOG]" {...linkProps} />
              <CourseLink code="MEJO 377" name="Sports Comm. [NOT IN CATALOG]" {...linkProps} />
              <CourseLink code="MEJO 379" name="Advertising and PR Research" {...linkProps} />
              <CourseLink code="MEJO 424" name="Media Management and Policy" {...linkProps} />
              <CourseLink code="MEJO 425" name="Voice and Diction" {...linkProps} />
              <CourseLink code="MEJO 432" name="Cause Communications" {...linkProps} />
              <CourseLink code="MEJO 437" name="Media in Asia ⁴" {...linkProps} />
              <CourseLink code="MEJO 438" name="Advertising in the Age of Alexa" {...linkProps} />
              <CourseLink code="MEJO 439" name="Producing for Advertising" {...linkProps} />
              <CourseLink code="MEJO 441" name="Diversity in Comm." {...linkProps} />
              <CourseLink code="MEJO 442" name="Gender, Class, Race, and Mass Media" {...linkProps} />
              <CourseLink code="MEJO 445" name="Media Effects on Audiences" {...linkProps} />
              <CourseLink code="MEJO 447" name="Media in the United Kingdom ⁴" {...linkProps} />
              <CourseLink code="MEJO 448" name="Freedom of Expression in the U.S." {...linkProps} />
              <CourseLink code="MEJO 467" name="Business Concepts for Comm." {...linkProps} />
              <CourseLink code="MEJO 469" name="Health Comm. and Marketing" {...linkProps} />
              <CourseLink code="MEJO 475" name="Concepts of Marketing" {...linkProps} />
            </td>
            <td className="border border-gray-400 px-2 py-1 align-top">
              <CourseLink code="MEJO 476" name="Ethical Issues and Sports Comm." {...linkProps} />
              <CourseLink code="MEJO 477" name="New Media Technologies" {...linkProps} />
              <CourseLink code="MEJO 479" name="Market Intelligence" {...linkProps} />
              <CourseLink code="MEJO 490" name="Special Topics" {...linkProps} />
              <CourseLink code="MEJO 500" name="Freelance Fundamentals" {...linkProps} />
              <CourseLink code="MEJO 531" name="Case Studies in PR" {...linkProps} />
              <CourseLink code="MEJO 532" name="International PR" {...linkProps} />
              <CourseLink code="MEJO 533" name="Crisis Comm." {...linkProps} />
              <CourseLink code="MEJO 544" name="Career Exploration and Preparation" {...linkProps} />
              <CourseLink code="MEJO 550" name="Business and the Media" {...linkProps} />
              <CourseLink code="MEJO 569" name="Behavioral Science in Health Comm." {...linkProps} />
              <CourseLink code="MEJO 571" name="Social Media Analytics" {...linkProps} />
              <CourseLink code="MEJO 572" name="Art Direction in Advertising" {...linkProps} />
              <CourseLink code="MEJO 577" name="The Branding of Me [NOT IN CATALOG]" {...linkProps} />
              <CourseLink code="MEJO 581" name="User Experience Design and Usability" {...linkProps} />
              <CourseLink code="MEJO 588" name="Emerging Technologies" {...linkProps} />
              <CourseLink code="MEJO 591" name="FashionMash Experiential Design" {...linkProps} />
              <CourseLink code="MEJO 592" name="FashionMash Product Design" {...linkProps} />
              <CourseLink code="MEJO 596" name="Individual Study" {...linkProps} />
              <CourseLink code="MEJO 644" name="Washington Experience" {...linkProps} />
              <CourseLink code="MEJO 652" name="Digital Media Eco. and Behavior" {...linkProps} />
              <CourseLink code="MEJO 653" name="Leadership in a Time of Change" {...linkProps} />
              <CourseLink code="MEJO 670" name="Digital Advertising and Marketing" {...linkProps} />
              <CourseLink code="MEJO 671" name="Social Marketing Campaigns" {...linkProps} />
              <CourseLink code="MEJO 673" name="Advertising Campaigns" {...linkProps} />
              <CourseLink code="MEJO 691H" name="Introductory Honors Course" {...linkProps} />
              <CourseLink code="MEJO 692H" name="Honors Essay" {...linkProps} />
            </td>
          </tr>
          <tr>
            <InputCell className="h-7" />
            <InputCell className="h-7" />
          </tr>
        </tbody>
      </table>

      {/* Capstone */}
      <table className="w-full border-collapse border border-gray-400 mb-3 text-xs">
        <thead>
          <tr>
            <th colSpan={2} className="bg-[#c87b1a] text-white font-bold text-left px-2 py-1">
              CAPSTONE (3 HOURS, SENIOR YEAR)<sup>1, 7</sup>
            </th>
          </tr>
          <tr className="bg-[#fdf3e3]">
            <td colSpan={2} className="border border-gray-400 px-2 py-1">
              Take at least one course (3 hrs.) <BlankUnderline width="w-24" />
            </td>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-white">
            <td className="border border-gray-400 px-2 py-1 align-top">
              <CourseLink code="MEJO 625" name="Media Hub" {...linkProps} />
              <CourseLink code="MEJO 630" name="Business News Wire" {...linkProps} />
              <CourseLink code="MEJO 631" name="Business Journalism Management" {...linkProps} />
              <CourseLink code="MEJO 644" name="Washington Experience ⁵" {...linkProps} />
              <CourseLink code="MEJO 652" name="Digital Media Economics and Behavior" {...linkProps} />
              <CourseLink code="MEJO 653" name="Leadership in a Time of Change" {...linkProps} />
            </td>
            <td className="border border-gray-400 px-2 py-1 align-top">
              <CourseLink code="MEJO 656" name="Magazine Writing and Editing" {...linkProps} />
              <CourseLink code="MEJO 669" name="Health Marketing Capstone" {...linkProps} />
              <CourseLink code="MEJO 681" name="Documentary Projects" {...linkProps} />
              <CourseLink code="MEJO 683" name="Magazine Design" {...linkProps} />
              <CourseLink code="MEJO 691H" name="Introductory Honors Course" {...linkProps} />
              <CourseLink code="MEJO 692H" name="Honors Essay" {...linkProps} />
            </td>
          </tr>
          <tr>
            <InputCell className="h-7" />
            <InputCell className="h-7" />
          </tr>
        </tbody>
      </table>

      {/* Notes placeholder */}
      <div className="text-xs font-bold">Notes:</div>
    </div>
  );
}

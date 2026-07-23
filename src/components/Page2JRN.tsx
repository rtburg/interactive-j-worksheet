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

export default function Page2JRN({ highlightedCourses, highlightMode, selectedCourse, onCourseClick }: PageProps) {
  const linkProps = { highlightedCourses, highlightMode, selectedCourse, onCourseClick };

  return (
    <div className="w-full font-sans text-sm">
      {/* Main Header */}
      <div className="border-2 border-black mb-3">
        <div className="grid grid-cols-2 border-b border-black">
          <div className="bg-[#4e8040] text-black text-center py-2 px-3 border-r border-black">
            <div className="font-bold text-base">MEDIA AND JOURNALISM B.A.</div>
            <div className="font-bold text-base">(120 HOURS)</div>
            <div className="text-xs mt-0.5">
              For students entering the university in Fall 2024 and beyond, this serves as a guide only. Your
              OFFICIAL record of graduation requirements can be found on your Tar Heel Tracker.
            </div>
          </div>
          <div className="bg-white text-center py-2 px-3">
            <div className="text-blue-700 font-bold text-base underline">JOURNALISM (JRN)</div>
            <div className="text-blue-700 font-bold text-base underline">CONCENTRATION</div>
            <div className="text-xs mt-1">39 Hours Minimum</div>
            <div className="text-xs">Must earn a grade of C (not C-) or better for MEJO courses.</div>
          </div>
        </div>
        <div className="grid grid-cols-3 divide-x divide-black">
          <div className="px-2 py-1 font-bold text-xs">
            Name: <BlankUnderline width="w-28" />
          </div>
          <div className="px-2 py-1 font-bold text-xs">
            PID: <BlankUnderline width="w-20" />
          </div>
          <div className="px-2 py-1 font-bold text-xs">
            Grad Term/Year: <BlankUnderline width="w-16" />
          </div>
        </div>
      </div>

      {/* Requirements Outside the School */}
      <table className="w-full border-collapse border border-gray-400 mb-3 text-xs">
        <thead>
          <tr>
            <th colSpan={2} className="bg-[#5b7fa6] text-white font-bold text-left px-2 py-1">
              REQUIREMENTS OUTSIDE THE SCHOOL{" "}
              <BlankUnderline width="w-20" /> &{" "}
              <BlankUnderline width="w-20" />
            </th>
          </tr>
          <tr className="bg-white">
            <th className="border border-gray-400 px-2 py-1 font-normal text-left align-top w-1/2">
              Government/Politics (Choose one)
            </th>
            <th className="border border-gray-400 px-2 py-1 font-normal text-left align-top w-1/2">
              Ethical and Civic Values (Choose one)
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-white">
            <td className="border border-gray-400 px-2 py-1">
              <CourseLink code="POLI 100" name="" {...linkProps} />
              <CourseLink code="POLI 130" name="" {...linkProps} />
              <CourseLink code="POLI 150" name="" {...linkProps} />
              <CourseLink code="POLI 202" name="" {...linkProps} />
              <CourseLink code="POLI 203" name="" {...linkProps} />
              <CourseLink code="POLI 205" name="" {...linkProps} />
            </td>
            <td className="border border-gray-400 px-2 py-1">
              <CourseLink code="MEJO 141" name="Media Ethics" {...linkProps} />
              <CourseLink code="PHIL 160" name="" {...linkProps} />
              <CourseLink code="PHIL 163" name="" {...linkProps} />
              <CourseLink code="PHIL 170" name="" {...linkProps} />
              <CourseLink code="PHIL 272" name="" {...linkProps} />
            </td>
          </tr>
          <tr>
            <InputCell className="h-7" />
            <InputCell className="h-7" />
          </tr>
        </tbody>
      </table>

      {/* School Core */}
      <table className="w-full border-collapse border border-gray-400 mb-3 text-xs">
        <thead>
          <tr>
            <th colSpan={3} className="bg-[#c87b1a] text-white font-bold text-left px-2 py-1">
              SCHOOL CORE (9 HOURS){" "}
              <BlankUnderline width="w-20" /> &{" "}
              <BlankUnderline width="w-20" /> &{" "}
              <BlankUnderline width="w-20" />
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-white">
            <td className="border border-gray-400 px-2 py-1">
              <CourseLink code="MEJO 121" name="Digital Storytelling" {...linkProps} />
            </td>
            <td className="border border-gray-400 px-2 py-1">
              <CourseLink code="MEJO 153" name="Writing & Reporting" {...linkProps} />
            </td>
            <td className="border border-gray-400 px-2 py-1">
              <CourseLink code="MEJO 340" name="Media Law" {...linkProps} />
            </td>
          </tr>
          <tr>
            <InputCell className="h-7" />
            <InputCell className="h-7" />
            <InputCell className="h-7" />
          </tr>
        </tbody>
      </table>

      {/* Concentration */}
      <table className="w-full border-collapse border border-gray-400 mb-3 text-xs">
        <thead>
          <tr>
            <th colSpan={2} className="bg-[#c87b1a] text-white font-bold text-left px-2 py-1">
              CONCENTRATION (18 HOURS)<sup>1,7</sup>
            </th>
          </tr>
        </thead>
        <tbody>
          {/* Level 1 */}
          <tr className="bg-[#fdf3e3]">
            <td colSpan={2} className="border border-gray-400 px-2 py-1 font-semibold">
              Level 1: At least two courses (6 hrs.) <BlankUnderline width="w-24" /> &{" "}
              <BlankUnderline width="w-24" />
            </td>
          </tr>
          <tr className="bg-white">
            <td className="border border-gray-400 px-2 py-1 align-top">
              <CourseLink code="MEJO 129" name="Sports Xtra" {...linkProps} />
              <CourseLink code="MEJO 144" name="Introduction to Political Comm." {...linkProps} />
              <CourseLink code="MEJO 180" name="Foundations of Photojournalism" {...linkProps} />
              <CourseLink code="MEJO 182" name="Foundations of Graphic Design" {...linkProps} />
            </td>
            <td className="border border-gray-400 px-2 py-1 align-top">
              <CourseLink code="MEJO 187" name="Foundations of Interactive Media" {...linkProps} />
              <CourseLink code="MEJO 252" name="Audio Journalism" {...linkProps} />
              <CourseLink code="MEJO 253" name="Introduction to Public Affairs Reporting" {...linkProps} />
            </td>
          </tr>
          <tr>
            <InputCell className="h-7" />
            <InputCell className="h-7" />
          </tr>

          {/* Level 2 */}
          <tr className="bg-[#fdf3e3]">
            <td colSpan={2} className="border border-gray-400 px-2 py-1 font-semibold">
              Level 2: At least two courses (6 hrs.) <BlankUnderline width="w-24" /> &{" "}
              <BlankUnderline width="w-24" />
            </td>
          </tr>
          <tr className="bg-white">
            <td className="border border-gray-400 px-2 py-1 align-top">
              <CourseLink code="MEJO 352" name="Sports Production and Broadcasting" {...linkProps} />
              <CourseLink code="MEJO 353" name="Sports Production and Broadcasting²" {...linkProps} />
              <CourseLink code="MEJO 356" name="Feature Writing" {...linkProps} />
              <CourseLink code="MEJO 358" name="Opinion Writing" {...linkProps} />
              <CourseLink code="MEJO 390" name="Special Topics (when JRN topic)³" {...linkProps} />
              <CourseLink code="MEJO 421" name="TV News Reporting and Producing" {...linkProps} />
              <CourseLink code="MEJO 426" name="Audio Jrn. for Radio and Podcasts" {...linkProps} />
              <CourseLink code="MEJO 455" name="Creative Sportswriting" {...linkProps} />
              <CourseLink code="MEJO 459" name="Community Journalism" {...linkProps} />
            </td>
            <td className="border border-gray-400 px-2 py-1 align-top">
              <CourseLink code="MEJO 463" name="Creating Tomorrow's News Products" {...linkProps} />
              <CourseLink code="MEJO 467" name="Business Concepts for Comm." {...linkProps} />
              <CourseLink code="MEJO 482" name="Media Design" {...linkProps} />
              <CourseLink code="MEJO 484" name="Information Graphics" {...linkProps} />
              <CourseLink code="MEJO 487" name="Intermediate Interactive Media" {...linkProps} />
              <CourseLink code="MEJO 488" name="Multimedia Storytelling: CPJW" {...linkProps} />
              <CourseLink code="MEJO 489" name="Photojournalism, Lighting, and Biz" {...linkProps} />
              <CourseLink code="MEJO 490" name="Special Topics (when JRN topic)³" {...linkProps} />
            </td>
          </tr>
          <tr>
            <InputCell className="h-7" />
            <InputCell className="h-7" />
          </tr>

          {/* Level 3 */}
          <tr className="bg-[#fdf3e3]">
            <td colSpan={2} className="border border-gray-400 px-2 py-1 font-semibold">
              Level 3: At least two courses (6 hrs.) <BlankUnderline width="w-24" /> &{" "}
              <BlankUnderline width="w-24" />
            </td>
          </tr>
          <tr className="bg-white">
            <td className="border border-gray-400 px-2 py-1 align-top">
              <CourseLink code="MEJO 522" name="Producing Television News" {...linkProps} />
              <CourseLink code="MEJO 523" name="Broadcast News and Prod. Mgmt." {...linkProps} />
              <CourseLink code="MEJO 541" name="Reporting & Writing About the Econ." {...linkProps} />
              <CourseLink code="MEJO 542" name="Reporting & Writing About Business" {...linkProps} />
              <CourseLink code="MEJO 550" name="Business and the Media" {...linkProps} />
              <CourseLink code="MEJO 553" name="Advanced Reporting" {...linkProps} />
              <CourseLink code="MEJO 557" name="News Editing" {...linkProps} />
              <CourseLink code="MEJO 560" name="Environmental and Science Jrn." {...linkProps} />
              <CourseLink code="MEJO 562" name="Environmental and Science Doc." {...linkProps} />
              <CourseLink code="MEJO 565" name="Environmental Storytelling" {...linkProps} />
            </td>
            <td className="border border-gray-400 px-2 py-1 align-top">
              <CourseLink code="MEJO 570" name="Data Driven Journalism" {...linkProps} />
              <CourseLink code="MEJO 580" name="Photo Stories" {...linkProps} />
              <CourseLink code="MEJO 581" name="UX Design and Usability" {...linkProps} />
              <CourseLink code="MEJO 582" name="Advanced Doc. Video Storytelling" {...linkProps} />
              <CourseLink code="MEJO 583" name="Advanced Interactive Media" {...linkProps} />
              <CourseLink code="MEJO 584" name="International Projects⁵" {...linkProps} />
              <CourseLink code="MEJO 585" name="3D Design Studio" {...linkProps} />
              <CourseLink code="MEJO 588" name="Emerging Technologies" {...linkProps} />
              <CourseLink code="MEJO 589" name="Motion Graphics" {...linkProps} />
              <CourseLink code="MEJO 593" name="Washington In-Residence Semester" {...linkProps} />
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

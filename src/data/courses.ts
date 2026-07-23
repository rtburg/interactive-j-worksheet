export type CourseCode = string;

export interface CourseInfo {
  code: CourseCode;
  prerequisites: CourseCode[];
}

/**
 * Prerequisite data parsed from public/mejo_prerequisites2.csv.
 * Each entry maps a course code to its direct prerequisites.
 * "None" entries have an empty array.
 */
const rawPrerequisites: Record<CourseCode, CourseInfo> = {
  "POLI 100": { code: "POLI 100", prerequisites: [] },
  "POLI 130": { code: "POLI 130", prerequisites: [] },
  "POLI 150": { code: "POLI 150", prerequisites: [] },
  "POLI 202": { code: "POLI 202", prerequisites: [] },
  "POLI 203": { code: "POLI 203", prerequisites: [] },
  "POLI 205": { code: "POLI 205", prerequisites: [] },
  "MEJO 121": { code: "MEJO 121", prerequisites: [] },
  "MEJO 153": { code: "MEJO 153", prerequisites: [] },
  "MEJO 340": { code: "MEJO 340", prerequisites: ["MEJO 153"] },
  "MEJO 129": { code: "MEJO 129", prerequisites: [] },
  "MEJO 137": { code: "MEJO 137", prerequisites: [] },
  "MEJO 141": { code: "MEJO 141", prerequisites: [] },
  "MEJO 142": { code: "MEJO 142", prerequisites: [] },
  "MEJO 144": { code: "MEJO 144", prerequisites: [] },
  "MEJO 180": { code: "MEJO 180", prerequisites: [] },
  "MEJO 182": { code: "MEJO 182", prerequisites: [] },
  "MEJO 187": { code: "MEJO 187", prerequisites: [] },
  "MEJO 190": { code: "MEJO 190", prerequisites: [] },
  "MEJO 206": { code: "MEJO 206", prerequisites: [] },
  "MEJO 242": { code: "MEJO 242", prerequisites: [] },
  "MEJO 244": { code: "MEJO 244", prerequisites: [] },
  "MEJO 245": { code: "MEJO 245", prerequisites: [] },
  "MEJO 252": { code: "MEJO 252", prerequisites: [] },
  "MEJO 253": { code: "MEJO 253", prerequisites: ["MEJO 153"] },
  "MEJO 332": { code: "MEJO 332", prerequisites: ["MEJO 137", "MEJO 153"] },
  "MEJO 333": { code: "MEJO 333", prerequisites: ["MEJO 121"] },
  "MEJO 334": { code: "MEJO 334", prerequisites: [] },
  "MEJO 341": { code: "MEJO 341", prerequisites: ["MEJO 153"] },
  "MEJO 342": { code: "MEJO 342", prerequisites: [] },
  "MEJO 352": { code: "MEJO 352", prerequisites: [] },
  "MEJO 353": { code: "MEJO 353", prerequisites: [] },
  "MEJO 356": { code: "MEJO 356", prerequisites: ["MEJO 153"] },
  "MEJO 358": { code: "MEJO 358", prerequisites: ["MEJO 153"] },
  "MEJO 371": { code: "MEJO 371", prerequisites: ["MEJO 137"] },
  "MEJO 372": { code: "MEJO 372", prerequisites: ["MEJO 137"] },
  "MEJO 373": { code: "MEJO 373", prerequisites: [] },
  "MEJO 374": { code: "MEJO 374", prerequisites: [] },
  "MEJO 379": { code: "MEJO 379", prerequisites: ["MEJO 137"] },
  "MEJO 421": { code: "MEJO 421", prerequisites: ["MEJO 121", "MEJO 252"] },
  "MEJO 424": { code: "MEJO 424", prerequisites: [] },
  "MEJO 425": { code: "MEJO 425", prerequisites: [] },
  "MEJO 432": { code: "MEJO 432", prerequisites: [] },
  "MEJO 433": { code: "MEJO 433", prerequisites: [] },
  "MEJO 435": { code: "MEJO 435", prerequisites: ["MEJO 137"] },
  "MEJO 437": { code: "MEJO 437", prerequisites: ["MEJO 137", "MEJO 153"] },
  "MEJO 438": { code: "MEJO 438", prerequisites: [] },
  "MEJO 439": { code: "MEJO 439", prerequisites: [] },
  "MEJO 440": { code: "MEJO 440", prerequisites: ["MEJO 340"] },
  "MEJO 441": { code: "MEJO 441", prerequisites: [] },
  "MEJO 442": { code: "MEJO 442", prerequisites: [] },
  "MEJO 444": { code: "MEJO 444", prerequisites: [] },
  "MEJO 445": { code: "MEJO 445", prerequisites: [] },
  "MEJO 447": { code: "MEJO 447", prerequisites: ["MEJO 137", "MEJO 153"] },
  "MEJO 448": { code: "MEJO 448", prerequisites: [] },
  "MEJO 455": { code: "MEJO 455", prerequisites: [] },
  "MEJO 459": { code: "MEJO 459", prerequisites: ["MEJO 153"] },
  "MEJO 463": { code: "MEJO 463", prerequisites: [] },
  "MEJO 466": { code: "MEJO 466", prerequisites: [] },
  "MEJO 467": { code: "MEJO 467", prerequisites: [] },
  "MEJO 469": { code: "MEJO 469", prerequisites: [] },
  "MEJO 471": { code: "MEJO 471", prerequisites: [] },
  "MEJO 475": { code: "MEJO 475", prerequisites: [] },
  "MEJO 476": { code: "MEJO 476", prerequisites: [] },
  "MEJO 477": { code: "MEJO 477", prerequisites: [] },
  "MEJO 479": { code: "MEJO 479", prerequisites: [] },
  "MEJO 482": { code: "MEJO 482", prerequisites: ["MEJO 182"] },
  "MEJO 484": { code: "MEJO 484", prerequisites: ["MEJO 182"] },
  "MEJO 487": { code: "MEJO 487", prerequisites: ["MEJO 187"] },
  "MEJO 488": { code: "MEJO 488", prerequisites: [] },
  "MEJO 489": { code: "MEJO 489", prerequisites: ["MEJO 180"] },
  "MEJO 490": { code: "MEJO 490", prerequisites: [] },
  "MEJO 500": { code: "MEJO 500", prerequisites: [] },
  "MEJO 522": { code: "MEJO 522", prerequisites: ["MEJO 421"] },
  "MEJO 523": { code: "MEJO 523", prerequisites: [] },
  "MEJO 530": { code: "MEJO 530", prerequisites: [] },
  "MEJO 531": { code: "MEJO 531", prerequisites: ["MEJO 137"] },
  "MEJO 532": { code: "MEJO 532", prerequisites: [] },
  "MEJO 533": { code: "MEJO 533", prerequisites: ["MEJO 137", "MEJO 332"] },
  "MEJO 541": { code: "MEJO 541", prerequisites: [] },
  "MEJO 542": { code: "MEJO 542", prerequisites: ["MEJO 467"] },
  "MEJO 544": { code: "MEJO 544", prerequisites: [] },
  "MEJO 550": { code: "MEJO 550", prerequisites: [] },
  "MEJO 553": { code: "MEJO 553", prerequisites: ["MEJO 153", "MEJO 253"] },
  "MEJO 557": { code: "MEJO 557", prerequisites: ["MEJO 153"] },
  "MEJO 560": { code: "MEJO 560", prerequisites: [] },
  "MEJO 562": { code: "MEJO 562", prerequisites: [] },
  "MEJO 565": { code: "MEJO 565", prerequisites: [] },
  "MEJO 569": { code: "MEJO 569", prerequisites: [] },
  "MEJO 570": { code: "MEJO 570", prerequisites: ["MEJO 253"] },
  "MEJO 571": { code: "MEJO 571", prerequisites: [] },
  "MEJO 572": { code: "MEJO 572", prerequisites: [] },
  "MEJO 580": { code: "MEJO 580", prerequisites: [] },
  "MEJO 581": { code: "MEJO 581", prerequisites: [] },
  "MEJO 582": { code: "MEJO 582", prerequisites: ["MEJO 121", "MEJO 180"] },
  "MEJO 583": { code: "MEJO 583", prerequisites: ["MEJO 487"] },
  "MEJO 584": { code: "MEJO 584", prerequisites: [] },
  "MEJO 585": { code: "MEJO 585", prerequisites: [] },
  "MEJO 588": { code: "MEJO 588", prerequisites: [] },
  "MEJO 589": { code: "MEJO 589", prerequisites: ["MEJO 182"] },
  "MEJO 591": { code: "MEJO 591", prerequisites: [] },
  "MEJO 592": { code: "MEJO 592", prerequisites: [] },
  "MEJO 593": { code: "MEJO 593", prerequisites: [] },
  "MEJO 594": { code: "MEJO 594", prerequisites: [] },
  "MEJO 596": { code: "MEJO 596", prerequisites: [] },
  "MEJO 625": { code: "MEJO 625", prerequisites: [] },
  "MEJO 630": { code: "MEJO 630", prerequisites: ["MEJO 253"] },
  "MEJO 631": { code: "MEJO 631", prerequisites: ["MEJO 424", "MEJO 463", "MEJO 467"] },
  "MEJO 634": { code: "MEJO 634", prerequisites: ["MEJO 332", "MEJO 379"] },
  "MEJO 644": { code: "MEJO 644", prerequisites: [] },
  "MEJO 652": { code: "MEJO 652", prerequisites: ["MEJO 467"] },
  "MEJO 653": { code: "MEJO 653", prerequisites: ["MEJO 475", "MEJO 652"] },
  "MEJO 656": { code: "MEJO 656", prerequisites: ["MEJO 153", "MEJO 356"] },
  "MEJO 669": { code: "MEJO 669", prerequisites: ["MEJO 469"] },
  "MEJO 670": { code: "MEJO 670", prerequisites: ["MEJO 379"] },
  "MEJO 671": { code: "MEJO 671", prerequisites: [] },
  "MEJO 673": { code: "MEJO 673", prerequisites: ["MEJO 371", "MEJO 372"] },
  "MEJO 674": { code: "MEJO 674", prerequisites: [] },
  "MEJO 677": { code: "MEJO 677", prerequisites: ["MEJO 477"] },
  "MEJO 681": { code: "MEJO 681", prerequisites: ["MEJO 580"] },
  "MEJO 683": { code: "MEJO 683", prerequisites: ["MEJO 482"] },
  "MEJO 690": { code: "MEJO 690", prerequisites: [] },
  "MEJO 691H": { code: "MEJO 691H", prerequisites: [] },
  "MEJO 692H": { code: "MEJO 692H", prerequisites: [] },
  "PHIL 160": { code: "PHIL 160", prerequisites: [] },
  "PHIL 163": { code: "PHIL 163", prerequisites: [] },
  "PHIL 170": { code: "PHIL 170", prerequisites: [] },
  "PHIL 272": { code: "PHIL 272", prerequisites: [] },
};

export const courseCatalog = rawPrerequisites;

/** Returns the direct prerequisites for a course code. */
export function getPrerequisites(code: CourseCode): CourseCode[] {
  return rawPrerequisites[code]?.prerequisites ?? [];
}

/** Returns the full transitive closure of prerequisites for a course code. */
export function getTransitivePrerequisites(code: CourseCode): Set<CourseCode> {
  const result = new Set<CourseCode>();
  const stack: CourseCode[] = [...getPrerequisites(code)];
  while (stack.length > 0) {
    const current = stack.pop()!;
    if (result.has(current)) continue;
    result.add(current);
    stack.push(...getPrerequisites(current));
  }
  return result;
}

/** Returns the set of all course codes that have no prerequisites. */
export function getNoPrerequisiteCourses(): Set<CourseCode> {
  const result = new Set<CourseCode>();
  for (const [code, info] of Object.entries(rawPrerequisites)) {
    if (info.prerequisites.length === 0) {
      result.add(code);
    }
  }
  return result;
}

/**
 * Normalizes a display course code for lookup.
 * Strips annotations like "[NOT IN CATALOG]" and footnote markers.
 */
export function normalizeCourseCode(displayCode: string): CourseCode {
  return displayCode.replace(/\[.*?\]/g, "").trim();
}

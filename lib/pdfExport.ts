import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import type { FamilyPlan, FamilyDayPlan } from "@/types/diet";
import { describeMealForProfile, mealHasOverrides, getProfileLabel } from "./meals";

const DAY_ORDER = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function getMealKeys(plan: FamilyPlan): string[] {
  const keys = new Set<string>();
  for (const day of DAY_ORDER) {
    const d = plan.days[day];
    if (d) {
      Object.keys(d).forEach((k) => keys.add(k));
    }
  }
  return Array.from(keys);
}

function formatMealLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

export function downloadWeeklyPlanPdf(
  profileName: string,
  weekNumber: number,
  plan: FamilyPlan,
  currentWeight: number | null,
  targetWeight: number
): void {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 14;
  const tableWidth = pageWidth - margin * 2;
  const dayColWidth = 24;
  const mealColWidth = (tableWidth - dayColWidth) / Math.max(1, getMealKeys(plan).length);
  let y = 20;

  doc.setFontSize(18);
  doc.text("Weekly Diet Plan", margin, y);
  y += 10;

  doc.setFontSize(12);
  doc.text(`Profile: ${profileName}`, margin, y);
  y += 6;
  doc.text(`Week: ${weekNumber}`, margin, y);
  y += 6;
  if (currentWeight != null) {
    doc.text(`Current weight: ${currentWeight} kg`, margin, y);
    y += 6;
  }
  doc.text(`Target weight: ${targetWeight} kg`, margin, y);
  y += 12;

  const mealKeys = getMealKeys(plan);
  const headers = ["Day", ...mealKeys.map(formatMealLabel)];

  const rows: string[][] = [];
  for (const day of DAY_ORDER) {
    const dayPlan = plan.days[day] as FamilyDayPlan | undefined;
    if (!dayPlan) continue;
    const row = [
      day,
      ...mealKeys.map((k) => {
        const m = dayPlan[k];
        if (!m) return "";
        if (!mealHasOverrides(m)) {
          return m.base.title ?? "";
        }
        const husband = describeMealForProfile(m, "husband");
        const wife = describeMealForProfile(m, "wife");
        return `${getProfileLabel("husband")}: ${husband}\n${getProfileLabel(
          "wife"
        )}: ${wife}`;
      }),
    ];
    rows.push(row);
  }

  const columnStyles: Record<number, { cellWidth: number }> = {
    0: { cellWidth: dayColWidth },
  };
  for (let i = 0; i < mealKeys.length; i++) {
    columnStyles[i + 1] = { cellWidth: mealColWidth };
  }

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    tableWidth,
    head: [headers],
    body: rows,
    theme: "grid",
    styles: { fontSize: 8, cellPadding: 2, overflow: "linebreak" },
    columnStyles,
  });

  doc.save(`diet-plan-${profileName.replace(/\s+/g, "-")}-week-${weekNumber}.pdf`);
}

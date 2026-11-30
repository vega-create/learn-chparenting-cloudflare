import { Metadata } from "next";
import { UI_UNITS } from "@/data/upper-intermediate";
import { GEPT_UPPER_INTERMEDIATE_GUIDES } from "@/data/guides/gept-upper-intermediate-guides";
import GuideOverviewClient from "./GuideOverviewClient";
import { GuideUnitDetails } from "@/components/seo/GuideUnitDetails";

export const metadata: Metadata = {
  title: "GEPT 中高級家長陪伴指南 | learn.chparenting.com",
  description: "全民英檢中高級家長陪伴指南：每個單元 30 秒看完今天要陪什麼、怎麼陪、大約要多久，還有孩子最常卡住的地方和怎麼帶過。不用懂英文也能陪，免費使用。",
};

export default function Page() {
  const units = UI_UNITS.map((u) => ({
    id: u.id,
    title: u.title,
    icon: u.icon,
    hasGuide: !!GEPT_UPPER_INTERMEDIATE_GUIDES[u.id],
    estimatedTime: GEPT_UPPER_INTERMEDIATE_GUIDES[u.id]?.estimatedTime || "20 分鐘",
    learningGoal: GEPT_UPPER_INTERMEDIATE_GUIDES[u.id]?.learningGoal || "",
  }));

  const fullUnits = UI_UNITS.map((u) => ({
    id: u.id,
    title: u.title,
    href: `/upper-intermediate/guide/unit-${String(u.id).padStart(2, "0")}`,
    guide: GEPT_UPPER_INTERMEDIATE_GUIDES[u.id],
  }));

  return (
    <GuideOverviewClient
      toolName="GEPT 中高級"
      level="upper-intermediate"
      toolSlug="gept"
      ebookSlug="gept-upper-intermediate"
      units={units}
      details={<GuideUnitDetails toolName="GEPT 中高級" units={fullUnits} />}
    />
  );
}

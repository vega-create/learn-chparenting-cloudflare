import { Metadata } from "next";
import { N3_UNITS } from "@/data/jlpt-n3";
import { JLPT_N3_GUIDES } from "@/data/guides/jlpt-n3-guides";
import GuideOverviewClient from "./GuideOverviewClient";
import { GuideUnitDetails } from "@/components/seo/GuideUnitDetails";

export const metadata: Metadata = {
  title: "日文 N3 家長陪伴指南 | learn.chparenting.com",
  description: "日檢 N3家長陪伴指南：每個單元 30 秒看完今天要陪什麼、怎麼陪、大約要多久，還有孩子最常卡住的地方和怎麼帶過。不用懂日文也能陪，免費使用。",
};

export default function Page() {
  const units = N3_UNITS.map((u) => ({
    id: u.id,
    title: u.title,
    icon: u.icon,
    hasGuide: !!JLPT_N3_GUIDES[u.id],
    estimatedTime: JLPT_N3_GUIDES[u.id]?.estimatedTime || "15 分鐘",
    learningGoal: JLPT_N3_GUIDES[u.id]?.learningGoal || "",
  }));

  const fullUnits = N3_UNITS.map((u) => ({
    id: u.id,
    title: u.title,
    href: `/jlpt-n3/guide/unit-${String(u.id).padStart(2, "0")}`,
    guide: JLPT_N3_GUIDES[u.id],
  }));

  return (
    <GuideOverviewClient
      toolName="日文 N3"
      level="n3"
      toolSlug="japanese"
      ebookSlug="japanese-n3"
      units={units}
      details={<GuideUnitDetails toolName="日文 N3" units={fullUnits} />}
    />
  );
}

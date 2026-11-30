import type { Metadata } from "next";
import { GOOGLE_NOINDEX_FOLLOW } from "@/lib/seo";
import WritingSEO from "@/components/seo/WritingSEO";
import { UI_WRITING } from "@/data/writing/upper-intermediate-writing";

export const metadata: Metadata = {
  title: "GEPT 中高級寫作練習｜免費線上練習 | learn.chparenting.com",
  description: "全民英檢中高級寫作練習：題型解析與範例引導，從單句到短文一步一步寫，每題附解析與常見錯誤提醒，寫完可對照範例修改，適合每週練兩三篇。免費線上使用、不用註冊，手機平板都能用。",
  alternates: { canonical: "https://learn.chparenting.com/upper-intermediate/writing" },
  robots: GOOGLE_NOINDEX_FOLLOW,
};

export default function UpperIntermediateWritingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <WritingSEO levelName="GEPT 中高級" levelPath="upper-intermediate" language="en" data={UI_WRITING} />
    </>
  );
}

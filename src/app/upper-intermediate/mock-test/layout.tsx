import type { Metadata } from "next";
import { GOOGLE_NOINDEX_FOLLOW } from "@/lib/seo";

export const metadata: Metadata = {
  title: "GEPT 中高級模擬測驗｜免費線上練習 | learn.chparenting.com",
  description: "全民英檢中高級免費線上模擬測驗：題型比照正式測驗，計時作答、交卷即時計分，答錯的題目可回看解說，考前先熟悉節奏最有效。免費使用、不用註冊，可重複練習。",
  alternates: { canonical: "https://learn.chparenting.com/upper-intermediate/mock-test" },
  robots: GOOGLE_NOINDEX_FOLLOW,
};

export default function UpperIntermediateMockTestLayout({ children }: { children: React.ReactNode }) {
  return children;
}

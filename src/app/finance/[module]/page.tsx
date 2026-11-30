import ClientPage from "./ClientPage";
import { getModuleById } from "@/data/finance/modules";
import FinanceModuleSEO from "@/components/seo/FinanceModuleSEO";
import type { Metadata } from "next";
import { GOOGLE_NOINDEX_FOLLOW } from "@/lib/seo";

export function generateStaticParams() {
  return [
    { module: "money-basics" },
    { module: "needs-vs-wants" },
    { module: "savings-calculator" },
    { module: "allowance-budget" },
    { module: "red-envelope" },
    { module: "expense-tracker" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ module: string }>;
}): Promise<Metadata> {
  const { module } = await params;
  const m = getModuleById(module);
  if (!m) return {};
  return {
    title: `${m.title}｜兒童理財教育免費教材 | learn.chparenting.com`,
    description: `兒童理財教育「${m.title}」：${m.description}。互動式學習，做完立刻看到結果，適合國小親子一起討論；免費線上使用、不用註冊，手機平板都能用，幫孩子從小建立正確金錢觀。`,
    alternates: { canonical: `https://learn.chparenting.com/finance/${m.id}` },
    robots: GOOGLE_NOINDEX_FOLLOW,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module: moduleId } = await params;
  const m = getModuleById(moduleId);

  return (
    <div className="">
      <ClientPage />
      {m && <FinanceModuleSEO module={m} />}
    </div>
  );
}

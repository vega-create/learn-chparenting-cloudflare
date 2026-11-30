import type { GuideContent } from "@/components/ParentGuide";

export interface GuideUnitFull {
  id: number;
  title: string;
  href: string;
  guide?: GuideContent;
}

/**
 * 指南總覽頁的伺服器端內容：把每個單元的陪伴指南（今天學什麼、怎麼陪、
 * 過關清單、常卡住的地方）直接渲染在總覽頁上，用 <details> 收合。
 *
 * 單元指南頁本身是 noindex（單頁太薄），這些手寫內容原本在搜尋引擎眼裡
 * 等於不存在；放到總覽頁，總覽頁才有真正的內容可以被評價。
 */
export function GuideUnitDetails({ toolName, units }: { toolName: string; units: GuideUnitFull[] }) {
  const withGuide = units.filter((u) => u.guide);
  if (withGuide.length === 0) return null;
  return (
    <section className="mt-8">
      <h2 className="text-lg font-bold text-[#263238] border-l-4 border-[#E65E83] pl-3 mb-1">{toolName} 每個單元的陪伴重點</h2>
      <p className="text-sm text-[#52616B] mt-0 mb-3">點開任一單元，就能看到今天學什麼、可以怎麼陪、過關清單和孩子常卡住的地方。</p>
      <div className="space-y-2">
        {withGuide.map((u) => {
          const g = u.guide!;
          return (
            <details key={u.id} className="bg-white rounded-xl border border-slate-200 px-4 py-3">
              <summary className="cursor-pointer font-bold text-[#263238] text-sm">
                第 {u.id} 單元：{u.title}
                <span className="ml-2 text-xs font-normal text-[#52616B]">{g.todayTopic} · {g.estimatedTime}</span>
              </summary>
              <div className="mt-3 text-sm text-[#52616B] leading-relaxed space-y-2">
                <p className="m-0"><span className="font-bold text-[#263238]">學習目標：</span>{g.learningGoal}</p>
                <div>
                  <span className="font-bold text-[#263238]">可以怎麼陪：</span>
                  {g.guidanceText.split("\n").filter(Boolean).map((line, i) => (
                    <p key={i} className="m-0">{line}</p>
                  ))}
                </div>
                <div>
                  <span className="font-bold text-[#263238]">過關清單：</span>
                  <ul className="m-0 mt-1 pl-5">
                    {g.passChecklist.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                </div>
                <p className="m-0"><span className="font-bold text-[#263238]">常卡住的地方：</span>{g.commonIssues}</p>
                <a href={u.href} className="inline-block text-[#2457A7] font-bold no-underline hover:underline">看完整單元指南 →</a>
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}

import { getUnitGuide } from "@/lib/unit-guides";

export interface OutlineUnit {
  id: number;
  title: string;
  subtitle?: string;
  grammar: { title: string }[];
  vocabCount: number;
}

/**
 * 級別總覽頁的「每個單元在學什麼」：單元主題、文法點、單字數，
 * 加上該單元家長指南裡的學習目標。全部取自單元資料與指南資料，不另外寫模板句。
 */
export function UnitOutline({ levelSlug, basePath, units }: { levelSlug: string; basePath: string; units: OutlineUnit[] }) {
  if (units.length === 0) return null;
  return (
    <section className="mt-10 p-6 bg-white rounded-2xl border border-slate-200">
      <h2 className="text-lg font-bold text-[#263238] border-l-4 border-[#E65E83] pl-3 mb-1">每個單元在學什麼</h2>
      <p className="text-sm text-[#52616B] mt-0 mb-3">先看主題和文法點，挑最需要的單元開始練。</p>
      <ol className="list-none p-0 m-0 divide-y divide-slate-100">
        {units.map((u) => {
          const g = getUnitGuide(levelSlug, u.id);
          const grammar = u.grammar.map((x) => x.title).filter(Boolean);
          return (
            <li key={u.id} className="py-2.5 text-sm">
              <a href={`${basePath}/unit/${u.id}`} className="font-bold text-[#263238] no-underline hover:text-[#2457A7]">
                第 {u.id} 單元　{u.title}{u.subtitle ? `（${u.subtitle}）` : ""}
              </a>
              <div className="text-[#52616B] mt-0.5">
                {u.vocabCount} 個單字{grammar.length > 0 ? `　·　文法：${grammar.join("、")}` : ""}
              </div>
              {g?.learningGoal && <div className="text-[#52616B] mt-0.5">學習目標：{g.learningGoal}</div>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

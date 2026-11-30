export interface OutlineItem {
  title: string;
  desc?: string;
  meta?: string;
  href: string;
  points?: string[];
}
export interface OutlineGroup {
  title: string;
  items: OutlineItem[];
}

/**
 * 科目首頁的「各主題內容一覽」：每個主題有什麼、幾題、觀念有哪些，
 * 全部從該科目的題庫資料算出來，資料一改這裡就跟著變。
 */
export function TopicOutline({ heading, intro, groups }: { heading: string; intro?: string; groups: OutlineGroup[] }) {
  return (
    <section className="mt-10 p-6 bg-white rounded-2xl border border-slate-200">
      <h2 className="text-lg font-bold text-[#263238] border-l-4 border-[#E65E83] pl-3 mb-1">{heading}</h2>
      {intro && <p className="text-sm text-[#52616B] mt-0 mb-3">{intro}</p>}
      <div className="space-y-5">
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="text-base font-bold text-[#263238] m-0 mb-2">{g.title}</h3>
            <ul className="list-none p-0 m-0 divide-y divide-slate-100">
              {g.items.map((it) => (
                <li key={it.href} className="py-2.5 text-sm">
                  <a href={it.href} className="font-bold text-[#263238] no-underline hover:text-[#2457A7]">{it.title}</a>
                  {it.meta && <span className="ml-2 text-xs text-[#52616B]">{it.meta}</span>}
                  {it.desc && <div className="text-[#52616B] mt-0.5">{it.desc}</div>}
                  {it.points && it.points.length > 0 && (
                    <ul className="m-0 mt-1 pl-5 text-[#52616B] space-y-0.5">
                      {it.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

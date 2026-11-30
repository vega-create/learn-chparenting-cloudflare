import { Metadata } from "next";

/**
 * Shared robots directives.
 *
 * NOINDEX_FOLLOW is for pages that exist for people already using the site but
 * have nothing to offer a searcher: the per-unit 答案 pages (whose content sits
 * behind a "我是家長" click, so Googlebot only ever sees an empty shell) and the
 * per-unit 家長陪伴指南 pages (~300 characters of real text each).
 *
 * Google had been crawling all ~50 of them and filing every one under
 * 「已檢索 - 目前尚未建立索引」. Keeping thin pages in the indexable set drags down
 * how Google judges the site as a whole and burns crawl budget that the unit
 * and blog pages need. `follow` stays on so link equity still flows through to
 * the practice pages these link to.
 */
export const NOINDEX_FOLLOW: Metadata["robots"] = {
  index: false,
  follow: true,
};

/**
 * GOOGLE_NOINDEX_FOLLOW 只對 Googlebot 生效（<meta name="googlebot">），Bing 等其他
 * 搜尋引擎會忽略它、照常索引。
 *
 * 2026-11 把練習模式頁、桌遊頁、科目子頁、未擴寫級別的 unit 頁全部 noindex 之後，
 * Google 那邊是預期效果（整站只剩 87 頁精簡版），但 learn 七成搜尋流量來自 Bing，
 * 通用 noindex 會把 Bing 已在排名的頁一起拿掉。這些頁對 Bing 的搜尋者是有用的，
 * 所以改成只擋 Google；dashboard／auth／answers 這類對任何搜尋者都沒內容的頁
 * 仍用上面的 NOINDEX_FOLLOW。
 */
export const GOOGLE_NOINDEX_FOLLOW: Metadata["robots"] = {
  googleBot: { index: false, follow: true },
};

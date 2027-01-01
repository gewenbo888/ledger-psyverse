"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useL } from "@/lib/providers";

const MEDIAN_LIFESPAN_YEARS = 73.4;
const MS_PER_WEEK = 1000 * 60 * 60 * 24 * 7;

export default function Home() {
  const { tr, lang } = useL();

  // Ticker — counts down from a "median age" reference. Pure illustrative.
  const [now, setNow] = useState<number>(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // Reference: assume the visitor is 30 years old. We don't know their age.
  // The ticker is illustrative — "if you were born today, you'd have this many weeks ahead at the median".
  const totalWeeksAtMedian = Math.floor(MEDIAN_LIFESPAN_YEARS * 52.1429);
  // Live counter: weeks since the page loaded (subtle motion only).
  const [t0] = useState(now);
  const elapsedWeeks = (now - t0) / MS_PER_WEEK;
  const tickerWeeks = totalWeeksAtMedian - elapsedWeeks;

  return (
    <main className="atmos">
      {/* HERO */}
      <section className="container-l py-24 md:py-40">
        <div className="max-w-3xl animate-slow-in">
          <div className="eyebrow mb-8">{tr("heroEyebrow")}</div>
          <h1 className="display-1 mb-10">{tr("heroTitle")}</h1>
          <p className="lede max-w-2xl">{tr("heroSubtitle")}</p>

          <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/timeline" className="btn-primary">
              {tr("heroCta")} →
            </Link>
            <a href="#premise" className="btn-ghost">
              {tr("heroSecondary")}
            </a>
          </div>
        </div>

        {/* Ticker */}
        <div className="mt-24 max-w-2xl border-l border-gold/40 pl-6 md:mt-32">
          <div className="eyebrow mb-3">{lang === "en" ? "Reference: median lifespan" : "参考：中位寿命"}</div>
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-4xl tabular-nums text-gold animate-breathe md:text-5xl">
              {tickerWeeks.toFixed(2)}
            </span>
            <span className="text-bone">{tr("tickerWeeksLeft")}</span>
          </div>
          <p className="mt-3 text-sm italic text-bone">{tr("tickerStatistical")}</p>
        </div>
      </section>

      {/* PREMISES */}
      <section id="premise" className="border-t border-smoke/40 py-24 md:py-32">
        <div className="container-l">
          <div className="eyebrow mb-12">{tr("premiseEyebrow")}</div>
          <div className="grid gap-x-10 gap-y-16 md:grid-cols-3">
            <Premise n="I" titleK="premise1Title" bodyK="premise1Body" />
            <Premise n="II" titleK="premise2Title" bodyK="premise2Body" />
            <Premise n="III" titleK="premise3Title" bodyK="premise3Body" />
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="border-t border-smoke/40 py-24 md:py-32">
        <div className="container-narrow">
          <div className="eyebrow mb-8">{tr("manifestoEyebrow")}</div>
          <div className="prose-body">
            <p>{tr("manifestoBody1")}</p>
            <p>{tr("manifestoBody2")}</p>
            <p>{tr("manifestoBody3")}</p>
          </div>
        </div>
      </section>

      {/* MODULE INDEX */}
      <section className="border-t border-smoke/40 py-24 md:py-32">
        <div className="container-l">
          <div className="grid gap-px bg-smoke/40 md:grid-cols-2">
            <ModuleCard
              n="I"
              titleK="navTimeline"
              descK={lang === "en" ? null : null}
              href="/timeline"
              text={
                lang === "en"
                  ? "A 100-year canvas. One cell per week. The ones spent are lit. Look, without commentary."
                  : "一张百年画布，每格一周。已度过的那些被点亮。请直接看，不必评论。"
              }
            />
            <ModuleCard
              n="II"
              titleK="navDecisions"
              href="/decisions"
              text={
                lang === "en"
                  ? "Pick a daily commitment, see what it accumulates to over decades, and what it cancels."
                  : "选一项每日投入，看它在数十年里累积成什么，又取消了什么。"
              }
            />
            <ModuleCard
              n="III"
              titleK="navMeaning"
              href="/meaning"
              text={
                lang === "en"
                  ? "Meaning, in three frames: biological, psychological, philosophical. Held together, the silhouette appears."
                  : "意义，从三个视角：生物学、心理学、哲学。三者并置，轮廓自现。"
              }
            />
            <ModuleCard
              n="IV"
              titleK="navCollective"
              href="/collective"
              text={
                lang === "en"
                  ? "How a billion lives are spent. Common patterns. The most repeated regrets, in their own words."
                  : "十亿人是怎么过完一生的。常见的模式。临终者最常重复的话，原话照录。"
              }
            />
          </div>
        </div>
      </section>

      {/* SOVEREIGN INFRASTRUCTURE FUNNEL */}
      <section id="psyverse-sovereign-funnel" className="border-t border-smoke/40 py-20 md:py-28">
        <div className="container-l">
          <div className="eyebrow mb-3">
            {lang === "zh" ? "现实主权基础设施 · 零中介抽成" : "SOVEREIGN INFRASTRUCTURE · 0% PLATFORM FEE"}
          </div>
          <h2 className="display-2 mb-4 max-w-3xl">
            {lang === "zh"
              ? "别再让 12% 平台抽成每月吞掉 $400+ 现金流"
              : "Stop Losing $400+/mo on 12% Platform Fees"}
          </h2>
          <p className="prose-body mb-10 max-w-3xl">
            {lang === "zh"
              ? "散买各类 SaaS 与 AI API 每月烧掉 $2,632 和每周 20+ 小时，但是闭源套壳平台依然锁死你的利润率。耗时 30 天实测 130 款在线工具后，第 1 步是先拿 $9 核心 5 件套 Starter（省 $86），或直接解锁 128 套自托管 Node/CLI 源码包（$59 对比 $2,632 省 $2,573）与 18 万字《现实主权》数字 OS（¥99 / $29），支持 5 链 USDC/USDT、PayPal 与微信支付宝 0 抽成秒发。"
              : "Renting fragmented SaaS & AI APIs drains $2,632 and 20+ hours every week, however closed wrappers lock you out of your own margins. After 30 days auditing 130 live tools, step 1 is grabbing the $9 Top-5 Starter Pack (save $86) or bundling all 128 self-hosted Node/CLI kits ($59 vs $2,632 — save $2,573) plus the 180k-word Reality Sovereignty Digital OS ($29) with 0%-fee checkout."}
          </p>
          <div className="grid gap-px bg-smoke/40 md:grid-cols-2">
            <a
              href="https://psyverse.fun/pay?src=ledger-psyverse&sku=master"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ink p-8 transition-colors hover:bg-graphite md:p-10"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-gold">
                {lang === "zh" ? "旗舰著作 · ¥99 / ¥199 · $29 / $49" : "DIGITAL OS · $29 / $49 · ¥99 / ¥199"}
              </div>
              <h3 className="display-3 mt-3 transition-colors group-hover:text-gold">
                {lang === "zh" ? "《现实主权》五卷本数字自贩机 →" : "Reality Sovereignty Digital Edition →"}
              </h3>
              <p className="prose-body mt-3">
                {lang === "zh"
                  ? "94 页精排矢量 PDF + 离线交互 Web-Book + Obsidian 双链知识库，直连 0% 抽成主权收银台。"
                  : "94-page vector PDF + offline Web-Book + Obsidian vault covering sovereign systems and direct checkout."}
              </p>
            </a>
            <a
              href="https://psyverse.fun/pay?src=ledger-psyverse&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ink p-8 transition-colors hover:bg-graphite md:p-10"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-rust">
                {lang === "zh" ? "生产源码合辑 · $9 体验 / $59 对比 $2,632（省 $2,573）" : "PRODUCTION BUNDLE · $9 STARTER · $59 VS $2,632"}
              </div>
              <h3 className="display-3 mt-3 transition-colors group-hover:text-rust">
                {lang === "zh" ? "Sovereign AI 128 件套源码包（130 工具）→" : "Sovereign AI All-128-Kit Bundle (130 Tools) →"}
              </h3>
              <p className="prose-body mt-3">
                {lang === "zh"
                  ? "130 款在线 Base USDC x402 API & MCP 端点 + 128 套 MIT 自托管源码包，支持 5 链 USDC/USDT 秒验解锁。"
                  : "130 live Base USDC x402 APIs & MCP endpoints plus 128 MIT self-hosted kits with 5-chain USDC/USDT verification."}
              </p>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-bone">
            <a href="https://psyverse.fun/pay?src=ledger-psyverse&sku=sovereign-ai&tier=starter#arsenal" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "$9 核心 5 件套体验版 →" : "$9 Top-5 Starter Pack →"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/sample?src=ledger-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "免费试用包 ↗" : "Free Sample Kit ↗"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=ledger-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "Sovereign AI Hub 工具总站 ↗" : "Sovereign AI Hub ↗"}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=ledger-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}
            </a>
            <a href="https://bluefruit.psyverse.fun/?src=ledger-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "蓝果短剧 · 12 节点 GPU ↗" : "BlueFruit Studio ↗"}
            </a>
            <a href="https://psyverse.fun/payment?src=ledger-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "微信 · 支付宝 · USDC · PayPal ↗" : "WeChat · Alipay · USDC · PayPal ↗"}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function Premise({
  n,
  titleK,
  bodyK,
}: {
  n: string;
  titleK: "premise1Title" | "premise2Title" | "premise3Title";
  bodyK: "premise1Body" | "premise2Body" | "premise3Body";
}) {
  const { tr } = useL();
  return (
    <div>
      <div className="font-mono text-sm tracking-[0.2em] text-gold">{n}.</div>
      <h3 className="display-3 mt-3">{tr(titleK)}</h3>
      <p className="prose-body mt-5">{tr(bodyK)}</p>
    </div>
  );
}

function ModuleCard({
  n,
  titleK,
  href,
  text,
}: {
  n: string;
  titleK: "navTimeline" | "navDecisions" | "navMeaning" | "navCollective";
  descK?: any;
  href: string;
  text: string;
}) {
  const { tr } = useL();
  return (
    <Link href={href} className="group bg-ink p-10 md:p-12">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-xs tracking-[0.2em] text-gold">{n}</span>
        <span className="font-mono text-xs tracking-[0.18em] text-bone transition-colors group-hover:text-paper">
          →
        </span>
      </div>
      <h3 className="display-2 mt-4 transition-colors group-hover:text-gold">{tr(titleK)}</h3>
      <p className="prose-body mt-4 max-w-md">{text}</p>
    </Link>
  );
}

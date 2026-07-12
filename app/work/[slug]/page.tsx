import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { details, getDetail } from "@/data/projects-detail";

export function generateStaticParams() {
  return details.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = getDetail(slug);
  if (!detail) return {};
  return { title: detail.title, description: detail.problem[0] };
}

export default async function WorkDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = getDetail(slug);
  if (!d) notFound();

  return (
    <article className="detail">
      <Link href="/#work" className="back">
        ← 작업 목록
      </Link>

      <header className="section" style={{ paddingTop: "1.5rem" }}>
        <h1 className="detail-title">{d.title}</h1>
        <p className="detail-meta">
          {d.role} · {d.period}
        </p>
        <ul className="tags" style={{ marginTop: "1rem" }}>
          {d.stack.map((s) => (
            <li key={s} className="tag">
              {s}
            </li>
          ))}
        </ul>
      </header>

      {/* 결과를 위로 올립니다. 읽는 사람은 결론부터 봅니다. */}
      <section className="section">
        <p className="eyebrow">결과</p>
        <div className="metrics">
          {d.result.map((r) => (
            <div key={r.label} className="metric">
              <div className="metric-value">{r.value}</div>
              <div className="metric-label">{r.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">문제</p>
        {d.problem.map((p, i) => (
          <p key={i} className="prose">
            {p}
          </p>
        ))}
      </section>

      <section className="section">
        <p className="eyebrow">접근</p>
        {d.approach.map((p, i) => (
          <p key={i} className="prose">
            {p}
          </p>
        ))}
      </section>

      <section className="section">
        <p className="eyebrow">설계</p>
        {d.design.body.map((p, i) => (
          <p key={i} className="prose">
            {p}
          </p>
        ))}

        {/* ERD가 들어갈 자리. 이미지 한 장이면 충분합니다. */}
        {/* <img src="/erd-outsourcing.svg" alt="Master–Detail 테이블 구조" className="figure" /> */}

        <div className="decisions">
          {d.design.decisions.map((dec) => (
            <div key={dec.title} className="decision">
              <h3 className="decision-title">{dec.title}</h3>
              <p className="decision-why">{dec.why}</p>
            </div>
          ))}
        </div>
      </section>

      {d.tradeoffs && (
        <section className="section">
          <p className="eyebrow">하지 않은 것</p>
          {d.tradeoffs.map((t) => (
            <div key={t.did} className="tradeoff">
              <p className="tradeoff-did">{t.did}</p>
              <p className="tradeoff-instead">{t.instead}</p>
              <p className="prose">{t.why}</p>
            </div>
          ))}
        </section>
      )}

      <section className="section">
        <p className="eyebrow">운영</p>
        {d.resultNote.map((p, i) => (
          <p key={i} className="prose">
            {p}
          </p>
        ))}
      </section>
    </article>
  );
}

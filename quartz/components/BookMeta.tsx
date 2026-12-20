import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import portfolioStyle from "./styles/portfolio.scss"
import { isPost, str } from "./portfolio"

/** 책 기록 상단 요약 (frontmatter: book, author, translator, publisher, range, read). book 이 있는 글만 표시 */
const BookMeta: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  if (!isPost(fileData)) return null
  const fm = (fileData.frontmatter ?? {}) as Record<string, unknown>
  const book = str(fm.book)
  if (!book) return null
  const rows: [string, string][] = [["책", book]]
  const fields: [string, string][] = [
    ["저자", "author"],
    ["옮긴이", "translator"],
    ["출판", "publisher"],
    ["범위", "range"],
    ["읽은 날", "read"],
  ]
  for (const [label, key] of fields) {
    // YAML 에서 2026-12-04 처럼 따옴표 없이 쓰면 Date 로 파싱됨
    const raw = fm[key]
    const v = raw instanceof Date ? raw.toISOString().slice(0, 10) : str(raw)
    if (v) rows.push([label, v])
  }
  return (
    <div class="project-meta">
      <dl>
        {rows.map(([k, v]) => (
          <>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </>
        ))}
      </dl>
    </div>
  )
}
BookMeta.css = portfolioStyle
export default (() => BookMeta) satisfies QuartzComponentConstructor

import { QuartzPluginData } from "../plugins/vfile"
import { FullSlug, resolveRelative } from "../util/path"
import { GlobalConfiguration } from "../cfg"
import { byDateAndAlphabetical } from "./PageList"
import { Date, getDate } from "./Date"
import { keywords, topics } from "../../keywords.config"

const known = new Set(keywords.map((k) => k.key))
const warned = new Set<string>()

/** 글이 속한 분야 폴더 key (분야 index 페이지 포함). 분야 밖이면 undefined */
export const topicOf = (f: QuartzPluginData) =>
  topics.find((t) => f.slug?.startsWith(`${t.key}/`))?.key

export const isPost = (f: QuartzPluginData) => {
  const topic = topicOf(f)
  return !!topic && f.slug !== `${topic}/index`
}
export const isProject = (f: QuartzPluginData) =>
  !!f.slug && f.slug.startsWith("projects/") && f.slug !== "projects/index"

export const postsOf = (all: QuartzPluginData[], cfg: GlobalConfiguration) =>
  all.filter(isPost).sort(byDateAndAlphabetical(cfg))
export const projectsOf = (all: QuartzPluginData[], cfg: GlobalConfiguration) =>
  all.filter(isProject).sort(byDateAndAlphabetical(cfg))

/** 고정 키워드 목록에 있는 태그만 (필터 바와 같은 순서) */
export const kwTags = (f: QuartzPluginData): string[] => {
  const tags = (f.frontmatter?.tags ?? []) as string[]
  for (const t of tags) {
    if (!known.has(t) && !warned.has(`${f.slug}:${t}`)) {
      warned.add(`${f.slug}:${t}`)
      console.warn(
        `[keywords] ${f.slug}: "${t}" 은(는) keywords.config.ts 에 등록되지 않은 태그입니다`,
      )
    }
  }
  return keywords.map((k) => k.key).filter((k) => tags.includes(k))
}
export const kwLabel = (key: string) => keywords.find((k) => k.key === key)?.label ?? key

export const str = (v: unknown): string | undefined =>
  typeof v === "string" && v.trim() ? v.trim() : undefined
export const strList = (v: unknown): string[] =>
  Array.isArray(v) ? v.map(String) : typeof v === "string" && v.trim() ? [v.trim()] : []

export const PostRow = (props: {
  page: QuartzPluginData
  from: FullSlug
  cfg: GlobalConfiguration
  interactive?: boolean
}) => {
  const { page, from, cfg, interactive } = props
  const tags = kwTags(page)
  return (
    <li class={interactive ? "section-li kw-item" : "section-li"} data-tags={tags.join(",")}>
      <div class="section">
        <p class="meta">{page.dates && <Date date={getDate(cfg, page)!} locale={cfg.locale} />}</p>
        <div class="desc">
          <h3>
            <a href={resolveRelative(from, page.slug!)} class="internal">
              {page.frontmatter?.title}
            </a>
          </h3>
          {str(page.frontmatter?.summary) && (
            <p class="summary">{str(page.frontmatter?.summary)}</p>
          )}
        </div>
        {interactive && (
          <ul class="tags">
            {tags.map((t) => (
              <li>
                <button type="button" class="kw-tag" data-kw={t}>
                  {kwLabel(t)}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}

export const ProjectCards = (props: { projects: QuartzPluginData[]; from: FullSlug }) => (
  <ul class="project-grid">
    {props.projects.map((p) => {
      const fm = (p.frontmatter ?? {}) as Record<string, unknown>
      const period = str(fm.period)
      const role = str(fm.role)
      const summary = str(fm.summary) ?? p.description
      const stack = strList(fm.stack)
      return (
        <li>
          <a class="internal project-card" href={resolveRelative(props.from, p.slug!)}>
            <span class="pc-title">{str(fm.title)}</span>
            {(period || role) && (
              <span class="pc-meta">{[period, role].filter(Boolean).join(" · ")}</span>
            )}
            {summary && <span class="pc-summary">{summary}</span>}
            {stack.length > 0 && (
              <span class="pc-stack">
                {stack.map((s) => (
                  <span>{s}</span>
                ))}
              </span>
            )}
          </a>
        </li>
      )
    })}
  </ul>
)

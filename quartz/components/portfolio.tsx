import { QuartzPluginData } from "../plugins/vfile"
import { FullSlug, resolveRelative } from "../util/path"
import { GlobalConfiguration } from "../cfg"
import { byDateAndAlphabetical } from "./PageList"
import { Date, getDate } from "./Date"
import { topics } from "../../keywords.config"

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

export const str = (v: unknown): string | undefined =>
  typeof v === "string" && v.trim() ? v.trim() : undefined
export const strList = (v: unknown): string[] =>
  Array.isArray(v) ? v.map(String) : typeof v === "string" && v.trim() ? [v.trim()] : []

export const PostRow = (props: {
  page: QuartzPluginData
  from: FullSlug
  cfg: GlobalConfiguration
}) => {
  const { page, from, cfg } = props
  const summary = str(page.frontmatter?.summary)
  return (
    <li class="post-row">
      <p class="meta">{page.dates && <Date date={getDate(cfg, page)!} locale={cfg.locale} />}</p>
      <h3>
        <a href={resolveRelative(from, page.slug!)} class="internal">
          {page.frontmatter?.title}
        </a>
      </h3>
      {summary && <p class="summary">{summary}</p>}
    </li>
  )
}

export const ProjectList = (props: { projects: QuartzPluginData[]; from: FullSlug }) => (
  <ul class="post-list">
    {props.projects.map((p) => (
      <li class="post-row">
        <h3>
          <a href={resolveRelative(props.from, p.slug!)} class="internal">
            {p.frontmatter?.title}
          </a>
        </h3>
      </li>
    ))}
  </ul>
)

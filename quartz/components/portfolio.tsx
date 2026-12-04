import { QuartzPluginData } from "../plugins/vfile"
import { FullSlug, resolveRelative } from "../util/path"
import { GlobalConfiguration } from "../cfg"
import { byDateAndAlphabetical } from "./PageList"
import { Date, getDate } from "./Date"
import { keywords, topics } from "../../keywords.config"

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

/** 등록된 tag 만: 본문의 color code 등이 hashtag 로 섞이는 것을 거름 */
export const tagsOf = (f: QuartzPluginData) =>
  strList(f.frontmatter?.tags).filter((t) => keywords.includes(t))

/** tag 목록: 누르면 /tags/<tag> */
export const TagLinks = ({ tags, from }: { tags: string[]; from: FullSlug }) => (
  <span class="meta-tags">
    {tags.map((t) => (
      <a href={resolveRelative(from, `tags/${t}` as FullSlug)} class="internal">
        #{t}
      </a>
    ))}
  </span>
)

export const PostRow = (props: {
  page: QuartzPluginData
  from: FullSlug
  cfg: GlobalConfiguration
}) => {
  const { page, from, cfg } = props
  const summary = str(page.frontmatter?.summary)
  return (
    <li class="post-row">
      <p class="meta">
        {page.dates && <Date date={getDate(cfg, page)!} locale={cfg.locale} />}
        {tagsOf(page).length > 0 && <TagLinks tags={tagsOf(page)} from={from} />}
      </p>
      <h3>
        <a href={resolveRelative(from, page.slug!)} class="internal">
          {page.frontmatter?.title}
        </a>
      </h3>
      {summary && <p class="summary">{summary}</p>}
    </li>
  )
}

/** tag page 의 한 줄: 날짜 | 제목 | tag (오른쪽 정렬, 세로) */
export const TagRow = ({
  page,
  from,
  cfg,
}: {
  page: QuartzPluginData
  from: FullSlug
  cfg: GlobalConfiguration
}) => (
  <li class="tag-row">
    <p class="meta">{page.dates && <Date date={getDate(cfg, page)!} locale={cfg.locale} />}</p>
    <h3>
      <a href={resolveRelative(from, page.slug!)} class="internal">
        {page.frontmatter?.title}
      </a>
    </h3>
    <TagLinks tags={tagsOf(page)} from={from} />
  </li>
)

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

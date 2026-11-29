import { FullSlug, pathToRoot, resolveRelative } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { topics } from "../../keywords.config"

const sections = [...topics, { key: "projects", label: "projects" }]

/** 상단: 사이트 이름 + 분야 menu. 지금 보고 있는 분야만 포인트 색 */
const SiteNav: QuartzComponent = ({ fileData, cfg }: QuartzComponentProps) => {
  const slug = fileData.slug!
  return (
    <nav class="site-nav" aria-label="site">
      <a class="site-title" href={pathToRoot(slug)}>
        {cfg.pageTitle}
      </a>
      <ul>
        {sections.map((s) => (
          <li>
            <a
              href={resolveRelative(slug, `${s.key}/index` as FullSlug)}
              class={slug.startsWith(`${s.key}/`) ? "active" : undefined}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default (() => SiteNav) satisfies QuartzComponentConstructor

import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import portfolioStyle from "./styles/portfolio.scss"
import { isProject, postsOf } from "./portfolio"
import { resolveRelative } from "../util/path"

/** 프로젝트 페이지 하단: frontmatter `project: <프로젝트 파일명>` 이 지정된 글을 자동 나열 */
const RelatedPosts: QuartzComponent = ({ fileData, allFiles, cfg }: QuartzComponentProps) => {
  if (!isProject(fileData)) return null
  const key = fileData.slug!.split("/").pop()
  const related = postsOf(allFiles, cfg).filter((p) => String(p.frontmatter?.project ?? "") === key)
  if (related.length === 0) return null
  return (
    <div class="related-posts">
      <h2>관련 글</h2>
      <ul class="related-list">
        {related.map((page) => (
          <li>
            <a
              href={resolveRelative(fileData.slug!, page.slug!)}
              class="internal"
              data-no-popover="true"
            >
              {page.frontmatter?.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
RelatedPosts.css = portfolioStyle
export default (() => RelatedPosts) satisfies QuartzComponentConstructor

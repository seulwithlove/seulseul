import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import listStyle from "./styles/listPage.scss"
import keywordStyle from "./styles/keywordFilter.scss"
import { concatenateResources } from "../util/resources"
import { PostRow, isProject, postsOf } from "./portfolio"

/** 프로젝트 페이지 하단: frontmatter `project: <프로젝트 파일명>` 이 지정된 글을 자동 나열 */
const RelatedPosts: QuartzComponent = ({ fileData, allFiles, cfg }: QuartzComponentProps) => {
  if (!isProject(fileData)) return null
  const key = fileData.slug!.split("/").pop()
  const related = postsOf(allFiles, cfg).filter((p) => String(p.frontmatter?.project ?? "") === key)
  if (related.length === 0) return null
  return (
    <div class="home-section">
      <h2>관련 글</h2>
      <ul class="section-ul">
        {related.map((page) => (
          <PostRow page={page} from={fileData.slug!} cfg={cfg} />
        ))}
      </ul>
    </div>
  )
}
RelatedPosts.css = concatenateResources(listStyle, keywordStyle)
export default (() => RelatedPosts) satisfies QuartzComponentConstructor

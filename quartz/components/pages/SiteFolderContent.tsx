import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import { concatenateResources } from "../../util/resources"
import FolderContent from "./FolderContent"
import PostsContent from "./PostsContent"
import ProjectsContent from "./ProjectsContent"
import { topics } from "../../../keywords.config"

/**
 * 폴더 페이지 분기:
 *  - <분야>/index   → 키워드 필터 + 글 목록 (분야: keywords.config.ts topics)
 *  - projects/index → 프로젝트 카드
 *  - 그 외          → Quartz 기본 폴더 목록
 */
export default (() => {
  const Posts = PostsContent()
  const Projects = ProjectsContent()
  const Default = FolderContent()

  const SiteFolderContent: QuartzComponent = (props: QuartzComponentProps) => {
    const slug = props.fileData.slug
    if (topics.some((t) => slug === `${t.key}/index`)) return <Posts {...props} />
    if (slug === "projects/index") return <Projects {...props} />
    return <Default {...props} />
  }

  SiteFolderContent.css = concatenateResources(Posts.css, Projects.css, Default.css)
  SiteFolderContent.afterDOMLoaded = Posts.afterDOMLoaded
  return SiteFolderContent
}) satisfies QuartzComponentConstructor

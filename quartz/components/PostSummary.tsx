import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import keywordStyle from "./styles/keywordFilter.scss"
import { isPost, str } from "./portfolio"

/** 글 제목·날짜 아래의 요약 (frontmatter `summary`) */
const PostSummary: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const summary = str(fileData.frontmatter?.summary)
  if (!isPost(fileData) || !summary) return null
  return <p class="post-summary">{summary}</p>
}
PostSummary.css = keywordStyle
export default (() => PostSummary) satisfies QuartzComponentConstructor

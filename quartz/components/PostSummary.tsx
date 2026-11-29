import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import portfolioStyle from "./styles/portfolio.scss"
import { isPost, str } from "./portfolio"

/** 글 제목·날짜 아래의 요약 (frontmatter `summary`) */
const PostSummary: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const summary = str(fileData.frontmatter?.summary)
  if (!isPost(fileData) || !summary) return null
  return <p class="post-summary">{summary}</p>
}
PostSummary.css = portfolioStyle
export default (() => PostSummary) satisfies QuartzComponentConstructor

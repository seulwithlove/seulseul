import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import portfolioStyle from "../styles/portfolio.scss"
import { Root } from "hast"
import { ComponentChildren } from "preact"
import { htmlToJsx } from "../../util/jsx"
import { PostRow, postsOf, topicOf } from "../portfolio"

export default (() => {
  const PostsContent: QuartzComponent = (props: QuartzComponentProps) => {
    const { tree, fileData, allFiles, cfg } = props
    const topic = topicOf(fileData)
    const posts = postsOf(allFiles, cfg).filter((p) => topicOf(p) === topic)

    const content = (
      (tree as Root).children.length === 0
        ? fileData.description
        : htmlToJsx(fileData.filePath!, tree)
    ) as ComponentChildren

    return (
      <div class="popover-hint">
        <article>{content}</article>
        <ul class="post-list">
          {posts.map((page) => (
            <PostRow page={page} from={fileData.slug!} cfg={cfg} />
          ))}
        </ul>
      </div>
    )
  }

  PostsContent.css = portfolioStyle
  return PostsContent
}) satisfies QuartzComponentConstructor

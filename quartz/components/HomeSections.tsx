import { FullSlug, resolveRelative } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import listStyle from "./styles/listPage.scss"
import keywordStyle from "./styles/keywordFilter.scss"
import { concatenateResources } from "../util/resources"
import { PostRow, postsOf, topicOf } from "./portfolio"
import { topics } from "../../keywords.config"

/** 홈(index) 하단: 최근 글 + 분야 link */
const HomeSections: QuartzComponent = ({ fileData, allFiles, cfg }: QuartzComponentProps) => {
  if (fileData.slug !== "index") return null
  const from = fileData.slug as FullSlug
  const allPosts = postsOf(allFiles, cfg)
  const posts = allPosts.slice(0, 5)
  return (
    <>
      <div class="home-section">
        <p class="home-nav">
          {topics.map((t) => (
            <a class="internal" href={resolveRelative(from, `${t.key}/index` as FullSlug)}>
              {t.label} ({allPosts.filter((p) => topicOf(p) === t.key).length})
            </a>
          ))}
          <a class="internal" href={resolveRelative(from, "projects/index" as FullSlug)}>
            projects
          </a>
        </p>
        <h2>Recent posts</h2>
        <ul class="section-ul">
          {posts.map((page) => (
            <PostRow page={page} from={from} cfg={cfg} />
          ))}
        </ul>
      </div>
    </>
  )
}
HomeSections.css = concatenateResources(listStyle, keywordStyle)
export default (() => HomeSections) satisfies QuartzComponentConstructor

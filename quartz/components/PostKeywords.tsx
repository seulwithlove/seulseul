import { FullSlug, resolveRelative } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import keywordStyle from "./styles/keywordFilter.scss"
import { isPost, kwLabel, kwTags, topicOf } from "./portfolio"

/** 글 상단의 키워드 칩. 누르면 같은 분야 목록이 해당 키워드로 필터링된 상태로 열립니다. */
const PostKeywords: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  if (!isPost(fileData)) return null
  const tags = kwTags(fileData)
  if (tags.length === 0) return null
  const base = resolveRelative(fileData.slug!, `${topicOf(fileData)}/index` as FullSlug)
  return (
    <ul class="kw-links">
      {tags.map((t) => (
        <li>
          <a class="internal kw-link" href={`${base}?k=${t}`}>
            {kwLabel(t)}
          </a>
        </li>
      ))}
    </ul>
  )
}
PostKeywords.css = keywordStyle
export default (() => PostKeywords) satisfies QuartzComponentConstructor

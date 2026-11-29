import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import listStyle from "../styles/listPage.scss"
import keywordStyle from "../styles/keywordFilter.scss"
// @ts-ignore
import script from "../scripts/keywordfilter.inline"
import { Root } from "hast"
import { ComponentChildren } from "preact"
import { htmlToJsx } from "../../util/jsx"
import { concatenateResources } from "../../util/resources"
import { keywords, filterMode } from "../../../keywords.config"
import { PostRow, kwTags, postsOf, topicOf } from "../portfolio"

export default (() => {
  const PostsContent: QuartzComponent = (props: QuartzComponentProps) => {
    const { tree, fileData, allFiles, cfg } = props
    const topic = topicOf(fileData)
    const posts = postsOf(allFiles, cfg).filter((p) => topicOf(p) === topic)
    const counts = new Map<string, number>()
    for (const p of posts) for (const t of kwTags(p)) counts.set(t, (counts.get(t) ?? 0) + 1)

    const content = (
      (tree as Root).children.length === 0
        ? fileData.description
        : htmlToJsx(fileData.filePath!, tree)
    ) as ComponentChildren

    return (
      <div class="popover-hint">
        <article>{content}</article>
        <div class="keyword-filter" data-mode={filterMode}>
          <div class="kw-bar" role="group" aria-label="키워드">
            <button type="button" class="kw-chip" data-kw="" aria-pressed="true">
              전체 <span class="kw-n">{posts.length}</span>
            </button>
            {keywords
              .filter((k) => (counts.get(k.key) ?? 0) > 0)
              .map((k) => (
                <button type="button" class="kw-chip" data-kw={k.key} aria-pressed="false">
                  {k.label} <span class="kw-n">{counts.get(k.key)}</span>
                </button>
              ))}
          </div>
          <p class="kw-status" aria-live="polite"></p>
        </div>
        <ul class="section-ul kw-list">
          {posts.map((page) => (
            <PostRow page={page} from={fileData.slug!} cfg={cfg} interactive />
          ))}
        </ul>
        <p class="kw-empty" hidden>
          선택한 키워드에 해당하는 글이 없습니다.
        </p>
      </div>
    )
  }

  PostsContent.css = concatenateResources(listStyle, keywordStyle)
  PostsContent.afterDOMLoaded = script
  return PostsContent
}) satisfies QuartzComponentConstructor

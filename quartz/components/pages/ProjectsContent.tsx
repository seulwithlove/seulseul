import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import keywordStyle from "../styles/keywordFilter.scss"
import { Root } from "hast"
import { ComponentChildren } from "preact"
import { htmlToJsx } from "../../util/jsx"
import { ProjectCards, projectsOf } from "../portfolio"

export default (() => {
  const ProjectsContent: QuartzComponent = (props: QuartzComponentProps) => {
    const { tree, fileData, allFiles, cfg } = props
    const content = (
      (tree as Root).children.length === 0
        ? fileData.description
        : htmlToJsx(fileData.filePath!, tree)
    ) as ComponentChildren
    return (
      <div class="popover-hint">
        <article>{content}</article>
        <ProjectCards projects={projectsOf(allFiles, cfg)} from={fileData.slug!} />
      </div>
    )
  }
  ProjectsContent.css = keywordStyle
  return ProjectsContent
}) satisfies QuartzComponentConstructor

import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import portfolioStyle from "../styles/portfolio.scss"
import { Root } from "hast"
import { ComponentChildren } from "preact"
import { htmlToJsx } from "../../util/jsx"
import { ProjectList, projectsOf } from "../portfolio"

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
        <ProjectList projects={projectsOf(allFiles, cfg)} from={fileData.slug!} />
      </div>
    )
  }
  ProjectsContent.css = portfolioStyle
  return ProjectsContent
}) satisfies QuartzComponentConstructor

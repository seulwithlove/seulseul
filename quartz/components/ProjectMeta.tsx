import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import keywordStyle from "./styles/keywordFilter.scss"
import { isProject, str, strList } from "./portfolio"

/** 프로젝트 페이지 상단 요약: 기간 / 역할 / 스택 / 링크 (frontmatter: period, role, stack, github, demo) */
const ProjectMeta: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  if (!isProject(fileData)) return null
  const fm = (fileData.frontmatter ?? {}) as Record<string, unknown>
  const rows: [string, any][] = []
  const period = str(fm.period)
  const role = str(fm.role)
  const stack = strList(fm.stack)
  const github = str(fm.github)
  const demo = str(fm.demo)
  if (period) rows.push(["기간", period])
  if (role) rows.push(["역할", role])
  if (stack.length) rows.push(["스택", stack.join(", ")])
  if (github || demo)
    rows.push([
      "링크",
      <>
        {github && (
          <a class="external" href={github} target="_blank" rel="noopener">
            GitHub
          </a>
        )}
        {github && demo && " · "}
        {demo && (
          <a class="external" href={demo} target="_blank" rel="noopener">
            Demo
          </a>
        )}
      </>,
    ])
  if (rows.length === 0) return null
  return (
    <div class="project-meta">
      <dl>
        {rows.map(([k, v]) => (
          <>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </>
        ))}
      </dl>
    </div>
  )
}
ProjectMeta.css = keywordStyle
export default (() => ProjectMeta) satisfies QuartzComponentConstructor

import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/footer.scss"

interface Options {
  links: Record<string, string>
}

export default ((opts?: Options) => {
  const Footer: QuartzComponent = ({ displayClass, cfg }: QuartzComponentProps) => {
    const year = new Date().getFullYear()
    const links = opts?.links ?? {}
    return (
      <footer class={`${displayClass ?? ""}`}>
        <small class="usage-notice">
          <span>무단 전재, 재배포 및 AI 학습 이용 금지. 인용 시 출처를 표기해 주세요.</span>
          <span lang="en">
            All rights reserved, including text and data mining and AI training. Cite the source.
          </span>
        </small>
        <span>
          © {year} {cfg.pageTitle}
        </span>
        {Object.entries(links).map(([text, link]) => (
          <a href={link}>
            {text}
          </a>
        ))}
      </footer>
    )
  }

  Footer.css = style
  return Footer
}) satisfies QuartzComponentConstructor

import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/footer.scss"
import { pathToRoot } from "../util/path"

interface Options {
  links: Record<string, string>
}

export default ((opts?: Options) => {
  const Footer: QuartzComponent = ({ displayClass, cfg, fileData }: QuartzComponentProps) => {
    const year = new Date().getFullYear()
    const links = { ...opts?.links, RSS: `${pathToRoot(fileData.slug!)}/index.xml` }
    return (
      <footer class={`${displayClass ?? ""}`}>
        <span>
          © {year} {cfg.pageTitle}
        </span>
        {Object.entries(links).map(([text, link]) => (
          <a href={link} data-router-ignore={text === "RSS"}>
            {text}
          </a>
        ))}
      </footer>
    )
  }

  Footer.css = style
  return Footer
}) satisfies QuartzComponentConstructor

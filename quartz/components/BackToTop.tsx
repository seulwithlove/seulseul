import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/backToTop.scss"
// @ts-ignore
import script from "./scripts/backToTop.inline"

const BackToTop: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  if (fileData.slug === "index") return null
  return (
    <button type="button" class="back-to-top" aria-label="맨 위로" title="맨 위로">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </button>
  )
}

BackToTop.css = style
BackToTop.afterDOMLoaded = script
export default (() => BackToTop) satisfies QuartzComponentConstructor

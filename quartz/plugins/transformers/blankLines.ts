import { Root } from "mdast"
import { visit } from "unist-util-visit"
import { QuartzTransformerPlugin } from "../types"

const MAX_LINES = 3

/** source 의 빈 줄을 간격으로: list item 은 빈 줄 수만큼, 문단은 두 번째 빈 줄부터 */
export function addBlankLineGaps(tree: Root, source: string) {
  const lines = source.split(/\r?\n/)
  visit(tree, ["listItem", "paragraph"], (node: any, index, parent: any) => {
    if (!node.position || !index || !parent) return
    // blockquote 안의 빈 줄은 `>` 만 있음
    let blank = 0
    while (/^[>\s]*$/.test(lines[node.position.start.line - 2 - blank] ?? "x")) blank++
    const extra = Math.min(node.type === "listItem" ? blank : blank - 1, MAX_LINES)
    if (extra <= 0) return
    node.data ??= {}
    node.data.hProperties = { ...node.data.hProperties, style: `margin-top: ${extra * 1.7}em` }
  })
}

export const BlankLines: QuartzTransformerPlugin = () => ({
  name: "BlankLines",
  markdownPlugins() {
    return [() => (tree: Root, file) => addBlankLineGaps(tree, String(file.value))]
  },
})

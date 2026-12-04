import assert from "node:assert"
import test from "node:test"
import { unified } from "unified"
import remarkParse from "remark-parse"
import { addBlankLineGaps } from "./blankLines"

const styles = (source: string) => {
  const tree = unified().use(remarkParse).parse(source)
  addBlankLineGaps(tree, source)
  return JSON.stringify(tree).match(/margin-top: [\d.]+em/g) ?? []
}

test("blank line before a list item adds a gap", () => {
  assert.deepStrictEqual(styles("- a\n\t- b\n\n- c\n- d"), ["margin-top: 1.7em"])
})

test("a single blank line between paragraphs keeps the default spacing", () => {
  assert.deepStrictEqual(styles("a\n\nb"), [])
  assert.deepStrictEqual(styles("a\n\n\nb"), ["margin-top: 1.7em"])
})

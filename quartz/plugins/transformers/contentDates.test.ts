import test from "node:test"
import assert from "node:assert"
import { lastBodyChange, normalizeBody } from "./contentDates"

test("이동하며 frontmatter·tag 줄만 바뀐 글은 같은 본문", () => {
  const before = "---\ncreated: 2025-01-01\n---\n#dev #study\n# 제목\n본문\n"
  const after = "---\ntitle: 제목\ntags: [study]\n---\n\n본문\n"
  assert.strictEqual(normalizeBody(before), normalizeBody(after))
})

test("본문이 바뀐 마지막 날짜", () => {
  const v = (day: number, body: string) => ({ date: new Date(2025, 0, day), body })
  assert.strictEqual(lastBodyChange([v(1, "a"), v(2, "a")]), undefined)
  assert.deepStrictEqual(lastBodyChange([v(1, "a"), v(2, "b"), v(3, "b")]), new Date(2025, 0, 2))
})

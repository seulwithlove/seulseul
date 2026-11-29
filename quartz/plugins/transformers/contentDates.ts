import { execFileSync } from "child_process"
import path from "path"
import { QuartzTransformerPlugin } from "../types"

/** 본문만 비교: frontmatter, hashtag 만 있는 줄, 첫 `# 제목`, 공백은 무시 */
export function normalizeBody(source: string): string {
  return source
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
    .replace(/^[ \t]*(?:#[^\s#]+[ \t]*)+$/gm, "")
    .trimStart()
    .replace(/^# .*/, "")
    .replace(/\s+/g, "")
}

/** versions: 오래된 것부터. 본문이 마지막으로 바뀐 version 의 날짜 (바뀐 적 없으면 undefined) */
export function lastBodyChange(versions: { date: Date; body: string }[]): Date | undefined {
  for (let i = versions.length - 1; i > 0; i--) {
    if (versions[i].body !== versions[i - 1].body) return versions[i].date
  }
}

function history(file: string) {
  const git = (...args: string[]) =>
    execFileSync("git", ["-c", "core.quotepath=false", ...args], {
      cwd: path.dirname(file),
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
      stdio: ["ignore", "pipe", "ignore"],
    })
  // --follow: 폴더 이동·이름 변경 이전의 이력까지
  const log = git("log", "--follow", "-M", "--name-status", "--format=@%H %cI", "--", file)
  const versions: { date: Date; body: string }[] = []
  let commit: string[] = []
  for (const line of log.split("\n")) {
    if (line.startsWith("@")) commit = line.slice(1).split(" ")
    else if (line && !line.startsWith("D")) {
      const name = line.split("\t").at(-1)!
      const body = normalizeBody(git("show", `${commit[0]}:${name}`))
      versions.unshift({ date: new Date(commit[1]), body })
    }
  }
  return versions
}

/**
 * CreatedModifiedDate 다음에 실행.
 * created  = frontmatter 날짜와 첫 commit 중 이른 것
 * modified = 본문이 마지막으로 바뀐 commit. 바뀐 적 없으면 created
 * (frontmatter `modified` 와 file 시각은 이동만 해도 바뀌어서 쓰지 않음)
 */
export const ContentDates: QuartzTransformerPlugin = () => ({
  name: "ContentDates",
  markdownPlugins() {
    return [
      () => (_tree, file) => {
        const dates = file.data.dates
        if (!dates) return
        let versions: ReturnType<typeof history> = []
        try {
          versions = history(path.resolve(file.data.filePath!))
        } catch {
          console.warn(`[dates] ${file.data.relativePath}: git 이력을 읽지 못했습니다`)
        }
        const first = versions[0]?.date
        if (first && first < dates.created) dates.created = first
        const changed = lastBodyChange(versions)
        dates.modified = changed && changed > dates.created ? changed : dates.created
      },
    ]
  },
})

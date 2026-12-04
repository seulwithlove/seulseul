// keywords: 글 frontmatter `tags` 로 쓰는 값. 여기 있는 것만 날짜 옆에 표시됩니다.
/**
 * 분야 폴더 (content/<key>/). 여기 등록된 폴더의 md 만 "글"로 취급합니다.
 * 목록 순서가 홈에 표시되는 순서입니다.
 */
export const topics: { key: string; label: string }[] = [
  { key: "dev", label: "dev" },
  { key: "ai-ethics", label: "ai-ethics" },
  { key: "startup", label: "startup" },
  { key: "essay", label: "essay" },
]

/** 영문 소문자, 공백 없이. 폴더명은 tag 로 쓰지 않습니다. */
export const keywords: string[] = [
  "cs",
  "sql",
  "frontend",
  "backend",
  "react",
  "nextjs",
  "typescript",
  "hardware",
  "tooling",
  "trouble-shooting",
  "relationship",
  "case-study",
  "seminar",
  "reading",
  "retrospect",
  "career",
  "log",
]

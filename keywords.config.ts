// keywords: 글 frontmatter `tags` 의 key 목록. tag filter UI 는 제거한 상태라 현재 build 에서 쓰지 않음.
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

export interface Keyword {
  /** frontmatter tags 에 쓰는 값 (영문 소문자, 공백 없이) */
  key: string
  /** 필터 바에 표시할 이름 */
  label: string
}

export const keywords: Keyword[] = [
  { key: "react", label: "React" },
  { key: "nextjs", label: "Next.js" },
  { key: "typescript", label: "TypeScript" },
  { key: "backend", label: "Backend" },
  { key: "frontend", label: "Frontend" },
  { key: "cs", label: "CS" },
  { key: "trouble-shooting", label: "트러블슈팅" },
  { key: "ai", label: "AI" },
  { key: "startup", label: "스타트업" },
  { key: "writing", label: "글쓰기·독서" },
  { key: "thinking", label: "생각" },
  { key: "study", label: "공부노트" },
]

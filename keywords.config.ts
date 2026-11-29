/**
 * 분야 폴더(topics) 상단에 보여줄 "주요 키워드" 고정 목록.
 *
 * - 글의 frontmatter `tags: [react, nextjs]` 에는 아래 key 값만 사용하세요.
 * - 목록 순서가 필터 바에 표시되는 순서입니다.
 * - 목록에 없는 태그를 쓰면 빌드 로그에 경고가 나옵니다 (필터 바에는 노출되지 않음).
 */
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

/** 여러 키워드를 선택했을 때: "and" = 모두 포함 / "or" = 하나라도 포함 */
export const filterMode: "and" | "or" = "and"

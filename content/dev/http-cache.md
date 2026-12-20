---
title: HTTP 캐시
created: 2026-12-08, 15:00
tags: [cs]
summary: 브라우저 캐시와 Cache-Control, ETag, 강제 새로고침
project:
draft: true
---

# 들여보기

> 한 번 받은 응답(HTML, JS, CSS, 이미지)을 브라우저가 저장해 두고, 다음 요청에서 네트워크 없이 재사용하거나 "바뀌었는지만" 서버에 물어보는 방식.

## 왜 필요한가

- 같은 파일을 매번 내려받으면 느리고 서버 부담도 크다.
- 반대로 너무 오래 저장하면 **옛 버전**을 계속 쓰게 된다. 캐시는 속도와 최신성 사이의 균형이다.

## 요청이 처리되는 흐름

1. 캐시에 있고 아직 **fresh**(유효기간 안)이면 → 서버에 묻지 않고 바로 사용
2. 캐시에 있지만 **stale**(기간 지남)이면 → 서버에 **재검증** 요청
   - 안 바뀜: `304 Not Modified` (본문 없이 응답, 캐시 계속 사용)
   - 바뀜: `200 OK` + 새 본문
3. 캐시에 없으면 → 일반 요청 후 저장

## 핵심 헤더

| 헤더 | 역할 |
| --- | --- |
| `Cache-Control: max-age=N` | N초 동안 fresh. 이 기간엔 서버에 묻지 않음 |
| `Cache-Control: no-cache` | 저장은 하되 **쓰기 전에 매번 재검증** |
| `Cache-Control: no-store` | 아예 저장하지 않음 |
| `Cache-Control: immutable` | 유효기간 중 절대 안 바뀜 (재검증 생략) |
| `ETag` / `If-None-Match` | 파일 버전 식별자로 재검증 |
| `Last-Modified` / `If-Modified-Since` | 수정 시각으로 재검증 |

- 이름과 달리 `no-cache`는 "캐시 안 함"이 아니라 "재검증 필수"다. 저장 금지는 `no-store`.

## 새로고침 종류별 차이

| 동작 | 캐시 동작 |
| --- | --- |
| 일반 이동, 링크 클릭 | 캐시를 최대한 사용 |
| `F5` | 저장된 파일을 서버에 **재검증** (304 가능) |
| `ctrl+F5` (강제 새로고침) | 캐시를 **무시**하고 전부 새로 요청 |

## 직접 확인

- 개발자도구(F12) → Network 탭
  - Size 열에 `(disk cache)` / `(memory cache)`: 네트워크 없이 캐시 사용
  - Status `304`: 재검증 후 캐시 사용
  - `Disable cache` 체크: 캐시 없이 테스트

## 무한 로딩 이슈와 연결해 볼 점

- 해시가 붙은 JS 번들(`app.3f9a1c.js`)은 보통 `max-age`를 길게 잡는다. 반면 HTML은 최신이 필요해 짧게 둔다.
- 새 배포 후 **옛 HTML(캐시) + 새로 바뀐 JS 파일명**이 어긋나면 파일을 못 찾거나 깨져서 앱이 시작을 못 할 수 있다. 이 경우 스피너만 도는 것처럼 보인다. (가설, 확인 필요)
- 느린 와이파이에서 일부 파일만 받다 끊기면 **불완전한 응답이 캐시에 남아** 계속 같은 증상이 반복될 수 있다. (가설)
- `ctrl+F5`가 해결책이 되는 이유: 캐시를 건너뛰고 전부 다시 받기 때문. 안 되면 캐시 삭제로 같은 효과를 낸다. → [[dns]]와 달리 이쪽이 원인일 때 맞는 처방이다.


---

# 참고

- [MDN: HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)
- [MDN: Cache-Control](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control)
- [web.dev: Prevent unnecessary network requests with the HTTP Cache](https://web.dev/articles/http-cache)
- [RFC 9111: HTTP Caching](https://www.rfc-editor.org/rfc/rfc9111)

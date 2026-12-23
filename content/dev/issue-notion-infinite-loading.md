---
title: 노션 웹페이지 무한 로딩 이슈 기반 웹 동작 공부
created: 2026-12-20, 15:42
tags:
  - trouble-shooting
summary: 이슈 기반으로 웹페이지 로직 이해
project:
draft: true
---
<!-- tags: 1~2개. cs, sql, frontend, backend, react, nextjs, typescript, hardware, tooling, trouble-shooting, relationship, case-study, seminar, reading, retrospect, career, log (목록: keywords.config.ts) -->
<!-- 저장 위치: dev/ · ai-ethics/ · essay/ 중 하나 (하위 폴더 X) -->
<!-- project: 관련 프로젝트 파일명 (예: kniitter) / summary: 목록·검색에 쓸 한 줄 요약 (둘 다 선택) -->

# 이슈
> 노션 웹페이지가 무한 로딩에 걸림 -> 주로 `ctrl+F5`(강제 새로고침) 로 해결됨

![[Screenshot 2026-12-08 at 14.07.58 1.png|478]]
## 문제
기업 교육에서 주로 노션 페이지를 교안으로 사용하는데 특히 교육생이 사용하는 사내 노트북에서 자주 무한 로딩문제 발생
### 이슈 발생 환경 
- 윈도우 기반 사내 노트북
- 느린 강의장 와이파이

## 해결
- `ctrl+F5` 여러번 실행
- 위 방법이 해결 안될때는 브라우저 사용기록과 캐시를 삭제하고 나서 다시 웹페이지 접속


> 왜 그럴까?


---
# 이해하기

가장 먼저 클로드에게 질문해보았다. 
![[Screenshot 2026-12-08 at 13.34.54.png|610]]

## 주요 키워드
- [[dns|DNS]]
- [[tcp-tls-handshake|TCP + TLS 핸드셰이크]]
- [[http-cache|HTTP 캐시]]
- [[proxy-firewall|사내 프록시/방화벽]]
- [[single-page-application|SPA]]
- [[webpack|webpack 코드 스플리팅 결과물]]
- [[websocket|WebSocket 업그레이드]]
- [[spinners|스피너]]
- [[browser-rendering-pipe |브라우저 렌더링]]

---
> 위 키워드 한번씩 간단히게 훑어보고 현상 이해해보기
# 내어보기

- 

---



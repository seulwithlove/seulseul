---
title: DNS
created: 2026-12-08, 15:00
tags: [cs]
summary: 도메인 이름을 IP로 바꾸는 과정
project:
draft: true
---

# 들여보기

## 한 줄

> 사람이 읽는 도메인 이름(`notion.so`)을 컴퓨터가 접속에 쓰는 IP 주소로 바꿔주는, 전 세계에 분산된 이름 조회 시스템.

## 왜 필요한가

- 네트워크 통신은 IP 주소로 이루어지는데, 사람은 `notion.so`처럼 이름으로 기억한다.
- 페이지를 열려면 **가장 먼저** 도메인 → IP 변환이 끝나야 한다. TCP 연결, TLS, HTTP 요청은 모두 그 뒤에 일어난다.

## 조회 순서

1. 브라우저 캐시 확인
2. OS 캐시, `hosts` 파일 확인
3. **Recursive resolver**(사내 DNS, 통신사 DNS, `8.8.8.8` 등)에 질문
4. resolver가 캐시에 없으면 아래 순서로 찾아 내려간다.
   - Root 서버: `.so`는 어디 담당인지 안내
   - TLD 서버: `notion.so`의 네임서버가 어디인지 안내
   - Authoritative 서버: 최종 IP 응답
5. 응답은 **TTL** 시간 동안 각 단계에 캐시된다.

## 자주 보는 레코드

| 레코드 | 의미 |
| --- | --- |
| A / AAAA | 도메인 → IPv4 / IPv6 |
| CNAME | 도메인 → 다른 도메인 (별칭) |
| NS | 이 도메인을 담당하는 네임서버 |
| MX | 메일 서버 |
| TXT | 소유권 인증 등 임의 텍스트 |

## 직접 확인

```bash
nslookup notion.so      # 조회 결과, 어느 DNS 서버가 답했는지
dig notion.so +trace    # root → TLD → authoritative 흐름 (macOS/Linux)
ipconfig /flushdns      # Windows DNS 캐시 삭제
```

## 무한 로딩 이슈와 연결해 볼 점

- 노션은 페이지 하나를 띄우는 데 여러 도메인(앱, API, 정적 파일 등)을 쓴다. 하나라도 조회가 느리거나 실패하면 일부 리소스만 오지 않아 로딩이 멈춘 것처럼 보일 수 있다. (가설, 확인 필요)
- 느린 와이파이나 사내 DNS 서버가 느리면 첫 단계부터 지연된다.
- `ctrl+F5`는 **HTTP 캐시**를 우회할 뿐 **DNS 캐시**는 지우지 않는다. 그래서 DNS가 원인이라면 `ctrl+F5`보다 `ipconfig /flushdns`가 맞다.
  - 반대로 `ctrl+F5`로 풀린다면 원인은 DNS보다 HTTP 캐시 쪽일 가능성이 높다 → [[http-cache]]

---

# 내어보기

- 

---

# 참고하기

- [MDN: DNS (Glossary)](https://developer.mozilla.org/en-US/docs/Glossary/DNS)
- [RFC 9499: DNS Terminology (용어 기준)](https://www.rfc-editor.org/rfc/rfc9499)
- [RFC 1034: Domain Names – Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034)

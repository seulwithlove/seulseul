---
title: TCP + TLS 핸드셰이크
created: 2026-12-08, 15:00
tags: [cs]
summary: 연결 수립과 암호화 협상 과정
project:
draft: true
---

# 들여보기

## 한 줄

> 데이터를 주고받기 전에, TCP로 "연결이 되는지" 확인하고 TLS로 "누구와 통신하는지 + 어떤 키로 암호화할지" 합의하는 준비 과정.

## 위치

- DNS로 IP를 알아낸 **다음**, HTTP 요청을 보내기 **전**에 일어난다.
- 순서: DNS → TCP 핸드셰이크 → TLS 핸드셰이크 → HTTP 요청/응답

## TCP 3-way 핸드셰이크 (연결)

1. 클라이언트 → 서버: `SYN` (연결하고 싶다)
2. 서버 → 클라이언트: `SYN-ACK` (알겠다, 나도 준비됐다)
3. 클라이언트 → 서버: `ACK` (확인)

- 왕복 **1 RTT** 소요. RTT는 요청이 갔다 오는 시간이라 느린 망일수록 커진다.
- 패킷이 유실되면 일정 시간 기다렸다가 재전송한다. 망이 불안정하면 이 대기가 그대로 지연이 된다.

## TLS 핸드셰이크 (암호화)

TLS 1.3 기준:

1. `ClientHello`: 지원하는 암호 방식, 키 교환용 값 전달
2. `ServerHello` + **인증서** + 서버 `Finished`: 방식 확정, 서버 신원 증명
3. 클라이언트가 인증서를 검증하고 `Finished` 전송 → 이후 통신은 암호화

- 왕복 **1 RTT** (TLS 1.2는 2 RTT).
- 인증서 검증: 신뢰하는 CA가 서명했는지, 도메인이 맞는지, 만료되지 않았는지 확인한다.
- 결과: 서로 같은 **세션 키**를 갖게 되고, 이 키로 HTTP 데이터를 암호화한다.

## 비용 정리

첫 요청이 나가기까지: DNS 조회 + TCP 1 RTT + TLS 1~2 RTT

- 그래서 브라우저는 연결을 재사용(keep-alive)하고, HTTP/2는 한 연결로 여러 파일을 받는다.
- HTTP/3(QUIC)는 TCP 대신 UDP 위에서 연결과 암호화를 한 번에 처리해 왕복을 줄인다.

## 직접 확인

```bash
# 단계별 소요 시간 (DNS / TCP / TLS / 첫 바이트)
curl -o /dev/null -s -w "dns:%{time_namelookup} tcp:%{time_connect} tls:%{time_appconnect} ttfb:%{time_starttransfer}\n" https://notion.so

# 인증서와 협상 결과 보기
openssl s_client -connect notion.so:443 -servername notion.so
```

- 개발자도구 Network → 요청 선택 → Timing 탭에서 `Initial connection`, `SSL` 구간을 볼 수 있다.

## 무한 로딩 이슈와 연결해 볼 점

- 느린 와이파이에서는 RTT가 크고 패킷 유실이 잦아, 연결 하나 맺는 데도 오래 걸리거나 실패한다. 노션은 여러 연결을 맺으므로 영향이 누적된다. (가설)
- 사내망 프록시가 TLS를 **가로채 검사**하는 경우, 프록시가 자기 인증서를 내밀고 사내 CA를 신뢰해야 통과한다. 여기서 문제가 생기면 연결이 지연되거나 실패할 수 있다. → [[proxy-firewall]] (가설, 확인 필요)
- 이 단계 문제는 캐시와 무관하므로 `ctrl+F5`와는 직접 관련이 없다. 다만 새로고침이 새 연결을 시도하게 해 우연히 풀릴 수는 있다.

---

# 내어보기

- 

---

# 참고하기

- [MDN: TCP handshake](https://developer.mozilla.org/en-US/docs/Glossary/TCP_handshake)
- [MDN: Transport Layer Security](https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security)
- [RFC 9846: TLS 1.3 (RFC 8446 대체)](https://www.rfc-editor.org/rfc/rfc9846)
- [RFC 9293: TCP](https://www.rfc-editor.org/rfc/rfc9293)

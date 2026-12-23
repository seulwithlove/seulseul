---
title: "[EBook 리더기] - 2. 부품 확인"
created: 2026-12-22, 17:03
tags:
  - hardware
summary: 알리익스프레스에서 배송받은 부품 점검
project: esp32-ebook-reader
draft: false
---
<!-- tags: 1~2개. cs, sql, frontend, backend, react, nextjs, typescript, hardware, tooling, trouble-shooting, relationship, case-study, seminar, reading, retrospect, career, log (목록: keywords.config.ts) -->
<!-- 저장 위치: dev/ · ai-ethics/ · essay/ 중 하나 (하위 폴더 X) -->
<!-- project: 관련 프로젝트 파일명 (예: kniitter) / summary: 목록·검색에 쓸 한 줄 요약 (둘 다 선택) -->
<!-- 책 기록: book(책 제목)이 있으면 상단에 책 정보 표시. author, translator, publisher, range, read(읽은 날) 는 선택 -->


# 하드웨어 점검

> 제일 먼저 받은 SD카드는 가품이어서 다른 부품들은 잘 작동하는지 확인

| 상품                      | 옵션                               | 가격      |
| ----------------------- | -------------------------------- | ------- |
| LILYGO T5 4.7" S3 보드    | With Touch Glass / No Solder Pin | ₩63,882 |
| SanDisk Ultra microSD   | 32GB                             | ₩5,860  |
| LiPo 배터리 103450 2000mAh | PH 2.0mm, 1개                     | ₩8,060  |

이렇게 주문했었지만 샌디스크 SD카드는 가품이었다. (*어쩐지 너무 싸더라...* *후기도 제대로 보지않고 주문한 내 잘못*) 바로 반품 신청했다. 알리에서 주문할때는 **후기를 꼭 확인**하자!

## 부품
1. 릴리고 보드
	- 디스플레이 :  데모의 전압, 날짜 영역이 주기적으로 깜빡이는데 이건 정상 동작
	- 포트 인식 : 맥에서 `/dev/cu.submodem101` 로 포트 인식 완료 
2. 배터리 : 멀티미터로 3.9V 정상 확인

## 막힌 점
- USB 허브로 연결했는데 포트 미인식 - 케이블을 변경해도 동일
	- 맥 본체에 c-to-c로 연결해야 인식됨
- 배터리 볼트를 확인하는데 멀티미터에서 0.4V가 나옴
	- 다이얼 위치를 `mV`로 해두었기 때문
		- 멀티미터 사용법을 몰라서 헤맴
	- 전압위치를 `%Hz ≂V`로 바꾸고 `SEL/HOLD` 버튼으로 DC에 맞춘뒤 3.9V 확인


# GPT 전달용 브리프

GPT 새 대화 첫 메시지로 아래 '공통 브리핑'을 붙여 넣는다. 그다음 목적별 요청을 보낸다.
이미지는 캐릭터마다 대화를 따로 연다(네이르 1개, 라무르 1개). 세계관 문서 작업도 별도 대화로 한다.

## 공통 브리핑

```text
EIRUMARE — 잊힌 바다의 마지막 관리자
도트 낚시·생물 수집·성장 힐링 웹게임. 생물을 강하게 만들어 정복하는 게임이 아니라, 생명 하나하나의 가능성을 발견하는 게임이다.

- 게임(현재 개발 1단계, 임시 그래픽): https://ryuay-web.github.io/ryuay-web-eirumare/
- 저장소: https://github.com/ryuay-web/ryuay-web-eirumare
- 기준 문서(저장소가 최신, 대화 내용과 다르면 문서를 따른다):
  - 세계관: https://raw.githubusercontent.com/ryuay-web/ryuay-web-eirumare/main/docs/WORLD.md
  - 용어: https://raw.githubusercontent.com/ryuay-web/ryuay-web-eirumare/main/docs/GLOSSARY.md
  - 결정 기록: https://raw.githubusercontent.com/ryuay-web/ryuay-web-eirumare/main/docs/DECISIONS.md
  - 색: https://raw.githubusercontent.com/ryuay-web/ryuay-web-eirumare/main/docs/COLOR_BIBLE.md
  - 그림 규칙: https://raw.githubusercontent.com/ryuay-web/ryuay-web-eirumare/main/docs/ART_BIBLE.md
  - 이미지 프롬프트: https://raw.githubusercontent.com/ryuay-web/ryuay-web-eirumare/main/docs/ART_PROMPTS.md
  - 팔레트 견본: https://raw.githubusercontent.com/ryuay-web/ryuay-web-eirumare/main/docs/img/palette_ref.png

확정 설정 (바꾸지 말 것):
- 에이루마레(근원), 세르낙(과거 주인공이 실행한 분리 사건), 아르노스(원리가 닿지 않는 현상), 이르카인(종족), 네이르(주인공, 마지막 결설자), 이르델(낚싯대처럼 보이는 설계 관리 도구, 기능 해금 시 자동 변형).
- 폐기 명칭: 무음해류, 대분리, 원초해. 쓰지 않는다.
- 결락해역 = 아르노스가 일어난 상위 지역, 잔물결 군락 = 그 안의 시작 해역.
- 엔딩 문장 원문은 바꾸지 않는다.
- 절대 제약: 낚시 실패·생물 사망·불이익·강화 실패·내구도·강제 일일 퀘스트 없음. 진화를 되돌리지 않는다. 장비를 고르게 하지 않는다.
- '바다의 수호자', '생태계 복원'을 핵심 표현으로 쓰지 않는다. 서브나우티카의 생존·잠수·제작·기지 요소를 가져오지 않는다.

잠정 설정 (검토 중, 바꿀 때는 제안으로 표시): 아홉 고대 존재 설정(WORLD.md 8절 '아홉 결절'), 해역 이름과 영문명, 네이르 색, 재화 이름(물방울).

작성 규칙:
- 모든 설정에 [확정]/[잠정]/[제안]/[미정]/[폐기]를 붙인다. 내가 승인하지 않은 것을 [확정]으로 쓰지 않는다.
- 새 아이디어는 [신규 제안]으로 분리하고, 기존 설정과의 충돌을 적는다.
- 한국어, 미사여구와 일반론 없이 조건·수치 위주.
```

## 요청 1 — 이미지 (대화 A: 네이르, 대화 B: 라무르)

```text
위 브리핑 기준으로 이미지를 만든다. 첨부한 팔레트 견본의 색을 따른다.
반실사 시네마틱 일러스트 스타일. 결과는 원본 해상도 PNG로, 업스케일·압축·글자 없이.
지금부터 보내는 프롬프트를 순서대로 하나씩 그린다. 같은 대화 안에서 캐릭터 외형을 유지한다.
```

이어서 ART_PROMPTS.md의 프롬프트를 순서대로 보낸다.
- 대화 A 네이르: 1-1 키 아트 → 1-2 디자인 시트 → 1-3 낚시 포즈 시트
- 대화 B 라무르: 2-1 키 아트 → 2-2 디자인 시트
- 첫 프롬프트에 palette_ref.png를 첨부한다.

## 요청 2 — 세계관 마스터 바이블 (대화 C)

```text
위 브리핑과 기준 문서를 먼저 모두 읽고, 아래 마스터 프롬프트대로 세계관 마스터 바이블을 작성해 줘.
https://raw.githubusercontent.com/ryuay-web/ryuay-web-eirumare/main/docs/WORLD_BIBLE_PROMPT.md
문서와 충돌하는 내용을 만들지 말고, 빈 곳은 [신규 제안]으로만 채운다.
결과 끝에 '저장소 문서와 달라진 점' 목록을 붙여 줘.
```

## 받은 결과 처리

- 이미지는 원본 그대로 Claude에게 올린다. Claude가 `assets/raw/`에 보관하고 도트화한다.
- 세계관 결과는 Claude에게 올린다. Claude가 저장소 문서와 대조해 충돌·신규 제안을 정리하고, 사용자가 고른 것만 문서에 반영한다.

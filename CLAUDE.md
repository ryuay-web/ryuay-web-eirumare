# 작업 규칙 (Claude용)

## 프로젝트
- 도트 낚시·수집·성장 힐링 웹게임 「EIRUMARE — 잊힌 바다의 마지막 관리자」. GitHub Pages로 배포한다.
- 세계관은 `docs/WORLD.md`, 시스템과 수치는 `docs/GAME_DESIGN.md`, 그림은 `docs/ART_BIBLE.md`, 진행은 `docs/ROADMAP.md`, 결정은 `docs/DECISIONS.md`를 기준으로 한다. 문서와 다르게 구현해야 하면 먼저 사용자에게 묻고, 결정되면 DECISIONS.md에 기록한다.
- 게임의 정체성: 생물을 강하게 만들어 정복하는 게임이 아니라 생명 하나하나의 가능성을 발견하는 게임. '바다의 수호자'·'생태계 복원'을 핵심 표현으로 쓰지 않는다.

## 기술 구조
- TypeScript + Phaser 3 + Vite. 게임 장면은 Phaser, 메뉴·기록서·카드 UI는 HTML/CSS 레이어. 픽셀아트 렌더링은 보간 끔(`pixelArt: true`, `roundPixels: true`).
- `main`에 푸시하면 `.github/workflows/deploy.yml`이 빌드해 Pages로 배포한다. `vite.config.ts`의 `base`는 `/ryuay-web-eirumare/`.
- 폴더:
  - `src/core` 부팅·장면 전환·시간
  - `src/systems/<fishing|aquarium|garden|collection|economy|mutation|evolution|resonance|discovery|irdel|glossary|save>` 시스템별 로직
  - `src/data` 콘텐츠 데이터(JSON): species, locations, evolution, resonance, glossary, balance
  - `src/entities` 개체·생물 객체
  - `src/ui` HTML UI
  - `src/rendering` 스프라이트·효과·카메라
  - `src/audio` 소리
  - `tests` 데이터 검증·규칙 테스트
  - `tools/px` 에셋 정리 스크립트(Python)
  - `assets/raw` GPT 원본(배포 제외), `public/assets` 정리된 에셋
- 수치는 `src/data/balance.json`, 이름·설명은 데이터 파일에 둔다. 코드에 숫자와 고유명사를 새로 박지 않는다. 가칭 명칭(아르노스·이르델·물방울)은 `glossary.json`의 id로만 참조한다.
- 시스템끼리는 공통 데이터 모델과 이벤트로 연결하고 서로 내부를 직접 건드리지 않는다. 콘텐츠를 추가할 때 핵심 시스템 코드를 고치지 않아도 되게 만든다.

## 절대 규칙 (테스트로 검증)
- 낚시 실패·생물 사망·먹이 부족 불이익·미접속 불이익·강화 실패·장비 내구도 없음.
- 진화를 되돌리지 않는다. 불안정 생물은 안전한 방향으로 재진화한다. 최종 형태를 플레이어가 고르지 않는다.
- 장비를 고르거나 교체하게 하지 않는다. 이르델이 자동으로 형태를 바꾼다.
- 생물을 삭제하지 않는다. 수조가 가득 차도 보관함에 영구 보존한다.
- 낚시 결과는 연출 전에 확정·저장하고, 이벤트 ID로 중복 지급·중복 등록을 막는다.
- 진화·변이·잠재력은 개체 시드로 결정하고 새로고침으로 다시 계산하지 않는다.
- 확률 합은 해역마다 100%. 종이 없는 희귀도는 데이터 오류로 빌드를 멈춘다.
- 용어집의 이전 설명은 지우거나 덮어쓰지 않고, 발견하지 않은 진실은 미리 보여 주지 않는다.

## 작업 순서
1. 작업 시작 시 예상 소요 시간을 먼저 알린다.
2. 현재 로드맵 단계만 구현한다. 다음 단계 기능을 미리 섞지 않는다.
3. 수정 후 `npm test`(데이터 검증·절대 규칙)와 `npm run build`가 통과해야 커밋한다. 기존 기능을 고치면 이전 단계 회귀 테스트도 실행한다.
4. 화면이 바뀌면 모바일(390×760)과 PC(1600×900) 스크린샷을 직접 확인한다. 카메라 이동·확대 중 픽셀 반짝임·잔상·화면 오류가 없는지 원인까지 확인한다.
5. `CHANGELOG.md`에 날짜·변경 요약을 추가하고 `docs/ROADMAP.md` 상태를 갱신한다.
6. 단계 완료 보고: 구현 기능 / 신규·수정 파일 / 실행 방법 / 테스트와 결과 / 발견한 오류 / 임시 에셋·미완성 / 다음 작업. 실행하지 않은 기능을 완료로 보고하지 않는다.
7. 커밋 메시지는 한국어 한 줄 요약 + 필요 시 본문.

## 화면 기준
- 모바일 세로 우선. 사용자가 휴대폰으로 확인한다. 논리 해상도 360×640, 정수 배율 확대.
- UI 요소 이미지가 PC 풀 화면에서 어색하면 PC용을 따로 만들지 먼저 묻는다.
- 모든 화면 문구는 한국어. 불필요한 설명 문구·알림 배지·모달을 넣지 않는다. 모션 감소 설정을 지킨다.

## 저장
- 설정·메타: localStorage `eirumare_meta_v1`. 개체·발견 기록: IndexedDB `eirumare` (store: instances, discoveries, glossary).
- `schemaVersion`을 올릴 때는 이전 버전 읽기와 단계별 마이그레이션을 유지한다. 없어진 콘텐츠 ID가 있어도 저장이 깨지지 않아야 한다.
- 백업 코드 접두어 `EIRU1.` 구조가 바뀌면 `EIRU2.`로 올리고 이전 코드 읽기를 유지한다.
- 저장 실패는 사용자에게 알린다.

## 그림 추가
- GPT 원본을 `assets/raw/<분류>/`에 두고 `tools/px/`의 정리 스크립트로 `public/assets/`를 만든다. 원본은 지우지 않는다.
- 새 에셋은 `docs/ART_BIBLE.md` 9절 표에 ID·크기·프레임·시점·투명·레이어·팔레트·사용처·출처를 기록한다.
- 임시 그래픽은 파일명에 `_tmp`를 붙이고 완성 에셋으로 보고하지 않는다.

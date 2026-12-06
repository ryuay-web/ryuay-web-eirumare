# 변경 기록

## 2026-12-06 — 0단계 기반 구조 (v0.0.1)
- Vite + TypeScript + Phaser 3 골격, 로드맵 폴더 구조, GitHub Actions → Pages 자동 배포.
- 논리 해상도 360×640을 정수 배율로만 확대하고 HTML UI 레이어를 캔버스에 맞춰 겹침.
- 데이터: `src/data/balance.json`(초기 수치), `src/data/glossary.json`(용어 38개, GLOSSARY.md에서 변환).
- 공식: 강화 비용·낚시 시간·기본 보상·오프라인 시간 제한 (`src/systems/economy/formulas.ts`).
- 테스트 9개: 데이터 검증(확률 합 100%, 강화 성공률 100%, 용어 참조), 공식과 오프라인 방어.
- 임시 타이틀 화면(코드로 그린 배경, `_tmp` 취급). 갈무리 글꼴 내장(OFL).

## 2026-12-06 — 문서 v1.0
- 저장소 생성. 세계관 바이블(WORLD.md), 용어 목록(GLOSSARY.md), 게임 설계(GAME_DESIGN.md), 아트 바이블(ART_BIBLE.md), 로드맵, 결정 기록, 작업 규칙(CLAUDE.md) 추가.
- 게임 제목 EIRUMARE, 부제 '잊힌 바다의 마지막 관리자' 반영.

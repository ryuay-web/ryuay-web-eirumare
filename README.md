# EIRUMARE — 잊힌 바다의 마지막 관리자

도트그래픽 낚시·생물 수집·성장·관찰 힐링 웹게임.

> 모든 생명은 아직 발견되지 않은 가능성을 품고 있다.
> 하나였던 바다가 나뉘고, 생명들은 서로를 잊었다.
> 오랜 시간이 흐른 뒤 마지막 관리자가 깨어났다.

- 플레이: `https://ryuay-web.github.io/ryuay-web-eirumare/` (배포 후 활성)
- 플랫폼: 모바일·PC 웹, 가로 16:9 고정 (폰을 세로로 들면 화면을 돌려 표시)
- 조작: 터치·클릭 한 번. 실패·사망·불이익 없음
- 저장: 브라우저 로컬 저장(IndexedDB + localStorage), 백업 코드 내보내기·가져오기

## 문서

| 문서 | 내용 |
| --- | --- |
| [CLAUDE.md](CLAUDE.md) | 개발 작업 규칙 (Claude용) |
| [docs/WORLD.md](docs/WORLD.md) | 세계관 바이블 — 행성, 에이루마레, 세르낙, 이르카인, 네이르, 고대 존재 9 |
| [docs/GLOSSARY.md](docs/GLOSSARY.md) | 고유명사·용어 목록 (세계 기록서 용어집 초기 데이터) |
| [docs/GAME_DESIGN.md](docs/GAME_DESIGN.md) | 게임 설계 — 9개 핵심 시스템, 수치, 데이터 구조 |
| [docs/ART_BIBLE.md](docs/ART_BIBLE.md) | 픽셀아트 기준과 에셋 제작 절차 |
| [docs/ROADMAP.md](docs/ROADMAP.md) | 개발 단계와 진행 상태 |
| [docs/DECISIONS.md](docs/DECISIONS.md) | 확정 결정 기록과 미결 항목 |
| [CHANGELOG.md](CHANGELOG.md) | 변경 기록 |

## 기술 구성

- TypeScript + Phaser 3 + Vite
- 메뉴·도감·카드 UI는 HTML/CSS 레이어
- `main` 브랜치에 푸시하면 GitHub Actions가 빌드해 GitHub Pages로 배포

```bash
npm install
npm run dev      # 로컬 개발 서버
npm run build    # dist/ 생성
npm test         # 데이터 검증·규칙 테스트
```

## 저작권

- 코드·기획·세계관·그림은 이 프로젝트의 창작물이다.
- 글꼴: 갈무리(Galmuri) — SIL Open Font License 1.1.
- 외부 에셋을 추가할 때는 출처와 라이선스를 `docs/ART_BIBLE.md`의 에셋 목록에 기록한다.

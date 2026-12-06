# 용어 목록 — 세계 기록서 용어집 초기 데이터

버전 1.1 · 2026-12-06

- 게임 안 용어집은 이 표를 `src/data/glossary.json`으로 옮겨 쓴다. 코드에 고유명사를 직접 쓰지 않고 `id`로 참조한다. 이름이 바뀌면 데이터만 고친다.
- 상태: 확정 / 잠정 / 제안 / 미정 / 폐기 (WORLD.md 머리말 기준). 폐기 명칭: 무음해류, 대분리, 원초해.
- 설명 단계: 미발견(???) → 단편 기록 → 상세 기록 → 진실 확인. 아래 '단편 기록'은 처음 알게 됐을 때 보이는 문장이다. 상세·진실 단계 문장은 스토리 작업 때 추가한다.

| id | 명칭 | 영문 | 분류 | 상태 | 단편 기록 | 관련 |
| --- | --- | --- | --- | --- | --- | --- |
| eirumare | 에이루마레 | EIRUMARE | 세계 | 확정 | 모든 해역과 생명의 흐름이 이어져 있던 근원의 이름. | sernak, irkain, arnos |
| sernak | 세르낙 | SERNAK | 사건 | 확정 | 근원의 흐름이 나뉘었다고 전해지는 오래된 사건. | eirumare, arnos, neir |
| arnos | 아르노스 | ARNOS | 현상 | 확정 | 생물의 성장과 능력 발현이 정상적으로 일어나지 않는 특이 현상. 원인은 아직 모른다. | sernak, arnos_reach, basal |
| arnos_reach | 결락해역 | Lapsewater Reaches | 장소 | 잠정 | 아르노스가 일어나는 넓은 지역. 네이르가 깨어난 곳. | arnos, ripple_colony |
| irkain | 이르카인 | IRKAIN | 종족 | 확정 | 흐름의 결을 읽던 종족이라는 기록이 남아 있다. | neir, kyeolmun, irdel |
| neir | 네이르 | NEIR | 인물 | 확정 | 결락해역에서 깨어난 이. 이름 말고는 아무것도 기억하지 못한다. | irkain, weavewright |
| weavewright | 결설자 | Weavewright | 직능 | 확정 | 생명의 흐름을 설계하던 이들을 부르던 말. | irkain, neir |
| kyeolmun | 결문 | — | 신체 | 확정 | 네이르의 목과 손목에 떠오르는 가는 빛의 무늬. 생물을 만나면 반응한다. | irkain |
| irdel | 이르델 | IRDEL | 도구 | 확정 | 낚싯대처럼 보이는 오래된 도구. 생물이 이상하게 잘 반응한다. | irkain, irdel_forms |
| irdel_forms | 이르델의 형태 | — | 도구 | 잠정 | 유인형·관측형·공명형·완충형·결속형. 기능을 되찾을 때마다 모양이 바뀐다. | irdel |
| breathing_garden | 숨결의 정원 | Breathing Garden | 공간 | 확정 | 이르델이 만든 작은 생명 공간. 가능성을 드러내야 하는 생물만 머문다. | irdel, awakening |
| observation_tank | 관측 수조 | — | 공간 | 확정 | 데려온 생물이 헤엄치는 모습을 지켜보는 수조. | — |
| buffer_reach | 완충해역 | — | 공간 | 확정 | 불안정한 생물을 잠시 보호하는 곳. | unstable, restabilize |
| wild_reach | 자연 해역 | — | 공간 | 확정 | 정원에 담을 수 없는 거대하고 오래된 생명이 사는 곳. 찾아가 관찰하고 기록한다. | ancient_nine |
| basal | 기초형 | Basal Form | 생명 | 확정 | 아직 잠재력이 드러나지 않은 평범한 모습. 열등한 형태가 아니다. | arnos, awakening |
| awakening | 잠재 발현 | True Awakening | 진화 | 확정 | 생물이 숨겨 두었던 가능성을 드러내는 일. | basal, resonance |
| resonance | 공명 | Resonance | 진화 | 확정 | 생물과 생물, 생물과 환경 사이에 일어나는 특별한 반응. | awakening |
| unstable | 불안정 발현종 | Unstable Awakening | 상태 | 확정 | 드러난 능력을 스스로 다루지 못하는 생물. 위험하지만 스스로도 괴로운 상태다. | restabilize, buffer_reach |
| restabilize | 안정 재진화 | — | 진화 | 확정 | 진화를 되돌리지 않고, 생물이 감당할 수 있는 새 방향을 스스로 찾게 돕는 과정. | unstable |
| species_memory | 종의 기억 | — | 생명 | 확정 | 개체의 추억이 아니라 종이 본래 지닌 설계와 가능성. | eirumare |
| echo_fragment | 기억 파편 | Echo Fragment | 기록 | 확정 | 생물이 성장하며 남기는 오래된 기억의 조각. | neir |
| ancient_nine | 고대 존재 | — | 존재 | 확정 | 네이르가 잃어버린 기억 속에 있던 아홉 생명. | lamur, vardun, serka, morkas, isera, numer, eruan, tirma, orse |
| lamur | 라무르 | LAMUR | 고대 존재 | 잠정 | 하늘과 수면 사이를 오가는 거대한 활공 생물. | ancient_nine, arnos_reach |
| vardun | 바르둔 | VARDUN | 고대 존재 | 잠정 | 등에 암초를 진 거대한 생물. 네이르를 보자 몸을 돌렸다. | ancient_nine, glass_coral |
| serka | 세르카 | SERKA | 고대 존재 | 잠정 | 거울처럼 빛나는 거대한 가오리. | ancient_nine, mirror_reach |
| morkas | 모르카스 | MORKAS | 고대 존재 | 잠정 | 깊은 해역에 오래 머무는 고대 생물. | ancient_nine, deep_void |
| isera | 이세라 | ISERA | 고대 존재 | 잠정 | 오로라처럼 빛나는 거대한 해파리. | ancient_nine, moonlight_reach |
| numer | 누메르 | NUMER | 고대 존재 | 잠정 | 산호와 생명체가 하나가 된 존재. 오래된 기록을 품고 있다. | ancient_nine, glass_coral |
| eruan | 에루안 | ERUAN | 고대 존재 | 잠정 | 비와 안개를 따라 해역을 떠도는 거대한 존재. 무언가를 지켜보고 있다. | ancient_nine |
| tirma | 티르마 | TIRMA | 고대 존재 | 잠정 | 등 위에 초원이 자라는 거대한 생물. 수많은 생물이 함께 산다. | ancient_nine, floating_meadow |
| orse | 오르세 | ORSE | 고대 존재 | 잠정 | 별과 성운처럼 빛나는 거대한 존재. | ancient_nine, eirumare, nebula_reach |
| ripple_colony | 잔물결 군락 | Ripplefold Shallows | 해역 | 잠정 | 결락해역 안의 얕고 잔잔한 시작 해역. | arnos_reach |
| glass_coral | 유리산호 군락 | Glassbloom Reef | 해역 | 잠정 | 투명한 산호가 빛을 되비추는 해역. | — |
| floating_meadow | 부유초원 | Driftfrond Meadow | 해역 | 잠정 | 수면 위로 거대한 식물이 자라는 해역. | — |
| moonlight_reach | 월광 해역 | Moonstill Waters | 해역 | 잠정 | 밤마다 빛나는 생물이 모이는 해역. | — |
| mirror_reach | 거울 해역 | Twinlight Reach | 해역 | 잠정 | 물과 빛의 경계가 흐린 해역. | — |
| deep_void | 심층 공백역 | Unflow Deep | 해역 | 잠정 | 근원의 원리가 거의 닿지 않는 곳. 수심과는 관계없다. | arnos |
| nebula_reach | 성운 해역 | Starsilt Expanse | 해역 | 잠정 | 공간의 흐름이 이상하게 뒤틀린 해역. | — |
| drops | 물방울 | — | 재화 | 잠정 | 낚시와 발견으로 모이는 작은 빛의 물방울. 이르델의 기능 회복과 여러 해금에 쓰인다. | irdel |

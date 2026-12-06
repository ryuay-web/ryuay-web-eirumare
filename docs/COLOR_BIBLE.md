# EIRUMARE — COLOR BIBLE v1.2

**문서 유형:** Art Direction / Color Bible · **적용 대상:** 캐릭터, 생물, 해역, 고대 존재, 발광, 진화, UI, 배경, 오브젝트
**토큰:** `src/data/palette.json` (같은 HEX는 토큰으로 참조). 대비 규칙은 `tests/palette.test.ts`로 검사.

## 변경 기록

| 버전 | 날짜 | 내용 |
| --- | --- | --- |
| 1.0 | 2026-12-06 | 사용자 작성 원본 |
| 1.2 | 2026-12-06 | 네이르 초반 의상은 기준 이미지 색, 1.1 네이르 팔레트는 바닷속 형태변환 고정 색상으로 지정 |
| 1.1 | 2026-12-06 | 검토 반영: 네이르 팔레트 재설정(배경과 ΔE 1.5 → 16 이상), 청록 토큰 통합, 안정화 발광을 청백색 계열로 분리, UI 활성색을 발광 계열과 분리, 비활성·알림 글자 대비 4.5 이상, 'Danger' → 'Alert', 고대 존재 Glow HEX 추가, 에루안 팔레트 변경(라무르와 구분), 해역 영문명 변경, 명암 단계를 크기별로, 시그니처 고정 시점을 '디자인 승인 후'로 |

색 차이는 CIELAB ΔE로 잰다. 2.3 미만은 사실상 같은 색, 10 안팎은 도트에서 구분이 어렵다. 같은 화면에서 구분돼야 하는 두 색은 ΔE 15 이상을 목표로 한다.

## 1. 핵심 비주얼 방향

- Global Color: Deep Ocean Teal + Cyan + Pearl + Subtle Gold
- Saturation: Calm Environment / Vivid Creatures
- Glow: Subtle in Normal State / Powerful in Special Moments

환경은 차분하고 깊이감 있게, 생물은 상대적으로 선명하고 다채롭게 표현한다. 발광은 상시 장식이 아니라 생물의 특성, 능력, 공명, 진화, 세계관 정보를 전달하는 수단이다.

**의미 규칙 (1.1 추가):** 근원 에너지 계열(청록 발광)은 에이루마레 원리가 닿은 것에만 쓴다. 결문, 이르델, 발현, 고대 존재가 해당한다. 원리가 끊긴 결락해역의 기초형 생물은 이 발광을 갖지 않는다. UI도 이 계열을 쓰지 않는다.

## 2. Global Signature Palette

| 토큰 | HEX | 용도 |
| --- | --- | --- |
| abyss_navy | #10283D | 가장 깊은 바다, UI 바탕 |
| deep_current | #163B4A | 깊은 해류 |
| ocean_teal | #176C78 | 바다 중간톤 |
| living_teal | #2C8F8A | 밝은 바다, 생물 기본 청록 |
| eternal_cyan | #54C9D4 | 근원 에너지 중심색 (결문 포함. 1.0의 Body Markings #61D8D2는 이 토큰으로 통합) |
| soft_cyan | #A7E8E4 | 물빛 하이라이트 |
| pearl_white | #E8F3EF | 빛·글자 |
| warm_pearl | #F4EBDD | 따뜻한 빛, UI 활성 |
| origin_gold | #DDBB79 | 고대 권능, 특별한 발견 |
| mystic_violet | #8179B8 | 기억·미지·코즈믹 |
| shadow_ink | #091722 | 가장 어두운 그림자 (순수 검정 대신) |
| mist_blue | #A8C3C6 | 원경, 보조 글자 |

## 3. Biome Palette (해역별 6색)

영문명은 잠정(2026-12-06 변경). 결락해역은 상위 지역이며 잔물결 군락이 그 안의 시작 해역이다. 결락해역 팔레트는 잔물결 군락에 그대로 쓴다.

| 해역 | 영문 (잠정) | 6색 |
| --- | --- | --- |
| 결락해역 / 잔물결 군락 | Lapsewater Reaches / Ripplefold Shallows | #173A49 / #477F83 / #86B5A7 / #C7C5A5 / #E4D0A8 / #526C70 |
| 유리산호 군락 | Glassbloom Reef | #123B49 / #267C83 / #55BEB6 / #B5E4D9 / #D6A8C8 / #F0E7D7 |
| 부유초원 | Driftfrond Meadow | #244C4B / #397A67 / #82A96D / #C3C77F / #E8D39C / #F3E8C7 |
| 월광 해역 | Moonstill Waters | #111B36 / #303E6E / #6976AA / #A9AED8 / #D8D7EE / #B6DCE1 |
| 거울 해역 | Twinlight Reach | #1A3B4B / #538596 / #8CBCC0 / #C7DEDA / #E9E9E0 / #A9B9C6 |
| 심층 공백역 | Unflow Deep | #091522 / #172B45 / #344C69 / #66517E / #A17FB5 / #6BB8C2 |
| 성운 해역 | Starsilt Expanse | #15162E / #34396B / #5E69A4 / #9879B8 / #D8A9C7 / #7CD6D6 |

각 해역의 고유한 분위기를 보존한다. 모든 해역에 같은 청록을 과도하게 쓰지 않는다.

## 4. Character Palette — NEIR

**1.2 (2026-12-06):** 네이르 색은 두 벌로 나눈다.
- 초반 의상: 기준 이미지(`assets/raw/neir/neir_costume01_front_ref.png`)의 색. 크림 외투·금빛 자수·남색 안옷·가죽 갈색. 토큰은 도트화 때 추출해 `palette.json`의 `neir_costume01`로 추가한다.
- 바닷속 형태변환: 아래 1.1 팔레트를 고정 색상으로 쓴다(`palette.json` neir).

### 바닷속 형태변환 고정 색상 (1.1 재설정)

1.0에서는 의상 메인 #173B4C가 Deep Current #163B4A와 ΔE 1.5, 머리 #243C49가 의상과 ΔE 3.8이어서 32×48 스프라이트에서 머리·외투·어두운 바다가 한 덩어리가 됐다. 1.1은 밝은 덩어리(머리·피부·테두리)와 어두운 덩어리(외투)로 나눠 밝은 하늘과 어두운 바다 양쪽에서 실루엣이 읽히게 했다.

| 부위 | HEX | 배경과의 거리 |
| --- | --- | --- |
| 머리 | #DCE6E0 | 어두운 바다와 ΔE 69 이상 |
| 머리 그림자 | #9FB5B6 | |
| 피부 | #E9D2BF | |
| 피부 그림자 (청록 반사광) | #A9C4BE | WORLD 6절 '청록 반사광 피부'를 명암 이동으로 표현 |
| 외투 | #3A5A78 | abyss_navy ΔE 22, deep_current ΔE 17, ocean_teal ΔE 19 |
| 외투 보조 | #4F8A8C | |
| 테두리·안감 | #C9DCCF | |
| 고대 장식 | #C9A66D | |
| 홍채 바깥 / 안쪽 고리 | #2C8F8A / #DDBB79 | 두 겹 동심원 홍채 |
| 외곽선 | #22344A | 순수 검정 금지 |
| 결문 | 근원 에너지 L1, 공명 시 L2 | |

- 밝은 배경 앞에서는 외투가, 어두운 배경 앞에서는 머리·테두리가 실루엣을 잡는다.
- 빛 받는 쪽에 warm_pearl 테두리광 1px을 허용한다.
- 결문은 평상시 낮은 광도를 유지하며 공명 및 특별한 스토리 상황에서만 밝아진다.

## 5. Ancient Creatures Palette

설정은 `docs/WORLD.md` 8절(잠정). 각 고대 존재는 기본색, 실루엣, 발광 기관으로 독립적으로 식별되어야 한다. 시그니처 색은 **디자인 승인 후** 바꾸지 않는다.

| No | 이름 | 5색 | Glow (1.1 추가) |
| --- | --- | --- | --- |
| 01 | LAMUR | #A9DCE5 / #63B7C8 / #E7F3E9 / #F8FCF4 / #527F9D | #B6FFF1 근원 (날개막 혈관) |
| 02 | VARDUN | #344B42 / #71816A / #B18B57 / #D9C99A / #1C2C2A | #DDBB79 고대 금빛 (경계 문양) |
| 03 | SERKA | #CAD8E3 / #8799B8 / #BFA9D6 / #F0EAF2 / #49546F | #B9A6E7 기억 |
| 04 | MORKAS | #101B2D / #293F5A / #62517E / #83A5B7 / #0A111D | #A7E8E4 (꺼져 가는 등불, L1) |
| 05 | ISERA | #513A7B / #9368B7 / #D28CB8 / #F2B8DC / #241C3D | #E7A1D9 불안정 각성 |
| 06 | NUMER | #28594B / #63957A / #B4A06A / #D8D2A5 / #172E2A | #E8C98D 기억 금빛 (산호 고리) |
| 07 | ERUAN | **#CFC6D8 / #9A8FB3 / #EBC7A8 / #F6EEE4 / #5D5577** (1.1 변경) | #F4EBDD 노을빛 빗물 |
| 08 | TIRMA | #23624D / #66A57B / #B7C98D / #E4D8B4 / #17392F | #6ED9A0 생명 공명 |
| 09 | ORSE | #1A1937 / #514A96 / #8B79D3 / #6BD6DF / #D9C0E7 | #F6FFFC 근원 중심 + #8B79D3 |

- 에루안 1.0 팔레트는 라무르와 다섯 색 중 두 쌍이 ΔE 3.9~4.9로 거의 같았다. 1.1에서는 안개 라일락과 노을빛으로 바꿔 대부분 ΔE 21 이상 벌렸다(가장 밝은 흰색만 ΔE 6). 형태도 날개 없는 안개·비의 몸으로 바꿨다(WORLD 8절).
- 라무르는 밝은 색이 많다. 밝은 하늘 장면에서는 #527F9D를 그림자와 외곽에 충분히 써서 묻히지 않게 한다.

## 6. Energy & Glow Palette

| 계열 | 4단계 (밝음 → 어두움) | 의미 |
| --- | --- | --- |
| Origin Energy | #F6FFFC / #B6FFF1 / #54C9D4 / #258F9C | 에이루마레 원리. 3번째는 eternal_cyan으로 통합(1.0 #5CD9D0) |
| Life Resonance | #F3FFE9 / #BFF2C9 / #6ED9A0 / #2B9B80 | 생명 간 공명 |
| Memory Fragment | #FFF4D8 / #E8C98D / #B9A6E7 / #7868B7 | 기억 조각 |
| Stabilization | #F0F8FF / #BFD9F2 / #7FA9D9 / #4A6FA0 | 안정 재진화 (1.1 변경) |
| Unstable Awakening | #FFF0FA / #E7A1D9 / #B76ACB / #65418C | 불안정 발현 |

- 안정화 1.0(#5CC8B4 계열)은 근원 에너지와 ΔE 8.8로 도트에서 구분되지 않았다. 1.1은 청백색 계열로 옮겨 근원과 ΔE 31.5로 벌렸다. 안정화는 색과 함께 천천히 퍼지는 동심원 입자 모양으로도 구분한다.

Glow Levels:
- L1: 기본 생물 발광
- L2: 능력 및 공명 활성화
- L3: 진화 및 특별한 각성
- L4: 고대 권능 및 근원 발현

평상시에는 L1~L2를 쓴다. L3~L4는 중요한 연출과 특별한 상황에 집중한다. L3 이상 강한 번쩍임은 연속 2프레임 이하, 모션 감소 설정에서는 끈다(ART_BIBLE 7절).

## 7. Creature Evolution Palette

- Basal: 자연색, 저채도, 기본적인 생물 무늬. 근원 발광 없음.
- Variant: 개체별 색상 및 무늬 변이
- Awakened: 종별 특징색 강화 및 새로운 발광 기관
- Fantasia: 오팔색, 파스텔, 반투명 소재
- Cosmic: 심층색, 성운색, 별빛과 공간 효과

진화는 단순한 색상 교체가 아니다. 신체 구조, 기관, 무늬, 행동, 발광 특성도 함께 변화한다. 희귀도와 색상은 독립적인 시스템으로 관리한다.

## 8. UI / UX Palette (1.1 수정)

| 토큰 | HEX | 비고 |
| --- | --- | --- |
| bg | #10283D | |
| panel | #19394C | |
| panel2 | #234B5A | |
| text | #E8F3EF | |
| text2 | #A8C3C6 | |
| active | #F4EBDD | 1.0은 Eternal Cyan. 근원 발광과 분리 |
| discovery | #DDBB79 | 특별한 발견 |
| disabled | #93A6B1 | 1.0 #586B78은 대비 2.72. 1.1은 bg·panel 위 4.5 이상 |
| alert | #E79AC6 | 1.0 'Danger' #D17AAE. 실패·위험이 없는 게임이므로 저장 실패 같은 알림에만 쓴다 |
| recovery | #75CDA9 | |
| divider | #365464 | |

UI는 가독성을 최우선으로 한다. 색상만으로 상태를 전달하지 말고 아이콘과 형태를 함께 쓴다. 글자색은 bg·panel 위에서 대비 4.5 이상(테스트로 검사).

## 9. Material Palette

| 재질 | 색 |
| --- | --- |
| Sea Water | #176C78 / #8CBCC0 / #10283D |
| Transparent Water | #6BBEC4 / #D8F2E9 / #285D6B |
| Glass Coral | #55BEB6 / #E4F6EC / #267C83 |
| Pearl | #D8DCD0 / #FFFFFF / #899EAA |
| Ancient Metal | #947449 / #DDBB79 / #493C30 |
| Ancient Stone | #667B7A / #B0C0B2 / #263A45 |
| Aquatic Plants | #397A67 / #A6C78D / #244C4B |
| Crystal | #627DAA / #D9F4F0 / #293D65 |

Pearl의 #FFFFFF는 반사 하이라이트 1~2픽셀에만 쓴다.

## 10. Pixel Art Rendering Rules

- 기본 광원은 좌상단으로 통일한다.
- 명암 단계는 크기별로 (1.1 변경): 48px 이하 재질당 3~4단계 / 64~96px 4~5단계 / 128px 이상 5~7단계.
- 외곽선은 소재별 어두운 색상을 쓴다. 순수 검정 외곽선 남용 금지.
- 픽셀 클러스터와 디더링을 활용한다. 자동 블러 및 과도한 안티앨리어싱 금지.
- 작은 스프라이트에서도 실루엣과 특징 기관이 식별되어야 한다.
- 발광으로 외곽선이 사라지지 않도록 한다.

## 11. Global Art Direction Rules

1. 환경은 차분하고 깊이감 있게 표현한다.
2. 생물은 환경보다 선명하고 다채롭게 표현한다.
3. 중요한 생명체와 오브젝트는 배경과 명확하게 구분한다(ΔE 15 이상 목표).
4. 아홉 고대 존재의 시그니처 컬러는 디자인 승인 후 변경하지 않는다.
5. 근원 에너지는 청록과 진주빛을 중심으로 하며, 원리가 닿은 것에만 쓴다.
6. 금색은 고대 권능과 특별한 발견에 집중한다.
7. 보라색은 기억, 미지, 코즈믹 계열에 쓴다.
8. 진화 전후의 색상 연속성을 유지한다.
9. 새 팔레트를 추가하기 전 기존 팔레트와 ΔE로 충돌 여부를 검토한다.
10. 색각 차이와 작은 화면에서도 정보가 식별되도록 검수한다.

## 12. Asset Production Requirement

새 캐릭터, 생물, 해역, UI, 이펙트를 만들 때 기록한다: Asset Name, Asset Category, Primary HEX, Secondary HEX, Accent HEX, Glow HEX, Shadow HEX, Biome Association, Evolution State, Visual Reference, Color Consistency Review. 기록 위치는 ART_BIBLE 9절 표.

색상은 공통 토큰으로 관리한다. 같은 HEX가 여러 자산에서 반복되면 하나의 토큰을 참조한다.

**최종 목표:** 모든 에셋이 서로 다른 아티스트와 제작 단계에서 만들어지더라도 하나의 게임에서 만든 것처럼 보이게 한다.

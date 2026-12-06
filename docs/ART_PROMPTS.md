# GPT 이미지 요청 프롬프트

그림 방식: 반실사 시네마틱 일러스트(GPT) → Claude 도트화. 게임에서는 일러스트(메인·등장·전환·변경·특수 상황)와 도트(기본 화면)를 함께 쓴다. ART_BIBLE 6절 참고.

## 사용 규칙

- 한 대상은 한 GPT 대화에서 순서대로 만든다: ① 키 아트 → ② 디자인 시트("위 그림과 같은 캐릭터") → ③ 포즈 시트. 대화를 바꾸면 외형이 달라진다.
- GPT 가로 이미지는 3:2로 나온다. 중요한 요소는 가운데 가로 띠 안에 두게 했고, 게임에서는 16:9~20:9로 잘라 쓴다.
- 시트는 단색 #FF00FF 배경. 발광·물보라가 실루엣 밖으로 번지면 도트화할 때 배경과 섞이므로 시트에서는 빼고, 발광은 몸 안쪽에만 둔다.
- 결과 이미지를 그대로 Claude에게 올린다. 원본은 `assets/raw/<분류>/`에 보관한다.
- 색 기준: `docs/COLOR_BIBLE.md` v1.1. GPT는 HEX를 정확히 따르지 않으므로 첫 프롬프트에 `docs/img/palette_ref.png`(팔레트 견본)를 함께 올린다. 최종 색은 도트화할 때 토큰에 맞춘다.
- '(제안)' 표시는 확정 전 디자인. 사용자가 확정하면 DECISIONS.md와 WORLD.md에 반영한다.

## 공통 스타일 문단 (모든 프롬프트 앞에 붙는다)

```text
Semi-realistic cinematic fantasy illustration, painterly but with clean readable shapes and strong silhouettes.
Alien ocean world with almost no land: endless calm sea, floating reefs and atolls, vast sky. Peaceful, ancient, slightly melancholic mood, not dark.
Palette: deep ocean teal, cyan, pearl white and subtle gold (match the attached palette swatch). Calm, deep environment; creatures more vivid than the environment. Hue-shifted shading (warm highlights, cool shadows). Light from the upper left. Cyan glow is rare and meaningful, never decorative.
Original designs only. No mermaids, no elves, no water spirits, no sea gods, no dragons. No text, no logo, no watermark, no UI.
```

## 1. 주인공 네이르 (NEIR)

설정 근거: WORLD.md 6·7절, 이르델 9절, COLOR_BIBLE 4절. 성별 미정이라 중성적으로 요청한다. 색은 v1.1 네이르 팔레트(잠정): 진주빛 머리, 청록 반사광 피부, 청회색 남색 외투.

### 1-1. 키 아트 (프롤로그: 깨어난 관리자)

```text
[공통 스타일 문단]
Wide landscape key art, 3:2. Keep the subject and key elements inside the central horizontal band so the image can be cropped to 16:9 and 20:9.
Dawn over a calm endless sea. On a small floating reef with wet dark stone, sea grass and pale coral, a small humanoid figure has just woken up and is sitting up, looking at a tiny ordinary fish in a tide pool beside them.
The character (NEIR): small, slender, androgynous young adult, quiet and observant expression, not heroic or godlike.
Light skin with cool teal-tinted shadows (a subtle teal sheen, not blue skin). Instead of ears: thin translucent fin-like membranes swept back from the sides of the head (not pointed elf ears). Eyes with two concentric irises.
Very faint thin glowing line patterns on the neck, collarbones and wrists, softly lighting up in cyan as they look at the fish. Eyes: outer iris teal with an inner thin gold ring.
Asymmetric hair that flows like a wave, pale pearl / sea-foam white with soft grey-teal shadows. An old worn ocean-explorer long coat in slate navy blue (clearly lighter and bluer than the dark sea), teal secondary panels, pale sea-glass trim and lining, small antique gold ornaments; mixed with ancient designer garments; asymmetric hem like a wave; small shells and glass beads hanging at the waist. The bright hair and the darker coat must read clearly against both sky and sea.
Lying next to them: a slender ancient instrument that looks like a fishing rod, made of pale ceramic-like segments and dark metal rings that interlock like key teeth, a faint cyan light at the tip.
Vast sky with soft clouds, distant floating atolls on the horizon, gentle light on the water. Wide shot, the figure small in the frame, strong sense of scale and quiet.
```

### 1-2. 캐릭터 디자인 시트 (도트화 기준)

```text
[공통 스타일 문단]
Character design sheet of the same character as in the previous image (NEIR), identical outfit, colors and proportions.
Flat solid #FF00FF background, no gradient, no floor, no cast shadow, no glow or particles outside the character's silhouette.
Full body, same scale in every view, evenly spaced in one row: front view, side view facing right, back view, 3/4 view. Plus one larger head close-up showing the fin-like ear membranes, double concentric irises and the thin glowing line patterns on neck and collarbones.
Hold the rod-like ancient instrument in the side view. Even soft lighting from the upper left, clean edges, every part readable, nothing cut off by the image border. No text labels.
```

### 1-3. 낚시 포즈 시트 (애니메이션 키 포즈)

```text
[공통 스타일 문단]
Pose sheet of the same character (NEIR) with the same rod-like ancient instrument, identical outfit and proportions in every pose.
Side view facing right, fixed camera, same scale, feet on the same baseline. 2 rows x 4 poses on a flat solid #FF00FF background, no floor, no shadow, no effects outside the silhouette.
Poses in order: 1 idle standing holding the rod, 2 cast wind-up (rod raised far back over the shoulder), 3 cast release (rod swung forward, peak of the motion), 4 cast follow-through, 5 waiting calmly with rod forward, 6 bite reaction (surprised, leaning slightly forward), 7 reeling (leaning back, rod bent upward), 8 lifting the catch (rod high, looking up with a gentle smile).
Leave clear space around each pose; the rod and coat hem must not overlap other poses or touch the border. No text, no numbers.
```

## 2. 고대 존재 01 라무르 (LAMUR)

설정 근거: WORLD.md 8절(잠정) — 유영 계열, 우호, 결락해역 상공의 거대 활공 생물, 세르낙 때 네이르를 태우고 분리의 선을 그은 존재. 항적에서 끊긴 해류가 잠시 이어진다. 색은 COLOR_BIBLE 5절. ART_BIBLE 4절 고대종 조건 중 독창적 실루엣·특수 피부 재질·반투명 조직·내부 발광 구조·주변 입자·환경 상호작용을 충족하도록 잡았다.

외형(잠정): 섬만 한 크기의 활공 생물. 고래처럼 부드러운 머리와 길게 가늘어지는 몸, 가오리와 날치를 섞은 두 쌍의 반투명 날개지느러미. 등은 진주빛·연한 물빛 도자기 같은 피부에 오래된 따개비 모양 성장물과 나선 무늬, 그림자는 청회색(#527F9D), 배는 하늘색. 날개막 안에 청록 발광 혈관. 날개 끝이 수면을 스친 자리에 물안개와 함께 빛나는 해류 자국(항적)이 남고, 작은 물고기 떼가 기류를 타고 함께 난다. 눈은 작고 온화하다.

### 2-1. 키 아트 (첫 조우)

```text
[공통 스타일 문단]
Wide landscape key art, 3:2. Keep the creature and the small figure inside the central horizontal band so the image can be cropped to 16:9 and 20:9.
Golden late afternoon over an endless calm sea. A colossal ancient gliding creature (LAMUR) skims low over the water surface, as large as an island, passing above a tiny floating reef where a small humanoid figure in a navy coat looks up at it.
LAMUR design: gentle whale-like head with small calm kind eyes; long body tapering into a ribbon-like tail; two pairs of huge translucent wing-fins, a blend of manta ray and flying fish fins; back skin like weathered pearl-white and pale aqua porcelain, slate-blue shadows, with ancient barnacle-like growths and faint spiral patterns; pale sky-blue underside; softly glowing cyan veins inside the translucent wing membranes.
Its wingtips skim the sea and leave long trails of mist and a faint glowing current line on the water; small schools of fish ride the air current around it. Calm, ancient, friendly presence, not a monster, not a dragon.
Strong scale contrast between the creature and the small figure. Soft clouds, warm light, reflections on the water.
```

### 2-2. 디자인 시트 (도트화 기준)

```text
[공통 스타일 문단]
Creature design sheet of the same creature as in the previous image (LAMUR), identical shapes, patterns and colors.
Flat solid #FF00FF background, no gradient, no water, no shadow, no mist or particles outside the silhouette; keep the vein glow inside the wing membranes.
Main view: full body side view facing right, wings spread in a gliding pose, large and centered.
Below it, smaller: top view in gliding pose, head close-up (eye, skin texture, barnacle growths, spiral patterns), and a wing membrane detail showing the glowing veins.
Even soft lighting from the upper left, clean edges, nothing cut off by the image border. No text labels.
```

## 도트화 목표 크기

| 대상 | 게임 도트 | 비고 |
| --- | --- | --- |
| 네이르 키 아트 | 480×270 (가로 확장 600) | 프롤로그 장면 도트판 |
| 네이르 스프라이트 | 48×72 전후 | 포즈 시트 기준, 8포즈 → 사이 프레임 보간·부위 리깅 |
| 라무르 키 아트 | 480×270 (가로 확장 600) | 첫 조우 장면 도트판 |
| 라무르 스프라이트 | 192×128 | 디자인 시트 측면도 기준, 날개·꼬리 부위 리깅 + 발광 마스크 |

## 3. 배경 있는 일러스트 v2 (2026-12-06, 기준 이미지 반영)

1·2절의 네이르 묘사는 v2로 대체한다. 모든 요청에 기준 이미지 `assets/raw/neir/neir_costume01_front_ref.png`와 팔레트 견본을 첨부한다.

### 공통 머리말 v2

```text
Use the attached character image as the exact reference for NEIR's design, outfit, colors and for the art style itself (painterly semi-realistic fantasy rendering, line quality, face, level of detail). Keep that style in every image.
World: an alien ocean planet with almost no land — endless calm sea, floating reefs and atolls, vast sky. Peaceful, ancient, slightly melancholic, never dark.
Environment colors: calm deep ocean teal, cyan, pearl white, subtle gold (match the attached palette swatch). The environment is calm and slightly desaturated; living creatures are more vivid. NEIR's warm cream coat should stand out clearly against the cool sea.
Light from the upper left, hue-shifted shading (warm highlights, cool shadows). Cyan glow is rare and meaningful, never decorative.
Original designs only. No mermaids, no elves, no water spirits, no sea gods, no dragons. No text, no logo, no watermark, no UI.
Wide landscape image, 3:2. Keep all key subjects inside the central horizontal band so it can be cropped to 16:9 and 20:9.
```

### NEIR 외형 문단 (기준 이미지 요약)

```text
NEIR: slender androgynous young adult, quiet observant expression. Silver-white wavy asymmetric hair with soft teal-tinted tips; translucent teal fin-like membranes instead of ears; teal eyes. Faint thin glowing line patterns on neck and wrists.
Outfit: a worn, weathered cream long coat with torn asymmetric hems and gold wave embroidery near the hem, a gold compass-like brooch on the chest; layered navy inner garments and loose navy trousers; brown leather belts, a crossbody leather satchel with rolled scrolls; strings of sea-glass beads and a scallop shell hanging at the waist; lace-up leather boots.
Rod (IRDEL): slender, pale ceramic-like segments joined by dark brass rings that interlock like key teeth, a small glowing cyan crystal at the tip.
```

### 3-1. 프롤로그 — 깨어남

```text
[공통 머리말 v2]
[NEIR 외형 문단]
Scene: dawn over a calm endless sea. On a small floating reef of wet dark stone, sea grass and pale coral, NEIR has just woken up and is sitting up, one hand on the stone, looking at a tiny ordinary fish in a shallow tide pool. The rod lies beside them. The line patterns on the neck glow very faintly as they look at the fish.
Soft pink-gold dawn light, mist on the water, distant floating atolls on the horizon, a few early seabird-like fish gliding low. Wide shot; NEIR small but clearly readable in the frame. Quiet, the first breath of a new beginning.
```

### 3-2. 메인 — 바다 끝의 낚시

```text
[공통 머리말 v2]
[NEIR 외형 문단]
Scene: golden late afternoon. NEIR stands at the edge of a floating reef platform, casting the rod toward a vast calm sea; the line arcs through the air and the cyan crystal tip leaves a faint trail of light. The coat and hair move in a gentle sea wind.
Below the clear water surface, faint shapes of small creatures gather near the reef. Far in the sky, hidden in soft clouds, the barely visible silhouette of a colossal gliding creature (only a hint, not the focus).
Leave the upper middle of the sky relatively empty and calm (space for a title logo). Warm sunlight on NEIR against the cool teal sea; reflections on the water; sense of scale and peace.
```

### 3-3. 라무르 첫 조우 (v2)

```text
[공통 머리말 v2]
[NEIR 외형 문단]
Scene: golden late afternoon over an endless calm sea. A colossal ancient gliding creature (LAMUR) skims low over the water, as large as an island, passing just above the tiny floating reef where NEIR stands looking up, rod in hand, hair and coat blown by the wind of its passing.
LAMUR: gentle whale-like head with small calm kind eyes; long body tapering into a ribbon-like tail; two pairs of huge translucent wing-fins blending manta ray and flying fish fins; back skin like weathered pearl-white and pale aqua porcelain with slate-blue shadows, ancient barnacle-like growths and faint spiral patterns; pale sky-blue underside; softly glowing cyan veins inside the translucent wing membranes.
Its wingtips skim the sea, leaving long trails of mist and a faint glowing current line on the water; small schools of fish ride the air current around it. Calm, ancient, friendly presence — not a monster, not a dragon. Strong scale contrast; LAMUR rendered in the same painterly style as NEIR but with realistic weight and anatomy.
```

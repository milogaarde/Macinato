# Assets

Every image and clip in `public/journey/` was generated with **Higgsfield** and
processed with `ffmpeg` into the exact dimensions the components expect.

This file is the record of how each asset was made, so any of them can be
regenerated or replaced without guesswork.

---

## The shared prompt suffix

Every prompt below ends with the same clause. It is what keeps eight separate
generations looking like one photographer shot them in one week:

> `cinematic, shot on 35mm film, natural directional light, muted warm colour grade, shallow depth of field, no text, no logos, no people looking at camera.`

**Model used:** `nano_banana_pro` at `resolution: 2k` for stills,
`kling3_0_turbo` at 5 s / 16:9 for motion (each seeded with its matching still
as `start_image`, which is why the video and its poster frame match).

---

## Target dimensions

| File                         | Ratio | Dimensions  | Format                     | Notes                                           |
| ---------------------------- | ----- | ----------- | -------------------------- | ----------------------------------------------- |
| `harvest/harvest.mp4`        | 16:9  | 1920 × 1080 | H.264, no audio, faststart | Autoplays muted, lazy-mounted                   |
| `harvest/harvest-poster.jpg` | 16:9  | 1920 × 1080 | JPEG q4                    | Poster + reduced-motion still                   |
| `transport/strip-01…04.jpg`  | 3:2   | 2400 × 1600 | JPEG q4                    | The horizontal strip, in travel order           |
| `cart/cart-0001…0090.jpg`    | 16:9  | 1600 × 900  | JPEG q9                    | The 90-frame scrub sequence — the cart orbiting |
| `cart/cart-poster.jpg`       | 16:9  | 1600 × 900  | JPEG q4                    | Reduced-motion still                            |
| `cart/cart.mp4`              | 16:9  | 1600 × 900  | H.264, no audio            | Source for the frames; kept for regeneration    |
| `cart/cart-event.jpg`        | 16:9  | 2400 × 1350 | JPEG q4                    | The cart in situ — image break on `/om-os`      |
| `harvest/harvest-960.mp4`    | 16:9  | 960 × 540   | H.264, no audio            | Phone encode, served below 768px                |
| `bags/bags.jpg`              | 16:9  | 2400 × 1350 | JPEG q3                    | The catalogue row                               |
| `bags/bag-single.png`        | 3:4   | 1200 × 1600 | PNG + alpha                | Isolated bag, bottom-aligned                    |

Total: **~7 MB**, of which the transparent cart turntable is ~3.1 MB — see
`components/apple/CartStage.tsx`.

> The four transport stills, the old 90-frame cart sequence and the isolated
> bag were removed in `9eaabf9` along with the components that used them. Their
> prompts are kept below, and the files are recoverable from `cc7ab74`.

---

## Prompts

### `harvest/harvest.mp4` — 16:9, ~5 s

Generated as a still first, then animated from that still.

**Still (`harvest-poster.jpg`):**

> Steep South American coffee plantation at sunrise, rows of glossy green coffee shrubs heavy with red ripe cherries, morning mist drifting through the valley below, a picker's weathered hands gently twisting cherries into a woven basket. `<shared suffix>`

**Motion (seeded with the still as `start_image`):**

> Slow cinematic push-in across a steep South American coffee plantation at sunrise. Morning mist drifts gently through the valley below, coffee leaves stir faintly in the breeze, weathered hands gently twist ripe red cherries from the branch into a woven basket. Very slow, steady, heavy camera movement. `<shared suffix>`

### `transport/strip-01.jpg` — 3:2

> Stacked plain jute coffee sacks in a dim warehouse, dust drifting in a shaft of light from a high window. The sacks are completely blank and unmarked — absolutely no lettering, no words, no country names, no stencils, no printing, no numbers of any kind on the burlap. `<shared suffix>`

> **Why the extra negative clause:** the first pass returned sacks stencilled
> `ORIGIN: ETHIOPIA`, which contradicts the Colombia/Brazil copy in
> `content/site.ts`. If you regenerate this frame, keep the clause.

### `transport/strip-02.jpg` — 3:2

> A weathered truck loaded with coffee sacks on a red-dirt mountain road, dense green valley falling away behind. `<shared suffix>`

### `transport/strip-03.jpg` — 3:2

> Coffee sacks on a pallet at a busy port at dusk, cranes silhouetted. `<shared suffix>`

### `transport/strip-04.jpg` — 3:2

> A container ship at sea in flat grey-blue light, long lens, horizon low. `<shared suffix>`

### `cart/cart-poster.jpg` and `cart/cart-0001…0090.jpg` — 16:9

The signature moment: a sleek steel cart that **rotates as you scroll**.

**Still (also the poster, and the first frame of the orbit):**

> Product photograph of a sleek modern mobile coffee cart. A rectangular cabinet with a mirror-polished stainless steel body and a clean white stone countertop, standing on four black industrial castor wheels. On top sits a low-profile chrome commercial espresso machine and a single tall chrome coffee grinder with a clear bean hopper. Across the front steel panel, the single word "MACINATO" is rendered in large raised brushed-metal capital letters, correctly spelled M-A-C-I-N-A-T-O, crisp and legible. Three-quarter view, studio seamless backdrop, soft warm key light from the upper left with a gentle falloff and a soft reflection pooling on the floor beneath the cart. Minimal, architectural, premium industrial design. `<shared suffix, with "no other text, no other logos, no people">`

> **On the wordmark:** spelling it out letter by letter (`M-A-C-I-N-A-T-O`) is
> what makes the model render it reliably. Check every frame of the orbit before
> shipping — a misspelt brand name on the hero asset is the worst possible bug.

**Motion (seeded with the still as `start_image`):**

> A sleek mirror-polished stainless steel mobile coffee cart on a studio backdrop rotates very slowly and smoothly on a turntable, like a product showcase. Reflections and highlights travel across the polished steel as it turns. The cart stays perfectly centred in frame the whole time. Camera locked off, completely static, only the cart rotating. Slow, steady, continuous rotation. `<shared suffix>`

The camera **must** be locked off and the cart **must** stay centred. The scrub
reads as an object turning under your control only if nothing else moves.

### `cart/cart-event.jpg` — 16:9

> The same sleek mobile coffee cart — mirror-polished stainless steel cabinet, white stone countertop, black castor wheels, chrome espresso machine and chrome grinder on top, the word "MACINATO" in raised brushed-metal capitals across the front panel — now photographed in situ at an elegant private event in a bright room with tall windows, guests softly blurred far in the background, warm daylight from the left. `<shared suffix>`

### `bags/bags.jpg` — 16:9

> Five sand-coloured kraft paper coffee bags with flat bottoms and folded tops, standing evenly spaced in a straight row, shot dead-on, soft directional light from the left, warm beige seamless background, near-monochrome, minimal product catalogue photography, subtle contact shadows. `<shared suffix>`

### `bags/bag-single.png` — transparent

Generated against a **saturated teal-green backdrop**, not the warm beige the
brief describes:

> A single sand-coloured kraft paper coffee bag with a flat bottom and folded top, standing upright, isolated dead-centre against a completely flat solid saturated deep teal-green studio backdrop, strong tonal separation between the pale bag and the dark backdrop, shot dead-on, soft directional light from the left, crisp clean edges around the entire bag silhouette, no other objects, no floor line, no cast shadow on the backdrop. `<shared suffix>`

> **Why teal:** the bag was first generated on the matching warm background the
> brief specifies. Neither Higgsfield's background remover nor a luma/RGB key
> could separate a beige bag from a beige backdrop — there is no edge to find.
> Generating against a complementary colour gives the matte something to key on.
> The teal never appears on the site; it is removed in the step below.

---

## Regenerating the derived files

`ffmpeg` is the only dependency. Run from the repo root.

**Transport stills → 2400 × 1600:**

```bash
ffmpeg -y -i src.png -vf "scale=2400:1600:flags=lanczos" -q:v 4 public/journey/transport/strip-01.jpg
```

**Bags row → 2400 × 1350** (the 2752 × 1536 source is 1.79:1, so trim width to hit 16:9):

```bash
ffmpeg -y -i src.png -vf "crop=2730:1536,scale=2400:1350:flags=lanczos" -q:v 3 public/journey/bags/bags.jpg
```

**Harvest clip → 1920 × 1080, silent, faststart:**

```bash
ffmpeg -y -i src.mp4 -an -vf "crop=ih*16/9:ih,scale=1920:1080:flags=lanczos" -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 23 -preset slow -movflags +faststart public/journey/harvest/harvest.mp4
```

**Cart clip → 90 frames.** The source is 5.04 s, so the frame rate is
`90 / 5.04 ≈ 17.86` to land on exactly 90 evenly-spaced frames:

```bash
ffmpeg -y -i public/journey/cart/cart.mp4 -vf "fps=90/5.04" -frames:v 90 -q:v 9 public/journey/cart/cart-%04d.jpg
```

**Phone encode of the harvest clip** (served below 768px — 339 kB instead of
2.1 MB):

```bash
ffmpeg -y -i public/journey/harvest/harvest.mp4 -an -vf "scale=960:540:flags=lanczos" -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 30 -preset slow -movflags +faststart public/journey/harvest/harvest-960.mp4
```

If you supply a clip of a different length, change the denominator to its
duration in seconds. The component reads `FRAME_COUNT = 90` — if you ship a
different count, update that constant too.

**Isolating the bag** (chroma key in UV space, so the backdrop's brightness
gradient does not matter):

```bash
ffmpeg -y -i teal.png -vf "chromakey=color=0x0b4c44:similarity=0.09:blend=0.03,format=rgba" keyed.png
ffmpeg -y -i keyed.png -vf "crop=818:1495:510:596,scale=w=1200:h=1600:force_original_aspect_ratio=decrease:flags=lanczos,pad=1200:1600:(ow-iw)/2:oh-ih:color=0x00000000" -pix_fmt rgba public/journey/bags/bag-single.png
```

`similarity` is the number that matters. Below ~0.06 the dark corners of the
backdrop survive; above ~0.12 it starts eating the bag, which is a warm
low-saturation subject and closer to the key colour than it looks. Verify by
compositing over magenta before committing:

```bash
ffmpeg -y -f lavfi -i "color=magenta:size=1200x1600" -i public/journey/bags/bag-single.png -filter_complex "[0][1]overlay" -frames:v 1 check.jpg
```

The bag must be padded to the **bottom** of the 1200 × 1600 canvas
(`pad=…:oh-ih:…`), because `<Bags />` anchors it with `object-bottom` and grows
the contact shadow from that edge.

---

## After swapping any asset

Regenerate the blur placeholders — they are baked from the real files:

```bash
./scripts/gen-blur.sh
```

This rewrites `lib/blur.ts`. Do not edit that file by hand.

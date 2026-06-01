# Photo Upload Guide

Drop photos into the correct folder below, then update src/data/assets.ts with the filename.

---

## Folder Map

### public/images/hero/
**File:** hero-background.jpg
**Key in assets.ts:** heroBackground
**Dimensions:** 1920 x 1080px (16:9)
**Notes:** Full-screen cinematic wedding moment. Dark tones work best.

---

### public/images/problem/
**File:** problem-before.jpg
**Key in assets.ts:** problemBeforeImage
**Dimensions:** 1400 x 875px (16:10)
**Notes:** Screenshot of a generic/outdated wedding studio website.

**File:** problem-after.jpg
**Key in assets.ts:** problemAfterImage
**Dimensions:** 1400 x 875px (16:10)
**Notes:** Screenshot of a premium, redesigned studio website.

---

### public/images/shift-gallery/
**Files:** shift-1.jpg, shift-2.jpg, shift-3.jpg, shift-4.jpg
**Keys in assets.ts:** shiftImageOne, shiftImageTwo, shiftImageThree, shiftImageFour
**Dimensions:** 800 x 1000px (4:5 portrait)
**Notes:** Cinematic editorial wedding moments. These scroll horizontally.

---

### public/images/amara-case-study/
**File:** amara-before.jpg
**Key in assets.ts:** amaraBeforeImage
**Dimensions:** 1400 x 875px (16:10)
**Notes:** Screenshot of Amara's old website. MUST match amara-after.jpg dimensions exactly.

**File:** amara-after.jpg
**Key in assets.ts:** amaraAfterImage
**Dimensions:** 1400 x 875px (16:10)
**Notes:** Screenshot of Amara's new website. MUST match amara-before.jpg dimensions exactly.

**File:** amara-desktop.jpg
**Key in assets.ts:** amaraDesktopImage
**Dimensions:** 1400 x 875px (16:10)
**Notes:** Full desktop view of the Amara website. Used in the browser mockup frame.

**File:** amara-mobile.jpg
**Key in assets.ts:** amaraMobileImage
**Dimensions:** 400 x 711px (9:16 portrait)
**Notes:** Mobile screenshot of the Amara site. Used in the phone mockup overlay.

---

### public/images/founder/
**File:** founder.jpg
**Key in assets.ts:** founderImage
**Dimensions:** 800 x 1000px (4:5 portrait)
**Notes:** Founder portrait or documentary-style studio image. Editorial feel.

---

### public/images/final-cta/
**File:** final-cta.jpg
**Key in assets.ts:** finalCtaBackground
**Dimensions:** 1920 x 1080px (16:9)
**Notes:** Cinematic emotional wedding moment for the closing section background.

---

## How to swap an image

1. Drop the file into the correct folder above
2. Open: src/data/assets.ts
3. Update the matching key with the path

Example:
```
heroBackground: "/images/hero/hero-background.jpg",
amaraDesktopImage: "/images/amara-case-study/amara-desktop.jpg",
```

4. Save the file — the page reloads automatically at localhost:3847

---

## File format tips
- Use JPG at 80-85% quality for photos (keeps size small without visible blur)
- Use PNG only if the image has transparency
- The amara-before and amara-after images MUST be identical dimensions for the slider to work
- Filenames should be lowercase with hyphens, no spaces

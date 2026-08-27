# Image Generation Prompts

All artwork currently shipped in this project is **original, hand-authored SVG**
(`frontend/src/assets/art/HomeHeroArt.tsx` and `PageArt.tsx`) — not scraped or
AI-generated. If you'd like to later replace any of these with commissioned
photography or AI-generated raster imagery, use the prompts below — each is
written to match the scene already implemented in SVG, so the swap is
drop-in (same composition, same palette).

Shared style direction for every prompt: "premium editorial illustration,
warm coconut-green and backwater-teal and muted-gold palette, soft natural
light, no neon, no glow, no glassmorphism, calm and organic, modern Kerala
social-impact platform — not a tourism poster."

1. **Home hero** — "Kerala backwaters at dusk, coconut palms silhouetted
   against a teal-to-gold sky, a traditional houseboat gliding on calm
   water, warm reflected light."
2. **Requests page** — "A calm Kerala village lane at golden hour, simple
   sloped-roof houses, a single coconut palm, quiet and welcoming, no
   people's faces visible."
3. **Volunteer page** — "Young volunteers in muted earth-tone clothing
   helping in a Kerala neighbourhood, warm cream background, illustrative
   not photographic, focus on hands and gesture rather than faces."
4. **Community page** — "A Kerala community gathering at dusk lit by
   traditional lanterns, deep green and gold tones, festive but restrained."
5. **Map page** — "Stylised topographic map atmosphere of a Kerala coastal
   district, soft teal contour lines on cream, a few marked location pins."
6. **Profile page** — "Subtle repeating palm-leaf line-art pattern, very low
   opacity, cream background, botanical and calm."
7. **Admin login/dashboard** — "Premium dark illustration of the Kerala
   backwaters at night, deep green-black gradient, a soft moon, a few
   scattered stars, restrained houseboat silhouette in the distance."
8. **Empty states** — "Minimal single-line illustration of a coconut/leaf
   motif, muted teal on cream, small and unobtrusive."
9. **Error/404 page** — "Artistic impression of a Kerala monsoon downpour
   over backwaters, teal-green gradient, gentle rain streaks, moody but not
   distressing."
10. **Authentication pages** — "Backwater and coconut-palm silhouette against
    a deep green gradient, a soft gold moon, calm and minimal, leaves room
    for a form panel beside it."

If regenerating with an AI image tool, request **1200×500** (wide hero
formats) or **800×900** (tall auth format) at minimum, export as WebP, and
add descriptive (not decorative) alt text only where the image conveys
information beyond decoration — purely decorative hero art should use
`alt=""` or `role="img"` with a short descriptive label, as already done in
the SVG components.

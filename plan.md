# HER FREQUENCY — Build Plan

> A Living Tribute to Women in Music | Women's History Month 2026
> Built on the Audius Women's History Month Playlist
> Theme: "Leading the Change: Women Shaping a Sustainable Future"

---

## API Data Available

**Playlist endpoint:** `https://api.audius.co/v1/playlists/dp2Vo4m`

| Data Point | Available | Source |
|------------|-----------|--------|
| Track title, genre, mood, duration | Yes | API |
| Track artwork (150/480/1000px) | Yes | API |
| Track stream URL | Yes | `/tracks/:id/stream` |
| Track play count, favorites, reposts | Yes | API |
| Artist name, bio, profile picture | Yes | API (nested in track) |
| Artist follower count, verified status | Yes | API |
| Artist socials (IG, Twitter, TikTok) | Yes | API |
| Playlist description, artwork, stats | Yes | API |
| Women's History Month facts/quotes | No | Hardcoded |

**21 tracks** across genres: Electronic, House, Pop, Hyperpop, R&B/Soul, Tech House
**Moods:** Excited, Cool, Upbeat, Yearning, Energizing, Defiant, Fiery, Tender, Empowering, Romantic
**Notable artists:** mija (114K plays), LIZA (49K plays), J. Worra (61K plays), VÉRITÉ (23K plays), Caly Bevier (21K plays)

---

## Design System

### Color Palette (from existing template)
- **Primary background:** `#0a0a0a` (deep black)
- **Primary text:** `#f5f5f5` (off-white)
- **Accent:** `#D94CB8` (pink — perfect for women's celebration)
- **Secondary text:** `#999` (muted)
- **Serif italic accent:** Playfair Display (existing)
- **Sans-serif:** Manrope (existing)

### Additional accents for this project
- **Gold:** `#D4A574` — warmth, royalty, achievement
- **Soft lavender:** `#B8A9D4` — gentleness, creativity
- Keep pink as dominant accent — it's already empowering and on-brand

### Motion & Interaction (preserved from template)
- GSAP + ScrollTrigger for scroll-driven animations
- Lenis for smooth scrolling
- Parallax hero
- Magnetic button effects
- Scroll-triggered text reveals
- Marquee ticker

---

## Section-by-Section Breakdown

### 1. LOADER
**What:** Branded loading screen
**Content:**
- "HER FREQUENCY" text fades in
- Loading bar animates across (reuse existing loader pattern)
- Subtitle: "Celebrating Women in Music"
- On complete: slides up to reveal hero

**Technical:** Reuse existing GSAP loader timeline, update text/branding.

---

### 2. NAVIGATION
**What:** Fixed top nav, adapts color on dark/light sections
**Content:**
- Logo: "HER FREQUENCY." (left)
- Links: Home / The Movement / Artists / Listen / About (center or hidden in menu)
- "Listen on Audius" CTA button (right)
- Full-screen menu overlay (reuse existing pattern)

**Technical:** Reuse existing nav with dark detection, magnetic menu button, menu overlay.

---

### 3. HERO
**What:** Full-viewport cinematic intro
**Content:**
- Large typography:
  - Line 1: "Leading"
  - Line 2: "The Change" (serif-italic)
  - Line 3: "Through Sound"
- Background: Playlist artwork (1000x1000 from API) with parallax, darkened overlay
- Playlist stats badge: "21 Artists · 344K+ Plays · Powered by Audius"
- Scroll indicator: "Scroll to listen" with animated line
- Subtle audio waveform CSS animation behind the text

**Data source:** Playlist artwork, total_play_count, track count from API.
**Technical:** Reuse hero section pattern. GSAP staggered text reveal. Parallax on background image.

---

### 4. MARQUEE
**What:** Infinite scrolling genre/mood ticker
**Content:**
- Pull all unique genres AND moods from the playlist tracks dynamically
- Format: "Electronic · Empowering · House · Defiant · Pop · Fiery · R&B/Soul · Tender · Hyperpop · Energizing"
- Reverses direction on scroll (existing behavior)

**Data source:** `track.genre` and `track.mood` from API, deduplicated.
**Technical:** Reuse existing marquee. Populate from API data instead of hardcoded genres.

---

### 5. THE MOVEMENT — Why This Matters
**What:** Scroll-reveal editorial section explaining WHY this project exists
**Content:**
- Section label: "The Movement"
- Big headline: "Women are *reshaping* the future of music" (serif-italic on "reshaping")
- Paragraph 1: The 2026 Women's History Month theme — "Leading the Change: Women Shaping a Sustainable Future"
- Paragraph 2: The state of women in music (hardcoded stats):
  - "Women make up only 13.4% of songwriters on popular songs"
  - "Only 2.8% of producers across popular music are women"
  - "Female artists receive 30% less streaming revenue on average"
- Paragraph 3: What this playlist represents — amplifying women's voices through decentralized music
- Image: Playlist artwork displayed in the reveal-image-wrapper pattern

**Data source:** Playlist description from API + hardcoded stats.
**Technical:** Reuse about section layout. Scroll-triggered text reveals. Image parallax.

---

### 6. THE ARTISTS — Spotlight Section
**What:** Horizontal-scroll artist cards celebrating each woman
**Content per card:**
- Artist profile picture (480x480 from API)
- Artist name
- Verified badge (if verified)
- Bio snippet (first ~100 chars)
- Follower count
- Genre tags from their tracks on this playlist
- "Listen" button that scrolls to the player and queues their track

**Layout:** Horizontal scroll container (reuse work/projects section pattern)
**Deduplication:** Unique artists only (some appear multiple times in playlist)
**Animation:** Cards reveal on scroll with stagger (existing project-card animation)

**Data source:** `track.user` from API — name, bio, profile_picture, follower_count, is_verified.
**Technical:** Reuse horizontal-wrapper pattern. New ArtistCard component.

---

### 7. THE PLAYLIST — Interactive Audio Player
**What:** The core experience. Full custom audio player section.
**Layout:**
- Left side: Large artwork of currently playing track (changes per track)
- Right side: Scrollable track list
- Bottom: Fixed player bar (appears once a track is played)

**Track list item:**
- Track number
- Track artwork (small, 150x150)
- Title
- Artist name
- Duration (formatted mm:ss)
- Genre pill badge
- Mood indicator (color-coded dot or pill)
- Play/pause button
- Hover: highlight and show play state

**Player bar (fixed bottom):**
- Track artwork (small)
- Track title + artist
- Play/pause button
- Progress bar (seekable)
- Current time / total duration
- Volume control
- Next/Previous track buttons

**Stream URL:** `https://api.audius.co/v1/tracks/{id}/stream`

**Data source:** All track data from API.
**Technical:** Custom AudioPlayer component. HTML5 `<audio>` element. React state for currentTrack, isPlaying, progress, volume. Auto-advance to next track on end.

---

### 8. HER IMPACT — Quotes & Values
**What:** Powerful quotes from legendary women, tying back to the theme
**Content (hardcoded):**
- "Music is the great uniter. An incredible force." — Beyoncé
- "I'm not bossy, I'm the boss." — Beyoncé (or similar empowering quotes)
- "Where words fail, music speaks." — Missy Elliott
- "I just want women to always feel in control." — Nicki Minaj
- "The most courageous act is to think for yourself. Aloud." — Coco Chanel

**Layout:** Reuse testimonials card grid pattern
**Animation:** Scroll-triggered reveal with large quote marks

**Technical:** Reuse testimonials section. Hardcoded quotes array.

---

### 9. GALLERY — Track Artwork Exhibition
**What:** Horizontal scrolling gallery of all track artwork
**Content:**
- Each track's artwork (480x480) displayed as gallery items
- Track title overlay on hover
- Click opens that track in the player

**Layout:** Reuse existing gallery-scroll-container pattern with left/right nav buttons
**Animation:** Horizontal reveal with stagger (existing gallery animation)

**Data source:** `track.artwork['480x480']` from API.
**Technical:** Reuse gallery section. Map track artwork instead of gallery images.

---

### 10. FOOTER
**What:** Closing CTA + links
**Content:**
- CTA: "Listen on *Audius*" (serif-italic)
- Link to full playlist on Audius: `https://audius.co/Audius/playlist/womens-history-month`
- "Powered by Audius" with Audius logo
- "Women's History Month 2026"
- Social links: Audius Discord, Audius Twitter
- Credit: "Built by [your name]"

**Animation:** Footer reveal (existing pattern)
**Technical:** Reuse footer layout, update content.

---

## Codebase Restructure Plan

### Current structure (single-file everything):
```
src/
├── App.jsx          (948 lines — everything)
├── main.jsx
├── index.css
└── data/*.json
```

### New structure (modular components):
```
src/
├── main.jsx                    # Entry point
├── App.jsx                     # Main layout, GSAP init, Lenis, route
├── index.css                   # Global styles (keep, extend)
│
├── lib/
│   └── audius.js               # Audius API client (fetch wrapper, data mappers)
│
├── hooks/
│   └── useAudioPlayer.js       # Audio player state (currentTrack, play/pause, seek, volume, queue)
│
├── components/
│   ├── Loader.jsx              # Loading screen
│   ├── Nav.jsx                 # Navigation + menu overlay
│   ├── Hero.jsx                # Hero section
│   ├── Marquee.jsx             # Genre/mood ticker
│   ├── Movement.jsx            # "The Movement" editorial section
│   ├── ArtistSpotlight.jsx     # Horizontal artist cards
│   ├── PlaylistPlayer.jsx      # Track list + large artwork display
│   ├── AudioPlayerBar.jsx      # Fixed bottom player bar
│   ├── HerImpact.jsx           # Quotes section
│   ├── ArtworkGallery.jsx      # Track artwork gallery
│   └── Footer.jsx              # Footer
│
└── data/
    └── quotes.json             # Hardcoded women's quotes for HerImpact section
```

### Why restructure:
1. **Maintainability:** 948 lines in one file is already heavy; adding Audius integration, audio player state, and 8+ sections will make it unmanageable
2. **Separation of concerns:** API logic in `lib/`, player state in `hooks/`, UI in `components/`
3. **Reusability:** AudioPlayerBar can be independent of the playlist section
4. **Parallel development:** Each section is its own component

### What we keep from the template:
- All GSAP animation patterns (loader, scroll triggers, parallax, marquee, magnetic buttons)
- Lenis smooth scrolling setup
- CSS variables and styling approach
- The overall layout rhythm and section structure
- The serif-italic accent typography pattern
- The nav dark detection system

### What we change:
- Strip DJ-specific content (services, booking form, SoundCloud embeds, YouTube embeds)
- Replace data sources: JSON files → Audius API
- Add audio player infrastructure
- Update all copy/branding to "HER FREQUENCY"
- Add new sections (Movement, Artist Spotlight, Playlist Player)

---

## Build Order

| Phase | Task | Estimated Effort |
|-------|------|-----------------|
| 1 | Restructure: Create component files, split App.jsx | Medium |
| 2 | Audius API: Build `lib/audius.js`, test data fetching | Small |
| 3 | Loader + Nav + Hero: Rebrand, connect playlist data | Medium |
| 4 | Marquee: Dynamic genres/moods from API | Small |
| 5 | The Movement: Editorial section with stats | Small |
| 6 | Artist Spotlight: Artist cards from API data | Medium |
| 7 | Playlist Player: Track list UI + large artwork | Large |
| 8 | Audio Player: `useAudioPlayer` hook + AudioPlayerBar | Large |
| 9 | Her Impact: Quotes section | Small |
| 10 | Artwork Gallery: Track artwork grid | Small |
| 11 | Footer: Update branding, Audius links | Small |
| 12 | Polish: Animations, responsive, loading states | Medium |
| 13 | Deploy to Vercel | Small |

---

## Deployment

- **Platform:** Vercel
- **Build command:** `npm run build` (Vite)
- **Output directory:** `dist`
- **Environment:** No env vars needed (Audius API is public, no key required)

---

## Notes

- The Audius API is public and doesn't require an API key for basic access
- Stream URLs work directly: `https://api.audius.co/v1/tracks/{id}/stream`
- Some tracks are duplicated in the playlist (Reikko "gone", ZINGARA "Gucci Gucci") — we'll deduplicate
- Track artwork and artist profile pics have multiple size variants (150, 480, 1000)
- All data flows from a single API call to the playlist endpoint — no need for multiple requests initially

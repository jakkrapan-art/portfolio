# Farm world redesign plan

**Goal:** replace the UI with the design in `../specs/2026-12-31-farm-world-redesign-design.md`.
**Architecture:** `Home` composes `Hero`, `WorkExperience`, `ProjectShowcase`, `Contact`. YAML files stay the content source; `ProjectShowcase` owns which project is playing.

- [x] **Assets:** `public/games/defeed` (no service worker, not git-ignored), `src/images/me-profile.webp`, covers in `public/project-thumbnails`.
- [x] **`src/utils/date.ts`:** `formatDate(iso)`, `formatDuration(startIso, end?: Date)`; calendar based, UTC.
- [x] **`ProjectRow({project, playing, onPlay, onClose})`:** no iframe until played; screenshots swap the main picture; download projects render a link.
- [x] **`ProjectShowcase`:** loads `project-detail.yaml`; one game at a time; readable message if loading fails.
- [x] **Hero, WorkExperience, Contact, styles.**
- [x] **Verify:** tests, production build served under `/portfolio`, desktop and phone, both games start.

**Review focus:** content file fails to load; starting a second game stops the first; project without screenshots; duration just before an anniversary; no full-screen support (iPhone).

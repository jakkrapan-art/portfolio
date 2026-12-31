# Farm world redesign

**Why:** help recruiters and studios see who Jakkrapan is and try the games quickly.

**Approaches shown as mockups:** A Farm world (picked: most personal, everything readable by scrolling), B Game library (one project visible at a time), C Clean studio (more formal, less like a game developer).

## Design
- One page: hero (photo, name, role, experience, resume), work experience, projects, contact.
- Same personal details and contacts as before; only small English mistakes are fixed.
- Projects are rows showing cover, screenshots, description and responsibilities without opening anything.
- Defeed: self-hosted web build. One Min Farmer: itch.io's official embed (direct game links are blocked by itch.io). Dungeon Escapist: YouTube video. Village Defender: Windows download.
- Games load only after a click, one at a time, and use the full row width. Full screen, new tab and close controls.
- Pixel-style headings (Pixelify Sans), readable body font (Figtree), both self-hosted.
- Must work at 375px wide, by keyboard, and with reduced motion.

**Constraints:** keep Create React App, YAML content files, relative asset paths (served from `/portfolio`), analytics and the deploy workflow.
**Non-goals:** new projects, a Village Defender web export, a new resume.

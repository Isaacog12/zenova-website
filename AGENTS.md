# Zenova website — agent guidance

Before changing the website UI, read the installed project skills in `.agents/skills/`.

## Design direction
- Treat Zenova as a premium laptop operating-system product, not a generic SaaS landing page.
- Use Apple's product-page discipline: confident typography, generous spacing, clear hierarchy, precise details, and purposeful motion.
- Keep the visual identity dark, restrained, and atmospheric. Use the existing Zenova violet/cyan identity as an accent, not as decoration everywhere.
- Build responsive layouts mobile-first. Check narrow screens, long text, keyboard navigation, focus visibility, and reduced-motion preferences.
- Motion must explain, orient, or provide feedback. Avoid perpetual decorative motion, scroll-jank, and transitions on layout properties.
- Prefer native HTML/CSS/JS. This repository is intentionally a lightweight static site; do not introduce a framework or dependency without a clear need.

## Product truth
- Zenova is an experimental Linux-based OS in active development.
- Distinguish current verified functionality from planned capabilities. Do not imply that Windows/Android app compatibility, stable releases, broad hardware support, or a complete app ecosystem already exists.
- Point users to the OS repository and its release notes for current build status.

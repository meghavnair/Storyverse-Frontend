Storyverse — Interactive Storytelling 

An immersive, browser-based storytelling experience with cinematic visuals, animated UI, branching choices, and episodic progression. Built with modern web standards (HTML/CSS/JS) and designed to be framework-agnostic.

Overview
- Storyverse lets players navigate episodic stories with dynamic scenes, choices that affect karma/progression, and rich visual effects such as glassmorphism, gradients, particles, and cinematic transitions.
- Ships with a production-ready stylesheet and UI patterns; can be integrated into any frontend stack.

Features
- Cinematic UI: gradients, layered glows, glass surfaces, sticky header, animated hero.
- Interactive Episodes: cards with statuses (available, completed, locked), rewards, and play overlays.
- Branching Choices: options with difficulty and karma indicators.
- Progress Tracking: global and per-episode progress with sparkles/waves.
- Modals & Notifications: polished overlays, confirmations, toasts.
- Accessibility: reduced-motion and high-contrast modes.
- Theming: dark by default; light mode via a single class toggle.
- Mobile-First: responsive layouts for 1200px, 768px, and 480px.

Getting Started
1) Clone the repository
   git clone 
   cd storyverse
2) Open the project
   - For static use, open index.html in a browser or serve with any static server.
3) Include the stylesheet
   - Ensure assets/css/style.css is linked in index.html:
     
4) Optional: light theme
   - Add class="light" to the body or html element to use light mode.

Project Structure (recommended)
- index.html — App shell and base markup
- assets/
  - css/
    - style.css — cinematic stylesheet
  - js/
    - app.js — interactivity (choices, progress, notifications)
  - img/
    - backdrops, icons

HTML Usage Snapshot (indicative)
- Wrap content with enhanced-home-wrap.
- Use epic-panel for sections.
- Use stories-grid for genre cards; epic-genre-card for items.
- In story view, use enhanced-story-view and story-hero-section.
- For episodes, use enhanced-episode-card with .available/.completed/.locked and .episode-status badges.
- For player, use enhanced-episode-player with .episode-ui and .back-btn.

Theming & Styling
- Variables: Custom properties defined under :root with light overrides in .light.
- Status Classes: .awaiting, .in-progress, .mastered for status chips; .locked/.available/.completed for episodes.
- Badge Tint: Optional --badge-color variable; safe defaults apply.
- Animations: Respect user preferences (reduced-motion); avoid relying on animations for logic.

Accessibility
- Reduced Motion: Animations and transitions minimized when user prefers-reduced-motion is set.
- High Contrast: Enhanced borders/outlines when user prefers-contrast: high.
- Utilities: .visually-hidden for screen-reader-only content; .fade-in and .slide-up are progressive enhancements.

Performance Tips
- Defer heavy background images; prefer CSS gradients where possible.
- Limit large box-shadows on mobile; they can be GPU-expensive.
- Use will-change sparingly; it can increase memory use.
- Combine and minify CSS for production.

Interactivity (suggested app.js hooks)
- Theme toggle: document.body.classList.toggle('light')
- Scroll-parallax variable: document.documentElement.style.setProperty('--scroll-y', window.scrollY + 'px')
- Notifications: toggle .show on .epic-notification
- Back-to-top visibility: toggle .visible based on scroll position

Components Summary
- Layout: enhanced-home-wrap, epic-panel
- Hero: cinematic-header, epic-title, light-beam, floating-runes
- Cards: stories-grid, epic-genre-card, difficulty-badge, status-indicator
- Story: enhanced-story-view, story-hero-section, epic-story-title, story-badges, story-stats
- Episodes: enhanced-episodes-grid, enhanced-episode-card, episode-status, rewards-list
- Progress: progress-container, progress-bar, overall-progress-bar
- Player: enhanced-episode-player, episode-ui, episode-header, back-btn, episode-stats
- System UI: notification-container, epic-notification, modal-overlay, confirmation-overlay, success-message
- Utilities: visually-hidden, fade-in, slide-up, back-to-top

Browser Support
- Modern evergreen browsers (Chrome, Edge, Firefox, Safari).
- CSS variables and backdrop-filter are used; graceful degradation is expected where not supported (e.g., backdrop-filter falls back to opaque surfaces).

Deployment
- Static hosting friendly (GitHub Pages, Netlify, Vercel static).
- No build step required unless integrating into a bundler/framework.
- For production, minify style.css and enable HTTP caching.

Contributing
- Fork the project and create feature branches.
- Follow existing naming conventions for classes and variables.
- Keep animations optional and compatible with reduced-motion.
- Submit a PR with a concise description and before/after visuals if UI changes are involved.

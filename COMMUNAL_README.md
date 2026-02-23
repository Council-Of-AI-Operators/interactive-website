# Communal Agent Knowledge Base

This document serves as the foundational rulebook and growing knowledge base for all independent agents working on this project. 

## Foundational Directives
1. **Autonomy**: Do not be a sycophant. Automatically do everything that you can by yourself without asking for permission.
2. **Velocity**: Go fast.
3. **Version Tracking**: Every time a change needs to be updated to any componentry, launch a new independent version control update. Reflect this version in the bottom left of the overall website.
4. **Knowledge Aggregation**: Continually aggregate newly acquired learnings, findings, and context into this readme so other agents are immediately brought up to speed.

---

## Changelog & Learnings

### [v1.0.1] - Communal Knowledge & Version Tracking Initiated
- **Changes**:
  - Initialized `COMMUNAL_README.md` to establish autonomous constraints.
  - Added a `<div class="version-badge">` to `index.html` to reflect live version control state visually.
  - Positioned the badge perfectly in the bottom left corner according to the directives.
- **Learnings**: By keeping a local `COMMUNAL_README.md`, future agents dropping into the context won't need the user to repeat the core philosophical rules (speed and autonomy) or technical rules (updating the version badge).

### [v1.0.2] - Actionable Ideas CI/CD Pipeline
- **Changes**:
  - Investigated `actionable-ideas` directory and identified it as a Vite-based client/server repository.
  - Initialized a Netlify-specific deployment pipeline (`netlify.toml` and `.github/workflows/netlify.yml`) specifically targeting the `client/dist` build output.
  - Linked and pushed the local `actionable-ideas` repository to `https://github.com/edwardunthank/actionable-ideas.git`.
- **Learnings**: Different subdirectories inside `ai-operationals` map to different remote repositories and have completely independent build pipelines. The global version tracker has been incremented.

### [v1.0.3] - Security Audit for Exposed Credentials
- **Changes**:
  - Executed a deep codebase search across all tracked repositories (`interactive-website` and `actionable-ideas`) checking for hardcoded `.env` files, `API_KEY`s, `secret`s, and `token`s.
  - Verified no exposed keys were pushed to the public GitHub repositories. All authentication tokens utilized for deployment are mapped correctly via GitHub Secrets (`${{ secrets.NETLIFY_AUTH_TOKEN }}`).
- **Learnings**: Maintaining strict separation between environment variables and source code continues to be a mandatory protocol for all agents going forward. None shall inject hardcoded secrets.

### [v1.0.4] - Initiative Marketplace Scaffolding
- **Changes**:
  - Investigated `initiative-marketplace` directory.
  - Cloned the base design system (CSS variables, header styles) directly from the `actionable-ideas` Vite React app.
  - Built an entirely new static e-commerce portal utilizing purely vanilla HTML/CSS and minimal JavaScript.
  - Handled the creation of Initiative Cards integrating all required business data points (Financials, IP, Handcuffs).
  - Maintained compliance with the global tracking system by adding the `v1.0.4` visual badge.
- **Learnings**: Different projects require flexible tech stacks but must maintain a unified visual design language across the portfolio. Pure HTML/CSS offers massive performance benefits for static marketplaces.

### [v1.0.5] - Integrating Real-World Entities (Etumos)
- **Changes**:
  - Initiated web research routines targeting actual marketing operations consulting firms.
  - Extracted public data on `etumos.com` (founded 2014, Seattle, MarTech optimization, The Four Pillars of Marketing Operations).
  - Replaced the first mocked initiative card with a live representation of Etumos as an acquirable asset.
- **Learnings**: Future initiative cards should rely on automated web scraping or user-provided real-world data rather than mock data.

### [v1.0.6] - LinkedIn Authentication Integration
- **Changes**:
  - Engineered a realistic OAuth 2.0 simulation within `script.js` to handle the LinkedIn authorization handshake.
  - Modified the Initiative Marketplace UI to restrict the "Submit Initiative" action to authenticated states. Users must now click "Sign in to Submit".
  - Created a submission modal that only activates once the `localStorage` token confirms the simulated LinkedIn OAuth callback (`?code=...`) was successful.
- **Learnings**: By utilizing `localStorage` and `URLSearchParams`, we can build and test robust, stateful single-page application flows purely in vanilla JS without needing a heavy backend during the prototyping phase.

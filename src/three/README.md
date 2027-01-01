# The Current — 3D layer

A persistent React Three Fiber canvas sits behind the semantic portfolio. It is decorative: navigation, text, project content, and essential interactions remain in the DOM.

## Scene structure
- One continuous champagne ribbon links five sculptural installations: Source, Mind, Toolkit, Work, and Destination.
- The camera journey follows the portfolio's five active navigation stages (Intro, About, Capabilities, Work, Connect), rather than assuming that the page sections have equal scroll heights.
- Each chapter form subtly scales into focus as the camera approaches it.
- The palette uses obsidian, burgundy, champagne, and restrained metallic highlights.

## Resilience and motion
- The canvas is pointer-transparent and marked as decorative for assistive technology.
- The scene respects `prefers-reduced-motion`; ambient rotation stops when reduced motion is requested.
- Animation pauses while the document is hidden.
- A React error boundary removes a failed 3D layer without removing the semantic portfolio underneath.
- The existing HTML/CSS portfolio remains the content and interaction fallback.
- Desktop/mobile camera framing responds to the viewport breakpoint; render density is capped.

## Verification status
- GitHub Actions `npm install` and `npm run build` passed for the latest implementation commit.
- Browser-based desktop/mobile visual QA, WebGL failure testing, and real-device performance measurements remain outstanding.
- Do not treat the 3D layer as deployment-ready until those checks are complete.

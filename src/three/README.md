# The Current — 3D layer

A persistent React Three Fiber canvas sits behind the semantic portfolio. It is decorative: navigation, text, project content, and essential interactions remain in the DOM.

## Scene structure
- One continuous champagne ribbon links five sculptural installations: Source, Mind, Toolkit, Work, and Destination.
- Native document scroll progress drives bounded camera travel through the installation sequence.
- Each chapter form subtly scales into focus as the camera approaches it.
- The palette uses obsidian, burgundy, champagne, and restrained metallic highlights.

## Resilience and motion
- The canvas is pointer-transparent and marked as decorative for assistive technology.
- The scene respects `prefers-reduced-motion`; ambient rotation stops when reduced motion is requested.
- Animation pauses while the document is hidden.
- A React error boundary removes a failed 3D layer without removing the semantic portfolio underneath.
- The existing HTML/CSS portfolio remains the content and interaction fallback.

## Verification still required
The GitHub Actions production build is being run for this branch. Device-level visual QA, WebGL failure testing, and performance measurements on representative desktop and mobile hardware remain outstanding. The 3D layer should not be treated as deployment-ready until those checks are complete.

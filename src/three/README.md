# The Current — 3D journey

The React Three Fiber environment is a continuous spatial journey, not a looping decorative animation behind five unrelated page states.

## Camera and scroll model
- Native document scroll progress (0–1) continuously drives camera travel along a Catmull–Rom route.
- Scrolling down advances through the environment; scrolling up reverses the same route.
- The camera eases toward the current scroll position and looks ahead along the route, avoiding discrete five-stage camera jumps.
- Navigation remains ordinary semantic HTML. Its existing scroll-to-section behaviour naturally moves the camera because camera progress is derived from document scroll.
- A single spatial route passes the Source, Mind, Toolkit, Work, and Destination installations.

## Visual direction
- Obsidian, burgundy, and restrained champagne accents.
- Smaller chapter forms and a fine current line; the environment must remain subordinate to portfolio content.
- Canvas is pointer-transparent and marked decorative; HTML remains readable and interactive.

## Work chapter interaction
- The six existing project choices map to six spatial markers in the Work installation.
- Selecting a project updates the corresponding marker's emphasis, adds a restrained champagne focus ring and core to that marker, and gently shifts the camera's look target toward it while the Work chapter is in focus.
- The six marker positions follow the same index order as the semantic project selector in `App.jsx`; the selected project therefore drives both the HTML case study and its spatial anchor.
- Camera framing is deliberately partial (more restrained on mobile) so it does not become a hard cut or displace the semantic project case study.
- Markers remain decorative; project selection and all case-study information stay in semantic HTML controls and do not depend on 3D pointer interaction or hover.

## Journey continuity and project approach
- The camera's smoothing buffers are initialized from the route's actual first-frame position and look-ahead target, avoiding an initial interpolation from the world origin.
- Project selection blends both camera position and look target toward the selected marker, creating a controlled approach rather than only rotating the view toward it.
- The project camera target is held in a reusable Three.js vector; the frame loop does not allocate a new vector on every rendered frame.
- Scroll remains the single reversible progress source. The project approach is weighted by Work-chapter focus and fades out as the camera continues along the route.

## Resilience and motion
- Respects `prefers-reduced-motion` by removing ambient object rotation and shortening camera easing.
- Pauses the renderer while the document is hidden.
- A React error boundary removes a failed 3D layer without removing the semantic portfolio.
- Desktop/mobile framing and render density are adjusted for smaller devices.

## Verification status
- The implementation now uses continuous document-scroll progress rather than active-stage indices.
- Production build must pass for this revision.
- Browser visual QA, WebGL failure testing, and real-device performance measurements remain outstanding. Do not merge or deploy until those checks are completed.

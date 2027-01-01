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


## Spatial chapter integration
- Chapter focus now follows the same five normalized document anchors used by the camera route: 0, 0.25, 0.5, 0.75, and 1. The previous focus calculation used a five-step multiplier against a four-interval route, causing the installation emphasis to drift from the HTML chapters.
- Each installation now has a restrained volumetric halo, champagne orbital trace and two small satellite points. These elements are grouped with the chapter's signature form rather than being independent background decoration.
- The focused chapter grows gradually and gains wireframe/halo intensity; adjacent chapters remain visible as the environment recedes. The transition is continuous and reversible because focus is derived from scroll progress, not a one-way stage trigger.
- Reduced-motion mode retains the spatial composition but removes ambient object rotation.

## Milestone 13 verification
- Source-level alignment between chapter focus and the five document anchors is implemented.
- Browser rendering and camera-to-installation alignment still require visual QA at desktop and mobile sizes. This milestone does not claim that semantic HTML is rendered as 3D geometry; the HTML remains accessible content, while the spatial installation now responds to the same chapter progression.


## Content-to-environment composition
- The camera now receives a restrained chapter-specific framing bias from the nearest chapter installation as scroll approaches its matching document section.
- The bias blends both camera position and look target toward the installation, then releases back to the continuous Catmull–Rom route. It is a soft spatial composition cue, not a scene cut or a replacement for native scrolling.
- The selected-project approach remains layered on top of the Work chapter framing, so project selection can still guide the camera toward the matching constellation marker.
- The composition bias is intentionally subtle on mobile and desktop to avoid pulling the 3D layer across readable HTML content.

## Milestone 14 verification
- Chapter camera framing is now linked to the same normalized scroll progress used by the five document chapters.
- Project-specific camera framing remains active within the Work chapter.
- Browser visual QA is still required to confirm that the installations sit in useful visual relation to the actual content at desktop and mobile breakpoints. No claim is made that HTML is physically embedded in the WebGL scene.


## Project presentation as a spatial experience
- The six project anchors now have distinct sculptural silhouettes rather than repeating the same wireframe icosahedron: faceted solid, torus knot, cube, octahedron, wireframe icosahedron and torus.
- A fine champagne spline connects the six anchors into one project constellation, reinforcing that the selected case study is part of a shared work chapter rather than an isolated scene.
- The selected anchor receives stronger scale, wireframe emphasis, orbital framing and a focus ring. The camera approach remains tied to the same selected index as the semantic project selector in `App.jsx`.
- Project names, descriptions, status, evidence and case-study interactions remain in accessible HTML. The 3D forms are spatial signposts, not replacements for project content.

## Milestone 15 verification
- The project constellation has six differentiated spatial identities and a continuous connecting trace.
- Selection still maps by project index to the camera focus and semantic case study.
- Build/CI and browser visual QA remain required; no visual or performance result is claimed without those checks.


## Interaction and spatial navigation
- Project selection is available through the six-item semantic project navigation and explicit Previous/Next project controls. The stepper exposes the current position and disables navigation at the first and last projects rather than wrapping unexpectedly.
- The project selector uses native buttons with descriptive accessible names and pressed state; the stepper is also native button navigation and remains usable with keyboard and touch.
- The spatial focus ring and core now travel smoothly between selected project anchors instead of teleporting to the new marker. The camera and marker emphasis continue to ease toward the new selection.
- Focus-visible outlines and touch-sized stepper controls make the project navigation discoverable without hover.

## Milestone 16 verification
- Added explicit previous/next project navigation and accessible project selector labels.
- Added smooth spatial focus-ring movement between project anchors.
- Browser keyboard/touch QA and build/CI verification remain outstanding. No interaction testing result is claimed without running the site.


## Journey orientation and progress
- The vertical progress rail now reflects continuous document scroll percentage, not a five-step chapter approximation.
- The chapter label and chapter number continue to identify the current semantic section; a separate percentage communicates overall journey progress.
- The progress rail exposes an accessible progressbar role and a numeric 0–100 value. Only chapter-name changes are announced, avoiding a screen-reader announcement on every scroll update.
- Progress is recalculated on scroll, resize and document content-size changes, with updates coalesced through animation frames.
- The rail and status remain secondary to the page content and adapt to smaller screens.

## Milestone 17 verification
- Implemented continuous scroll-based progress and chapter-aware orientation.
- Browser visual review and assistive-technology testing remain outstanding; no visual or accessibility test result is claimed.


## Spatial-content synchronization
- Chapter camera framing now interpolates between the two neighbouring chapter installations using the same normalized scroll progress that is mapped from the five document anchors.
- The camera's chapter look target and offset are blended together; the target no longer snaps to the nearest chapter installation at chapter midpoints.
- The existing chapter forms continue to scale and change emphasis from that same continuous progress value, so camera framing and installation emphasis follow one shared timeline.
- The Work-project approach remains layered over the Work chapter, and reduced-motion camera easing remains supported.

## Milestone 18 verification
- Replaced nearest-chapter camera targeting with continuous interpolation between adjacent chapter installations.
- Source-level implementation updated. Visual continuity, camera comfort, and mobile composition still require browser QA; no visual test result is claimed.


## Responsive spatial experience
- The compact-scene breakpoint now covers viewports up to 900px, so tablet-sized layouts receive the wider camera field of view and compact spatial framing rather than inheriting the desktop camera.
- Compact viewports use a wider 54-degree camera field of view and disable antialiasing to reduce GPU cost on less powerful devices. Desktop retains the 46-degree field of view and antialiasing.
- The 3D layer is more restrained on tablet and mobile so it remains atmospheric behind semantic content. Tablet layout rules also constrain the content shell and project-card columns, and tighten the header navigation spacing.
- Existing small-screen layout rules remain in place for the narrow mobile breakpoint.

## Milestone 19 verification
- Implemented compact viewport camera and renderer settings plus tablet-specific content and canvas styling.
- No device emulation, browser visual QA, GPU profiling or real-device test has been run. The breakpoint and rendering changes require visual confirmation at phone, tablet and desktop widths before merge.

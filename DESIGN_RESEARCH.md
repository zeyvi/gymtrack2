# GymTrack: design and motion direction

## Product direction

Keep the dark graphite interface and steel model. Use bold condensed headlines for athletic energy, clear large numbers for training data, and color only for state and chart emphasis. The app remains high contrast and predominantly monochrome; a muted violet signal ties into the Dribbble references without turning every card into a neon panel.

## Reference patterns to reinterpret

| Source | Transferable idea | GymTrack application |
|---|---|---|
| [Tubik: Fitness App Design](https://dribbble.com/shots/20815912-Case-Study-Fitness-App-Design) | Oversized athletic headlines, punchy exercise cards, strong contrast, one vivid cool accent | Use condensed uppercase headings, maintain a dominant workout action, and reserve accent color for the selected plan and active chart data. |
| [Tubik: Internet Speed Insights](https://dribbble.com/shots/26658445-Case-Study-Mobile-App-for-Internet-Speed-Insights) | Turn dense measurements into an immediate reading with clear metric hierarchy and restrained color coding | Put period totals before the chart, show selected-day feedback beside it, and use one muted violet signal for the active metric or bar. Its published palette includes charcoal, white, violet, and warm red; GymTrack adapts the charcoal/violet relationship to its monochrome steel identity. |
| [Linear: A calmer interface for a product in motion](https://linear.app/now/behind-the-latest-design-refresh) | Main task gets visual priority; inactive controls recede | Keep exercise entry and results readable first, with history separated by whitespace and subtle rules. |
| [Lusion x Porsche: Dream Machine](https://lusion.co/projects/porsche_dream_machine/) | A 3D story divided into distinct phases | End of workout: save confirmation, plate settles beside total volume, then the chart highlights that session. |
| [Apple AirPods Pro](https://www.apple.com/airpods-pro/) | Reveal a tactile product through close detail, then show it in context | Use the engraved/brushed-metal plate as a close detail, then show the complete plate beside session results. |
| [Hevy: previous workout values](https://www.hevyapp.com/features/track-exercises/) | Put the last performance next to the current set being logged | Keep previous weight/reps adjacent to current inputs, especially at iPhone width. |
| [Nike x DPDK](https://dpdk.com/en/work/nike) | Material-focused motion expresses product character | Give the plate inertia, braking, and a short settling movement. Keep 3D lightweight and non-blocking. |

## Screen and motion map

- Today: one clear workout start action, selected plan, partial plate reveal.
- Active workout: previous values next to current inputs; save feedback without shifting the form.
- Recap: volume is the visual anchor; the plate settles; the progress action highlights today's chart bar.
- Journal: expand a session while date and plan title remain visually continuous.
- Progress: 7/30-day selection updates the same chart; day selection reveals a value without moving the layout.
- Mobile target: iPhone 14 viewport, 390 x 844 CSS px; check safe areas, touch targets, text contrast, and reduced motion.

## Implementation notes

Three.js handles the plate's model, lighting, and motion. GSAP Flip handles continuity when a journal row expands; it does not handle 3D transforms. CSS/GSAP handles small save feedback and chart interpolation. Keep reduced-motion behavior and the workout form stable while the rest timer runs. Avoid adding another animation dependency unless a concrete interaction needs it.

## Local tools available

The workspace already includes ui-ux-pro-max, frontend-app-builder, web-design-guidelines, Playwright, reanimate, and the Three.js skill set. Figma and Designly skills are cached, and Blender MCP is available. These fit this vanilla JS + Three.js project; React/shadcn skills would add a stack mismatch.

The Better Design MCP is present, but its free query allowance was exhausted in this session. Its inspiration/review tools could not return results, so the interface was reviewed manually in Playwright instead.

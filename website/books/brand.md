## The Pipshift identity

Pipshift is a visual workspace for AI agents. A person should be able to glance at a room, spot who needs help and decide where to click. That sequence guides the artwork, writing and interaction design.

{{office}}

### The signature line

**A harness for your harnesses.** Keep the plural in the last word. Use this line once on an introduction, launch card or cover. In a dialog or a support article, lead with the task instead.

### Three rules for a new surface

1. **Keep the room calm.** Use a white background, open aisles and one clear action. Let work create movement.
2. **Make each signal traceable.** A question points to a worker. A badge opens a list. A command preview opens a readable detail view.
3. **Spend the charm on feedback.** A wave celebrates a result. Hearts answer a pet. Leave idle controls still.

> Use **Pipshift** in prose, **pipshift** for the repository and paths, and the original capitalization of each supported harness in labels.

## Mark and wordmark

The smiling terminal and heart form the primary mark. Keep the dark casing, two mint eyes and offset pink heart together. The horizontal lockup pairs the terminal with a drawn pixel wordmark for places where the brand font may be missing.

{{lockup}}

| Situation | Asset | Suggested size |
| --- | --- | --- |
| Browser icon | `logo.svg` | 16 or 32 px |
| Toolbar or app switcher | `logo.svg` | 32 or 48 px |
| Navigation | `lockup.svg` or live wordmark | 160–240 px wide |
| Cover or launch card | `lockup.svg` | 240 px wide or larger |

### Clear space

Measure one quarter of the icon width. Leave at least that much empty space around the outside of the complete lockup. At 48 px, reserve 12 px on each side. Apply the rule to the full square, including the heart. The guide box above shows the margin for a 64 px icon.

> Keep the mark upright on cream or white. Preserve the aspect ratio. On dark artwork, give the complete mark a light panel. Never substitute the GitHub profile icon for the product identity.

## Color roles

Choose foreground and surface together. The primary website combination is Ink on Cream. The office uses its own slightly softer ink and paper. Clothing, partitions and room themes keep separate palettes so a repaint never changes the meaning of a button.

{{palette}}

### Pair colors by function

Use Ink for text and edges, Mint for the main action, Iris for links and Lavender for a hard-edged shadow. Rose signals a question and Gold marks a highlight. Reserve the pale terminal green for commands against Ink.

| Foreground and background | Contrast |
| --- | --- |
| Ink on Cream | 11.70 to 1 |
| Ink on Mint | 8.80 to 1 |
| Ink on Rose | 6.27 to 1 |
| Iris on White | 7.15 to 1 |

> Pair status colors with a label, shape or pose. Iris on Rose measures only 3.62 to 1. Use Ink for small text there. The kit includes the numeric values as CSS and JSON.

## Type and hierarchy

{{type}}

### Keep the pixel rhythm

Use Pixelify Sans for short headings, buttons and names. Allow a longer localized label to wrap before reducing its size. Start display text at 64 px on desktop and scale down to 32 px for narrow documentation pages.

Use Nunito for instructions, messages and paragraphs. Aim for 55–75 characters on a reading line. Start body copy at 17 px with a line height around 1.6. Reserve 14 px for captions and short secondary labels.

### Commands and IDs

Use the system monospace at 13–16 px. Keep spaces, casing and punctuation exact. Wrap long commands visually, then copy the original plain text with one action. Test a real command in a narrow viewport.

> The bundled web fonts cover the product’s core Latin text. Keep a system fallback for missing scripts and symbols. Supply real text for headings even when the logo itself uses outlined artwork.

## Space, edges and depth

Start with a four-pixel step. Small gaps group an icon and label. Larger gaps separate decisions. A firm edge and a short offset shadow distinguish a raised control from a sheet of paper.

{{spacing}}

| Part | Starting recipe |
| --- | --- |
| Label with icon | 8 px gap, icon aligned to the label’s center |
| Button | At least 44 px tall, 3 px Ink edge, 4 px lower shadow |
| Panel | 24 px padding, 3 px outline, 6 px Lavender offset |
| Related controls | 12–16 px between hit areas |
| Desktop sections | 48–64 px vertical space and a shared alignment edge |

### Two kinds of surface

The website uses square corners, cream strips and stepped edges. In the office, use compact rounded controls with a firm outline. Keep both families in the same color and type system. Use only one strong shadow direction per component.

> For a pressed control, move the face down by the depth of its shadow and remove the shadow. Keep its layout box stationary so neighboring controls stay in place.

## Components and states

{{buttons}}

### Buttons

Use a verb and an object. **Try the demo** opens the office. **Download** starts a compatible package or opens a platform choice. Keep the optional path as a plain link. The sample kit includes real links and a disabled button for keyboard testing.

| State | Visual and interaction rule |
| --- | --- |
| Rest | Ink border and short lower shadow. One Mint action per decision. |
| Hover | Lavender fill. Preserve the readable border and label. |
| Focus | Dashed Iris outline with breathing room beyond the shadow. |
| Press | Collapse the shadow. Skip travel when motion is reduced. |
| Busy | Keep width stable, name the action in progress and block repeat submission. |
| Disabled | Remove lift, keep the text readable and explain the missing prerequisite nearby. |

### Compact disclosure

A single row can hold a disclosure label and an independent **Copy** button. Selecting the label reveals the command. Copying does not require the disclosure to be open. If clipboard access fails, expand the row and select the text for manual copying.

> For meaningful icon-only actions, provide an accessible name. When an image repeats the adjacent label, give it empty alternative text.

## Layout across screens

The homepage introduces one product. The office gives a person control of a moving space. The documentation supports reading and quick lookup. Each surface gets a different layout while sharing the same hierarchy.

{{layouts}}

### Homepage

Put the product at left and Docs and GitHub at right. On a wide screen split the hero about 41/59 between the pitch and room. Keep download, alternate platforms and the terminal disclosure together. Give chat, wardrobe, room selection and downloads independent headings.

### Office and docs

Keep the office edge controls reachable without covering a person’s desk. Offer **Agents** as a second path to small targets. In the guide, keep a 260 px topic column beside the article on wide screens. Move it above the article on screens 820 px and narrower.

> Check 320, 375, 820 and 1360 px. Verify long names, large counts and the expanded command. Look for horizontal overflow, obscured focus and actions that require hover.

## Room and character art

{{rooms}}

### Build for a small silhouette

Read the worker in three parts. A harness-specific shell identifies the robot, a dark face carries the expression and a simple outfit provides personality. Keep two visible eyes and clear space around the hands. Preview each accessory from the front, side and back.

### Give movement a path

Use a white void outside the office and matching white windows. Preserve the back wall as rows expand. Each manager gets a partition, terminal and chair. Keep a visible path from the entrance to the desk, the water cooler and the kitchen.

Keep large foreground props away from stop points. Test a seated worker turning, standing and passing its chair. At a meeting, point faces toward the shared center. Let a mini share the parent’s desk while keeping a smaller silhouette and its own outfit.

> Use the demo crew for screenshots. Confirm a frame contains no private terminal text, prompts, bridge tokens or project names.

## Motion that tells the truth

{{states}}

### Transitions

A worker faces the room to think and turns toward the monitor for tool work. A meeting takes over the desk pose. Walk to a clear stop point before turning to face another robot. On a break, use the prop and movement alone. Keep the bubble area empty.

A finished worker stands on its chair and waves. Neighbors clap once and resume. Acknowledgment releases the result. A context handoff with the same identity keeps the existing seat and pose.

### Reduced motion

Show the whole message immediately. Keep the meaning available in text, lists and panels. The homepage shows a still room and skips the 440 ms logo hop when motion is reduced. Check that a person can find an unanswered question without watching an animation.

> Review the same event in real time, with reduced motion and after reloading the office. The status and available actions should agree in all three views.

## Speech and thought

{{dialogue}}

Use a plain speech bubble for public output, a rounded thought silhouette for a supplied summary and a distinct pink question for a decision. Point each bubble to its author. Keep breaks and empty updates quiet.

### Typewriter timing

The renderer starts with roughly 44 ms per speech step or 58 ms for a thought. Long previews accelerate. Sentence endings add about 150 ms and lighter punctuation adds 80 ms. Preserve grapheme clusters when the browser supports segmentation.

Ordinary previews last at least four seconds. Allow up to five desktop lines or four on smaller screens. Open the full text on selection. A pending question remains available until resolved or removed by the source.

### Avoid repeated announcements

A poll with the same text should leave the current bubble alone. Continue a growing message from the visible prefix. Expose the complete message to assistive technology instead of announcing each letter as it appears.

> A thinking pose requires an activity signal. A thought bubble also needs text suitable for the viewer. Never show private reasoning or internal handoff material.

## Voice and editorial style

Write for someone moving between the editor and the office. Match the label to the next action and describe exactly what the office knows. Keep the robot’s personality in the illustration and motion.

| Situation | Preferred copy | Why it works |
| --- | --- | --- |
| Completion | “Pi finished checking links. Review the report.” | Names the worker and next step. |
| Decision | “Which branch should I use?” | One answer resolves one question. |
| Stale data | “Connection lost. Showing the last update.” | Distinguishes a cached view from live work. |
| Missing tool | “Install Pi, then restart the bridge.” | Names a concrete recovery path. |
| Incomplete signal | “Process detected. Progress unavailable.” | Avoids guessing a percentage. |
| Voice mode | “Listening. Each turn sends a message.” | Explains the consequence before speech. |

### Product description

**Short.** Follow coding agents and answer their questions in a pixel office.

**Long.** Pipshift brings local sessions and connected agents into one office. Select a desk to inspect progress, answer a request or continue a supported chat. Use the bridge to bring your own tools into the room.

> Preserve the author’s wording when displaying actual agent output. Use the examples above for interface copy. Label invented conversations as examples.

## Deliver the design

{{looks}}

### Make a release image

Use a 1200 × 630 canvas with 64 px outer margins. Place the mark and product name above one short line of text. Let the room take the right half. Keep the active desk and its bubble inside the safe area. Check a small preview before publishing.

### Hand off to engineering

1. Start with `tokens.json`. Load `tokens.css` before `components.css`. Open `samples.html` to test the kit without an application build.
2. Use `logo.svg` for the mark and `lockup.svg` for a complete wordmark. Scale assets uniformly. Keep the project license and both font notices.
3. Test keyboard navigation, touch, long labels and reduced motion. Review the room at the smallest published size.
4. Compare screen and print. Enable background graphics for a browser reprint. Use the prepared PDF for predictable pagination.

> The [brand kit](https://gabecodez.github.io/pipshift/downloads/pipshift-brand-kit.zip) includes original artwork, palette, web fonts, tokens and component examples. Third-party harness logos are separate from the Pipshift identity.

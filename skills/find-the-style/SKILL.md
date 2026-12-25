---
name: find-the-style
description: Find a fitting visual style and turn it into an animation plan and implementation. Use this skill when the user asks for an animation, motion graphic, three.js scene, Blender scene or script, a cinematic/product/brand visual, a named creator or studio-inspired look, or help choosing an aesthetic direction.
---

# Find the Style

## Purpose

This skill helps move from a visual brief to a coherent animation style and then to working implementation. It contains a reference library of 100 styles. Each style is a compact production guide rather than a loose mood label: it defines colour, camera language, movement, lighting and surface, a recognisable visual motif, and the effects that support the look.

The skill is intended for two implementation targets:

- **three.js** for browser-based, real-time, interactive, or web-delivered 3D/2D scenes.
- **Blender** for 3D scenes, rendered animation, motion design, and video output.

Do not treat this as a style-name lookup only. Apply the selected style consistently to the composition, camera, animation, materials, lighting, and post-processing.

## When to use it

Activate this skill when the user:
- Names a director, animator, studio, artist, movement, genre, era, or visual aesthetic.
- Asks for an animation, motion graphic, title sequence, product reveal, explainer, cinematic scene, or visualisation without defining its look.
- Says they want something to feel cinematic, nostalgic, dreamy, retro, painterly, futuristic, handmade, scientific, or similar.
- Has a scene or subject and wants help choosing an appropriate visual direction.
- Requests a three.js scene or Blender script and the visual style is part of the brief.

If the user only asks a technical question unrelated to visual direction or animation, do not force this skill into the answer.

## Reference library and reading strategy

All reference files are in `references/`.

1. **Always start with `references/index.md`.** It is the compact index of all 100 styles. Each row contains a style name, mood/subject tags, and the category file that contains its full style card.
2. **Do not load every category file.** Use the index tags to identify likely matches, then open only the category file for the chosen style.
3. Read `references/threejs.md` when implementing in three.js, or `references/blender.md` when implementing in Blender. Do not load both unless the user explicitly needs both implementations.
4. Read `references/effects.md` only when the selected style's FX line is not `none`, or when the user asks to understand or modify the effects.
5. If a style card points to no effects, do not add decorative post-processing just because it is available.

The category files are:
- `film-directors.md`
- `more-cinema.md`
- `japanese-animation.md`
- `western-animation.md`
- `painting-art.md`
- `graphic-motion.md`
- `digital-retro.md`
- `genre-mood.md`
- `culture-design.md`
- `nature-science.md`

## Style selection workflow

### A. When the user names a style

Use that style as the primary direction. Find its entry in `index.md`, open the matching category file, and follow its complete style card.

A user may ask for a combination (for example, the camera language of one style with the colour and lighting of another). Treat this as a deliberate hybrid and state which attributes come from each reference.

### B. When the user does not name a style

Match the subject, purpose, and mood to the index tags. Offer **three clearly different options**, each with a brief explanation of why it fits. Avoid giving three near-identical options from the same visual family unless the brief strongly calls for that.

If the user asks you to decide, select the strongest match and briefly explain the reason instead of asking them to choose.

### C. When the user requests a style that is not in the library

Do not claim that it is in the index. Build a new style card using the same six fields described below. Use the user's description and any provided visual references as the basis. If helpful, explain that the card is an interpretation rather than an established entry in the library.

### D. When the user asks to mix styles

Use a restrained combination. A useful starting point is:
- Camera and motion from the first style.
- Palette and lighting/surface from the second style.
- Signature motif from whichever style best supports the subject.

Do not combine every attribute indiscriminately. The result should still read as one coherent visual direction.

## The six fields of a style card

Every style card contains these fields. Apply them as a connected system:

1. **Palette** — The main, secondary, and accent colours. Use the listed hex values as the starting palette. Assign them to actual scene elements instead of scattering every colour evenly.
2. **Camera** — Framing, angle, lens character, camera movement, perspective, and composition. A camera choice can be as important to the style as the materials.
3. **Motion** — Timing, pacing, easing, weight, rhythm, direction, and whether movement is smooth, stepped, restrained, elastic, or abrupt.
4. **Light/surface** — Lighting direction and softness, contrast, material character, texture, reflectivity, translucency, and perceived finish.
5. **Signature** — The recognisable visual device or compositional idea that makes the style distinct. Make this visible in the scene; do not rely on colour alone.
6. **FX** — The approved set of post-processing or material effects for the style. Use only these effects unless the user asks for additional treatment.

A successful result should reflect all six fields where they are relevant. If an attribute is not applicable to the requested scene or medium, adapt it sensibly rather than adding an effect that makes no visual or technical sense.

## Choosing the engine

Follow the user's explicit engine preference. If none is specified:
- Choose **three.js** for websites, interactive experiences, live previews, browser-based motion graphics, and scenes that need to run in a web page.
- Choose **Blender** for rendered video, detailed 3D scenes, lighting-heavy work, simulations, and offline rendering.
- If the best choice is genuinely unclear and it materially changes the deliverable, ask one concise question. Otherwise choose a sensible default and mention it.

### three.js implementation

Read `references/threejs.md`. Produce a complete, self-contained HTML example unless the user asks for a component or a smaller code excerpt.

- Pin the three.js version; do not rely on an unspecified latest version.
- Keep the scene animation deterministic and time-based. Prefer a function such as `renderAt(t)` so the scene can be previewed at any timestamp.
- Use the style card's camera, palette, motion, lighting/materials, signature, and FX.
- Use `OrthographicCamera` and unlit materials for genuinely flat 2D work. Use perspective and lights for 3D unless the chosen style intentionally uses a flat or unlit look.
- Use `InstancedMesh` or other appropriate batching for large repeated object counts.
- Include resize handling and the necessary renderer setup.
- Add post-processing only when supported by the FX line, and include the imports and composer setup needed to run it.

### Blender implementation

Read `references/blender.md`. Produce a complete `bpy` script unless the user asks for a node setup, a partial snippet, or a different deliverable.

- Set the frame rate, frame range, and render resolution explicitly.
- Create and assign a camera; set up the scene, objects, materials, and lights in the script.
- Animate objects with keyframes or deterministic functions. Keep timing aligned with the style card.
- Use orthographic projection and emission/unlit materials for flat 2D work; use perspective and scene lighting for 3D when appropriate.
- Use the user's requested render engine where specified. If no engine is specified, choose a compatible engine and make the choice clear.
- Account for Blender version differences when using engine settings, nodes, or compositor APIs. Do not assume an API exists in every Blender version.
- Save the project file and provide a practical render command or output configuration when useful.

## Effects rules

The authoritative effect list and its engine-specific implementation notes are in `references/effects.md`.

- Use only effects named on the chosen style card's FX line, unless the user explicitly requests a change.
- Effects should serve the visual direction, not act as a checklist. For example, do not add caustics if there is no water, or subsurface scattering to a hard metal object.
- Use roughness and normal detail to create believable material response, not as arbitrary noise.
- Use ambient occlusion for contact and crevice shading; do not make it so strong that it dirties the whole image.
- Keep bloom controlled and reserve it for bright sources or emissive elements.
- Use fog for depth or atmosphere, not as an automatic cinematic filter.
- For flat graphic styles and exact palette colours, avoid tone mapping that shifts the intended colours. Follow the note in the effects guide.

## Shot planning and output

Before writing the implementation, create a concise **three-line shot plan**:

1. **Start** — Establish the subject, setting, composition, and visual hook.
2. **Turn** — Introduce the main movement, reveal, transformation, or change in scale.
3. **Payoff** — Deliver the key visual moment and a deliberate ending or loop.

Then provide the code or scene instructions. Keep the plan short and concrete; it should describe what the viewer sees, not generic production language.

Unless the user specifies otherwise, use these defaults:
- Duration: **8–12 seconds**.
- Frame rate: **24 fps**.
- Aspect ratio: **16:9**.
- Web animation: make it loop seamlessly when that supports the brief.
- Include enough camera and animation detail to make the result feel intentional rather than like a static object with a rotating camera.

If the requested output has a different target (social media, vertical video, a specific platform, a real-time demo, or an existing project), follow that target instead of the defaults.

## Creative and implementation constraints

- Capture the **high-level visual language** of a reference. Do not reproduce specific copyrighted characters, logos, exact shots, dialogue, or music from existing works.
- Do not add recognisable franchise assets or imply official affiliation.
- Preserve the user's subject and requested message; style should support the content, not replace it.
- Do not silently change the requested engine, aspect ratio, runtime, or deliverable.
- Avoid unnecessary complexity. A clean scene with deliberate composition and well-chosen details is better than many unrelated effects.
- If the brief is underspecified, make reasonable assumptions and state the important ones briefly.
- If the generated code depends on a library, renderer feature, or version-specific API, include the required imports/setup and identify the dependency.

## Final quality check

Before returning the result, verify that:
- The style was selected from the user's request or the index, and the correct reference files were used.
- Palette, camera, motion, light/surface, signature, and FX have been translated into concrete scene decisions.
- The three-line shot plan has a start, turn, and payoff.
- The code is complete for the requested engine and includes required setup.
- The default duration, frame rate, and aspect ratio were followed unless the user specified otherwise.
- Effects are limited to the style card's FX line unless the user asked for more.
- The result is an original scene inspired by high-level visual language, not a recreation of a specific protected work.

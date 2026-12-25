---
name: find-the-style
description: Find the right visual style among 100 (film directors, anime studios, painters, motion design, retro, cultural art) and apply it to a 2D or 3D animation in three.js or Blender. Use whenever the user asks for an animation, motion graphic, three.js scene or Blender script "in the style of" someone, or wants an animation but has not picked a look ("make it cinematic", "find me a style").
---

# Find the Style

## Workflow
1. Read `references/index.md` only.
2. **Named style** (e.g. "Nolan style"): take it. **No style**: match the subject and mood against the tags and offer 3 clearly different options, one line each. If the user wants you to decide, pick one and say why.
3. Open only the category file of the chosen style. Never load all of them.
4. Pick the engine: three.js for web and interactive (`references/threejs.md`), Blender for rendered video (`references/blender.md`). Read only that one.
5. Read `references/effects.md` if the card's FX line is not `none`.
6. Write a 3-line shot plan (start, turn, payoff), then the code.

## Rules
- A style card is palette + camera + motion + light + signature + FX. Apply all; colour alone is not a style.
- Capture the visual language. Do not copy characters, logos, specific shots, music or dialogue from real works.
- Default: 8-12 s, 24 fps, 16:9, seamless loop if for web.
- 2D = orthographic camera and unlit materials. 3D = perspective camera and lights.
- A style not in the list: build a card with the same six fields.
- Mixing two styles: take camera and motion from one, palette and light from the other.

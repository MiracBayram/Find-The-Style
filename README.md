# Find the Style

**Find the Style** is a Claude-compatible skill for turning a visual idea into a deliberate animation direction and then implementing it in **three.js** or **Blender**.

It includes a curated library of **100 visual styles** spanning film language, animation, fine art, graphic design, digital aesthetics, cultural art, science visuals, and genre-driven looks. Instead of choosing colours alone, the skill translates each reference into a practical visual system: palette, camera, motion, lighting and surface treatment, signature visual motif, and a controlled set of effects.

## What it does

- **Finds a visual direction:** recognises a named style or matches an idea's subject and mood against the style index.
- **Helps compare options:** when no style is specified, suggests three meaningfully different directions rather than guessing silently.
- **Turns references into production decisions:** converts a style card into camera framing, animation timing, materials, lighting, and composition.
- **Builds the scene:** selects three.js for browser-based or interactive work, and Blender for rendered animation.
- **Keeps effects intentional:** only applies the effects listed on the chosen style card unless the user asks otherwise.

## Style library

The 100 styles are organised into reference files:

| Category | Examples |
| --- | --- |
| Film directors | Christopher Nolan, Stanley Kubrick, Wes Anderson, Denis Villeneuve |
| More cinema | Alfred Hitchcock, Tim Burton, Guillermo del Toro, Georges Méliès |
| Japanese animation | Hayao Miyazaki, Makoto Shinkai, Satoshi Kon, Studio Trigger |
| Western animation | Pixar-like feature, Spider-Verse comic, LAIKA stop-motion, Aardman |
| Painting and fine art | Van Gogh, Monet, Dalí, Magritte, Hokusai |
| Graphic motion | Saul Bass, Bauhaus, Swiss typography, kinetic typography |
| Digital and retro | Synthwave, Vaporwave, PS1 low-poly, voxel, Y2K chrome |
| Genre and mood | Film noir, cyberpunk, solarpunk, cosmic horror, dreamcore |
| Cultural design | Ottoman miniature, İznik tile, Karagöz, Ebru, Art Deco |
| Nature and science | Nature documentary, deep ocean, astronomy, data visualisation, fractals |

The full searchable list and its tags live in [the style index](skills/find-the-style/references/index.md).

## Installation

Requires **Node.js 16.7 or later**.

Install the skill in your user-level Claude skills directory:

```bash
npx --yes github:MiracBayram/Find-The-Style
```

Install it into the current project's `.claude/skills` directory:

```bash
npx --yes github:MiracBayram/Find-The-Style --project
```

Choose a custom destination:

```bash
npx --yes github:MiracBayram/Find-The-Style --dir ./my-skills
```

The installer copies the `skills/find-the-style` directory to the selected destination. It does not install Blender, three.js, or any rendering dependencies.

## Example requests

Use natural language. For example:

- "Create a cinematic black-hole sequence in a Christopher Nolan-inspired visual direction using three.js."
- "I need a warm, hand-crafted animation about a small robot. Suggest three visual styles."
- "Choose the best style for a coffee product reveal and make it in Blender."
- "Make an İznik-tile-inspired title animation with a seamless loop."
- "Build a low-poly PS1-style forest scene in three.js."

## How the skill works

1. It reads the compact index first, not the entire reference library.
2. It uses the requested style when one is named. Otherwise, it matches the idea to the index tags and proposes three distinct options.
3. Once a style is selected, it reads only the relevant category file.
4. It chooses the implementation guide for the requested engine: three.js or Blender.
5. It consults the effects reference when the selected style card calls for effects.
6. It outlines the animation as **start → turn → payoff**, then creates the requested code or scene.

Each style card describes six things: **palette, camera, motion, light/surface, signature, and FX**. The skill treats these as a coherent visual language; it does not reduce a style to a colour palette.

## Repository structure

```text
find-the-style/
├── README.md
├── LICENSE
├── package.json
├── bin/
│   └── install.js
└── skills/
    └── find-the-style/
        ├── SKILL.md
        └── references/
            ├── index.md
            ├── effects.md
            ├── threejs.md
            ├── blender.md
            └── [style category files]
```

## Scope and creative guidance

The skill uses high-level visual characteristics as creative direction. It should not reproduce specific copyrighted characters, logos, exact shots, dialogue, or music from existing works. It also supports styles outside the curated list by constructing a new style card using the same six fields.

Default animation settings are **8–12 seconds**, **24 fps**, and **16:9**. A seamless loop is preferred for web animation where it suits the brief; user-specified requirements always take priority.

## License

MIT. See [LICENSE](LICENSE).

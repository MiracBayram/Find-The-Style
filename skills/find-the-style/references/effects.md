# Effects
Use only the effects on the chosen card's `FX` line, unless the user asks for more.

| id | purpose and limit | three.js | Blender |
|---|---|---|---|
| noise | Break up smooth, artificial floors, concrete, metal; paper or film grain on flat styles | canvas/shader noise into color or bump | Noise Texture |
| normal | Surface detail and small imperfections | normalMap, normalScale | Bump / Normal Map node |
| roughness | Metal, paint, concrete reflect light differently | roughnessMap on MeshStandardMaterial | noise > Map Range > Roughness |
| ao | Contact shadows where surfaces are close | GTAOPass | EEVEE raytracing/AO; Cycles has it naturally |
| soft-shadow | Softness follows light direction and size | VSMShadowMap + shadow.radius (approximation) | Sun `angle`, area light size |
| sss | Only skin, wax, clay, leaves, translucent paper; keep subtle | MeshPhysicalMaterial transmission + thickness (approximation) | Principled Subsurface Weight |
| reflection | Only real reflective surfaces (wet floor, water, mirror) | Reflector addon (planar) | EEVEE planar light probe; Cycles |
| caustics | Only if the scene already has water; never add water for it | animated caustic texture or shader | animated Voronoi on light; Cycles caustics |
| rim | Separate the main subject's silhouette from the background | Fresnel term via onBeforeCompile or a back light | back light or Layer Weight > Emission |
| fog | Depth and atmosphere | FogExp2; light shafts need raymarching or cone meshes | low-density Principled Volume |
| bloom | Controlled glow on engines, ignition, bright lights | UnrealBloomPass, high threshold | compositor Glare (Bloom) |
| aces | Filmic highlights and contrast | ACESFilmicToneMapping + OutputPass | ACES view transform if this version has it, else AgX |

For exact palette colours in flat styles, skip tone mapping (`NoToneMapping` / `Standard`).

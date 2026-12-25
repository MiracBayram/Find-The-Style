# Blender recipe

A single `bpy` script. Run: `blender -b -P scene.py -- --render`

```python
import bpy, sys, math
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = 24
sc.frame_start, sc.frame_end = 1, 240
sc.render.resolution_x, sc.render.resolution_y = 1920, 1080

cam = bpy.data.objects.new("Cam", bpy.data.cameras.new("Cam"))
sc.collection.objects.link(cam); sc.camera = cam
cam.location, cam.rotation_euler = (0, -12, 2), (math.radians(85), 0, 0)

def animate(obj, path, fn, step=1):
    for f in range(sc.frame_start, sc.frame_end + 1):
        t = ((f - 1) // step) * step / sc.render.fps
        setattr(obj, path, fn(t))
        obj.keyframe_insert(path, frame=f)

# build the scene and animate here

bpy.ops.wm.save_as_mainfile(filepath="//scene.blend")
if "--render" in sys.argv:
    sc.render.filepath = "//frames/f_"
    bpy.ops.render.render(animation=True)
```

## Card to code
- On twos / threes: `step=2` / `step=3`
- Flat 2D: `cam.data.type = 'ORTHO'`, emission materials
- Colour accuracy for flat styles: `sc.view_settings.view_transform = 'Standard'`
- Cel: Diffuse BSDF > Shader to RGB > constant ColorRamp (EEVEE only)
- Haze: world or cube volume, low density
- Depth of field: `cam.data.dof.use_dof = True`
- Outlines: Freestyle or inverted-hull Solidify
- Convert hex colours from sRGB to linear before assigning
- Engine names and compositor API differ between Blender versions: check `bpy.app.version`

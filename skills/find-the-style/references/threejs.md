# three.js recipe

One self-contained HTML file. Pin the version:

```html
<script type="importmap">
{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
"three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}
</script>
<script type="module">
import * as THREE from 'three';
const DURATION = 10;
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth, innerHeight); document.body.append(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, innerWidth/innerHeight, 0.1, 500);
function renderAt(t){ /* set every transform from t only */ renderer.render(scene, camera); }
renderer.setAnimationLoop(ms => renderAt((ms/1000) % DURATION));
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
</script>
```

## Card to code
- On twos / threes: `t = Math.floor(t*12)/12` (or `*8)/8`)
- Flat 2D: OrthographicCamera + MeshBasicMaterial + ShapeGeometry
- Cel: MeshToonMaterial with a small gradientMap, NearestFilter
- Bloom: EffectComposer + RenderPass + UnrealBloomPass + OutputPass
- Haze: `scene.fog = new THREE.FogExp2(color, 0.03)`
- Dolly zoom: `camera.fov = 2*Math.atan(height/(2*distance))*180/Math.PI`, then updateProjectionMatrix
- Many objects: InstancedMesh
- Grain, halftone, RGB split: ShaderPass
- Seamless loop: drive motion with `t/DURATION*Math.PI*2`

# 3D modeling and visualization libraries

Unmodified copies of the libraries, hosted here so pages have no outside dependencies. Any page on the site can use them.

| Folder | Package | Version | What it does | License |
|---|---|---|---|---|
| `opencascade/` | replicad-opencascadejs (`replicad_single.js`, `replicad_single.wasm`) | 1.2.1 | Open CASCADE geometry kernel compiled to WebAssembly: solid modeling, STEP export | LGPL-2.1 |
| `replicad/` | replicad (`replicad.js`, `casting-vXEZqO1R.js`) | 1.2.2 | JavaScript modeling API on top of Open CASCADE | MIT |
| `three/` | three.js (`three.module.js`, `OrbitControls.js`) | 0.170.0 | WebGL rendering and orbit/zoom controls for previews | MIT |

License texts are in `LICENSES/`. Sources: https://www.npmjs.com/package/replicad-opencascadejs, https://www.npmjs.com/package/replicad, https://www.npmjs.com/package/three (Open CASCADE source: https://github.com/Open-Cascade-SAS/OCCT).

## Using them in a page

Paths below are for a page in the site root; from a page in `static/html/` use `../vendor/3d/...` instead of `./static/vendor/3d/...`.

```html
<script type="importmap">
{
  "imports": {
    "three": "./static/vendor/3d/three/three.module.js",
    "three/addons/controls/OrbitControls.js": "./static/vendor/3d/three/OrbitControls.js",
    "replicad": "./static/vendor/3d/replicad/replicad.js",
    "replicad-opencascadejs": "./static/vendor/3d/opencascade/replicad_single.js"
  }
}
</script>
<script type="module">
  import opencascade from "replicad-opencascadejs";
  import * as R from "replicad";
  const OC = await opencascade({
    locateFile: () => new URL("static/vendor/3d/opencascade/replicad_single.wasm", document.baseURI).href,
  });
  R.setOC(OC);
  // R.makeBox(...), R.exportSTEP(...), ...
</script>
```

Pages using these must be served over http(s) (GitHub Pages, or `python3 -m http.server` locally); browsers will not load modules or WebAssembly from a page opened directly from disk.

Used by: `static/html/lista_bin.html`.

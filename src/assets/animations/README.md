Animation asset layout

- `lottie/characters/`
  - one JSON per animal and action, for example `panda-idle.json`, `dog-walk.json`
- `lottie/events/`
  - one JSON per home scene event, for example `studio-read.json`, `outdoor-spring.json`
- `spine/characters/`
  - reserved for future Spine exports such as `.skel`, `.atlas`, `.png`
- `spine/events/`
  - reserved for future Spine scene-event exports

Current runtime:

- The app prefers `svg` and falls back to the built-in SVG rigs
- `lottie-react` is installed and the adapter is ready
- To activate a Lottie asset, mark its entry as `available: true` in `src/animation/assetRegistry.js`

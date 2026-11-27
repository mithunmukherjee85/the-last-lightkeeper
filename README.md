# The Last Lightkeeper — Three.js Prototype 0.1

A lightweight browser-first 3D prototype. This is a first playable greybox, not the finished game.

## What is included
- Third-person exploration on a stylised Pallava-inspired coastal headland
- Square stepped temple-lighthouse silhouette
- Bronze Sun beacon mechanism
- Oil vessel pickup and restoration interaction
- Keyboard movement and mouse-drag camera
- Chapter I objective and simple HUD
- Lightweight geometry and capped pixel ratio for older hardware

## Run locally
You need Node.js 20.19+ or 22.12+.

1. Extract the project folder.
2. Open a terminal in this folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Run in GitHub Codespaces
1. Create a new empty GitHub repository and upload these project files.
2. Open the repository in Codespaces.
3. In the terminal run `npm install` then `npm run dev -- --host 0.0.0.0`.
4. In the Ports tab, open port 5173 in the browser.

Codespaces availability and free quotas depend on your GitHub account. Do not enable paid usage if you want to keep this project free.

## Controls
- WASD / arrow keys: move
- Drag mouse: orbit camera
- Shift: move faster
- E: collect oil / restore beacon

## Next milestone
Replace the placeholder character and environment with authored assets; improve collision and terrain; add touch controls; then publish a lightweight static build with GitHub Pages.

## Notes
- This project uses Three.js and Vite.
- Rendering happens in your browser, not on a cloud GPU.
- The project has no Unity dependency.
- Google Fonts are loaded online; the game still runs if they are unavailable, using fallback fonts.

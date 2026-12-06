# Space Education — Founder Demo

A static navigation prototype, not an official military website or a validated simulation. No external libraries, backend, account, or data collection code is included. All organizations and curriculum mappings are illustrative; questions are generic originals.

## Publish
1. Create a new public GitHub repository (for example `space-education-demo`). Do not reuse the operational tool repository for this demo.
2. Extract the ZIP. Upload the **contents** of this directory into the repository root, retaining folder structure and `.nojekyll`. Commit to `main`.
3. In repository Settings → Pages → Build and deployment, choose Deploy from a branch, `main`, `/(root)`, Save. The published link appears in Pages settings after deployment succeeds.
4. Share `https://YOUR-USERNAME.github.io/space-education-demo/` (replace username/repository as appropriate).

## Local preview
Open the extracted root `index.html` in your browser. All links also work locally. Alternatively, run `python -m http.server 8000` from the extracted directory and open `http://localhost:8000/`.

## Routes (relative to the published repository URL)
- `/home/`: select an organization
- `/unit-a/`: organization-specific tools
- `/unit-a/tools/orbital-elements/`: tool page
- `/unit-a/study/`: study page
- `/unit-a/study/test-1/`: exam practice page

The top-left logo returns home. Tools and Study keep the selected organization. Direct URLs, refresh, and browser back/forward use regular static HTML pages.

## Source files
- `assets/config.js`: institution, tool and practice question data.
- `assets/app.js`: shared rendering templates, navigation, graphics and study pages.
- `assets/style.css`: appearance and responsive layout.
- `build.py`: creates the small HTML route entry files from the configuration. Only needed when adding route IDs; Python 3 and Node.js must be installed for this optional command. Run `python build.py`. Remove old route folders manually if deleting or renaming route IDs.
- `.nojekyll`: tells GitHub Pages to serve the static files without Jekyll.

The prebuilt route folders are already included. No build is required for initial publication. To connect real tools later, replace the preview section in app.js with your validated tool interface; institutional content and public distribution must be authorized separately. Do not upload restricted materials or actual test questions.


test test

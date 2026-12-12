# Austin Ellis · ORNL research

December 2026 update to my research portfolio at the Center for Nanophase Materials Sciences, Oak Ridge National Laboratory.

Open `index.html` in a browser. The site uses plain HTML, CSS and JavaScript with no build step. For a local server run `python3 -m http.server 8000` from this folder and open <http://localhost:8000>.

- [Solution structure](solutions.html) compares simulated neutron pair distributions across three hydroxyl orientations and two isotope substitutions. The curves in `assets/data/liquid.js` are computed from model structures.
- [Acetonitrile on sodium](sodium.html) compares three kinetic networks at 193–423 K. The precomputed results in `assets/data/sodium.js` are surface populations after 24 hours.
- The other studies cover [compressed acetonitrile](high-pressure.html), [alcohol reactions](alcohols.html), [alkali metals and isotope effects](metals.html), [DORTS-9K](benchmark.html) and [simulation methods](methods.html).

Both new comparisons run locally. The existing interactive 3D viewers use [3Dmol.js](https://3dmol.csb.pitt.edu/) from cdnjs. Source Serif 4 and Source Sans 3 load from Google Fonts. An internet connection is needed for these external resources.

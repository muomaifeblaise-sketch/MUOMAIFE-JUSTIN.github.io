# Portfolio site

My personal portfolio (desktop + mobile). Plain HTML, CSS and JavaScript, so there is nothing to build.

## Host it on GitHub Pages

1. Create a new **public** repository on GitHub (name it `YOUR-USERNAME.github.io` to get the address `https://YOUR-USERNAME.github.io/`, or any other name to get `https://YOUR-USERNAME.github.io/REPO-NAME/`).
2. Upload this folder's contents to the repository root, so `index.html` sits at the top level. From a terminal inside this folder:

   ```
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git
   git push -u origin main
   ```

   (The GitHub website only accepts about 100 files per drag-and-drop, and this site has more, so use the commands above or GitHub Desktop.)
3. In the repository go to **Settings, Pages**, set **Source** to **Deploy from a branch**, choose branch **main** and folder **/ (root)**, then **Save**.
4. Wait a minute or two. The live address appears at the top of that Pages screen.

## Run it locally

Open it over http, not by double-clicking the file (the 3D cards need it):

```
python -m http.server 8000
```

Then visit http://localhost:8000.

## Notes

- `demos/` holds only the preview pages the Work section opens, not the full project source.
- `.nojekyll` tells GitHub Pages to serve the files exactly as they are.
- Fonts and a few helper scripts load from Google Fonts and cdnjs, so the site needs an internet connection.

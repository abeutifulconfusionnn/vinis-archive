[README.md](https://github.com/user-attachments/files/36940647/README.md)
# Vini's Archive

A React + TypeScript + Vite portfolio site with Tailwind CSS and Lucide icons.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Add your photographs

Open the site and select **CMS** in the top navigation. Edit a project and use **Upload Real Photo**. The archive is saved in the browser's localStorage. Export a JSON backup regularly. Large image uploads may exceed browser storage limits; resize photographs before uploading.

The initial archive includes original SVG placeholder artwork. Replace these with your own photographs in the CMS before publishing. The source references local image filenames such as `4.png`; no separate photo files were included with the supplied TSX.

## Fonts

Futura and Avant Garde are specified as preferred display fonts, with system fallbacks. They are not bundled because no licensed font files were supplied. Add properly licensed webfont files if you own them.

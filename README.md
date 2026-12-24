# Halo: A portfolio where your name glows behind your head

Five complete pages for a designer or developer portfolio: Home, Work, Case study, About and Contact. On the home page the owner’s name glows as a giant LED dot matrix behind their portrait; the portrait is cut out of its studio backdrop live in a canvas (backdrop modelled per row and flood-filled from the edges, edges feathered), so the head overlaps the sign. Dots swell under the cursor and a scan line sweeps the letters. A statement lights word by word as you scroll, selected work shows a following "View case" bubble, the project index sends a tilting preview after the cursor, the case study has a process line that fills as you read and a draggable sketch-versus-shipped comparison, About stands the cut-out on a turning disc with skills orbiting, and Contact copies the email in one click and rolls the budget as you drag. Dark by default with a light option. Demo photography (Unsplash) replaceable through one photos option. Zero dependencies.

Live demos of every component, with a colour picker: **[motionmart.store/p/halo](https://motionmart.store/p/halo)**

Comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS, Motion. Zero dependencies. MIT licensed.

## Pages

| Page | What it does |
|---|---|
| [Home](https://motionmart.store/p/halo/halo-home) | Your name glows as a giant LED dot matrix behind your portrait, cut out of its backdrop live, so your head overlaps the sign; dots swell under the cursor. |
| [Work](https://motionmart.store/p/halo/halo-work) | Hover a project and its preview follows the cursor on a spring, tilting with your speed and swapping as you move between rows. |
| [Case study](https://motionmart.store/p/halo/halo-case) | Drag the divider to compare the first paper sketch with the shipped screen, while the process line fills as you read. |
| [About](https://motionmart.store/p/halo/halo-about) | The cut-out portrait stands on a slowly turning disc of colour with skills orbiting behind, and the experience timeline draws itself down the page. |
| [Contact](https://motionmart.store/p/halo/halo-contact) | The email is the headline and copies in one click; the budget figure rolls as you drag and availability fills month by month. |

Each one has its own live demo on the store; click its name.

## Use it

Every component is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the component folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and open index.html. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

With the shadcn CLI:

```bash
npx shadcn@latest add https://motionmart.store/r/halo-home.json
```

## Colour

The default accent is `#ff7a1a`. Set `--halo-accent` (and `--halo-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --halo-accent: #ff4a3d;
}
```

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Halo is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.

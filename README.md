# Dairy Milk — A 3D Chocolate Experience

An animated, interactive 3D showcase of chocolate bar variants, built with Next.js, React Three Fiber and Framer Motion.

**Project page:** [amitprajapati.co.in/projects/3d-chocolate-showcase](https://amitprajapati.co.in/projects/3d-chocolate-showcase)

[![3D Chocolate Showcase: 3D hero, nine variants, tear & snap and mobile](https://amitprajapati.co.in/images/projects/3d-chocolate-showcase/thumbnail.webp)](https://amitprajapati.co.in/projects/3d-chocolate-showcase)

## Features

- **3D hero.** A floating chocolate bar that follows the pointer, with chocolate chunks orbiting it, sparkles and contact shadows.
- **Variant showcase.** Spin through 9 variants: Classic, Silk, Bubbly, Fruit & Nut, Roast Almond, Crackle, Oreo, Hazelnut and Mousse. You can drag to rotate the bar.
- **Break scene.** As you scroll, the bar breaks apart into separate pieces.
- **Collection grid.** Cards tilt in 3D, catch a moving shine, and jump to that variant in the showcase.
- **Procedural wrappers.** The wrapper artwork is drawn on a canvas at runtime (foil gradients, gold lettering, fonts), so there are no texture image files to load.
- **Developer credit.** A popup with contact details, read from `components/developer-intro/developer.js`.

## Screenshots

| | |
| --- | --- |
| <img src="https://amitprajapati.co.in/images/projects/3d-chocolate-showcase/hero.webp" alt="3D hero" width="420"><br>3D hero | <img src="https://amitprajapati.co.in/images/projects/3d-chocolate-showcase/variants.webp" alt="Variant showcase" width="420"><br>Variant showcase |
| <img src="https://amitprajapati.co.in/images/projects/3d-chocolate-showcase/collection.webp" alt="Collection grid" width="420"><br>Collection grid | <img src="https://amitprajapati.co.in/images/projects/3d-chocolate-showcase/tear-open.webp" alt="Tear open" width="420"><br>Tear open |
| <img src="https://amitprajapati.co.in/images/projects/3d-chocolate-showcase/snap.webp" alt="Snap" width="420"><br>Snap | <img src="https://amitprajapati.co.in/images/projects/3d-chocolate-showcase/story.webp" alt="Story" width="420"><br>Story |
| <img src="https://amitprajapati.co.in/images/projects/3d-chocolate-showcase/mobile.webp" alt="Mobile" width="420"><br>Mobile | |

## Tech stack

| Area      | Library                                         |
| --------- | ----------------------------------------------- |
| Framework | [Next.js](https://nextjs.org) 16 (App Router), React 19 |
| 3D        | [three.js](https://threejs.org), [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber), [@react-three/drei](https://github.com/pmndrs/drei) |
| Animation | [Framer Motion](https://motion.dev)             |

## Getting started

```bash
npm install
npm run dev        # http://localhost:5003
```

Production build:

```bash
npm run build
npm start          # http://localhost:5003
```

## Project structure

```
app/                    App Router entry (layout, page, icons, manifest, global styles)
components/             Page sections: Hero, Showcase, BreakSection, Collection, Story, Footer…
components/three/       3D scenes and models (HeroScene, ShowcaseScene, BreakScene, Wrapper3D, Chunk, Lights)
components/developer-intro/  Developer credit popup
lib/variants.js         Variant data (names, taglines, colours)
lib/textures.js         Canvas-drawn wrapper textures
lib/fonts.js            next/font setup
public/                 Static images and PWA icons
```

To add or change a variant, edit `lib/variants.js`. The 3D wrappers and the collection cards are generated from that file.

## Author

**Amit Prajapati**: [amitprajapati.co.in](https://amitprajapati.co.in/) · [LinkedIn](https://www.linkedin.com/in/itsamitprajapati/)

## Disclaimer

This is a non-commercial portfolio and concept project. "Cadbury" and "Dairy Milk" are trademarks of their respective owners. This project is not affiliated with or endorsed by them.

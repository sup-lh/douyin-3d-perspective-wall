# 3D Perspective Portfolio Wall · 3D 透视作品墙 × 动态扩散

A standalone interactive web showcase inspired by **Baked Design** (`baked.design`) and distilled from Douyin creator **海明Dev** (*「12 月审美积累 | 高级感设计」*):

> 「3D 透视网格再加上作品墙，整个页面非常吸引人，我们再加上一个动态扩散，让整个页面炸开。」

## Three-Layer Recipe

| Stage | Layer | What It Does |
| :---: | :--- | :--- |
| **01** | **3D 透视网格 (`Perspective Grid`)** | 6-column staggered masonry lattice rendered inside a `perspective(1250px)` 3D plane with pointer parallax tilt and centered `Book a call` pill. |
| **02** | **潮流作品墙 (`Infinite Bento Wall`)** | 24 self-contained bespoke graphic, industrial 3D, UI, and typography tiles with click-to-inspect case study modals. |
| **03** | **动态扩散 (`3D Explode`)** | Mouse wheel, scrub slider, `Space` key, or button click drives a nonlinear 3D Z-axis radial explosion (`translate3d` + `rotateX/Y` + opacity falloff), seamlessly revealing the studio hero underneath. |

## Interactions & Shortcuts

- **Mouse move**: Gentle 3D spatial tilt parallax
- **Scroll wheel / Range slider / `Space`**: Smoothly explode or implode the 3D portfolio wall (`0% → 100%`)
- **Click any tile**: Open case study preview modal
- **`1` / `2` / `3`**: Step live across the 3-stage recipe (`透视网格` → `作品墙` → `动态扩散`)

## Local Development & Build

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Type-check and build production bundle
npm run preview  # Preview production build
```

## Notes

- [docs/design-notes.md](./docs/design-notes.md) — Source reference, spatial math, and motion architecture.

# Design & Engineering Notes — 3D Perspective Wall × Dynamic Explode

- **Douyin Reference**: 海明Dev — *12 月审美积累 | 高级感设计* (`https://v.douyin.com/nVwSOJFFoHo/`)
- **Visual Inspiration**: Baked Design (`https://baked.design/`)
- **Verbatim Quote**: 「3D 透视网格再加上作品墙，整个页面非常吸引人，我们再加上一个动态扩散，让整个页面炸开。」

## Spatial Motion Formula

Each tile at grid position `(col, row)` computes its radial vector away from the wall center `(2.5, 1.5)`:

- `dx = col - 2.5`, `dy = row - 1.5`, `dist = hypot(dx, dy) + 0.35`
- Nonlinear explosion easing `p = explode ** 1.15`
- Translation: `translate3d(dx * p * 310 * (0.75 + dist * 0.14), dy * p * 230 * (0.75 + dist * 0.14), p * (480 + dist * 220))`
- Outer tiles accelerate radially faster and fly past the perspective camera (`perspective: 1250px`), fading smoothly while the calm editorial studio hero scales in from `0.92 → 1.0`.

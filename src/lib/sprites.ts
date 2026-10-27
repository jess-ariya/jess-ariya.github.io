// Pixel sprites from the pixel-edition style guide. Each rect is [x, y, w, h, fill] in sprite pixels;
// <Sprite> draws them at a whole-number scale with crisp edges.
export type Rect = [number, number, number, number, string];
export interface SpriteDef { w: number; h: number; rects: (colour?: string) => Rect[] }

const ink = '#2B2A26', orange = '#E8873A', skin = '#E9C9A9', wood = '#8C6446', woodDark = '#6B4A33', sea = '#9DB3B5';

const fishBody: Rect[] = [
  [4, 0, 4, 1, orange], [3, 1, 7, 1, orange], [3, 2, 5, 1, orange], [9, 2, 2, 1, orange],
  [2, 3, 10, 1, orange], [3, 4, 8, 1, orange], [3, 5, 7, 1, orange], [4, 6, 4, 1, orange],
];
const fishShading: Rect[] = [[5, 1, 3, 1, '#F4B27A'], [5, 4, 3, 1, '#C9691F'], [8, 2, 1, 1, ink]];

export const sprites = {
  // 12×7, two tail frames: fanned out, then pinched in.
  fishA: { w: 12, h: 7, rects: () => [...fishBody, [0, 1, 1, 1, orange], [0, 2, 2, 3, orange], [0, 5, 1, 1, orange], ...fishShading] },
  fishB: { w: 12, h: 7, rects: () => [...fishBody, [1, 2, 1, 1, orange], [0, 3, 2, 1, orange], [1, 4, 1, 1, orange], ...fishShading] },
  // 26×15: Jesslyn, ponytail out the back, rowing.
  rower: {
    w: 26, h: 15,
    rects: () => [
      [11, 0, 4, 1, ink], [10, 1, 1, 2, ink], [8, 1, 2, 1, ink], [7, 2, 2, 1, ink], [7, 3, 1, 1, ink],
      [11, 1, 4, 3, skin], [11, 1, 2, 1, ink], [14, 2, 1, 1, ink],
      [11, 4, 4, 1, orange], [10, 5, 6, 4, orange], [16, 6, 2, 1, skin],
      [2, 9, 22, 1, woodDark], [3, 10, 20, 1, wood], [4, 11, 18, 1, wood], [5, 12, 16, 1, wood], [7, 13, 12, 1, wood],
      [17, 7, 1, 1, woodDark], [18, 8, 1, 1, woodDark], [19, 9, 1, 1, woodDark], [20, 10, 1, 1, woodDark],
      [21, 11, 1, 1, woodDark], [22, 12, 1, 1, woodDark], [22, 13, 3, 2, woodDark],
    ],
  },
  // 9×6: the little boat on the nav channel, with Jesslyn's hair and ponytail.
  miniboat: {
    w: 9, h: 6,
    rects: () => [[4, 0, 2, 1, ink], [3, 0, 1, 2, ink], [4, 1, 2, 1, skin], [3, 2, 4, 2, orange], [0, 4, 9, 1, wood], [1, 5, 7, 1, wood]],
  },
  cloud: {
    w: 16, h: 5,
    rects: () => [[5, 0, 5, 1, '#E6E4DE'], [3, 1, 9, 1, '#E6E4DE'], [1, 2, 14, 1, '#E6E4DE'], [0, 3, 16, 2, '#E6E4DE']],
  },
  // 10×5: a case study's island, tinted in its accent, on a strip of sea.
  island: {
    w: 10, h: 5,
    rects: (c = '#A9C178') => [[3, 1, 4, 1, c], [2, 2, 6, 1, c], [1, 3, 8, 1, c], [0, 4, 10, 1, sea]],
  },
} satisfies Record<string, SpriteDef>;

export type SpriteName = keyof typeof sprites;

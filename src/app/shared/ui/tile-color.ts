/** Tile colours for categories without an image (picked by id, so a category keeps its colour). */
const TILE_COLORS = ['#5c6bc0', '#ec407a', '#26a69a', '#ff7043', '#7e57c2', '#42a5f5', '#8d6e63', '#66bb6a', '#ffa726', '#ab47bc'];

export function tileColor(id: number): string {
  return TILE_COLORS[Math.abs(id || 0) % TILE_COLORS.length];
}

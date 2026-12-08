/* Valmiit motiivit (konsepti B, ADR-002). Pidetään erillisenä datana, jotta laskenta
   ja käyttöliittymä käyttävät samaa määrittelyä. "#" = väritetty ruutu, "." = ei muutu. */
export const MOTIFS = [
  {
    id: "tahti",
    name: "Tähti",
    rows: ["....#....", "....#....", "...###...", "#########", ".#######.", "..#####..", "..##.##..", ".##...##.", ".#.....#."]
  },
  {
    id: "vinoruutu",
    name: "Vinoruutu",
    rows: ["...#...", "..###..", ".#####.", "#######", ".#####.", "..###..", "...#..."]
  },
  { id: "reunus", name: "Reunus", rows: ["#"], fullWidth: true },
  { id: "risti", name: "Risti", rows: [".#.", "###", ".#."] }
];

export function getMotif(id) {
  return MOTIFS.find((motif) => motif.id === id);
}

export const COLORS = [
  'black', 'brown', 'red', 'orange', 'yellow',
  'green', 'blue', 'violet', 'grey', 'white'
] as const;

type Color = typeof COLORS[number];

export const colorCode = (color: Color) => COLORS.indexOf(color);

export function decodedValue(colors: Color[]): number {
  const codes: number[] = [];
  colors.forEach(color => codes.push(colorCode(color)));
  return Number(`${codes[0]}${codes[1]}`);
}


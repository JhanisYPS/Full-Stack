export const COLORS = [
  'black',
  'brown',
  'red',
  'orange',
  'yellow',
  'green',
  'blue',
  'violet',
  'grey',
  'white'
] as const;


type Color = typeof COLORS[number];

export const colorCode = (color: Color) =>  COLORS.indexOf(color);

export const decode = (colors: Color[]) => {
  const codes: number[] = [];
  colors.forEach(
    color => codes.push(colorCode(color))
  );
  return codes;
};

  
export const decodedResistorValue = (colors: Color[]) => {
  const decodes: number[] = decode(colors);
  const zeros: string = '0'.repeat(decodes[2]);
  const value: string = `${decodes[0]}${decodes[1]}`+`${zeros}` ;
  const result: string = metric(value)
  return result
};

export const metric = (value: string) => {
  const giga = value.replace(/000000000$/," gigaohms")
  const mega = value.replace(/000000$/," megaohms")
  const kilo = value.replace(/000$/," kiloohms")

  if (giga !== value) {
    return giga
  } 
  else if (mega !== value){
    return mega
  }
  else if (kilo !== value){
    return kilo
  }
  else {
    return Number(value) +" ohms"
  }
}
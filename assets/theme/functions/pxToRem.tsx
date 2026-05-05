/**
  The pxToRem() function helps you to convert a px unit into a rem unit, 
 */

function pxToRem(number: number | string, baseNumber = 16) {
  const numericValue = typeof number === "string" ? Number.parseFloat(number) : number;
  return `${numericValue / baseNumber}rem`;
}

export default pxToRem;

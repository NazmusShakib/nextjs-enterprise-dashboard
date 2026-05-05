/**
  The linearGradient() function helps you to create a linear gradient color background
 */

function tripleLinearGradient(
  color: string,
  colorState: string,
  colorStateSecondary: string,
  angle: number | string = 310
) {
  return `linear-gradient(${angle}deg, ${color}, ${colorState}, ${colorStateSecondary})`;
}

export default tripleLinearGradient;

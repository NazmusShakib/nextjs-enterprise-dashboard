import Avatar from "@mui/material/Avatar";
import { styled } from "@mui/material/styles";

type VuiAvatarOwnerState = {
  shadow: "none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "inset";
  bgColor: string;
  size: "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
};

export default styled(Avatar)<{ ownerState: VuiAvatarOwnerState }>(({ theme, ownerState }) => {
  const { palette, functions, typography, boxShadows } = theme;
  const { shadow, bgColor, size } = ownerState;

  const { gradients, transparent } = palette;
  const { pxToRem, linearGradient } = functions;
  const { size: fontSize, fontWeightBold } = typography;

  // backgroundImage value
  const gradientKey = bgColor as keyof typeof gradients;
  const backgroundValue =
    bgColor === "transparent" || !gradients[gradientKey]
      ? transparent.main
      : linearGradient(gradients[gradientKey].main, gradients[gradientKey].state);

  // size value
  let sizeValue;

  switch (size) {
    case "xs":
      sizeValue = {
        width: pxToRem(24),
        height: pxToRem(24),
        fontSize: fontSize.xs,
      };
      break;
    case "sm":
      sizeValue = {
        width: pxToRem(36),
        height: pxToRem(36),
        fontSize: fontSize.sm,
      };
      break;
    case "lg":
      sizeValue = {
        width: pxToRem(58),
        height: pxToRem(58),
        fontSize: fontSize.sm,
      };
      break;
    case "xl":
      sizeValue = {
        width: pxToRem(74),
        height: pxToRem(74),
        fontSize: fontSize.regular,
      };
      break;
    case "xxl":
      sizeValue = {
        width: pxToRem(110),
        height: pxToRem(110),
        fontSize: fontSize.regular,
      };
      break;
    default: {
      sizeValue = {
        width: pxToRem(48),
        height: pxToRem(48),
        fontSize: fontSize.regular,
      };
    }
  }

  return {
    background: backgroundValue,
    fontWeight: fontWeightBold,
    boxShadow: shadow === "none" ? "none" : boxShadows[shadow],
    ...sizeValue,
  };
});

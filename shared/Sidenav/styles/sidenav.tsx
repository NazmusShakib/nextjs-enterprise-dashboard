import type { Theme } from "@mui/material/styles";

export default function sidenavLogoLabel(theme: Theme) {
  const { functions, transitions, typography } = theme;

  const { pxToRem } = functions;
  const { fontWeightMedium } = typography;

  return {
    ml: 0.5,
    fontWeight: fontWeightMedium,
    wordSpacing: pxToRem(-1),
    transition: transitions.create("opacity", {
      easing: transitions.easing.easeInOut,
      duration: transitions.duration.standard,
    }),
  };
}

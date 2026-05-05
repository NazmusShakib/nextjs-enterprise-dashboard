import borders from "assets/theme/base/borders";
import pxToRem from "assets/theme/functions/pxToRem";

const { borderWidth } = borders;
const { borderRadius } = borders;

export default {
  defaultProps: {
    disableAutoFocusItem: true,
  },

  styleOverrides: {
    paper: ({ theme }: { theme: any }) => {
      const { palette, boxShadows, typography, functions } = theme;
      const isLightMode = palette.mode === "light";
      const { white, dark, borderCol, gradients } = palette;
      const { lg } = boxShadows;
      const { size } = typography;
      const { linearGradient, rgba } = functions;

      return {
        minWidth: pxToRem(180),
        boxShadow: isLightMode
          ? "0 16px 38px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.72)"
          : lg,
        backdropFilter: isLightMode ? `saturate(180%) blur(${pxToRem(22)})` : "none",
        WebkitBackdropFilter: isLightMode ? `saturate(180%) blur(${pxToRem(22)})` : "none",
        padding: "0 !important",
        fontSize: size.sm,
        color: isLightMode ? dark.main : white.main,
        textAlign: "left",
        border: `${borderWidth[1]} solid ${
          isLightMode ? rgba("#94a3b8", 0.24) : borderCol.navbar
        }`,
        borderRadius: borderRadius.md,
        background: isLightMode
          ? "linear-gradient(180deg, rgba(255, 255, 255, 0.88), rgba(255, 255, 255, 0.72))"
          : linearGradient(gradients.menu.main, gradients.menu.state, gradients.menu.deg),
      };
    },
    list: ({ theme }: { theme: any }) => {
      const { palette, functions } = theme;
      const isLightMode = palette.mode === "light";
      const { white, dark, gradients, transparent } = palette;
      const { linearGradient, rgba } = functions;

      return {
        background: isLightMode
          ? "transparent"
          : linearGradient(gradients.menu.main, gradients.menu.state, gradients.menu.deg),
        "& .MuiMenuItem-root": {
          color: isLightMode ? dark.main : white.main,
          "& .MuiBox-root .MuiTypography-root": {
            color: isLightMode ? dark.main : white.main,
          },
          "&:hover": {
            background: isLightMode ? rgba("#e2e8f0", 0.6) : transparent.main,
          },
        },
      };
    },
  },
};

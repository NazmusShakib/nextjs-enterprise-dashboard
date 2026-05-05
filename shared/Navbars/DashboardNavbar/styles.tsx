import type { Theme } from "@mui/material/styles";

type NavbarOwnerState = {
  transparentNavbar: boolean;
  absolute: boolean;
  light: boolean;
};

type NavbarRowOwnerState = {
  isMini: boolean;
};

function navbar(theme: Theme, ownerState: NavbarOwnerState) {
  const { palette, boxShadows, functions, transitions, breakpoints, borders } = theme;
  const { absolute, light } = ownerState;

  const { dark, white, gradients, borderCol } = palette;
  const isLightMode = palette.mode === "light";
  const navTextColor = isLightMode ? dark.main : white.main;
  const { navbarBoxShadow } = boxShadows;
  const { linearGradient, pxToRem } = functions;
  const { borderRadius } = borders;
  const lightNavbarBackground =
    "linear-gradient(180deg, rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0.52))";

  return {
    width: "100%",
    boxShadow: absolute
      ? "none"
      : isLightMode
        ? "0 12px 24px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.75)"
        : navbarBoxShadow,
    backdropFilter: isLightMode ? `saturate(180%) blur(${pxToRem(28)})` : `blur(${pxToRem(42)})`,
    WebkitBackdropFilter: isLightMode
      ? `saturate(180%) blur(${pxToRem(28)})`
      : `blur(${pxToRem(42)})`,
    backgroundColor: isLightMode ? "rgba(255, 255, 255, 0.58) !important" : "rgba(6, 11, 38, 0.72) !important",
    backgroundImage: isLightMode
      ? `${lightNavbarBackground} !important`
      : `${linearGradient(gradients.navbar.main, gradients.navbar.state, gradients.navbar.deg)} !important`,

    color: light ? white.main : navTextColor,
    top: absolute ? 0 : pxToRem(12),
    minHeight: pxToRem(75),
    display: "block",
    alignItems: "center",

    borderRadius: borderRadius.xl,
    border: absolute
      ? "none"
      : isLightMode
        ? "1px solid rgba(148, 163, 184, 0.24)"
        : `1px solid ${borderCol.navbar}`,
    padding: absolute ? `${pxToRem(8)} ${pxToRem(16)}` : pxToRem(8),
    zIndex: 1100,

    "& > *": {
      transition: transitions.create("all", {
        easing: transitions.easing.easeInOut,
        duration: transitions.duration.standard,
      }),
    },

    "& .MuiToolbar-root": {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: pxToRem(16),
      minHeight: `${pxToRem(56)} !important`,
      padding: `${pxToRem(4)} ${pxToRem(12)}`,

      [breakpoints.up("sm")]: {
        padding: `${pxToRem(4)} ${pxToRem(16)}`,
      },
    },
  };
}

const navbarContainer = ({ breakpoints }: Theme) => ({
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  pt: 0.5,
  pb: 0.5,

  [breakpoints.up("md")]: {
    flexWrap: "nowrap",
    paddingTop: 0,
    paddingBottom: 0,
  },
});

const navbarRow = ({ breakpoints, palette: { white, dark, mode } }: Theme, { isMini }: NavbarRowOwnerState) => ({
  ...(mode === "light" ? { color: dark.main } : null),
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: isMini ? "100%" : "auto",
  "&.MuiBox-root": {
    "& nav": {
      "& ol": {
        "& li": {
          "&.MuiBreadcrumbs-li": {
            "& a": {
              "& span": {
                color: mode === "light" ? dark.main : white.main,
              },
            },
          },
          "&.MuiBreadcrumbs-li span.MuiTypography-button": {
            color: mode === "light" ? dark.main : white.main,
          },
          "&.MuiBreadcrumbs-separator": {
            color: mode === "light" ? dark.main : white.main,
          },
        },
      },
    },
  },
  "& h6": {
    color: mode === "light" ? dark.main : "rgb(255,255,255)",
  },

  [breakpoints.up("md")]: {
    justifyContent: isMini ? "space-between" : "stretch",
    width: isMini ? "100%" : "auto",
  },

  [breakpoints.up("xl")]: {
    justifyContent: "stretch !important",
    width: "auto !important",
  },
});

const navbarIconButton = ({ typography: { size }, breakpoints, palette: { white, dark, mode } }: Theme) => ({
  px: 0.75,

  "& .material-icons, .material-icons-round, svg": {
    fontSize: `${size.regular} !important`,
    color: mode === "light" ? dark.main : white.main,
  },

  "& .MuiTypography-root": {
    display: "none",
    color: mode === "light" ? dark.main : white.main,

    [breakpoints.up("sm")]: {
      display: "inline-block",
      lineHeight: 1.2,
      ml: 0.5,
    },
  },
});

const navbarMobileMenu = ({ breakpoints, palette: { white, dark, mode } }: Theme) => ({
  display: "inline-block",
  lineHeight: 0,
  color: mode === "light" ? dark.main : white.main,

  [breakpoints.up("xl")]: {
    display: "none",
  },
});

export { navbar, navbarContainer, navbarRow, navbarIconButton, navbarMobileMenu };

import Drawer from "@mui/material/Drawer";
import { styled } from "@mui/material/styles";
import linearGradient from "assets/theme/functions/linearGradient";

export default styled(Drawer)(({ theme, ownerState }) => {
  const { palette, boxShadows, transitions, breakpoints, functions, borders } = theme;
  const { transparentSidenav, miniSidenav } = ownerState;

  const sidebarWidth = 250;
  const { transparent, gradients, mode } = palette;
  const { xxl } = boxShadows;
  const { pxToRem, rgba } = functions;
  const { borderRadius } = borders;
  const isLightMode = mode === "light";

  // styles for the sidenav when miniSidenav={false}
  const drawerOpenStyles = () => ({
    transform: "translateX(0)",
    transition: transitions.create("transform", {
      easing: transitions.easing.sharp,
      duration: transitions.duration.shorter,
    }),

    [breakpoints.up("xl")]: {
      boxShadow: transparentSidenav ? "none" : xxl,
      marginBottom: transparentSidenav ? 0 : "inherit",
      left: "0",
      width: sidebarWidth,
      overflowX: "hidden",
      transform: "translateX(0)",
      transition: transitions.create(["width", "background-color"], {
        easing: transitions.easing.sharp,
        duration: transitions.duration.enteringScreen,
      }),
    },
  });

  // styles for the sidenav when miniSidenav={true}
  const drawerCloseStyles = () => ({
    transform: `translateX(${pxToRem(-320)})`,
    transition: transitions.create("transform", {
      easing: transitions.easing.sharp,
      duration: transitions.duration.shorter,
    }),

    [breakpoints.up("xl")]: {
      boxShadow: transparentSidenav ? "none" : xxl,
      marginBottom: transparentSidenav ? 0 : "inherit",
      left: "0",
      width: pxToRem(96),
      overflowX: "hidden",
      transform: "translateX(0)",
      transition: transitions.create(["width", "background-color"], {
        easing: transitions.easing.sharp,
        duration: transitions.duration.shorter,
      }),
    },
  });

  return {
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 1200,
    "& .MuiDrawer-paper": {
      position: "fixed",
      top: 0,
      left: 0,
      boxShadow: isLightMode
        ? "0 22px 48px rgba(15, 23, 42, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.76)"
        : xxl,
      border: "none",
      overflowX: "hidden",
      overflowY: "auto",
      background: isLightMode
        ? transparentSidenav
          ? "linear-gradient(180deg, rgba(255, 255, 255, 0.74), rgba(246, 250, 255, 0.64))"
          : "linear-gradient(180deg, rgba(255, 255, 255, 0.86), rgba(244, 248, 255, 0.76))"
        : transparentSidenav
          ? transparent.main
          : linearGradient(gradients.sidenav.main, gradients.sidenav.state, gradients.sidenav.deg),
      backdropFilter: isLightMode ? "saturate(185%) blur(26px)" : transparentSidenav ? "unset" : "blur(120px)",
      WebkitBackdropFilter: isLightMode
        ? "saturate(185%) blur(26px)"
        : transparentSidenav
          ? "unset"
          : "blur(120px)",
      borderColor: isLightMode ? rgba("#94a3b8", 0.2) : "transparent",
      borderStyle: "solid",
      borderWidth: isLightMode ? "1px" : 0,
      borderRadius: borderRadius.xl,
      "&::before": isLightMode
        ? { content: "none" }
        : {
            content: "\"\"",
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            borderRadius: "inherit",
            background: "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0))",
          },
      "&::-webkit-scrollbar": {
        width: pxToRem(8),
      },
      "&::-webkit-scrollbar-track": {
        background: "transparent",
      },
      "&::-webkit-scrollbar-thumb": {
        background: isLightMode
          ? "linear-gradient(180deg, rgba(125, 149, 183, 0.62), rgba(100, 116, 139, 0.36))"
          : rgba("#ffffff", 0.22),
        borderRadius: pxToRem(16),
      },
      ...(miniSidenav ? drawerCloseStyles() : drawerOpenStyles()),
    },
  };
});

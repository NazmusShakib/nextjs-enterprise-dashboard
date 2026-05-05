import Drawer from "@mui/material/Drawer";
import { styled } from "@mui/material/styles";

export default styled(Drawer)(({ theme, ownerState }) => {
  const { boxShadows, functions, transitions, palette } = theme;
  const { openConfigurator } = ownerState;
  const { gradients } = palette;
  const { lg } = boxShadows;
  const { pxToRem, linearGradient, rgba } = functions;
  const configuratorWidth = 360;
  const isLightMode = palette.mode === "light";

  return {
    "& .MuiDrawer-paper": {
      width: configuratorWidth,
      maxWidth: "100vw",
      left: "initial",
      right: openConfigurator ? 0 : pxToRem(-configuratorWidth),
      height: "100vh",
      margin: 0,
      padding: `0 ${pxToRem(10)}`,
      borderRadius: 0,
      border: 0,
      boxShadow: isLightMode
        ? "0 18px 44px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.7)"
        : lg,
      overflowY: "auto",
      backdropFilter: isLightMode ? `saturate(180%) blur(${pxToRem(28)})` : `blur(${pxToRem(42)})`,
      WebkitBackdropFilter: isLightMode
        ? `saturate(180%) blur(${pxToRem(28)})`
        : `blur(${pxToRem(42)})`,
      background: isLightMode
        ? "linear-gradient(180deg, rgba(255, 255, 255, 0.84), rgba(255, 255, 255, 0.64))"
        : linearGradient(gradients.sidenav.main, gradients.sidenav.state, gradients.sidenav.deg),
      borderLeft: isLightMode ? `1px solid ${rgba("#94a3b8", 0.24)}` : 0,
      transition: transitions.create("right", {
        easing: transitions.easing.sharp,
        duration: transitions.duration.short,
      }),
    },
  };
});

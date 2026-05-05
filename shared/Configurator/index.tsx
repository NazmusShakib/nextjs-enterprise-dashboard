import { useEffect, useRef, useState } from "react";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import type { Theme } from "@mui/material/styles";
import { MdClose } from "react-icons/md";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";
import VuiButton from "components/VuiButton";
import VuiSwitch from "components/VuiSwitch";
import ConfiguratorRoot from "shared/Configurator/ConfiguratorRoot";
import {
  setColorMode,
  useVisionUIController,
  setFixedNavbar,
  setOpenConfigurator,
  setSidenavColor,
  setTransparentSidenav,
} from "context";

function Configurator() {
  const [controller, dispatch] = useVisionUIController();
  const { openConfigurator, transparentSidenav, fixedNavbar, sidenavColor, colorMode } = controller;
  const [disabled, setDisabled] = useState(false);
  const sidenavColors = ["primary", "info", "success", "warning", "error"];
  const drawerPaperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleDisabled() {
      setDisabled(window.innerWidth <= 1200);
    }

    handleDisabled();
    window.addEventListener("resize", handleDisabled);
    return () => window.removeEventListener("resize", handleDisabled);
  }, []);

  useEffect(() => {
    if (!openConfigurator) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;

      if (!target) {
        return;
      }

      if (target.closest('[aria-label="Open settings"]')) {
        return;
      }

      if (drawerPaperRef.current?.contains(target)) {
        return;
      }

      setOpenConfigurator(dispatch, false);
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [dispatch, openConfigurator]);

  const closeConfigurator = () => setOpenConfigurator(dispatch, false);
  const setTransparent = () => setTransparentSidenav(dispatch, true);
  const setOpaque = () => setTransparentSidenav(dispatch, false);
  const toggleFixedNavbar = () => setFixedNavbar(dispatch, !fixedNavbar);
  const setDarkMode = () => setColorMode(dispatch, "dark");
  const setLightMode = () => setColorMode(dispatch, "light");

  const sidenavTypeButtonStyles = ({
    functions: { pxToRem },
    boxShadows: { buttonBoxShadow },
  }: Theme) => ({
    height: pxToRem(42),
    boxShadow: buttonBoxShadow.main,
    "&:hover, &:focus": {
      opacity: 1,
    },
  });

  return (
    <ConfiguratorRoot
      variant="permanent"
      ownerState={{ openConfigurator }}
      PaperProps={{ ref: drawerPaperRef }}
    >
      <VuiBox
        display="flex"
        justifyContent="space-between"
        alignItems="flex-start"
        pt={3}
        pb={0.8}
        px={3}
      >
        <VuiBox>
          <VuiTypography color="white" variant="h5" fontWeight="bold">
            Vision UI Configurator
          </VuiTypography>
          <VuiTypography variant="body2" color="text" fontWeight="regular">
            See your dashboard options.
          </VuiTypography>
        </VuiBox>
        <IconButton
          size="small"
          aria-label="Close configurator"
          onClick={closeConfigurator}
          sx={{ color: "white.main", mt: 0.5 }}
        >
          <MdClose size={22} />
        </IconButton>
      </VuiBox>

      <Divider sx={{ opacity: 0.6 }} />

      <VuiBox pt={1.25} pb={3} px={3}>
        <VuiTypography variant="h6" color="white">
          Sidenav Colors
        </VuiTypography>
        <VuiBox mt={1} mb={3}>
          {sidenavColors.map((color) => (
            <IconButton
              key={color}
              aria-label={`Use ${color} sidenav color`}
              onClick={() => setSidenavColor(dispatch, color)}
              sx={({
                borders: { borderWidth },
                palette: { white, dark, gradients },
                functions: { linearGradient },
                transitions,
              }: Theme) => ({
                width: 24,
                height: 24,
                p: 0,
                mr: 1,
                border: `${borderWidth[1]} solid ${
                  sidenavColor === color ? dark.main : white.main
                }`,
                backgroundImage: linearGradient(gradients[color].main, gradients[color].state),
                transition: transitions.create("border-color", {
                  easing: transitions.easing.sharp,
                  duration: transitions.duration.shorter,
                }),
                "&:hover, &:focus": {
                  borderColor: dark.main,
                },
              })}
            />
          ))}
        </VuiBox>

        <VuiBox mb={3} lineHeight={1}>
          <VuiTypography variant="h6" color="white">
            Sidenav Type
          </VuiTypography>
          <VuiTypography variant="button" color="text" fontWeight="regular">
            Choose between transparent and opaque.
          </VuiTypography>
          <VuiBox display="flex" mt={2}>
            <VuiButton
              color="info"
              variant={transparentSidenav ? "contained" : "outlined"}
              onClick={setTransparent}
              disabled={disabled}
              fullWidth
              sx={{ mr: 1, ...sidenavTypeButtonStyles }}
            >
              Transparent
            </VuiButton>
            <VuiButton
              color="info"
              variant={transparentSidenav ? "outlined" : "contained"}
              onClick={setOpaque}
              disabled={disabled}
              fullWidth
              sx={sidenavTypeButtonStyles}
            >
              Opaque
            </VuiButton>
          </VuiBox>
        </VuiBox>

        <VuiBox mb={2} lineHeight={1}>
          <VuiTypography variant="h6" color="white">
            Navbar Fixed
          </VuiTypography>
          <VuiBox mt={1}>
            <VuiSwitch checked={fixedNavbar} onChange={toggleFixedNavbar} color="info" />
          </VuiBox>
        </VuiBox>

        <VuiBox mb={3} lineHeight={1}>
          <VuiTypography variant="h6" color="white">
            Theme Mode
          </VuiTypography>
          <VuiTypography variant="button" color="text" fontWeight="regular">
            Select light or dark mode.
          </VuiTypography>
          <VuiBox display="flex" mt={2}>
            <VuiButton
              color="info"
              variant={colorMode === "light" ? "contained" : "outlined"}
              onClick={setLightMode}
              fullWidth
              sx={{ mr: 1, ...sidenavTypeButtonStyles }}
            >
              Light
            </VuiButton>
            <VuiButton
              color="info"
              variant={colorMode === "dark" ? "contained" : "outlined"}
              onClick={setDarkMode}
              fullWidth
              sx={sidenavTypeButtonStyles}
            >
              Dark
            </VuiButton>
          </VuiBox>
        </VuiBox>

        <Divider sx={{ opacity: 0.6 }} />

        <VuiBox mt={3}>
          <VuiButton
            component={Link}
            href="https://www.creative-tim.com/product/vision-ui-dashboard-react"
            target="_blank"
            rel="noreferrer"
            color="info"
            variant="contained"
            fullWidth
          >
            Free Download
          </VuiButton>
          <VuiBox mt={2}>
            <VuiButton
              component={Link}
              href="https://www.creative-tim.com/learning-lab/react/quick-start/vision-ui-dashboard/"
              target="_blank"
              rel="noreferrer"
              color="info"
              variant="outlined"
              fullWidth
            >
              View Documentation
            </VuiButton>
          </VuiBox>
        </VuiBox>
      </VuiBox>
    </ConfiguratorRoot>
  );
}

export default Configurator;

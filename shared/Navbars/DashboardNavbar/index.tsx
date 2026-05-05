import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { usePathname } from "next/navigation";
import PropTypes from "prop-types";
import type { Theme } from "@mui/material/styles";
import { useTheme } from "@mui/material/styles";

// @material-ui core components
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Divider from "@mui/material/Divider";
import {
  MdAccountCircle,
  MdHome,
  MdMenu,
  MdMenuOpen,
  MdNotifications,
  MdPayment,
  MdSearch,
  MdSettings,
} from "react-icons/md";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";
import VuiInput from "components/VuiInput";
import Breadcrumbs from "shared/Breadcrumbs";
import {
  navbar,
  navbarContainer,
  navbarRow,
  navbarIconButton,
  navbarMobileMenu,
} from "shared/Navbars/DashboardNavbar/styles";
import {
  useVisionUIController,
  setTransparentNavbar,
  setMiniSidenav,
  setOpenConfigurator,
} from "context";

function DashboardNavbar({ absolute = false, light = false, isMini = false }) {
  const theme = useTheme();
  const isLightMode = theme.palette.mode === "light";
  const menuTitleColor = isLightMode ? "dark" : "white";
  const [notificationsMenu, setNotificationsMenu] = useState<HTMLElement | null>(null);
  const [controller, dispatch] = useVisionUIController();
  const { miniSidenav, transparentNavbar, fixedNavbar, openConfigurator } = controller;
  const pathname = usePathname() || "/";
  const route = pathname.split("/").slice(1);

  useEffect(() => {
    function handleTransparentNavbar() {
      setTransparentNavbar(dispatch, (fixedNavbar && window.scrollY === 0) || !fixedNavbar);
    }

    window.addEventListener("scroll", handleTransparentNavbar);
    handleTransparentNavbar();
    return () => window.removeEventListener("scroll", handleTransparentNavbar);
  }, [dispatch, fixedNavbar]);

  const handleMiniSidenav = () => setMiniSidenav(dispatch, !miniSidenav);
  const handleConfiguratorOpen = () => setOpenConfigurator(dispatch, !openConfigurator);
  const openNotificationsMenu = (event: MouseEvent<HTMLElement>) =>
    setNotificationsMenu(event.currentTarget);
  const closeNotificationsMenu = () => setNotificationsMenu(null);

  const renderNotificationsMenu = (
    <Menu
      anchorEl={notificationsMenu}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      transformOrigin={{ vertical: "top", horizontal: "right" }}
      open={Boolean(notificationsMenu)}
      onClose={closeNotificationsMenu}
      sx={{ mt: 1.5 }}
    >
      <MenuItem onClick={closeNotificationsMenu}>
        <VuiBox display="flex" alignItems="center" gap={1.5}>
          <MdAccountCircle size={22} />
          <VuiBox>
            <VuiTypography variant="button" color={menuTitleColor} fontWeight="medium">
              New message from Laur
            </VuiTypography>
            <VuiTypography display="block" variant="caption" color="text">
              13 minutes ago
            </VuiTypography>
          </VuiBox>
        </VuiBox>
      </MenuItem>
      <Divider sx={{ opacity: 0.6 }} />
      <MenuItem onClick={closeNotificationsMenu}>
        <VuiBox display="flex" alignItems="center" gap={1.5}>
          <MdNotifications size={22} />
          <VuiBox>
            <VuiTypography variant="button" color={menuTitleColor} fontWeight="medium">
              New dashboard notification
            </VuiTypography>
            <VuiTypography display="block" variant="caption" color="text">
              1 day ago
            </VuiTypography>
          </VuiBox>
        </VuiBox>
      </MenuItem>
      <Divider sx={{ opacity: 0.6 }} />
      <MenuItem onClick={closeNotificationsMenu}>
        <VuiBox display="flex" alignItems="center" gap={1.5}>
          <MdPayment size={22} />
          <VuiBox>
            <VuiTypography variant="button" color={menuTitleColor} fontWeight="medium">
              Payment successfully completed
            </VuiTypography>
            <VuiTypography display="block" variant="caption" color="text">
              2 days ago
            </VuiTypography>
          </VuiBox>
        </VuiBox>
      </MenuItem>
    </Menu>
  );

  return (
    <AppBar
      position={absolute ? "absolute" : fixedNavbar ? "sticky" : "static"}
      color="inherit"
      sx={(theme: Theme) => navbar(theme, { transparentNavbar, absolute, light })}
    >
      <Toolbar sx={(theme: Theme) => navbarContainer(theme)}>
        <VuiBox
          color="inherit"
          mb={{ xs: 1, md: 0 }}
          sx={(theme: Theme) => navbarRow(theme, { isMini })}
        >
          <Breadcrumbs
            icon={<MdHome size={16} />}
            title={route[route.length - 1]}
            route={route}
            light={light}
          />
        </VuiBox>
        {isMini ? null : (
          <VuiBox sx={(theme: Theme) => navbarRow(theme, { isMini })}>
            <VuiBox pr={1}>
              <VuiInput
                placeholder="Type here..."
                icon={{ component: <MdSearch size={18} />, direction: "left" }}
                sx={({ breakpoints }: Theme) => ({
                  [breakpoints.down("sm")]: {
                    maxWidth: "80px",
                  },
                  [breakpoints.only("sm")]: {
                    maxWidth: "80px",
                  },
                })}
              />
            </VuiBox>
            <VuiBox display="flex" alignItems="center" color={light ? "white" : "inherit"}>
              <IconButton
                size="small"
                color="inherit"
                sx={navbarMobileMenu}
                onClick={handleMiniSidenav}
              >
                {miniSidenav ? <MdMenuOpen size={22} /> : <MdMenu size={22} />}
              </IconButton>
              <IconButton
                size="small"
                color="inherit"
                sx={navbarIconButton}
                aria-label="Open settings"
                onClick={handleConfiguratorOpen}
              >
                <MdSettings size={19} />
              </IconButton>
              <IconButton
                size="small"
                color="inherit"
                sx={navbarIconButton}
                aria-controls={notificationsMenu ? "notification-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={notificationsMenu ? "true" : undefined}
                aria-label="Open notifications"
                onClick={openNotificationsMenu}
              >
                <MdNotifications size={19} />
              </IconButton>
              {renderNotificationsMenu}
            </VuiBox>
          </VuiBox>
        )}
      </Toolbar>
    </AppBar>
  );
}
DashboardNavbar.propTypes = {
  absolute: PropTypes.bool,
  light: PropTypes.bool,
  isMini: PropTypes.bool,
};

export default DashboardNavbar;

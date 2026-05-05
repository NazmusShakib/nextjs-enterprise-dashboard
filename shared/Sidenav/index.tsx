import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import PropTypes from "prop-types";
import type { Theme } from "@mui/material/styles";
import type { DrawerProps } from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import { MdChevronLeft, MdChevronRight, MdClose } from "react-icons/md";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";
import SidenavCollapse from "shared/Sidenav/SidenavCollapse";
import SidenavRoot from "shared/Sidenav/SidenavRoot";
import sidenavLogoLabel from "shared/Sidenav/styles/sidenav";
import { useVisionUIController, setMiniSidenav, setTransparentSidenav } from "context";
import { SELECTED_APP_STORAGE_KEY } from "lib/navigation/storage-keys";
import {
  parseApplicationKeyFromHref,
  parseApplicationKeyFromPath,
  type ApplicationKey,
} from "lib/navigation/applications";

type SidenavLink = {
  label: string;
  href?: string;
  icon: ReactNode;
  children?: SidenavLink[];
  activeKind?: "application" | "page";
  menuKind?: "default" | "application-group" | "application-item";
};

type SidenavProps = Omit<DrawerProps, "color"> & {
  color?: string;
  brandName: string;
  links: SidenavLink[];
};

const MAX_MENU_DEPTH = 3;
type ActiveVariant = "page" | "application" | "group";
const APPLICATION_LABELS: Record<ApplicationKey, string> = {
  ticket: "Ticket",
  crm: "CRM",
  subscription: "Subscription",
};

function normalizePath(path: string) {
  const normalized = path.replace(/\/+$/, "");
  return normalized || "/";
}

function hasChildren(item: SidenavLink, depth: number) {
  return depth < MAX_MENU_DEPTH && Boolean(item.children?.length);
}

function resolveItemActiveState(
  item: SidenavLink,
  pathname: string,
  currentAppKey: ApplicationKey | null,
  depth = 1
): { active: boolean; variant: ActiveVariant } {
  const currentPath = normalizePath(pathname);
  const pageActive = item.href ? normalizePath(item.href) === currentPath : false;
  const itemAppKey = item.href ? parseApplicationKeyFromHref(item.href) : null;
  const applicationActive =
    item.activeKind === "application" &&
    Boolean(currentAppKey) &&
    Boolean(itemAppKey) &&
    currentAppKey === itemAppKey;

  if (applicationActive) {
    return { active: true, variant: "application" };
  }

  if (pageActive) {
    return { active: true, variant: "page" };
  }

  if (!hasChildren(item, depth)) {
    return { active: false, variant: "group" };
  }

  const childActive = item.children!.some(
    (child) => resolveItemActiveState(child, pathname, currentAppKey, depth + 1).active
  );

  if (childActive) {
    return { active: true, variant: "group" };
  }

  return { active: false, variant: "group" };
}

function collectActiveGroups(
  items: SidenavLink[],
  pathname: string,
  currentAppKey: ApplicationKey | null,
  depth = 1,
  parentKey = "root"
): Record<string, boolean> {
  const activeGroups: Record<string, boolean> = {};

  items.forEach((item, index) => {
    const itemKey = `${parentKey}-${depth}-${index}`;

    if (!hasChildren(item, depth)) {
      return;
    }

    Object.assign(
      activeGroups,
      collectActiveGroups(item.children!, pathname, currentAppKey, depth + 1, itemKey)
    );

    if (
      item.children!.some(
        (child) => resolveItemActiveState(child, pathname, currentAppKey, depth + 1).active
      )
    ) {
      activeGroups[itemKey] = true;
    }
  });

  return activeGroups;
}

function Sidenav({ color = "info", brandName, links, ...rest }: SidenavProps) {
  const [controller, dispatch] = useVisionUIController();
  const { miniSidenav, transparentSidenav } = controller;
  const pathname = usePathname() || "/";
  const currentAppKey = parseApplicationKeyFromPath(pathname);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const currentApplicationLabel = currentAppKey ? APPLICATION_LABELS[currentAppKey] : "Ticket";

  const closeSidenav = () => setMiniSidenav(dispatch, true);
  const toggleMiniSidenav = () => setMiniSidenav(dispatch, !miniSidenav);

  useEffect(() => {
    function handleMiniSidenav() {
      setMiniSidenav(dispatch, window.innerWidth < 1200);
    }

    window.addEventListener("resize", handleMiniSidenav);
    handleMiniSidenav();
    return () => window.removeEventListener("resize", handleMiniSidenav);
  }, [dispatch, pathname]);

  useEffect(() => {
    if (window.innerWidth < 1440) {
      setTransparentSidenav(dispatch, false);
    }
  }, [dispatch]);

  useEffect(() => {
    const activeGroups = collectActiveGroups(links, pathname, currentAppKey);
    setOpenGroups((previousState) => ({
      ...previousState,
      ...activeGroups,
    }));
  }, [currentAppKey, links, pathname]);

  const toggleGroup = (groupKey: string) =>
    setOpenGroups((previousState) => ({
      ...previousState,
      [groupKey]: !previousState[groupKey],
    }));

  const renderLinks = (items: SidenavLink[], depth = 1, parentKey = "group"): ReactNode =>
    items.map((item, index) => {
      const itemKey = `${parentKey}-${depth}-${index}`;
      const { active: itemActive, variant: itemActiveVariant } = resolveItemActiveState(
        item,
        pathname,
        currentAppKey,
        depth
      );
      const itemHasChildren = hasChildren(item, depth);

      if (itemHasChildren) {
        const isOpen = Boolean(openGroups[itemKey]);

        return (
          <SidenavCollapse
            key={itemKey}
            component="button"
            type="button"
            color={color}
            name={item.label}
            icon={item.icon}
            active={itemActive}
            activeVariant={itemActiveVariant}
            menuKind={item.menuKind}
            badgeLabel={item.menuKind === "application-group" ? currentApplicationLabel : undefined}
            open={isOpen}
            expandable
            onClick={() => toggleGroup(itemKey)}
            aria-expanded={isOpen}
            aria-label={`Toggle ${item.label}`}
          >
            <List
              disablePadding
              sx={(theme: Theme) => {
                const { palette, functions } = theme;
                const { info, mode } = palette;
                const { rgba, linearGradient } = functions;
                const isLightMode = mode === "light";

                return {
                  pl: item.menuKind === "application-group" ? 0.8 : 1.5,
                  ...(item.menuKind === "application-group"
                    ? {
                        mx: 1.25,
                        mt: 0.8,
                        mb: 1.05,
                        px: 0.65,
                        pt: 0.7,
                        pb: 0.75,
                        borderRadius: 2.5,
                        border: "1px solid",
                        borderColor: isLightMode ? rgba(info.main, 0.2) : rgba(info.main, 0.25),
                        background: isLightMode
                          ? linearGradient("rgba(255, 255, 255, 0.9)", "rgba(238, 247, 255, 0.74)", 132)
                          : linearGradient("rgba(0, 117, 255, 0.14)", "rgba(0, 117, 255, 0.03)", 132),
                        boxShadow: isLightMode
                          ? `0 10px 22px ${rgba(info.main, 0.12)}`
                          : `0 12px 30px ${rgba(info.main, 0.14)}`,
                      }
                    : null),
                };
              }}
            >
              {renderLinks(item.children!, depth + 1, itemKey)}
            </List>
          </SidenavCollapse>
        );
      }

      return (
        <SidenavCollapse
          key={itemKey}
          component={Link}
          href={item.href || "#"}
          onClick={() => {
            const appKey = item.href ? parseApplicationKeyFromHref(item.href) : null;

            if (appKey) {
              window.localStorage.setItem(SELECTED_APP_STORAGE_KEY, appKey);
            }
          }}
          color={color}
          name={item.label}
          icon={item.icon}
          active={itemActive}
          activeVariant={itemActiveVariant}
          menuKind={item.menuKind}
          noCollapse
        />
      );
    });

  return (
    <SidenavRoot {...rest} variant="permanent" ownerState={{ transparentSidenav, miniSidenav }}>
      <VuiBox
        pt={2}
        pb={0.5}
        px={3}
        textAlign="center"
        sx={{
          overflow: "unset !important",
          position: "relative",
        }}
      >
        <VuiBox
          display={{ xs: "none", xl: "flex" }}
          position="absolute"
          top={12}
          right={miniSidenav ? 8 : 10}
          zIndex={5}
        >
          <IconButton
            size="small"
            onClick={toggleMiniSidenav}
            aria-label={miniSidenav ? "Expand sidebar" : "Collapse sidebar"}
            sx={(theme: Theme) => {
              const { palette, functions } = theme;
              const { mode, white, dark, info } = palette;
              const { rgba, linearGradient } = functions;
              const isLightMode = mode === "light";

              return {
                width: 28,
                height: 28,
                borderRadius: "50%",
                color: isLightMode ? dark.main : white.main,
                border: `1px solid ${isLightMode ? rgba(info.main, 0.25) : rgba(white.main, 0.2)}`,
                background: isLightMode
                  ? linearGradient("rgba(255, 255, 255, 0.92)", "rgba(236, 246, 255, 0.78)", 132)
                  : linearGradient("rgba(255, 255, 255, 0.14)", "rgba(255, 255, 255, 0.04)", 132),
                boxShadow: isLightMode
                  ? `0 8px 18px ${rgba(info.main, 0.18)}`
                  : `0 8px 16px ${rgba("#000000", 0.28)}`,
                "&:hover": {
                  background: isLightMode
                    ? linearGradient("rgba(255, 255, 255, 0.98)", "rgba(224, 240, 255, 0.84)", 132)
                    : linearGradient("rgba(255, 255, 255, 0.2)", "rgba(255, 255, 255, 0.08)", 132),
                },
              };
            }}
          >
            {miniSidenav ? <MdChevronRight size={18} /> : <MdChevronLeft size={18} />}
          </IconButton>
        </VuiBox>
        <VuiBox
          display={{ xs: "block", xl: "none" }}
          position="absolute"
          top={0}
          right={0}
          p={1.625}
          onClick={closeSidenav}
          sx={{ cursor: "pointer" }}
        >
          <VuiTypography variant="h6" color="text">
            <MdClose size={20} />
          </VuiTypography>
        </VuiBox>
        <VuiBox
          component={Link}
          href="/"
          display="flex"
          alignItems="center"
          sx={{ py: 0.5, px: miniSidenav ? 0.5 : 1.25 }}
        >
          <VuiBox
            sx={(theme: Theme) => ({
              ...sidenavLogoLabel(theme),
              display: "flex",
              alignItems: "center",
              margin: "0 auto",
            })}
          >
            <VuiBox
              display="flex"
              sx={(theme: Theme) => ({
                ...sidenavLogoLabel(theme),
                mr: miniSidenav || (miniSidenav && transparentSidenav) ? 0 : 1,
              })}
            >
              <Image
                src="/catena/logo/catena-logo.svg"
                alt={`${brandName} logo`}
                width={170}
                height={25}
                priority
                style={{
                  width: miniSidenav ? 34 : 170,
                  height: 25,
                  objectFit: "contain",
                  transition: "width 200ms ease",
                }}
              />
            </VuiBox>
          </VuiBox>
        </VuiBox>
      </VuiBox>
      <Divider sx={{ opacity: 0.6, mx: 2.5, mt: 0.5 }} />
      <List sx={{ overflowX: "hidden", pb: 2, pt: 0.5 }}>{renderLinks(links)}</List>
    </SidenavRoot>
  );
}
Sidenav.propTypes = {
  color: PropTypes.oneOf(["primary", "secondary", "info", "success", "warning", "error", "dark"]),
  brandName: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default Sidenav;

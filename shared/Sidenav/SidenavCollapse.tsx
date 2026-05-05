import PropTypes from "prop-types";
import type { ReactNode } from "react";
import type { Theme } from "@mui/material/styles";
import Collapse from "@mui/material/Collapse";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Icon from "@mui/material/Icon";
import { MdExpandLess, MdExpandMore } from "react-icons/md";
import VuiBox from "components/VuiBox";
import {
  collapseItem,
  collapseIconBox,
  collapseIcon,
  collapseText,
} from "shared/Sidenav/styles/sidenavCollapse";
import { useVisionUIController } from "context";

type SidenavCollapseProps = {
  color?: string;
  icon: ReactNode;
  name: string;
  badgeLabel?: string;
  children?: ReactNode;
  active?: boolean;
  noCollapse?: boolean;
  open?: boolean;
  expandable?: boolean;
  activeVariant?: "page" | "application" | "group";
  menuKind?: "default" | "application-group" | "application-item";
  component?: any;
  href?: string;
  [key: string]: any;
};

function SidenavCollapse({
  color = "info",
  icon,
  name,
  badgeLabel,
  children = null,
  active = false,
  activeVariant = "page",
  menuKind = "default",
  noCollapse = false,
  open = false,
  expandable = false,
  ...rest
}: SidenavCollapseProps) {
  const [controller] = useVisionUIController();
  const { miniSidenav, transparentSidenav } = controller;

  return (
    <>
      <ListItem component="li" disablePadding>
        <VuiBox
          {...rest}
          sx={(theme: Theme) =>
            collapseItem(theme, { active, transparentSidenav, activeVariant, menuKind })
          }
        >
          <ListItemIcon
            sx={(theme: Theme) =>
              collapseIconBox(theme, { active, transparentSidenav, color, activeVariant, menuKind })
            }
          >
            {typeof icon === "string" ? (
              <Icon sx={(theme: Theme) => collapseIcon(theme, { active, activeVariant, menuKind })}>{icon}</Icon>
            ) : (
              icon
            )}
          </ListItemIcon>

          <ListItemText
            primary={name}
            primaryTypographyProps={{ color: "inherit" }}
            sx={(theme: Theme) => ({
              ...collapseText(theme, { miniSidenav, active, activeVariant, menuKind }),
              ...(badgeLabel && menuKind === "application-group" && !miniSidenav
                ? {
                    mr: expandable ? "5.6rem" : "4.6rem",
                  }
                : null),
            })}
          />
          {badgeLabel && menuKind === "application-group" && !miniSidenav ? (
            <VuiBox
              sx={(theme: Theme) => {
                const { palette, functions } = theme;
                const { info, white, mode } = palette;
                const { rgba, linearGradient } = functions;
                const isLightMode = mode === "light";

                return {
                  position: "absolute",
                  top: "0.35rem",
                  right: expandable ? "2rem" : "0.75rem",
                  px: 1.1,
                  py: 0.28,
                  borderRadius: 99,
                  fontSize: "0.64rem",
                  fontWeight: 700,
                  lineHeight: 1.3,
                  letterSpacing: "0.03em",
                  textTransform: "none",
                  whiteSpace: "nowrap",
                  color: isLightMode ? rgba("#0b376d", 0.98) : white.main,
                  border: `1px solid ${
                    isLightMode ? rgba(info.main, 0.24) : rgba(white.main, 0.28)
                  }`,
                  background: isLightMode
                    ? linearGradient("rgba(255, 255, 255, 0.94)", "rgba(232, 244, 255, 0.9)", 132)
                    : linearGradient("rgba(255, 255, 255, 0.18)", "rgba(255, 255, 255, 0.08)", 130),
                  boxShadow: isLightMode
                    ? `0 6px 14px ${rgba(info.main, 0.16)}`
                    : `0 8px 16px ${rgba("#000000", 0.28)}`,
                };
              }}
            >
              {badgeLabel}
            </VuiBox>
          ) : null}
          {expandable ? (
            <VuiBox sx={{ ml: "auto", color: "inherit", opacity: miniSidenav ? 0 : 1, display: "flex" }}>
              {open ? <MdExpandLess size={18} /> : <MdExpandMore size={18} />}
            </VuiBox>
          ) : null}
        </VuiBox>
      </ListItem>
      {children && (
        <Collapse in={open} unmountOnExit>
          {children}
        </Collapse>
      )}
    </>
  );
}
SidenavCollapse.propTypes = {
  color: PropTypes.oneOf(["info", "success", "warning", "error", "dark"]),
  icon: PropTypes.node.isRequired,
  name: PropTypes.string.isRequired,
  badgeLabel: PropTypes.string,
  children: PropTypes.node,
  active: PropTypes.bool,
  noCollapse: PropTypes.bool,
  open: PropTypes.bool,
  expandable: PropTypes.bool,
  activeVariant: PropTypes.oneOf(["page", "application", "group"]),
  menuKind: PropTypes.oneOf(["default", "application-group", "application-item"]),
};

export default SidenavCollapse;

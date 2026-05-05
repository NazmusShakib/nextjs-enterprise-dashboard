import type { Theme } from "@mui/material/styles";

type CollapseItemOwnerState = {
  active: boolean;
  transparentSidenav: boolean;
  activeVariant: "page" | "application" | "group";
  menuKind: "default" | "application-group" | "application-item";
};

type CollapseIconBoxOwnerState = {
  active: boolean;
  color: string;
  transparentSidenav?: boolean;
  activeVariant: "page" | "application" | "group";
  menuKind: "default" | "application-group" | "application-item";
};

type CollapseIconOwnerState = {
  active: boolean;
  activeVariant: "page" | "application" | "group";
  menuKind: "default" | "application-group" | "application-item";
};

type CollapseTextOwnerState = {
  miniSidenav: boolean;
  active: boolean;
  activeVariant: "page" | "application" | "group";
  menuKind: "default" | "application-group" | "application-item";
};

function collapseItem(theme: Theme, ownerState: CollapseItemOwnerState) {
  const { palette, transitions, breakpoints, boxShadows, borders, functions } = theme;
  const { active, transparentSidenav } = ownerState;
  const { activeVariant, menuKind } = ownerState;

  const { transparent, white, sidenav, dark, info, mode } = palette;
  const { xxl } = boxShadows;
  const { borderRadius } = borders;
  const { pxToRem, rgba, linearGradient } = functions;
  const isLightMode = mode === "light";
  const hoverBackground = isLightMode ? rgba(info.main, 0.14) : rgba(info.main, 0.22);
  const applicationBackground = isLightMode ? rgba(info.main, 0.12) : rgba(info.main, 0.18);
  const groupBackground = isLightMode ? rgba(info.main, 0.08) : rgba(info.main, 0.12);
  const appGroupInactiveBackground = isLightMode
    ? linearGradient("rgba(255, 255, 255, 0.96)", "rgba(236, 246, 255, 0.86)", 132)
    : linearGradient("rgba(19, 74, 153, 0.42)", "rgba(9, 31, 65, 0.4)", 120);
  const appGroupActiveBackground = isLightMode
    ? linearGradient("rgba(224, 240, 255, 0.98)", "rgba(210, 232, 255, 0.9)", 126)
    : linearGradient("rgba(32, 99, 197, 0.5)", "rgba(12, 40, 85, 0.44)", 120);
  const appItemInactiveBackground = isLightMode ? rgba(info.main, 0.035) : rgba(info.main, 0.1);
  const appItemActiveBackground = isLightMode
    ? linearGradient("rgba(220, 237, 255, 0.94)", "rgba(203, 228, 255, 0.84)", 132)
    : linearGradient("rgba(25, 87, 178, 0.46)", "rgba(10, 35, 77, 0.4)", 126);
  const inactiveBackground = transparent.main;
  const inactiveTextColor = isLightMode ? dark.main : white.main;
  const variantActiveBackground =
    activeVariant === "page"
      ? isLightMode
        ? linearGradient("rgba(0, 117, 255, 0.94)", "rgba(45, 139, 252, 0.88)", 118)
        : sidenav.button
      : activeVariant === "application"
        ? applicationBackground
        : groupBackground;
  const isApplicationGroup = menuKind === "application-group";
  const isApplicationItem = menuKind === "application-item";
  const activeTextColor =
    isApplicationGroup || isApplicationItem
      ? isLightMode
        ? rgba("#0b2f5b", 0.98)
        : white.main
      : activeVariant === "page"
        ? white.main
        : isLightMode
          ? info.main
          : rgba(info.main, 0.92);
  const baseBackground = isApplicationGroup
    ? appGroupInactiveBackground
    : isApplicationItem
      ? appItemInactiveBackground
      : inactiveBackground;
  const activeBackground = isApplicationGroup
    ? appGroupActiveBackground
    : isApplicationItem
      ? appItemActiveBackground
      : variantActiveBackground;
  const baseTextColor =
    isApplicationGroup || isApplicationItem
      ? isLightMode
        ? rgba("#123c69", 0.95)
        : rgba(white.main, 0.96)
      : inactiveTextColor;
  const itemWidth = isApplicationItem
    ? `calc(100% - ${pxToRem(44)})`
    : isApplicationGroup
      ? `calc(100% - ${pxToRem(22)})`
      : `calc(100% - ${pxToRem(32)})`;
  const itemMargin = isApplicationItem
    ? `0 ${pxToRem(22)}`
    : isApplicationGroup
      ? `0 ${pxToRem(11)}`
      : `0 ${pxToRem(16)}`;
  const itemPadding = isApplicationGroup
    ? `${pxToRem(9.8)} ${pxToRem(14)} ${pxToRem(9.8)} ${pxToRem(16)}`
    : `${pxToRem(9.2)} ${pxToRem(12.8)} ${pxToRem(9.2)} ${pxToRem(16)}`;
  const itemBorderRadius = isApplicationItem ? borderRadius.md : borderRadius.lg;

  return {
    background: active ? activeBackground : baseBackground,
    color: `${active ? activeTextColor : baseTextColor} !important`,
    display: "flex",
    alignItems: "center",
    width: itemWidth,
    padding: itemPadding,
    margin: itemMargin,
    marginBottom: isApplicationGroup ? pxToRem(7) : isApplicationItem ? pxToRem(4) : 0,
    borderRadius: itemBorderRadius,
    cursor: "pointer",
    outline: 0,
    textAlign: "left",
    userSelect: "none",
    whiteSpace: "nowrap",
    border: active
      ? `1px solid ${
          isApplicationGroup || isApplicationItem
            ? rgba(info.main, isLightMode ? 0.34 : 0.46)
            : activeVariant === "page"
              ? isLightMode
                ? rgba(info.main, 0.28)
                : "transparent"
              : rgba(info.main, isLightMode ? 0.3 : 0.42)
        }`
      : isLightMode
        ? `1px solid ${
            isApplicationGroup
              ? rgba(info.main, 0.28)
              : isApplicationItem
                ? rgba(info.main, 0.16)
                : "transparent"
          }`
        : isApplicationItem
          ? `1px solid ${rgba(info.main, 0.2)}`
          : 0,
    boxShadow: active
      ? isApplicationGroup
        ? `0 10px 22px ${rgba(info.main, isLightMode ? 0.2 : 0.26)}`
        : activeVariant === "page"
          ? isLightMode
            ? `0 12px 24px ${rgba(info.main, 0.24)}`
            : transparentSidenav
              ? xxl
              : "none"
          : "none"
      : isApplicationGroup && !isLightMode
        ? `0 10px 20px ${rgba("#000000", 0.22)}`
        : "none",
    position: "relative",
    overflow: "hidden",
    transition: transitions.create(["background-color", "box-shadow"], {
      easing: transitions.easing.easeInOut,
      duration: transitions.duration.shorter,
    }),
    "&::before": {
      content: "\"\"",
      position: "absolute",
      top: pxToRem(8),
      bottom: pxToRem(8),
      left: pxToRem(6),
      width: active ? (isApplicationGroup ? 0 : activeVariant === "page" ? pxToRem(3) : pxToRem(2)) : 0,
      borderRadius: pxToRem(999),
      background:
        activeVariant === "page"
          ? isLightMode
            ? rgba("#ffffff", 0.95)
            : white.main
          : isLightMode
            ? info.main
            : rgba(info.main, 0.95),
      opacity: active ? 0.92 : 0,
      transition: transitions.create(["opacity", "width"], {
        easing: transitions.easing.easeInOut,
        duration: transitions.duration.shorter,
      }),
    },
    ...(isApplicationGroup
      ? {
          "&::after": {
            content: "\"\"",
            position: "absolute",
            right: pxToRem(12),
            top: "50%",
            transform: "translateY(-50%)",
            width: pxToRem(7),
            height: pxToRem(7),
            borderRadius: "50%",
            background: isLightMode ? rgba(info.main, 0.82) : rgba(info.main, 0.95),
            boxShadow: `0 0 0 ${pxToRem(4)} ${
              isLightMode ? rgba(info.main, 0.12) : rgba(info.main, 0.16)
            }`,
            opacity: 0.9,
          },
        }
      : null),
    "&:hover": {
      background: active
        ? activeBackground
        : isApplicationGroup || isApplicationItem
          ? isLightMode
            ? isApplicationGroup
              ? linearGradient("rgba(228, 242, 255, 0.98)", "rgba(216, 235, 255, 0.9)", 124)
              : rgba(info.main, 0.08)
            : isApplicationGroup
              ? linearGradient("rgba(25, 90, 187, 0.48)", "rgba(11, 39, 83, 0.42)", 118)
              : rgba(info.main, 0.2)
          : hoverBackground,
      transform: "none",
      boxShadow: active
        ? activeVariant === "page"
          ? isLightMode
            ? `0 10px 20px ${rgba(info.main, 0.22)}`
            : xxl
          : isApplicationGroup && isLightMode
            ? `0 8px 18px ${rgba(info.main, 0.16)}`
            : "none"
        : isLightMode
          ? "none"
          : `0 8px 16px ${rgba(info.main, 0.2)}`,
    },
    "& .MuiListItemText-root .MuiTypography-root, & .MuiListItemIcon-root, & .MuiListItemIcon-root svg": {
      color: `${active ? activeTextColor : baseTextColor} !important`,
    },
    [breakpoints.up("xl")]: {
      boxShadow:
        active && activeVariant === "page"
          ? isLightMode
            ? `0 12px 24px ${rgba(info.main, 0.24)}`
            : transparentSidenav
              ? xxl
              : "none"
          : "none",
      transition: transitions.create("box-shadow", {
        easing: transitions.easing.easeInOut,
        duration: transitions.duration.shorter,
      }),
    },
  };
}

function collapseIconBox(theme: Theme, ownerState: CollapseIconBoxOwnerState) {
  const { palette, transitions, breakpoints, boxShadows, borders, functions } = theme;
  const { active, color, activeVariant, menuKind } = ownerState;

  const { white, info, gradients, sidenav, dark, mode } = palette;
  const { md } = boxShadows;
  const { borderRadius } = borders;
  const { pxToRem, rgba, linearGradient } = functions;
  const isLightMode = mode === "light";
  const colorToken = color === "default" ? info : palette[color];
  const isApplicationGroup = menuKind === "application-group";
  const isApplicationItem = menuKind === "application-item";
  const iconColor = active
    ? activeVariant === "page"
      ? white.main
      : isLightMode
        ? rgba("#0b3a72", 0.96)
        : white.main
    : isApplicationGroup
      ? isLightMode
        ? rgba("#0f3b6d", 0.94)
        : rgba(white.main, 0.95)
      : isLightMode
        ? dark.main
        : colorToken.main;
  const inactiveBackground = isLightMode ? rgba(info.main, 0.12) : sidenav.button;
  const appInactiveIconBackground = isLightMode ? rgba("#ffffff", 0.74) : rgba(info.main, 0.14);
  const resolvedBackground = !active
    ? isApplicationGroup || isApplicationItem
      ? appInactiveIconBackground
      : inactiveBackground
    : activeVariant === "page"
      ? isLightMode
        ? linearGradient(colorToken.main, rgba(colorToken.main, 0.78), 130)
        : color === "warning"
          ? gradients.warning.main
          : colorToken.main
      : isApplicationGroup || isApplicationItem
        ? isLightMode
          ? rgba(info.main, 0.14)
          : rgba(white.main, 0.12)
        : "transparent";

  return {
    background: resolvedBackground,
    minWidth: pxToRem(32),
    minHeight: pxToRem(32),
    borderRadius: borderRadius.button,
    display: "grid",
    placeItems: "center",
    color: `${iconColor} !important`,
    boxShadow:
      active && activeVariant === "page" && !isApplicationGroup
        ? md
        : isApplicationGroup
          ? `0 4px 12px ${rgba(info.main, isLightMode ? 0.16 : 0.24)}`
          : "none",
    border: isLightMode
      ? `1px solid ${
          active
            ? activeVariant === "page"
              ? rgba(colorToken.main, 0.3)
              : rgba(info.main, 0.28)
            : rgba(info.main, 0.16)
        }`
      : active && activeVariant !== "page"
        ? `1px solid ${rgba(info.main, 0.42)}`
        : "none",
    ...(isApplicationGroup
      ? {
          minWidth: pxToRem(34),
          minHeight: pxToRem(34),
        }
      : null),
    ...(isApplicationItem
      ? {
          minWidth: pxToRem(30),
          minHeight: pxToRem(30),
        }
      : null),
    transition: transitions.create("margin", {
      easing: transitions.easing.easeInOut,
      duration: transitions.duration.standard,
    }),

    [breakpoints.up("xl")]: {
      background: resolvedBackground,
    },

    backgroundColor: resolvedBackground,
    "& .MuiIcon-root": {
      color: iconColor,
      fontSize: `${pxToRem(18)} !important`,
      lineHeight: 1,
      fontVariationSettings: `"FILL" ${active ? 1 : 0}, "wght" 500, "GRAD" 0, "opsz" 20`,
    },
    "& svg": {
      color: `${iconColor} !important`,
      width: pxToRem(17),
      height: pxToRem(17),
      strokeWidth: 2,
    },
  };
}

const collapseIcon = (
  { palette: { white, gradients, dark, mode }, functions: { rgba } }: Theme,
  { active, activeVariant, menuKind }: CollapseIconOwnerState
) => {
  const isApplicationGroup = menuKind === "application-group";
  const isApplicationItem = menuKind === "application-item";

  return {
    color: active
      ? activeVariant === "page"
        ? white.main
        : mode === "light"
          ? rgba("#0d3b72", 0.96)
          : white.main
      : isApplicationGroup
        ? mode === "light"
          ? rgba("#0f3b6d", 0.94)
          : rgba(white.main, 0.95)
        : mode === "light"
          ? dark.main
          : gradients.dark.state,
    ...(isApplicationGroup || isApplicationItem
      ? {
          opacity: active ? 1 : 0.92,
        }
      : null),
    ...(isApplicationItem
      ? {
          fontSize: "1rem",
        }
      : null),
  };
};

function collapseText(theme: Theme, ownerState: CollapseTextOwnerState) {
  const { typography, transitions, breakpoints, functions, palette } = theme;
  const { miniSidenav, active, activeVariant, menuKind } = ownerState;

  const { size, fontWeightMedium, fontWeightRegular } = typography;
  const { white, dark, mode } = palette;
  const { pxToRem, rgba } = functions;
  const isApplicationGroup = menuKind === "application-group";
  const isApplicationItem = menuKind === "application-item";
  const textColor = active
    ? isApplicationGroup || isApplicationItem
      ? mode === "light"
        ? rgba("#0b2f5b", 0.98)
        : white.main
      : activeVariant === "page"
        ? white.main
        : mode === "light"
          ? palette.info.main
          : palette.info.main
    : mode === "light"
      ? dark.main
      : white.main;

  return {
    marginLeft: pxToRem(12.8),

    [breakpoints.up("xl")]: {
      opacity: miniSidenav ? 0 : 1,
      maxWidth: miniSidenav ? 0 : "100%",
      marginLeft: miniSidenav ? 0 : pxToRem(12.8),
      transition: transitions.create(["opacity", "margin"], {
        easing: transitions.easing.easeInOut,
        duration: transitions.duration.standard,
      }),
    },

    "& span": {
      fontWeight: isApplicationGroup
        ? fontWeightMedium
        : active && activeVariant === "page"
          ? fontWeightMedium
          : fontWeightRegular,
      fontSize: isApplicationGroup ? size.xs : size.sm,
      letterSpacing: isApplicationGroup ? "0.01em" : isApplicationItem ? "0.02em" : "0.01em",
      textTransform: "none",
      lineHeight: 1.25,
      color: `${textColor} !important`,
      opacity: isApplicationItem && !active ? 0.92 : 1,
    },
  };
}

export { collapseItem, collapseIconBox, collapseIcon, collapseText };

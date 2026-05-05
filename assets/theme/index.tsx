import { createTheme } from "@mui/material/styles";
import colors from "assets/theme/base/colors";
import breakpoints from "assets/theme/base/breakpoints";
import typography from "assets/theme/base/typography";
import boxShadows from "assets/theme/base/boxShadows";
import borders from "assets/theme/base/borders";
import { getGlobals } from "assets/theme/base/globals";
import boxShadow from "assets/theme/functions/boxShadow";
import hexToRgb from "assets/theme/functions/hexToRgb";
import linearGradient from "assets/theme/functions/linearGradient";
import tripleLinearGradient from "assets/theme/functions/tripleLinearGradient";
import pxToRem from "assets/theme/functions/pxToRem";
import rgba from "assets/theme/functions/rgba";
import sidenav from "assets/theme/components/sidenav";
import list from "assets/theme/components/list";
import listItem from "assets/theme/components/list/listItem";
import listItemText from "assets/theme/components/list/listItemText";
import card from "assets/theme/components/card";
import cardContent from "assets/theme/components/card/cardContent";
import button from "assets/theme/components/button";
import iconButton from "assets/theme/components/iconButton";
import inputBase from "assets/theme/components/form/inputBase";
import menu from "assets/theme/components/menu";
import menuItem from "assets/theme/components/menu/menuItem";
import switchButton from "assets/theme/components/form/switchButton";
import divider from "assets/theme/components/divider";
import tableContainer from "assets/theme/components/table/tableContainer";
import tableHead from "assets/theme/components/table/tableHead";
import tableCell from "assets/theme/components/table/tableCell";
import linearProgress from "assets/theme/components/linearProgress";
import breadcrumbs from "assets/theme/components/breadcrumbs";
import avatar from "assets/theme/components/avatar";
import tooltip from "assets/theme/components/tooltip";
import appBar from "assets/theme/components/appBar";
import input from "assets/theme/components/form/input";
import container from "assets/theme/components/container";
import popover from "assets/theme/components/popover";
import buttonBase from "assets/theme/components/buttonBase";
import icon from "assets/theme/components/icon";
import svgIcon from "assets/theme/components/svgIcon";
import link from "assets/theme/components/link";

export type ThemeMode = "dark" | "light";

function getPalette(mode: ThemeMode) {
  if (mode === "dark") {
    return { ...colors, mode: "dark" };
  }

  return {
    ...colors,
    mode: "light",
    background: {
      ...colors.background,
      default: "#f2f6fc",
    },
    sidenav: {
      ...colors.sidenav,
      button: "#e5ecf8",
    },
    dark: {
      ...colors.dark,
      body: "#f2f6fc",
      main: "#16213a",
      focus: "#111827",
    },
    text: {
      ...colors.text,
      main: "#475569",
      focus: "#1a202c",
    },
    borderCol: {
      ...colors.borderCol,
      navbar: "rgba(100, 116, 139, 0.24)",
    },
    gradients: {
      ...colors.gradients,
      navbar: {
        deg: "123.64deg",
        main: "rgba(255, 255, 255, 0.96) -22.38%",
        state: "rgba(244, 248, 255, 0.88) 70.38%",
      },
      cover: {
        deg: "159.02",
        main: "#edf3ff 14.25%",
        state: "#e4ecfb 56.45%",
        stateSecondary: "#dae5f8 86.14%",
      },
      card: {
        deg: "127.09",
        main: "#ffffff 19.41%",
        state: "#f7faff 76.65%",
      },
      cardContent: {
        deg: "126.97",
        main: "#f5f8ff 28.26%",
        state: "#ebf1ff 91.2%",
      },
      box: {
        deg: "126.97",
        main: "rgba(255, 255, 255, 0.9) 28.26%",
        state: "rgba(236, 242, 255, 0.85) 91.2%",
      },
    },
  };
}

export function createAppTheme(mode: ThemeMode = "dark") {
  return createTheme({
    breakpoints: { ...breakpoints },
    palette: getPalette(mode),
    typography: { ...typography },
    boxShadows: { ...boxShadows },
    borders: { ...borders },
    functions: {
      boxShadow,
      hexToRgb,
      linearGradient,
      tripleLinearGradient,
      pxToRem,
      rgba,
    },

    components: {
      MuiCssBaseline: {
        styleOverrides: {
          ...getGlobals(mode),
          ...container,
        },
      },
      MuiDrawer: { ...sidenav },
      MuiList: { ...list },
      MuiListItem: { ...listItem },
      MuiListItemText: { ...listItemText },
      MuiCard: { ...card },
      MuiCardContent: { ...cardContent },
      MuiButton: { ...button },
      MuiIconButton: { ...iconButton },
      MuiInputBase: { ...inputBase },
      MuiMenu: { ...menu },
      MuiMenuItem: { ...menuItem },
      MuiSwitch: { ...switchButton },
      MuiDivider: { ...divider },
      MuiTableContainer: { ...tableContainer },
      MuiTableHead: { ...tableHead },
      MuiTableCell: { ...tableCell },
      MuiLinearProgress: { ...linearProgress },
      MuiBreadcrumbs: { ...breadcrumbs },
      MuiAvatar: { ...avatar },
      MuiTooltip: { ...tooltip },
      MuiAppBar: { ...appBar },
      MuiInput: { ...input },
      MuiOutlinedInput: { ...input },
      MuiFilledInput: { ...input },
      MuiPopover: { ...popover },
      MuiButtonBase: { ...buttonBase },
      MuiIcon: { ...icon },
      MuiSvgIcon: { ...svgIcon },
      MuiLink: { ...link },
    },
  } as any);
}

export default createAppTheme("dark");

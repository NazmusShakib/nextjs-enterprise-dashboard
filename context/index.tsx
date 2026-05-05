/**
  This file is used for controlling the global states of the components,
  you can customize the states for the different components here.
*/

import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from "react";
import PropTypes from "prop-types";

type VisionUIControllerState = {
  miniSidenav: boolean;
  transparentSidenav: boolean;
  sidenavColor: string;
  transparentNavbar: boolean;
  fixedNavbar: boolean;
  openConfigurator: boolean;
  direction: "ltr" | "rtl";
  layout: "dashboard" | "page";
  colorMode: "dark" | "light";
};

type VisionUIAction =
  | { type: "MINI_SIDENAV"; value: boolean }
  | { type: "TRANSPARENT_SIDENAV"; value: boolean }
  | { type: "SIDENAV_COLOR"; value: string }
  | { type: "TRANSPARENT_NAVBAR"; value: boolean }
  | { type: "FIXED_NAVBAR"; value: boolean }
  | { type: "DIRECTION"; value: "ltr" | "rtl" }
  | { type: "LAYOUT"; value: "dashboard" | "page" }
  | { type: "OPEN_CONFIGURATOR"; value: boolean }
  | { type: "COLOR_MODE"; value: "dark" | "light" };

type VisionUIContextValue = [VisionUIControllerState, Dispatch<VisionUIAction>];

const VisionUI = createContext<VisionUIContextValue | undefined>(undefined);
VisionUI.displayName = "VisionUIContext";
function reducer(state: VisionUIControllerState, action: VisionUIAction): VisionUIControllerState {
  switch (action.type) {
    case "MINI_SIDENAV": {
      if (state.miniSidenav === action.value) return state;
      return { ...state, miniSidenav: action.value };
    }
    case "TRANSPARENT_SIDENAV": {
      if (state.transparentSidenav === action.value) return state;
      return { ...state, transparentSidenav: action.value };
    }
    case "SIDENAV_COLOR": {
      if (state.sidenavColor === action.value) return state;
      return { ...state, sidenavColor: action.value };
    }
    case "TRANSPARENT_NAVBAR": {
      if (state.transparentNavbar === action.value) return state;
      return { ...state, transparentNavbar: action.value };
    }
    case "FIXED_NAVBAR": {
      if (state.fixedNavbar === action.value) return state;
      return { ...state, fixedNavbar: action.value };
    }
    case "DIRECTION": {
      if (state.direction === action.value) return state;
      return { ...state, direction: action.value };
    }
    case "LAYOUT": {
      if (state.layout === action.value) return state;
      return { ...state, layout: action.value };
    }
    case "OPEN_CONFIGURATOR": {
      if (state.openConfigurator === action.value) return state;
      return { ...state, openConfigurator: action.value };
    }
    case "COLOR_MODE": {
      if (state.colorMode === action.value) return state;
      return { ...state, colorMode: action.value };
    }
    default: {
      throw new Error("Unhandled Vision UI action.");
    }
  }
}
function VisionUIControllerProvider({ children }: { children: ReactNode }) {
  const initialState: VisionUIControllerState = {
    miniSidenav: false,
    transparentSidenav: true,
    sidenavColor: "info",
    transparentNavbar: true,
    fixedNavbar: true,
    openConfigurator: false,
    direction: "ltr",
    layout: "dashboard",
    colorMode: "dark",
  };

  const [controller, dispatch] = useReducer(reducer, initialState);

  return <VisionUI.Provider value={[controller, dispatch]}>{children}</VisionUI.Provider>;
}
function useVisionUIController(): VisionUIContextValue {
  const context = useContext(VisionUI);

  if (!context) {
    throw new Error("useVisionUIController should be used inside the VisionUIControllerProvider.");
  }

  return context;
}
VisionUIControllerProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
const setMiniSidenav = (dispatch: Dispatch<VisionUIAction>, value: boolean) =>
  dispatch({ type: "MINI_SIDENAV", value });
const setTransparentSidenav = (dispatch: Dispatch<VisionUIAction>, value: boolean) =>
  dispatch({ type: "TRANSPARENT_SIDENAV", value });
const setSidenavColor = (dispatch: Dispatch<VisionUIAction>, value: string) =>
  dispatch({ type: "SIDENAV_COLOR", value });
const setTransparentNavbar = (dispatch: Dispatch<VisionUIAction>, value: boolean) =>
  dispatch({ type: "TRANSPARENT_NAVBAR", value });
const setFixedNavbar = (dispatch: Dispatch<VisionUIAction>, value: boolean) =>
  dispatch({ type: "FIXED_NAVBAR", value });
const setDirection = (dispatch: Dispatch<VisionUIAction>, value: "ltr" | "rtl") =>
  dispatch({ type: "DIRECTION", value });
const setLayout = (dispatch: Dispatch<VisionUIAction>, value: "dashboard" | "page") =>
  dispatch({ type: "LAYOUT", value });
const setOpenConfigurator = (dispatch: Dispatch<VisionUIAction>, value: boolean) =>
  dispatch({ type: "OPEN_CONFIGURATOR", value });
const setColorMode = (dispatch: Dispatch<VisionUIAction>, value: "dark" | "light") =>
  dispatch({ type: "COLOR_MODE", value });

export {
  VisionUIControllerProvider,
  useVisionUIController,
  setMiniSidenav,
  setTransparentSidenav,
  setSidenavColor,
  setTransparentNavbar,
  setFixedNavbar,
  setDirection,
  setLayout,
  setOpenConfigurator,
  setColorMode,
};

import "@mui/material/styles";
import "@mui/material/styles/createTypography";
import "@mui/material/Drawer";

export {};

declare module "@mui/material/styles" {
  interface BreakpointOverrides {
    xs: true;
    sm: true;
    md: true;
    lg: true;
    xl: true;
    xxl: true;
  }

  interface Palette {
    white: any;
    dark: any;
    transparent: any;
    gradients: any;
    borderCol: any;
    [key: string]: any;
  }

  interface PaletteOptions {
    white?: any;
    dark?: any;
    transparent?: any;
    gradients?: any;
    borderCol?: any;
    [key: string]: any;
  }

  interface Theme {
    boxShadows: any;
    borders: any;
    functions: any;
    [key: string]: any;
  }

  interface ThemeOptions {
    boxShadows?: any;
    borders?: any;
    functions?: any;
    [key: string]: any;
  }
}

declare module "@mui/material/styles/createTypography" {
  interface Typography {
    size: any;
    [key: string]: any;
  }

  interface TypographyOptions {
    size?: any;
    [key: string]: any;
  }
}

declare module "@mui/material/Drawer" {
  interface DrawerProps {
    ownerState?: any;
  }
}

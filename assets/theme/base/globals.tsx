import colors from "assets/theme/base/colors";

const { info, dark } = colors;

type ThemeMode = "dark" | "light";

function createGlobals(mode: ThemeMode) {
  return {
    html: {
      scrollBehavior: "smooth",
      background: mode === "dark" ? dark.body : "#f4f7fe",
    },
    body: {
      background:
        mode === "dark"
          ? "linear-gradient(180deg, #0b1025 0%, #0e1430 52%, #121a3f 100%)"
          : "linear-gradient(180deg, #f8fbff 0%, #eef3fb 100%)",
      backgroundSize: "cover",
      backgroundAttachment: "fixed",
    },
    "*, *::before, *::after": {
      margin: 0,
      padding: 0,
    },
    "a, a:link, a:visited": {
      textDecoration: "none !important",
    },
    "a.link, .link, a.link:link, .link:link, a.link:visited, .link:visited": {
      color: `${dark.main} !important`,
      transition: "color 150ms ease-in !important",
    },
    "a.link:hover, .link:hover, a.link:focus, .link:focus": {
      color: `${info.main} !important`,
    },
  };
}

export function getGlobals(mode: ThemeMode) {
  return createGlobals(mode);
}

export default createGlobals("dark");

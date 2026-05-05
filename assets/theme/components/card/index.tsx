import colors from "assets/theme/base/colors";
import linearGradient from "assets/theme/functions/linearGradient";
import borders from "assets/theme/base/borders";
import boxShadows from "assets/theme/base/boxShadows";
import rgba from "assets/theme/functions/rgba";

const { black, gradients } = colors;
const { card } = gradients;
const { borderWidth, borderRadius } = borders;
const { xxl } = boxShadows;

export default {
  styleOverrides: {
    root: ({ theme }: { theme: any }) => {
      const isLightMode = theme.palette.mode === "light";

      return {
        display: "flex",
        flexDirection: "column",
        background: isLightMode
          ? "linear-gradient(180deg, rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0.56))"
          : linearGradient(card.main, card.state, card.deg),
        backdropFilter: isLightMode ? "saturate(180%) blur(22px)" : "blur(120px)",
        WebkitBackdropFilter: isLightMode ? "saturate(180%) blur(22px)" : "blur(120px)",
        position: "relative",
        minWidth: 0,
        padding: "22px",
        wordWrap: "break-word",
        backgroundClip: "border-box",
        border: isLightMode
          ? `${borderWidth[0]} solid ${rgba("#94a3b8", 0.2)}`
          : `${borderWidth[0]} solid ${rgba(black.main, 0.125)}`,
        borderRadius: borderRadius.xl,
        boxShadow: isLightMode
          ? "0 14px 30px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.72)"
          : xxl,
      };
    },
  },
};

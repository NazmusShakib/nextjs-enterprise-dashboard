import { styled } from "@mui/material/styles";
import LinearProgress from "@mui/material/LinearProgress";

type VuiProgressOwnerState = {
  color: string;
  value: number;
  variant: "contained" | "gradient";
};

export default styled(LinearProgress)<{ ownerState: VuiProgressOwnerState }>(
  ({ theme, ownerState }) => {
  const { palette, functions } = theme;
  const { color, value, variant } = ownerState;

  const { text, gradients } = palette as any;
  const { linearGradient } = functions;

  // background value
  let backgroundValue;

  if (variant === "gradient") {
    backgroundValue = gradients[color]
      ? linearGradient(gradients[color].main, gradients[color].state)
      : linearGradient(gradients.info.main, gradients.info.state);
  } else {
    backgroundValue = palette[color] ? palette[color].main : palette.info.main;
  }

  return {
    "& .MuiLinearProgress-bar": {
      background: backgroundValue,
      width: `${value}%`,
      color: text.main,
    },
  };
  }
);

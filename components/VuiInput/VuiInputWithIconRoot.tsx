import { styled } from "@mui/material/styles";

type VuiInputWithIconOwnerState = {
  error: boolean;
  success: boolean;
  disabled: boolean;
};

export default styled("div")<{ ownerState: VuiInputWithIconOwnerState }>(({ theme, ownerState }) => {
  const { palette, functions, borders } = theme;
  const { error, success, disabled } = ownerState;

  const { inputColors, grey, white, dark, info } = palette;
  const { pxToRem, rgba } = functions;
  const { borderRadius, borderWidth } = borders;
  const isLightMode = palette.mode === "light";
  const inputBackground = isLightMode ? rgba("#ffffff", 0.72) : inputColors.backgroundColor;
  const disabledBackground = isLightMode ? rgba("#94a3b8", 0.18) : grey[600];
  const textColor = isLightMode ? dark.main : white.main;
  const placeholderColor = isLightMode ? grey[500] : white.main;

  // border color value
  let borderColorValue = isLightMode ? rgba("#94a3b8", 0.35) : inputColors.borderColor.main;

  if (error) {
    borderColorValue = inputColors.error;
  } else if (success) {
    borderColorValue = inputColors.success;
  }

  return {
    display: "flex",
    alignItems: "center",
    backgroundColor: disabled ? disabledBackground : inputBackground,
    border: `${borderWidth[1]} solid`,
    borderRadius: borderRadius.lg,
    borderColor: borderColorValue,
    "&:focus-within": {
      borderColor: error ? inputColors.error : success ? inputColors.success : rgba(info.main, 0.52),
      boxShadow: isLightMode ? `0 0 0 ${pxToRem(3)} ${rgba(info.main, 0.18)}` : "none",
    },
    "& .MuiIcon-root": {
      color: grey[500],
    },

    "& .MuiInputBase-input": {
      color: textColor,
      height: "100%",
      paddingX: pxToRem(20),
      backgroundColor: disabled ? disabledBackground : inputBackground,
    },
    "& .MuiInputBase-root": {
      border: `unset`,
      borderRadius: borderRadius.lg,
      borderTopLeftRadius: "0px",
      borderBottomLeftRadius: "0px",
      backgroundColor: `${disabled ? disabledBackground : inputBackground} !important`,
      "& ::placeholder": {
        color: `${placeholderColor} !important`,
      },
    },
  };
});

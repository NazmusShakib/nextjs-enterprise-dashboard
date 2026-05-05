import { forwardRef } from "react";
import PropTypes from "prop-types";
import type { SwitchProps } from "@mui/material/Switch";
import VuiSwitchRoot from "components/VuiSwitch/VuiSwitchRoot";

type VuiSwitchProps = Omit<SwitchProps, "color" | "size"> & {
  color?: "white" | "primary" | "secondary" | "info" | "success" | "warning" | "error" | "light" | "dark";
  size?: "small" | "medium" | "large";
};

const VuiSwitch = forwardRef<HTMLButtonElement, VuiSwitchProps>(({ color = "white", size = "medium", ...rest }, ref) => (
  <VuiSwitchRoot
    {...rest}
    ref={ref}
    color="primary"
    size={size === "large" ? "medium" : size}
    ownerState={{ color, size }}
  />
));
VuiSwitch.propTypes = {
  size: PropTypes.oneOf(["small", "medium", "large"]),
  color: PropTypes.oneOf([
    "white",
    "primary",
    "secondary",
    "info",
    "success",
    "warning",
    "error",
    "light",
    "dark",
  ]),
};

export default VuiSwitch;

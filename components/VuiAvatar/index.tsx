import { forwardRef } from "react";
import PropTypes from "prop-types";
import type { AvatarProps } from "@mui/material/Avatar";
import VuiAvatarRoot from "components/VuiAvatar/VuiAvatarRoot";

type VuiAvatarProps = Omit<AvatarProps, "color"> & {
  bgColor?: "transparent" | "primary" | "secondary" | "info" | "success" | "warning" | "error" | "light" | "dark";
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
  shadow?: "none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "inset";
  name?: string;
  [key: string]: any;
};

const VuiAvatar = forwardRef<HTMLDivElement, VuiAvatarProps>(
  ({ bgColor = "transparent", size = "md", shadow = "none", ...rest }, ref) => (
  <VuiAvatarRoot ref={ref} ownerState={{ shadow, bgColor, size }} {...rest} />
)
);
VuiAvatar.propTypes = {
  bgColor: PropTypes.oneOf([
    "transparent",
    "primary",
    "secondary",
    "info",
    "success",
    "warning",
    "error",
    "light",
    "dark",
  ]),
  size: PropTypes.oneOf(["xs", "sm", "md", "lg", "xl", "xxl"]),
  shadow: PropTypes.oneOf(["none", "xs", "sm", "md", "lg", "xl", "xxl", "inset"]),
};

export default VuiAvatar;

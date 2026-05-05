import { forwardRef } from "react";
import PropTypes from "prop-types";
import type { LinearProgressProps } from "@mui/material/LinearProgress";
import VuiTypography from "components/VuiTypography";
import VuiProgressRoot from "components/VuiProgress/VuiProgressRoot";

type VuiProgressProps = Omit<LinearProgressProps, "color" | "variant" | "value"> & {
  variant?: "contained" | "gradient";
  color?: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "light" | "dark";
  value?: number;
  label?: boolean;
};

const VuiProgress = forwardRef<HTMLDivElement, VuiProgressProps>(
  ({ variant = "contained", color = "info", value = 0, label = false, ...rest }, ref) => (
  <>
    {label && (
      <VuiTypography variant="button" fontWeight="medium" color="text">
        {value}%
      </VuiTypography>
    )}
    <VuiProgressRoot
      {...rest}
      ref={ref}
      variant="determinate"
      value={value}
      ownerState={{ color, value, variant }}
    />
  </>
)
);
VuiProgress.propTypes = {
  variant: PropTypes.oneOf(["contained", "gradient"]),
  color: PropTypes.oneOf([
    "primary",
    "secondary",
    "info",
    "success",
    "warning",
    "error",
    "light",
    "dark",
  ]),
  value: PropTypes.number,
  label: PropTypes.bool,
};

export default VuiProgress;

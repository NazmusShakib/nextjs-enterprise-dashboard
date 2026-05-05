import { useEffect } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import PropTypes from "prop-types";
import type { Theme } from "@mui/material/styles";
import VuiBox from "components/VuiBox";
import { useVisionUIController, setLayout } from "context";

type DashboardLayoutProps = {
  children: ReactNode;
};

function DashboardLayout({ children }: DashboardLayoutProps) {
  const [controller, dispatch] = useVisionUIController();
  const { miniSidenav } = controller;
  const pathname = usePathname() || "/";

  useEffect(() => {
    setLayout(dispatch, "dashboard");
  }, [dispatch, pathname]);

  return (
    <VuiBox
      sx={({ breakpoints, transitions, functions: { pxToRem } }: Theme) => ({
        p: 3,
        position: "relative",

        [breakpoints.up("xl")]: {
          marginLeft: miniSidenav ? pxToRem(108) : pxToRem(274),
          transition: transitions.create(["margin-left", "margin-right"], {
            easing: transitions.easing.easeInOut,
            duration: transitions.duration.standard,
          }),
        },
      })}
    >
      {children}
    </VuiBox>
  );
}
DashboardLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default DashboardLayout;

import { useEffect } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import PropTypes from "prop-types";
import type { Theme } from "@mui/material/styles";
import VuiBox from "components/VuiBox";
import { useVisionUIController, setLayout } from "context";

type PageLayoutProps = {
  children: ReactNode;
  background?: string;
};

function PageLayout({ children, background }: PageLayoutProps) {
  const [, dispatch] = useVisionUIController();
  const pathname = usePathname() || "/";

  useEffect(() => {
    setLayout(dispatch, "page");
  }, [dispatch, pathname]);

  return (
    <VuiBox
      width="100%"
      height="100%"
      minHeight="100%"
      sx={({ functions: { tripleLinearGradient }, palette: { gradients } }: Theme) => ({
        overflowX: "hidden",
        backgroundImage:
          background ||
          tripleLinearGradient(
            gradients.cover.main,
            gradients.cover.state,
            gradients.cover.stateSecondary,
            gradients.cover.deg
          ),
        position: "relative",
      })}
    >
      {children}
    </VuiBox>
  );
}
PageLayout.propTypes = {
  children: PropTypes.node.isRequired,
  background: PropTypes.string,
};

export default PageLayout;

import PropTypes from "prop-types";
import type { ReactNode } from "react";
import { useTheme } from "@mui/material/styles";
import type { Theme } from "@mui/material/styles";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";

import PageLayout from "shared/LayoutContainers/PageLayout";
import colors from "assets/theme/base/colors";
import tripleLinearGradient from "assets/theme/functions/tripleLinearGradient";

type AuthShellProps = {
  color?: string;
  header?: ReactNode;
  topBar?: ReactNode;
  title?: string;
  description?: string;
  motto?: string;
  premotto?: string;
  image: string;
  top?: number | string;
  cardContent?: boolean;
  headerMaxWidth?: string;
  contentMaxWidth?: string;
  children: ReactNode;
};

function AuthShell({
  color = "info",
  header = "",
  topBar,
  title = "",
  description = "",
  motto,
  premotto,
  image,
  top = 20,
  cardContent = false,
  headerMaxWidth,
  contentMaxWidth,
  children,
}: AuthShellProps) {
  const { gradients } = colors;
  const theme = useTheme();
  const isLightMode = theme.palette.mode === "light";
  const topOffset = typeof top === "number" ? `${top}px` : top;
  const contentPaddingTop = topBar
    ? { xs: `calc(${topOffset} + 52px)`, md: `calc(${topOffset} + 64px)` }
    : { xs: topOffset, md: topOffset };
  const authBackground = isLightMode
    ? "linear-gradient(180deg, #ffffff 0%, #f3f8ff 100%)"
    : tripleLinearGradient(
        gradients.cover.main,
        gradients.cover.state,
        gradients.cover.stateSecondary,
        gradients.cover.deg
      );

  return (
    <PageLayout background={authBackground}>
      {topBar ? (
        <VuiBox
          sx={{
            position: "absolute",
            top: { xs: 12, md: 18 },
            left: "50%",
            transform: "translateX(-50%)",
            width: { xs: "92%", md: "70%", lg: "62%" },
            zIndex: 2,
          }}
        >
          {topBar}
        </VuiBox>
      ) : null}
      <VuiBox
        width="50vw"
        display={{ xs: "none", md: "block" }}
        position="fixed"
        top={0}
        bottom={0}
        height="100vh"
        left={0}
        sx={({ breakpoints }: Theme) => ({
          overflow: "hidden",
          [breakpoints.down("xl")]: {
            mr: "100px",
          },
          [breakpoints.down("lg")]: {
            display: "none",
          },
        })}
        zIndex={0}
      >
        <VuiBox
          height="100%"
          minHeight="100vh"
          sx={{
            backgroundImage: `url(${image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          display="flex"
          justifyContent="center"
          alignItems="center"
          flexDirection="column"
        >
          <VuiTypography
            textAlign={cardContent ? "center" : "start"}
            variant="subtitle1"
            fontWeight="medium"
            color="white"
            mb="10px"
            sx={{ mb: 1, letterSpacing: "8px" }}
          >
            {premotto}
          </VuiTypography>
          <VuiTypography
            textAlign={cardContent ? "center" : "start"}
            variant="h2"
            fontWeight="bold"
            color="logo"
            mb="10px"
            textGradient
            sx={{ letterSpacing: "8px" }}
          >
            {motto}
          </VuiTypography>
        </VuiBox>
      </VuiBox>
      <VuiBox
        sx={{
          position: "relative",
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          justifyContent: { xs: "center", lg: "flex-end" },
        }}
      >
        <VuiBox
          width="100%"
          sx={({ breakpoints }: Theme) => ({
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pt: contentPaddingTop,
            pb: { xs: "76px", md: "88px" },
            px: { xs: 1.25, md: 2 },
            [breakpoints.up("lg")]: {
              width: "50vw",
              marginLeft: "auto",
            },
          })}
        >
          <VuiBox
            width="100%"
            maxWidth={contentMaxWidth || (cardContent ? "450px" : "350px")}
            mx="auto"
          >
          <VuiBox
            pt={2}
            px={2}
            mx="auto !important"
            maxWidth={headerMaxWidth || contentMaxWidth || (cardContent ? "450px" : "350px")}
          >
            {!header ? (
              <>
                <VuiBox mb={cardContent ? "20px" : "35px"}>
                  <VuiTypography
                    textAlign={cardContent ? "center" : "start"}
                    variant="h3"
                    fontWeight="bold"
                    color={color}
                    mb="10px"
                  >
                    {title}
                  </VuiTypography>
                  <VuiTypography
                    textAlign={cardContent ? "center" : "left"}
                    mx="auto"
                    sx={({ typography: { size } }: Theme) => ({
                      fontWeight: "regular",
                      fontSize: size.sm,
                    })}
                    color={isLightMode ? "dark" : "white"}
                  >
                    {description}
                  </VuiTypography>
                </VuiBox>
              </>
            ) : (
              header
            )}
          </VuiBox>
          <VuiBox
            px={2}
            mb={cardContent ? "20px" : "40px"}
            mx="auto"
            sx={({ breakpoints }: Theme) => ({
              mt: cardContent ? { xs: "16px", md: "22px" } : topOffset,
              maxWidth: "100%",
              [breakpoints.down("md")]: {
                pr: 0,
                pl: 0,
              },
            })}
          >
            {children}
          </VuiBox>
          </VuiBox>
        </VuiBox>
      </VuiBox>
    </PageLayout>
  );
}
AuthShell.propTypes = {
  header: PropTypes.node,
  topBar: PropTypes.node,
  title: PropTypes.string,
  description: PropTypes.string,
  image: PropTypes.string.isRequired,
  top: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  headerMaxWidth: PropTypes.string,
  contentMaxWidth: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default AuthShell;

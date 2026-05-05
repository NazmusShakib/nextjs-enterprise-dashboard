import { Card } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { MdArrowForward } from "react-icons/md";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";

import gif from "assets/images/cardimgfree.png";

const WelcomeMark = () => {
  const theme = useTheme();
  const isLightMode = theme.palette.mode === "light";

  return (
    <Card
      sx={{
        height: "100%",
        minHeight: { xs: "312px", xl: "340px" },
        py: "32px",
        backgroundImage: isLightMode
          ? `linear-gradient(135deg, rgba(255, 255, 255, 0.88), rgba(241, 247, 255, 0.76)), url(${gif.src})`
          : `url(${gif.src})`,
        backgroundBlendMode: isLightMode ? "screen" : "normal",
        backgroundSize: "cover",
        backgroundPosition: "50%",
      }}
    >
      <VuiBox height="100%" display="flex" flexDirection="column" justifyContent="space-between">
        <VuiBox>
          <VuiTypography color={isLightMode ? "dark" : "text"} variant="button" fontWeight="regular" mb="12px">
            Welcome back,
          </VuiTypography>
          <VuiTypography color={isLightMode ? "dark" : "white"} variant="h3" fontWeight="bold" mb="18px">
            Mark Johnson
          </VuiTypography>
          <VuiTypography color={isLightMode ? "dark" : "text"} variant="h6" fontWeight="regular" mb="auto">
            Glad to see you again!
            <br /> Ask me anything.
          </VuiTypography>
        </VuiBox>
        <VuiTypography
          component="a"
          href="#"
          variant="button"
          color={isLightMode ? "info" : "white"}
          fontWeight="regular"
          sx={{
            mr: "5px",
            display: "inline-flex",
            alignItems: "center",
            cursor: "pointer",

            "& svg": {
              fontSize: "1.125rem",
              transform: `translate(2px, -0.5px)`,
              transition: "transform 0.2s cubic-bezier(0.34,1.61,0.7,1.3)",
            },

            "&:hover svg, &:focus svg": {
              transform: `translate(6px, -0.5px)`,
            },
          }}
        >
          Tap to record
          <VuiBox sx={{ ml: "5px", display: "flex" }}>
            <MdArrowForward size={18} />
          </VuiBox>
        </VuiTypography>
      </VuiBox>
    </Card>
  );
};

export default WelcomeMark;

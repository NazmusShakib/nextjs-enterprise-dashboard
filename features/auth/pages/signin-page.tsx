"use client";

import { useState } from "react";
import Link from "next/link";
import { useTheme } from "@mui/material/styles";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";
import VuiInput from "components/VuiInput";
import VuiButton from "components/VuiButton";
import VuiSwitch from "components/VuiSwitch";
import GradientBorder from "shared/GradientBorder";
import radialGradient from "assets/theme/functions/radialGradient";
import rgba from "assets/theme/functions/rgba";
import palette from "assets/theme/base/colors";
import borders from "assets/theme/base/borders";
import typography from "assets/theme/base/typography";
import AuthShell from "layouts/auth-shell";
import AuthTopBar from "features/auth/components/auth-top-bar";
import bgSignIn from "assets/images/signInImage.png";

function SignInPage() {
  const [rememberMe, setRememberMe] = useState(true);
  const theme = useTheme();
  const isLightMode = theme.palette.mode === "light";
  const textColor = isLightMode ? "dark" : "white";
  const accentLinkColor = isLightMode ? "info" : "white";

  const handleSetRememberMe = () => setRememberMe(!rememberMe);

  return (
    <AuthShell
      title="Nice to see you!"
      color={textColor}
      description="Enter your email and password to sign in"
      premotto="INSPIRED BY THE FUTURE:"
      motto="THE VISION UI DASHBOARD"
      image={bgSignIn.src}
      cardContent
      top={14}
      headerMaxWidth="540px"
      contentMaxWidth="560px"
      topBar={<AuthTopBar activeHref="/signin" isLightMode={isLightMode} textColor={textColor} />}
    >
      <VuiBox
        component="form"
        role="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          borderRadius: borders.borderRadius.form,
          p: { xs: "20px", md: "24px" },
          minHeight: { xs: "auto", md: "460px" },
          background: isLightMode
            ? "linear-gradient(180deg, rgba(255,255,255,0.92), rgba(246,250,255,0.84))"
            : "linear-gradient(180deg, rgba(10,15,54,0.55), rgba(7,12,44,0.45))",
          border: `1px solid ${isLightMode ? rgba("#94a3b8", 0.28) : rgba("#ffffff", 0.11)}`,
          backdropFilter: "blur(8px)",
        }}
      >
        <VuiBox mb={1.5}>
          <VuiBox mb={1} ml={0.5}>
            <VuiTypography component="label" variant="button" color={textColor} fontWeight="medium">
              Email
            </VuiTypography>
          </VuiBox>
          <GradientBorder
            minWidth="100%"
            padding="1px"
            borderRadius={borders.borderRadius.lg}
            backgroundImage={radialGradient(
              palette.gradients.borderLight.main,
              palette.gradients.borderLight.state,
              palette.gradients.borderLight.angle
            )}
          >
            <VuiInput type="email" autoComplete="username" placeholder="Your email..." fontWeight="500" />
          </GradientBorder>
        </VuiBox>
        <VuiBox mb={1.5}>
          <VuiBox mb={1} ml={0.5}>
            <VuiTypography component="label" variant="button" color={textColor} fontWeight="medium">
              Password
            </VuiTypography>
          </VuiBox>
          <GradientBorder
            minWidth="100%"
            borderRadius={borders.borderRadius.lg}
            padding="1px"
            backgroundImage={radialGradient(
              palette.gradients.borderLight.main,
              palette.gradients.borderLight.state,
              palette.gradients.borderLight.angle
            )}
          >
            <VuiInput
              type="password"
              autoComplete="current-password"
              placeholder="Your password..."
              sx={{ fontSize: typography.size.sm }}
            />
          </GradientBorder>
        </VuiBox>
        <VuiBox display="flex" alignItems="center">
          <VuiSwitch color="info" checked={rememberMe} onChange={handleSetRememberMe} />
          <VuiTypography
            variant="caption"
            color={textColor}
            fontWeight="medium"
            onClick={handleSetRememberMe}
            sx={{ cursor: "pointer", userSelect: "none" }}
          >
            &nbsp;&nbsp;&nbsp;&nbsp;Remember me
          </VuiTypography>
        </VuiBox>
        <VuiBox mt={3} mb={1}>
          <VuiButton color="info" fullWidth>
            SIGN IN
          </VuiButton>
        </VuiBox>
        <VuiBox mt={2} textAlign="center">
          <VuiTypography variant="button" color={isLightMode ? "dark" : "text"} fontWeight="regular">
            Don&apos;t have an account?{" "}
            <VuiTypography component={Link} href="/signup" variant="button" color={accentLinkColor} fontWeight="medium">
              Sign up
            </VuiTypography>
          </VuiTypography>
        </VuiBox>
      </VuiBox>
    </AuthShell>
  );
}

export default SignInPage;

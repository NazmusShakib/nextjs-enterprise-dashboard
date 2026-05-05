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
import bgSignUp from "assets/images/signUpImage.png";

function SignUpPage() {
  const [agreeTerms, setAgreeTerms] = useState(true);
  const theme = useTheme();
  const isLightMode = theme.palette.mode === "light";
  const textColor = isLightMode ? "dark" : "white";
  const accentLinkColor = isLightMode ? "info" : "white";

  const handleToggleTerms = () => setAgreeTerms(!agreeTerms);

  return (
    <AuthShell
      title="Create your account"
      color={textColor}
      description="Enter your details to create a new account"
      image={bgSignUp.src}
      premotto="INSPIRED BY THE FUTURE:"
      motto="THE VISION UI DASHBOARD"
      cardContent
      top={14}
      headerMaxWidth="540px"
      contentMaxWidth="560px"
      topBar={<AuthTopBar activeHref="/signup" isLightMode={isLightMode} textColor={textColor} />}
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
              Name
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
            <VuiInput autoComplete="name" placeholder="Your full name..." sx={{ fontSize: typography.size.sm }} />
          </GradientBorder>
        </VuiBox>
        <VuiBox mb={1.5}>
          <VuiBox mb={1} ml={0.5}>
            <VuiTypography component="label" variant="button" color={textColor} fontWeight="medium">
              Email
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
            <VuiInput type="email" autoComplete="email" placeholder="Your email..." sx={{ fontSize: typography.size.sm }} />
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
              autoComplete="new-password"
              placeholder="Your password..."
              sx={{ fontSize: typography.size.sm }}
            />
          </GradientBorder>
        </VuiBox>
        <VuiBox display="flex" alignItems="center">
          <VuiSwitch color="info" checked={agreeTerms} onChange={handleToggleTerms} />
          <VuiTypography
            variant="caption"
            color={textColor}
            fontWeight="medium"
            onClick={handleToggleTerms}
            sx={{ cursor: "pointer", userSelect: "none" }}
          >
            &nbsp;&nbsp;&nbsp;&nbsp;I agree to Terms & Conditions
          </VuiTypography>
        </VuiBox>
        <VuiBox mt={3} mb={1}>
          <VuiButton color="info" fullWidth>
            SIGN UP
          </VuiButton>
        </VuiBox>
        <VuiBox mt={2} textAlign="center">
          <VuiTypography variant="button" color={isLightMode ? "dark" : "text"} fontWeight="regular">
            Already have an account?{" "}
            <VuiTypography component={Link} href="/signin" variant="button" color={accentLinkColor} fontWeight="medium">
              Sign in
            </VuiTypography>
          </VuiTypography>
        </VuiBox>
      </VuiBox>
    </AuthShell>
  );
}

export default SignUpPage;

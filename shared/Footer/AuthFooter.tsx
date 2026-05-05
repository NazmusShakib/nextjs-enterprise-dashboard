import Link from "next/link";
import type { Theme } from "@mui/material/styles";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";

const authFooterLinks = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/help", label: "Help Center" },
];

function AuthFooter() {
  const year = new Date().getFullYear();

  return (
    <VuiBox
      component="footer"
      sx={({ breakpoints }: Theme) => ({
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 10,
        zIndex: 2,
        pointerEvents: "none",
        [breakpoints.up("xl")]: {
          left: "50%",
          width: "50vw",
        },
      })}
    >
      <VuiBox
        sx={{ px: { xs: 2, md: 3 }, width: "100%", pointerEvents: "auto" }}
      >
        <VuiBox
        sx={({ palette }: Theme) => ({
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 0.85,
          color: palette.mode === "light" ? palette.dark.main : palette.white.main,
          textAlign: "center",
          py: 0.9,
        })}
      >
        <VuiTypography variant="caption" color="text" fontWeight="regular">
          © {year} Catena Cloud. All rights reserved.
        </VuiTypography>
        <VuiBox display="flex" alignItems="center" justifyContent="center" flexWrap="wrap" gap={2.5}>
          {authFooterLinks.map((item) => (
            <VuiTypography
              key={item.href}
              component={Link}
              href={item.href}
              variant="caption"
              color="text"
              fontWeight="medium"
              sx={({ palette }: Theme) => ({
                transition: "color 160ms ease",
                "&:hover": {
                  color: palette.info.main,
                },
              })}
            >
              {item.label}
            </VuiTypography>
          ))}
        </VuiBox>
        </VuiBox>
      </VuiBox>
    </VuiBox>
  );
}

export default AuthFooter;

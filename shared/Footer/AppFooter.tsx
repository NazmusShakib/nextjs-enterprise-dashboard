import Link from "next/link";
import type { Theme } from "@mui/material/styles";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";

type AppFooterProps = {
  withSidenav?: boolean;
  miniSidenav?: boolean;
};

const footerLinks = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/help", label: "Help Center" },
];

function AppFooter({ withSidenav = false, miniSidenav = false }: AppFooterProps) {
  const year = new Date().getFullYear();

  return (
    <VuiBox
      component="footer"
      sx={({ breakpoints, transitions, functions: { pxToRem } }: Theme) => ({
        px: { xs: 2.5, md: 3 },
        pb: 2.5,
        mt: 3,
        [breakpoints.up("xl")]: withSidenav
          ? {
              marginLeft: miniSidenav ? pxToRem(108) : pxToRem(274),
              transition: transitions.create("margin-left", {
                easing: transitions.easing.easeInOut,
                duration: transitions.duration.standard,
              }),
            }
          : {},
      })}
    >
      <VuiBox
        sx={({ palette, functions: { rgba } }: Theme) => ({
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          gap: 1.5,
          pt: 1.5,
          borderTop: `1px solid ${
            palette.mode === "light" ? rgba("#94a3b8", 0.28) : rgba("#ffffff", 0.14)
          }`,
        })}
      >
        <VuiTypography variant="caption" color="text" fontWeight="regular">
          © {year} Catena Cloud. All rights reserved.
        </VuiTypography>
        <VuiBox display="flex" alignItems="center" flexWrap="wrap" gap={2}>
          {footerLinks.map((item) => (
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
  );
}

export default AppFooter;

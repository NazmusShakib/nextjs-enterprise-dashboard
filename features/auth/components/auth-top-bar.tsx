"use client";

import Link from "next/link";
import { FaKey, FaThLarge, FaUser, FaUserPlus } from "react-icons/fa";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";
import VuiButton from "components/VuiButton";
import borders from "assets/theme/base/borders";
import rgba from "assets/theme/functions/rgba";

type AuthTopBarProps = {
  activeHref: "/signin" | "/signup";
  isLightMode: boolean;
  textColor: "dark" | "white";
};

const navItems = [
  { href: "/apps/tickets/dashboard", label: "Dashboard", icon: FaThLarge },
  { href: "/apps/tickets/blank", label: "Profile", icon: FaUser },
  { href: "/signup", label: "Sign Up", icon: FaUserPlus },
  { href: "/signin", label: "Sign In", icon: FaKey },
] as const;

function AuthTopBar({ activeHref, isLightMode, textColor }: AuthTopBarProps) {
  return (
    <VuiBox
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        px: { xs: 1.4, md: 2.2 },
        py: { xs: 1, md: 1.3 },
        borderRadius: borders.borderRadius.xl,
        border: `1px solid ${isLightMode ? rgba("#94a3b8", 0.35) : rgba("#ffffff", 0.2)}`,
        background: isLightMode
          ? "linear-gradient(95deg, rgba(255,255,255,0.86), rgba(239,246,255,0.78))"
          : "linear-gradient(95deg, rgba(33,15,97,0.78), rgba(10,23,76,0.72))",
        backdropFilter: "blur(12px)",
      }}
    >
      <VuiTypography
        variant="button"
        fontWeight="bold"
        color={textColor}
        sx={{ letterSpacing: "2px", whiteSpace: "nowrap" }}
      >
        CATENA CLOUD
      </VuiTypography>
      <VuiBox
        display={{ xs: "none", md: "flex" }}
        alignItems="center"
        gap={2}
        sx={{ flexWrap: "wrap", justifyContent: "center" }}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.href === activeHref;
          return (
            <VuiTypography
              key={item.href}
              component={Link}
              href={item.href}
              variant="button"
              color={isActive ? "white" : textColor}
              fontWeight={isActive ? "bold" : "regular"}
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                whiteSpace: "nowrap",
              }}
            >
              <Icon size={11} />
              {item.label}
            </VuiTypography>
          );
        })}
      </VuiBox>
      {/* <VuiButton
        component={Link}
        href="/apps/tickets/dashboard"
        color="info"
        size="small"
        sx={{ minWidth: "112px", px: 2.2, py: 1.1, whiteSpace: "nowrap" }}
      >
        BUY NOW
      </VuiButton> */}
    </VuiBox>
  );
}

export default AuthTopBar;

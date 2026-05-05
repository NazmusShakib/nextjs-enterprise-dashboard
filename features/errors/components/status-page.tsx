"use client";

import Link from "next/link";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import VuiBox from "components/VuiBox";
import VuiButton from "components/VuiButton";
import VuiTypography from "components/VuiTypography";

type PageAction = {
  href: string;
  label: string;
};

type StatusPageProps = {
  code: string;
  title: string;
  description: string;
  primaryAction: PageAction;
  secondaryAction?: PageAction;
};

function StatusPage({ code, title, description, primaryAction, secondaryAction }: StatusPageProps) {
  return (
    <VuiBox minHeight="100vh" px={3} py={6} display="flex" justifyContent="center" alignItems="center">
      <Card sx={{ width: "100%", maxWidth: 560 }}>
        <VuiBox p={{ xs: 3, md: 4 }}>
          <VuiTypography variant="h1" color="info" fontWeight="bold" mb={1}>
            {code}
          </VuiTypography>
          <VuiTypography variant="h4" color="white" fontWeight="bold" mb={1.25}>
            {title}
          </VuiTypography>
          <VuiTypography variant="button" color="text" fontWeight="regular" display="block" mb={3}>
            {description}
          </VuiTypography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <VuiButton component={Link} href={primaryAction.href} color="info">
              {primaryAction.label}
            </VuiButton>
            {secondaryAction ? (
              <VuiButton component={Link} href={secondaryAction.href} color="info" variant="outlined">
                {secondaryAction.label}
              </VuiButton>
            ) : null}
          </Stack>
        </VuiBox>
      </Card>
    </VuiBox>
  );
}

export default StatusPage;

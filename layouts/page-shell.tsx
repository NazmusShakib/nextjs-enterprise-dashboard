import type { ReactNode } from "react";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";
import DashboardLayout from "shared/LayoutContainers/DashboardLayout";
import DashboardNavbar from "shared/Navbars/DashboardNavbar";

type DashboardPageMetric = {
  label: string;
  value: string;
};

type PageShellProps = {
  title: string;
  description: string;
  metrics?: DashboardPageMetric[];
  children?: ReactNode;
};

function PageShell({
  title,
  description,
  metrics = [],
  children,
}: PageShellProps) {
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <VuiBox py={3} minHeight="calc(100vh - 120px)">
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <VuiBox p={3}>
                <VuiTypography variant="h4" color="white" fontWeight="bold" mb={0.75}>
                  {title}
                </VuiTypography>
                <VuiTypography variant="button" color="text" fontWeight="regular">
                  {description}
                </VuiTypography>
              </VuiBox>
            </Card>
          </Grid>
          {metrics.map((metric) => (
            <Grid item xs={12} md={4} key={metric.label}>
              <Card>
                <VuiBox p={2.5}>
                  <VuiTypography variant="button" color="text" fontWeight="regular" mb={0.5}>
                    {metric.label}
                  </VuiTypography>
                  <VuiTypography variant="h5" color="white" fontWeight="bold">
                    {metric.value}
                  </VuiTypography>
                </VuiBox>
              </Card>
            </Grid>
          ))}
          {children ? (
            <Grid item xs={12}>
              {children}
            </Grid>
          ) : null}
        </Grid>
      </VuiBox>
    </DashboardLayout>
  );
}

export default PageShell;

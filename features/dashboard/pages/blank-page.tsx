"use client";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import PageShell from "layouts/page-shell";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";

function BlankPage() {
  return (
    <PageShell
      title="Blank Page"
      description="Starter layout for new dashboard pages."
      metrics={[
        { label: "Widget Slots", value: "03" },
        { label: "Connected APIs", value: "00" },
        { label: "Draft Sections", value: "02" },
      ]}
    >
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <VuiBox p={3}>
              <VuiTypography variant="lg" color="white" fontWeight="bold" mb={1}>
                Quick Notes
              </VuiTypography>
              <VuiTypography variant="button" color="text" fontWeight="regular">
                Replace this block with your feature widgets, tables, or charts.
              </VuiTypography>
            </VuiBox>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <VuiBox p={3}>
              <VuiTypography variant="lg" color="white" fontWeight="bold" mb={1}>
                TODO
              </VuiTypography>
              <VuiTypography variant="button" color="text" fontWeight="regular" display="block">
                1. Add API integration
              </VuiTypography>
              <VuiTypography variant="button" color="text" fontWeight="regular" display="block">
                2. Add loading states
              </VuiTypography>
              <VuiTypography variant="button" color="text" fontWeight="regular" display="block">
                3. Add role-based actions
              </VuiTypography>
            </VuiBox>
          </Card>
        </Grid>
      </Grid>
    </PageShell>
  );
}

export default BlankPage;

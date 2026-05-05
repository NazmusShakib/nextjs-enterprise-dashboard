"use client";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import PageShell from "layouts/page-shell";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";

function BlankTwoPage() {
  return (
    <PageShell
      title="Blank Page 2"
      description="Second starter page to test multi-page dashboard flow."
      metrics={[
        { label: "Pending Tasks", value: "07" },
        { label: "Team Members", value: "04" },
        { label: "Active Milestones", value: "01" },
      ]}
    >
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Card>
            <VuiBox p={3}>
              <VuiTypography variant="lg" color="white" fontWeight="bold" mb={1}>
                Content Placeholder
              </VuiTypography>
              <VuiTypography variant="button" color="text" fontWeight="regular">
                Keep this page as a template for future dashboard modules like reports, settings, or
                user management.
              </VuiTypography>
            </VuiBox>
          </Card>
        </Grid>
      </Grid>
    </PageShell>
  );
}

export default BlankTwoPage;

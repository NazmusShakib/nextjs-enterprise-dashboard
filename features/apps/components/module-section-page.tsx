"use client";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import PageShell from "../../../layouts/page-shell";
import VuiBox from "../../../components/VuiBox";
import VuiTypography from "../../../components/VuiTypography";

type ModulePageMetric = {
  label: string;
  value: string;
};

type ModulePagePanel = {
  title: string;
  description: string;
};

type ModuleSectionPageProps = {
  title: string;
  description: string;
  metrics: ModulePageMetric[];
  panels: ModulePagePanel[];
};

function ModuleSectionPage({ title, description, metrics, panels }: ModuleSectionPageProps) {
  return (
    <PageShell title={title} description={description} metrics={metrics}>
      <Grid container spacing={3}>
        {panels.map((panel) => (
          <Grid item xs={12} md={6} key={panel.title}>
            <Card>
              <VuiBox p={3}>
                <VuiTypography variant="lg" color="white" fontWeight="bold" mb={1}>
                  {panel.title}
                </VuiTypography>
                <VuiTypography variant="button" color="text" fontWeight="regular">
                  {panel.description}
                </VuiTypography>
              </VuiBox>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageShell>
  );
}

export default ModuleSectionPage;

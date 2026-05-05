"use client";

import Link from "next/link";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import VuiBox from "components/VuiBox";
import VuiButton from "components/VuiButton";
import VuiTypography from "components/VuiTypography";

type InfoSection = {
  title: string;
  paragraphs: string[];
};

type InfoPageProps = {
  title: string;
  description: string;
  sections: InfoSection[];
};

function InfoPage({ title, description, sections }: InfoPageProps) {
  return (
    <VuiBox minHeight="calc(100vh - 220px)" px={3} py={6} display="flex" justifyContent="center" alignItems="center">
      <Card sx={{ width: "100%", maxWidth: 980 }}>
        <VuiBox p={{ xs: 3, md: 4 }}>
          <VuiTypography variant="h3" color="white" fontWeight="bold" mb={1.25}>
            {title}
          </VuiTypography>
          <VuiTypography variant="button" color="text" fontWeight="regular" display="block" mb={3}>
            {description}
          </VuiTypography>
          <Stack spacing={2.5}>
            {sections.map((section) => (
              <VuiBox key={section.title}>
                <VuiTypography variant="h6" color="white" fontWeight="bold" mb={0.75}>
                  {section.title}
                </VuiTypography>
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <VuiTypography
                    key={`${section.title}-${paragraphIndex}`}
                    variant="button"
                    color="text"
                    fontWeight="regular"
                    display="block"
                  >
                    {paragraph}
                  </VuiTypography>
                ))}
              </VuiBox>
            ))}
          </Stack>
          <VuiBox mt={3} display="flex" gap={1.25} flexWrap="wrap">
            <VuiButton component={Link} href="/signin" color="info">
              Sign In
            </VuiButton>
            <VuiButton component={Link} href="/signup" variant="outlined" color="info">
              Sign Up
            </VuiButton>
          </VuiBox>
        </VuiBox>
      </Card>
    </VuiBox>
  );
}

export default InfoPage;

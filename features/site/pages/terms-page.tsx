import InfoPage from "features/site/components/info-page";

function TermsPage() {
  return (
    <InfoPage
      title="Terms & Conditions"
      description="These terms define the baseline usage conditions for this platform and its application modules."
      sections={[
        {
          title: "Usage Scope",
          paragraphs: [
            "You can use the dashboard and modules only for authorized business operations.",
            "Access must follow account-level and role-level permission policies.",
          ],
        },
        {
          title: "Account Responsibilities",
          paragraphs: [
            "Each user is responsible for actions performed through their account.",
            "You must protect credentials and report unauthorized access immediately.",
          ],
        },
        {
          title: "Service Changes",
          paragraphs: [
            "Features, APIs, and UI components may evolve as part of product updates.",
            "Breaking changes should be managed through release and migration notices.",
          ],
        },
      ]}
    />
  );
}

export default TermsPage;

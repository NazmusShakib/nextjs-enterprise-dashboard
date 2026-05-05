import InfoPage from "features/site/components/info-page";

function PrivacyPage() {
  return (
    <InfoPage
      title="Privacy Policy"
      description="This policy outlines how application data is handled in development and operational workflows."
      sections={[
        {
          title: "Data Collection",
          paragraphs: [
            "The platform stores data required for authentication, module workflows, and audit continuity.",
            "Only operationally required data should be collected and retained.",
          ],
        },
        {
          title: "Data Processing",
          paragraphs: [
            "Access to stored records must be limited to authorized users and services.",
            "Sensitive fields should be protected through encryption and controlled exposure.",
          ],
        },
        {
          title: "Retention and Deletion",
          paragraphs: [
            "Retention windows should follow legal, compliance, and contractual requirements.",
            "Deletion and export requests should be implemented through controlled backend workflows.",
          ],
        },
      ]}
    />
  );
}

export default PrivacyPage;

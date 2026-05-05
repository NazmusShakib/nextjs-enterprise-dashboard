import ModuleSectionPage from "../../../components/module-section-page";

function CrmBlankTwoPage() {
  return (
    <ModuleSectionPage
      title="CRM Automation"
      description="Template for lifecycle automation and segmented outreach workflows."
      metrics={[
        { label: "Active Sequences", value: "08" },
        { label: "Paused Rules", value: "03" },
        { label: "Queued Contacts", value: "126" },
      ]}
      panels={[
        {
          title: "Automation Rules",
          description: "Define triggers for lead scoring changes and customer handoffs.",
        },
        {
          title: "Message Variants",
          description: "Track templates, channels, and response quality across segments.",
        },
      ]}
    />
  );
}

export default CrmBlankTwoPage;

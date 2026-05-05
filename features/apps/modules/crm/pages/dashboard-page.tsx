import ModuleSectionPage from "../../../components/module-section-page";

function CrmDashboardPage() {
  return (
    <ModuleSectionPage
      title="CRM Dashboard"
      description="Pipeline velocity, retention signals, and account coverage."
      metrics={[
        { label: "Open Leads", value: "312" },
        { label: "Active Deals", value: "47" },
        { label: "Win Rate", value: "29%" },
      ]}
      panels={[
        {
          title: "Pipeline Focus",
          description: "Prioritize late-stage deals and accounts with low recent activity.",
        },
        {
          title: "Team Actions",
          description: "Schedule follow-ups, update next steps, and assign account owners.",
        },
      ]}
    />
  );
}

export default CrmDashboardPage;

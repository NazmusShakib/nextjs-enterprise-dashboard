import ModuleSectionPage from "../../../components/module-section-page";

function SubscriptionBlankPage() {
  return (
    <ModuleSectionPage
      title="Billing Operations"
      description="Starter page for invoices, payment retries, and dunning workflows."
      metrics={[
        { label: "Retry Queue", value: "19" },
        { label: "Outstanding Invoices", value: "36" },
        { label: "Plan Drafts", value: "04" },
      ]}
      panels={[
        {
          title: "Collections Queue",
          description: "Add failed payment reasons, retry windows, and recovery actions.",
        },
        {
          title: "Plan Management",
          description: "Add pricing version controls and migration timelines by segment.",
        },
      ]}
    />
  );
}

export default SubscriptionBlankPage;

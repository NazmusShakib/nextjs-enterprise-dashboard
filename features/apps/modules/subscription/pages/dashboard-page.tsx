import ModuleSectionPage from "../../../components/module-section-page";

function SubscriptionDashboardPage() {
  return (
    <ModuleSectionPage
      title="Subscription Dashboard"
      description="Plan growth, renewal health, and churn risk monitoring."
      metrics={[
        { label: "MRR", value: "$128K" },
        { label: "Renewals (30d)", value: "54" },
        { label: "Churn Risk", value: "2.1%" },
      ]}
      panels={[
        {
          title: "Renewal Pipeline",
          description: "Track upcoming renewals with risk flags and owner assignments.",
        },
        {
          title: "Revenue Signals",
          description: "Monitor expansion opportunities, downgrades, and payment recovery.",
        },
      ]}
    />
  );
}

export default SubscriptionDashboardPage;

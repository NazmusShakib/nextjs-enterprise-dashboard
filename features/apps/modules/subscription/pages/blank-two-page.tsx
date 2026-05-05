import ModuleSectionPage from "../../../components/module-section-page";

function SubscriptionBlankTwoPage() {
  return (
    <ModuleSectionPage
      title="Retention Programs"
      description="Template for cancellation flows, offers, and save experiments."
      metrics={[
        { label: "Active Experiments", value: "06" },
        { label: "Save Offer Usage", value: "18%" },
        { label: "Exit Interviews", value: "42" },
      ]}
      panels={[
        {
          title: "Save Offers",
          description: "Compare retention offers by segment and subscription age.",
        },
        {
          title: "Churn Reasons",
          description: "Collect reason categories and map them to product roadmap actions.",
        },
      ]}
    />
  );
}

export default SubscriptionBlankTwoPage;

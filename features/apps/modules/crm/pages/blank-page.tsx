import ModuleSectionPage from "../../../components/module-section-page";

function CrmBlankPage() {
  return (
    <ModuleSectionPage
      title="CRM Workspace"
      description="Starter workspace for account, contact, and activity modules."
      metrics={[
        { label: "Planned Widgets", value: "04" },
        { label: "Connected Sources", value: "02" },
        { label: "Pending Reviews", value: "05" },
      ]}
      panels={[
        {
          title: "Account Health Board",
          description: "Add risk indicators, renewal dates, and stakeholder engagement scores.",
        },
        {
          title: "Activity Timeline",
          description: "Add interactions, meeting notes, and opportunity change history.",
        },
      ]}
    />
  );
}

export default CrmBlankPage;

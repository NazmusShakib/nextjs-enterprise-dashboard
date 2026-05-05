import InfoPage from "features/site/components/info-page";

function HelpPage() {
  return (
    <InfoPage
      title="Help Center"
      description="Use this page as the central support landing for user guidance, troubleshooting, and escalation."
      sections={[
        {
          title: "Getting Started",
          paragraphs: [
            "Select an application from the top module selector and continue to its dashboard.",
            "Use left navigation to access dashboard, blank pages, API demo, and state demo routes.",
          ],
        },
        {
          title: "Common Support Flows",
          paragraphs: [
            "For account issues, confirm user role permissions and application access scope.",
            "For UI issues, check browser cache and test with latest build and type-safe updates.",
          ],
        },
        {
          title: "Developer Support",
          paragraphs: [
            "Extension patterns and project standards are documented in docs/DEVELOPER_GUIDELINES.md.",
            "For implementation tickets, include route, module, API contract, and test expectations.",
          ],
        },
      ]}
    />
  );
}

export default HelpPage;

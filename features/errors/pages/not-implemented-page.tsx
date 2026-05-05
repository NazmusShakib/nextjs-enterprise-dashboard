import StatusPage from "features/errors/components/status-page";

function NotImplementedPage() {
  return (
    <StatusPage
      code="501"
      title="Feature Not Implemented"
      description="This functionality is planned but not available yet in the current release."
      primaryAction={{ href: "/dashboard", label: "Back To Dashboard" }}
      secondaryAction={{ href: "/blank", label: "Open Blank Page" }}
    />
  );
}

export default NotImplementedPage;

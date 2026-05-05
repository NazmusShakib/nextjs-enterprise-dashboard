import StatusPage from "features/errors/components/status-page";

function UnauthorizedPage() {
  return (
    <StatusPage
      code="401"
      title="Unauthorized Access"
      description="You need to sign in with valid permissions to access this resource."
      primaryAction={{ href: "/signin", label: "Sign In" }}
      secondaryAction={{ href: "/dashboard", label: "Back To Dashboard" }}
    />
  );
}

export default UnauthorizedPage;

import StatusPage from "features/errors/components/status-page";

function NotFoundPage() {
  return (
    <StatusPage
      code="404"
      title="Page Not Found"
      description="The page you are looking for does not exist or has been moved."
      primaryAction={{ href: "/dashboard", label: "Go To Dashboard" }}
      secondaryAction={{ href: "/signin", label: "Go To Signin" }}
    />
  );
}

export default NotFoundPage;

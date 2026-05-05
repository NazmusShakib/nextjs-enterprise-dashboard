import type { AppModule } from "../types";
import SubscriptionBlankPage from "./pages/blank-page";
import SubscriptionBlankTwoPage from "./pages/blank-two-page";
import SubscriptionDashboardPage from "./pages/dashboard-page";

export const subscriptionModule: AppModule = {
  key: "subscription",
  label: "Subscription",
  description: "Plans, renewals, and billing lifecycle analytics.",
  pages: {
    dashboard: SubscriptionDashboardPage,
    blank: SubscriptionBlankPage,
    blankTwo: SubscriptionBlankTwoPage,
  },
};

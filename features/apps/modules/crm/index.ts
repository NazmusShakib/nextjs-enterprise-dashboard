import type { AppModule } from "../types";
import CrmBlankPage from "./pages/blank-page";
import CrmBlankTwoPage from "./pages/blank-two-page";
import CrmDashboardPage from "./pages/dashboard-page";

export const crmModule: AppModule = {
  key: "crm",
  label: "CRM",
  description: "Customer lifecycle, pipeline, and account engagement management.",
  pages: {
    dashboard: CrmDashboardPage,
    blank: CrmBlankPage,
    blankTwo: CrmBlankTwoPage,
  },
};

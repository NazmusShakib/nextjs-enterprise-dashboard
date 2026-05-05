import type { AppModule } from "../types";
import TicketBlankPage from "./pages/blank-page";
import TicketBlankTwoPage from "./pages/blank-two-page";
import TicketDashboardPage from "./pages/dashboard-page";

export const ticketModule: AppModule = {
  key: "ticket",
  label: "Ticket",
  description: "Operations workflows, queues, and service-level tracking.",
  pages: {
    dashboard: TicketDashboardPage,
    blank: TicketBlankPage,
    blankTwo: TicketBlankTwoPage,
  },
};

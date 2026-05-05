import { crmModule } from "./crm";
import { subscriptionModule } from "./subscription";
import { ticketModule } from "./ticket";
import type { AppModule } from "./types";
import type { ApplicationKey } from "../../../lib/navigation/applications";

export const appModules = [ticketModule, crmModule, subscriptionModule] as const satisfies readonly AppModule[];

export const appModulesByKey: Record<ApplicationKey, AppModule> = {
  ticket: ticketModule,
  crm: crmModule,
  subscription: subscriptionModule,
};

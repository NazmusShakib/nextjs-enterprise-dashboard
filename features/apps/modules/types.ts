import type { ApplicationKey } from "../../../lib/navigation/applications";
import type { ComponentType } from "react";

export type AppModulePages = {
  dashboard: ComponentType;
  blank: ComponentType;
  blankTwo: ComponentType;
};

export type AppModule = {
  key: ApplicationKey;
  label: string;
  description: string;
  pages: AppModulePages;
};

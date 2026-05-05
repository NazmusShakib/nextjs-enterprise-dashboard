/**
  This file is used for controlling the dark and light state of the TimelineList and TimelineItem.
*/

import { createContext, useContext } from "react";
import type { ReactNode } from "react";

// The Timeline main context
const Timeline = createContext<boolean | null>(null);

// Timeline context provider
type TimelineProviderProps = {
  children: ReactNode;
  value: boolean | null;
};

function TimelineProvider({ children, value }: TimelineProviderProps) {
  return <Timeline.Provider value={value}>{children}</Timeline.Provider>;
}

// Timeline custom hook for using context
function useTimeline() {
  return useContext(Timeline);
}

export { TimelineProvider, useTimeline };

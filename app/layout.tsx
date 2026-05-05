import Providers from "./providers";
import "assets/theme/base/typography.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Vision UI Dashboard React",
  description: "Vision UI Dashboard migrated to Next.js App Router",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

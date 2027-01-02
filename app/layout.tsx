import type { Metadata, Viewport } from "next";
import { TeeshotThemeInit } from "@/components/teeshot/TeeshotThemeInit";
import { TeeshotStripeKey } from "@/components/teeshot/TeeshotStripeKey";
import "./teeshot-shell.css";

export const metadata: Metadata = {
  title: {
    default: "TeeShot.ai",
    template: "%s",
  },
  description: "Play. Win. Improve.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning data-teeshot-next="1" data-scroll-behavior="smooth">
      <head>
        <TeeshotThemeInit />
        <TeeshotStripeKey />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
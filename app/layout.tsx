import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlagROI – Track Feature Flag Business Impact & ROI",
  description: "Connect LaunchDarkly, Split, Mixpanel, and Amplitude to see which feature flags drive revenue, engagement, and conversions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cb698ea5-8379-406d-9bc8-a0570194ab62"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

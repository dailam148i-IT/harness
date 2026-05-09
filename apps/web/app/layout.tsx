import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "LaunchCart - Digital keys and source products",
  description: "Next.js and NestJS digital products storefront for source code, plugins, and license keys."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}

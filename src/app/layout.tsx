import type { Metadata } from "next";
import { cookies } from "next/headers";
import AppShell from "@/components/layout/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "kirant",
  icons: { icon: "/yellowIcon.png" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const skipIntro = (await cookies()).has("kirant_preloader_shown");
  return (
    <html lang="en" className="h-full antialiased overflow-x-hidden">
      <body className="min-h-dvh flex flex-col">
        <AppShell skipIntro={skipIntro}>{children}</AppShell>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/globals.css";

interface RootLayoutProps {
  children: ReactNode;
}

export const metadata: Metadata = {
  title: "Pinterest Affiliate Daily Agent",
  description:
    "Daily Pinterest affiliate marketing copy so you can schedule high-converting pins in minutes."
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-12 px-6 py-12 lg:px-12">
          {children}
        </div>
      </body>
    </html>
  );
}

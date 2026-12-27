import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { AuthProvider } from "@/components/auth-provider";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  title: "TaskFlow | Profile and preferences",
  description: "Manage your profile and preferences in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={figtree.variable}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unified Conversations | Customer Communication Platform",
  description: "Unify all your customer conversations across phone calls, video calls, live chat, email, SMS, and social media in one powerful platform.",
  keywords: ["customer support", "unified communications", "live chat", "video calls", "phone support", "omnichannel"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

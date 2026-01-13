import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import ConvexClientProvider from "@/components/Providers/ConvexClientProvider";
import { ThemeProvider } from "@/components/Providers/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Relay | Your Messaging App",
  description:
    "Relay is a fast, secure, and modern messaging platform for chat, group conversations, and video calls. Stay connected with people who matter, instantly.",
  icons: {
    icon: "/favicon.svg",
  },
  keywords: [
    "Relay",
    "messaging app",
    "chat app",
    "group chat",
    "video calling",
    "secure messaging",
    "real-time communication",
  ],
  authors: [{ name: "Abhiram" }],
  creator: "Abhiram",
  publisher: "Abhiram",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ClerkProvider
          signInFallbackRedirectUrl="/dashboard"
          signUpFallbackRedirectUrl="/dashboard"
        >
          <ConvexClientProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              {children}
            </ThemeProvider>
          </ConvexClientProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}

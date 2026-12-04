import type { Metadata } from "next";
import "./globals.css";
import { Manrope, Space_Grotesk } from "next/font/google";

const REDIRECT_URL = "https://github.com/weaviate/elysia";

const space_grotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-text",
  weight: ["300", "400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Elysia",
  description: "Your AI Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content={`0; url=${REDIRECT_URL}`} />
        <link rel="canonical" href={REDIRECT_URL} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.location.replace(${JSON.stringify(REDIRECT_URL)});`,
          }}
        />
      </head>
      <body
        className={`bg-background h-screen w-screen overflow-hidden ${space_grotesk.variable} ${manrope.variable} font-text antialiased flex items-center justify-center`}
      >
        {children}
      </body>
    </html>
  );
}

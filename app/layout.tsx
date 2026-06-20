import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://alcoholrehabuk.com"),
  title: "Alcohol Rehab UK | Compare Treatment Options, Costs & Providers",
  description:
    "Compare alcohol rehab options across the UK. Understand the difference between NHS and private treatment, residential and outpatient care, typical costs and what to expect at each stage.",
  keywords: [
    "alcohol rehab UK",
    "alcohol rehab",
    "private alcohol rehab",
    "alcohol rehabilitation",
    "alcohol rehab centres",
    "residential alcohol rehab",
    "alcohol treatment centres",
    "alcohol rehab near me",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Alcohol Rehab UK | Compare Treatment Options, Costs & Providers",
    description:
      "Compare NHS and private alcohol rehab across the UK — residential, outpatient, costs and what happens at each stage of treatment.",
    url: "https://alcoholrehabuk.com",
    siteName: "Alcohol Rehab UK",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alcohol Rehab UK | Compare Treatment Options, Costs & Providers",
    description:
      "Compare alcohol rehab options across the UK — NHS and private, residential and outpatient, costs and what to expect.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}

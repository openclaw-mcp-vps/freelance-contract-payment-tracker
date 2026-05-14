import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ContractPay — Track Freelance Payments & Send Automated Reminders",
  description: "Monitor contract milestones, send automated payment reminders, and manage clients. Built for freelance developers, designers, and consultants."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d202dbfe-f99d-40ca-8912-86d7f287326a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}

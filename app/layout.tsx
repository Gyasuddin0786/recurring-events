import "./globals.css";
import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Recurring Events Calendar",
  description: "Next.js Recurring Events Calendar App",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-slate-50">
          <header className="fixed top-0 left-0 right-0 bg-slate-800 text-white shadow-sm border-b border-slate-200 p-4 z-50">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
              <Link href="/" className="text-xl font-semibold hover:text-slate-300 transition-colors">Calendar</Link>
              <nav className="flex items-center space-x-8">
                <Link href="/events" className="text-slate-300 hover:text-white transition-colors">Events</Link>
                <Link href="/events/new" className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-md font-medium transition-colors">Create Event</Link>
              </nav>
            </div>
          </header>
          <main className="max-w-6xl mx-auto p-6 pt-24">{children}</main>
        </div>
      </body>
    </html>
  );
}

import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Eventopia | Event Management",
  description: "An event management website built with Next.js 15 & TailwindCSS 4",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50">
        {/* Navbar */}
        <header className="bg-purple-700 text-white shadow-md sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto flex items-center justify-between p-4">
            <h1 className="text-2xl font-bold">Eventopia</h1>
            <ul className="flex gap-6 font-medium">
              <li><a href="/" className="hover:underline">Home</a></li>
              <li><a href="/events" className="hover:underline">Events</a></li>
              <li><a href="/about" className="hover:underline">About</a></li>
            </ul>
          </nav>
        </header>

        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-purple-800 text-white text-center p-4">
          © {new Date().getFullYear()} Eventopia. All rights reserved.
        </footer>
      </body>
    </html>
  );
}

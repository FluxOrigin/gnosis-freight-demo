import "./globals.css";
import { ReactQueryProvider } from "@/components/ReactQueryProvider";

export const metadata = {
  title: "Gnosis Freight — Container Tracker (Demo)",
  description: "Real-time container tracking dashboard demo in Next.js + TypeScript",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-neutral-100 antialiased">
        <ReactQueryProvider>
          <div className="min-h-screen">
            <header className="border-b border-neutral-800 bg-neutral-900/60 backdrop-blur px-6 py-4 sticky top-0 z-10">
              <div className="max-w-6xl mx-auto flex items-center justify-between">
                <h1 className="text-xl font-semibold">Gnosis Freight — Container Tracker (Demo)</h1>
                <a
                  href="https://nextjs.org"
                  target="_blank"
                  className="text-sm text-neutral-300 hover:text-white"
                >
                  Next.js + TypeScript
                </a>
              </div>
            </header>
            <main className="max-w-6xl mx-auto px-6 py-6">{children}</main>
          </div>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
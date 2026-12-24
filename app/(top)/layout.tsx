import "@/app/globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Snow } from "@/components/Snow";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "🫠 AutoFilth",
  description: "Ensuring sure your password manager's Heufilthstics™️ work !",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {/* not on the body: it would become the containing block of what
            password managers add to it */}
        <div className="relative min-h-lvh">
          <div aria-hidden className="backdrop">
            <div>
              <Snow />
            </div>
          </div>
          <Header />
          {children}
        </div>
      </body>
    </html>
  );
}

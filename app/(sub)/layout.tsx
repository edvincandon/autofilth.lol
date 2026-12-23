import "@/app/globals.css";
import { Inter } from "next/font/google";
import { Suspense } from "react";

const inter = Inter({ subsets: ["latin"] });

export default function NoLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-transparent`}>
        {/* the fields are in the search params: only rendered on the client */}
        <Suspense>{children}</Suspense>
      </body>
    </html>
  );
}

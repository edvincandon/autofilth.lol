"use client";

import { Logo } from "@/components/Logo";
import { Message } from "@/components/Message";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Header = () => {
  const home = usePathname() === "/";

  return (
    <header>
      {home && <Message />}
      <Link href="/" className="mx-auto block w-fit pt-6">
        <Logo
          className={home ? "text-[min(2.7vw,13px)]" : "text-[min(1.5vw,8px)]"}
        />
      </Link>
    </header>
  );
};

import { ReactNode, Suspense } from "react";

/** The form is in the search params: it is only rendered on the client */
export default function FormLayout({ children }: { children: ReactNode }) {
  return <Suspense>{children}</Suspense>;
}

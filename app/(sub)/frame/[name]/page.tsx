import { TestFrame } from "@/components/TestFrame";
import { FrameName, Frames } from "@/lib/definitions";
import { Suspense } from "react";

type Props = { params: Promise<{ name: string }> };

/** Any other name is a 404 */
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(Frames).map((name) => ({ name }));

export default async function FramePage({ params }: Props) {
  const { name } = await params;

  /* the shadow mode is in the search params: only rendered on the client */
  return (
    <Suspense>
      <TestFrame name={name as FrameName} />
    </Suspense>
  );
}

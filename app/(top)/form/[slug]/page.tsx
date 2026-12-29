import { TestForm } from "@/components/TestForm";
import { FormDefinitions } from "@/lib/definitions";
import { Suspense } from "react";

type Props = { params: Promise<{ slug: string }> };

/** Any other slug is a 404 */
export const dynamicParams = false;
export const generateStaticParams = () =>
  FormDefinitions.map(({ slug }) => ({ slug }));

export default async function FormPage({ params }: Props) {
  const { slug } = await params;

  /* the settings are in the search params: only rendered on the client */
  return (
    <Suspense>
      <TestForm slug={slug} />
    </Suspense>
  );
}

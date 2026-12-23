import { ShadowCase } from "@/components/ShadowCase";
import { ShadowCases } from "@/lib/shadow";
import { notFound } from "next/navigation";

type Props = { params: { name: string } };

export default function ShadowPage({ params }: Props) {
  const definition = ShadowCases.find(({ name }) => name === params.name);
  if (!definition) notFound();

  return <ShadowCase {...definition} />;
}

import { ShadowCase } from "@/components/ShadowCase";
import { ShadowCases } from "@/lib/shadow";

type Props = { params: Promise<{ name: string }> };

/** Any other name is a 404 */
export const dynamicParams = false;
export const generateStaticParams = () => ShadowCases.map(({ name }) => ({ name }));

export default async function ShadowPage({ params }: Props) {
  const { name } = await params;
  const definition = ShadowCases.find((shadowCase) => shadowCase.name === name)!;

  return <ShadowCase {...definition} />;
}
